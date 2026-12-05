#!/usr/bin/env python3
"""Build and exercise the shared editor without relying on any source deck."""
import os
import re
import shutil
import subprocess
import tempfile
from pathlib import Path

from build import build

PIXEL = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jR7sAAAAASUVORK5CYII="
SLIDES = f"""<section class="slide" id="slide-0">
<h1 class="title" data-edit-slot="title-0" data-slot-type="text" data-slot-locked-layout="true">Original heading</h1>
<p data-edit-slot="body-0" data-slot-type="text" data-slot-locked-layout="true">Body content</p>
<img data-edit-slot="image-0" data-slot-type="image" data-slot-locked-layout="true" src="data:image/png;base64,{PIXEL}" alt="Test pixel">
<div class="slide-edit-layer"><div class="slide-object" data-slide-object data-oid="object-0" data-object-type="text" style="left:25%;top:50%;width:30%;position:absolute"><button class="slide-object-move" aria-label="Move object">Move</button><div class="slide-object-text" contenteditable="false">Freeform text</div></div></div>
</section>
<section class="slide" id="slide-1"><h2 data-edit-slot="title-1" data-slot-type="text" data-slot-locked-layout="true">Second heading</h2></section>"""
CSS = "#deck>section.slide{padding:80px;background:#fff} .title{font-size:48px;color:rgb(24,24,24)} img[data-edit-slot]{width:60px;height:60px}"


def static_check(source, directory):
    assert "Original heading" in source and "Second heading" in source
    assert "@@SLIDES@@" not in source and "class SlotEditor" in source
    assert source.count('id="swiss-slot-edit-runtime-js"') == 1
    assert "data-slot-locked-layout" in source
    js = re.search(r'<script id="swiss-slot-edit-runtime-js">([\s\S]*?)</script>', source)[1]
    path = directory / "runtime.js"
    path.write_text(js)
    subprocess.run(["node", "--check", str(path)], check=True)
    for invalid in ("", SLIDES + SLIDES, '<section class="slide" id="slide-1"></section>'):
        try:
            build(invalid)
        except ValueError:
            continue
        raise AssertionError("Invalid slide contract accepted")


def browser_check(path, directory):
    from playwright.sync_api import sync_playwright
    import base64

    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get("CHROME_PATH") or shutil.which("google-chrome") or shutil.which("chromium"))
        context = browser.new_context(viewport={"width": 1280, "height": 720}, accept_downloads=True)
        page = context.new_page()
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("dialog", lambda dialog: dialog.accept())
        page.goto(path.as_uri())
        root = page.locator("#deck")
        slides = root.locator(":scope > section.slide")
        assert slides.count() == 2
        assert slides.first.evaluate("el => Math.abs(el.getBoundingClientRect().height - innerHeight) <= 1")
        original_font = root.locator('[data-edit-slot="title-0"]').evaluate("el => getComputedStyle(el).fontSize")
        page.keyboard.press("e")
        assert page.locator("body").evaluate("el => el.classList.contains('deck-edit-mode')")
        title = root.locator('[data-edit-slot="title-0"]')
        title.click()
        title.fill("Changed heading")
        page.locator("#deckLeftHover").evaluate("el => el.focus()")
        title.evaluate("el => el.blur()")
        page.wait_for_timeout(200)
        page.locator("#btnUndo").evaluate("el => el.click()")
        assert title.inner_text() == "Original heading"
        page.locator("#btnRedo").evaluate("el => el.click()")
        assert title.inner_text() == "Changed heading"
        assert title.evaluate("el => getComputedStyle(el).fontSize") == original_font
        page.locator('[data-filmstrip-action="copy"]').first.evaluate("el => el.click()")
        assert slides.count() == 3
        assert root.locator("[data-edit-slot]").evaluate_all("els => new Set(els.map(e => e.dataset.editSlot)).size === els.length")
        assert root.locator("[data-oid]").evaluate_all("els => new Set(els.map(e => e.dataset.oid)).size === els.length")
        page.locator("#btnUndo").evaluate("el => el.click()")
        assert slides.count() == 2
        page.locator("#btnNewPage").evaluate("el => el.click()")
        assert slides.count() == 3
        page.locator("#btnUndo").evaluate("el => el.click()")
        assert slides.count() == 2
        page.evaluate("window.scrollTo(0, 0)")
        page.wait_for_timeout(350)
        page.locator("#btnUnlockLayout").evaluate("el => el.click()")
        page.wait_for_timeout(100)
        assert slides.first.locator("[data-component-source-slot]").count() > 0
        assert title.count() == 1
        page.locator("#btnUndo").evaluate("el => el.click()")
        assert slides.first.locator("[data-component-source-slot]").count() == 0
        assert title.count() == 1
        page.locator("#btnAddElement").evaluate("el => el.click()")
        page.locator('[data-add-kind="text"]').evaluate("el => el.click()")
        assert root.locator("[data-slide-object]").count() >= 2
        page.locator("#btnUndo").evaluate("el => el.click()")
        assert root.locator("[data-slide-object]").count() == 1
        # Test Save's browser draft without launching an OS picker.
        page.evaluate("window.showSaveFilePicker = async () => ({createWritable: async () => ({write:async()=>{},close:async()=>{}})})")
        page.locator("#btnSave").evaluate("el => el.click()")
        assert page.evaluate("JSON.parse(localStorage.getItem('editable-deck:test-editor')).deckHtml.includes('Changed heading')")
        with page.expect_download() as downloaded:
            page.locator("#btnExport").evaluate("el => el.click()")
        export = directory / "export.html"
        downloaded.value.save_as(export)
        fresh = browser.new_context(viewport={"width": 1280, "height": 720})
        reopened = fresh.new_page()
        reopened.on("pageerror", lambda error: errors.append(str(error)))
        reopened.goto(export.as_uri())
        assert reopened.locator('#deck [data-edit-slot="title-0"]').inner_text() == "Changed heading"
        assert not reopened.locator("body").evaluate("el => el.classList.contains('deck-edit-mode')")
        reopened.keyboard.press("e")
        with reopened.expect_file_chooser() as picker:
            reopened.locator('#deck [data-edit-slot="image-0"]').click()
        picker.value.set_files({"name":"pixel.png","mimeType":"image/png","buffer":base64.b64decode(PIXEL)})
        reopened.wait_for_timeout(150)
        assert reopened.locator('#deck [data-edit-slot="image-0"]').get_attribute("src").startswith("data:image/png;base64,")
        assert not errors, errors
        browser.close()


def main():
    with tempfile.TemporaryDirectory() as tmp:
        directory = Path(tmp)
        source = build(SLIDES, CSS, "Editor smoke test", "test-editor")
        static_check(source, directory)
        path = directory / "deck.html"
        path.write_text(source)
        print("Static contract and JavaScript syntax passed", flush=True)
        browser_check(path, directory)
        print("Chromium editing, history, page operations, save, export and reopen passed")


if __name__ == "__main__":
    main()
