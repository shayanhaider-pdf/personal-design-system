from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    browser=pw.chromium.launch()
    context=browser.new_context(offline=True,accept_downloads=True)
    page=context.new_page()
    page.goto(Path('output/template-classification-review.html').resolve().as_uri())
    assert page.locator('#jump option').count()==34
    for i in range(34):
        page.select_option('#jump',str(i))
        page.wait_for_function("Array.from(document.querySelectorAll('#images img')).length===3 && Array.from(document.querySelectorAll('#images img')).every(i=>i.complete&&i.naturalWidth>0)")
    page.select_option('#jump','0')
    page.locator('#images img').first.click()
    assert page.locator('#zoom').evaluate('e=>e.open')
    page.click('#close')
    page.click('[data-value="both"]')
    assert '1 of 34' in page.locator('#status').inner_text()
    with page.expect_download() as download:
        page.click('#export')
    import json
    p=json.loads(download.value.path().read_text())
    assert p['decisions'][0]['classification']=='both'
    print('All 102 screenshots rendered offline. Zoom, classification, navigation, JSON export passed.')
    browser.close()
