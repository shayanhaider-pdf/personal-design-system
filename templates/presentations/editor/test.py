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
        # Real pointer drag and width resize, with undo for both.
        page.evaluate("window.scrollTo(0, 0)")
        page.wait_for_timeout(350)
        obj = root.locator('[data-oid="object-0"]')
        def drag(handle, dx, dy):
            box = handle.bounding_box()
            assert box is not None, "Missing visible handle"
            x, y = box["x"] + box["width"] / 2, box["y"] + box["height"] / 2
            page.mouse.move(x, y)
            page.mouse.down()
            page.mouse.move(x + dx, y + dy, steps=8)
            page.mouse.up()
            page.wait_for_timeout(100)
        before_left = obj.evaluate("el => el.style.left")
        drag(obj.locator(".slide-object-move"), 100, 25)
        assert obj.evaluate("el => el.style.left") != before_left
        page.locator("#btnUndo").evaluate("el => el.click()")
        assert obj.evaluate("el => el.style.left") == before_left
        before_width = obj.evaluate("el => el.style.width")
        drag(obj.locator('[data-resize-handle="e"]'), 80, 0)
        assert obj.evaluate("el => el.style.width") != before_width
        page.locator("#btnUndo").evaluate("el => el.click()")
        assert obj.evaluate("el => el.style.width") == before_width
        # Page deletion is reversible; thumbnails never participate in slot identity.
        assert page.locator("#filmstripList [data-edit-slot]").count() == 0
        page.get_by_role("button", name="Delete slide").last.evaluate("el => el.click()")
        assert slides.count() == 1
        page.locator("#btnUndo").evaluate("el => el.click()")
        assert slides.count() == 2
        # Add an image placeholder and replace it with a real uploaded SVG.
        def add(kind):
            page.locator("#btnAddElement").evaluate("el => el.click()")
            page.locator(f'[data-add-kind="{kind}"]').evaluate("el => el.click()")
        svg = b'<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12"><rect width="12" height="12" fill="red"/></svg>'
        media = {"name": "sample.svg", "mimeType": "image/svg+xml", "buffer": svg}
        add("image")
        image_obj = root.locator('[data-object-type="image"]').last
        image_obj.locator('input[type="file"]').set_input_files(media)
        image_obj.locator("img").wait_for()
        assert image_obj.locator("img").get_attribute("src").startswith("data:image/svg+xml;base64,")
        # A separate empty placeholder must remain usable after export and reopen.
        add("image")
        empty_obj = root.locator('[data-object-type="image"]').last
        empty_oid = empty_obj.get_attribute("data-oid")
        assert empty_obj.locator(".slide-object-media-pick").count() == 1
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
        picker.value.set_files(media)
        reopened.wait_for_timeout(150)
        assert reopened.locator('#deck [data-edit-slot="image-0"]').get_attribute("src").startswith("data:image/svg+xml;base64,")
        restored_placeholder = reopened.locator(f'#deck [data-oid="{empty_oid}"]')
        assert restored_placeholder.locator(".slide-object-media-pick").count() == 1
        restored_placeholder.locator('input[type="file"]').set_input_files(media)
        restored_placeholder.locator("img").wait_for()
        assert restored_placeholder.locator("img").get_attribute("src").startswith("data:image/svg+xml;base64,")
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
        print("Chromium editing, pointer drag/resize, media, history, page operations, save, export and reopen passed")


if __name__ == "__main__":
    main()
