import base64, json, re, pathlib
root=pathlib.Path('.')
catalogue=json.loads((root/'templates/presentations/deck-catalogue.json').read_text())
decks=[]
for d in catalogue['decks']:
    slug=d['id']
    if d['selectedUpload']:
        stem='monochrome-ledger' if slug=='monochrome' else slug
        paths=[root/'up-editable/docs/preset-previews'/f'{stem}-{p}.png' for p in ['cover','mid','later']]
    else:
        paths=sorted((root/'up-original/screenshots').glob(f'{slug}-[0-9]*.png'),key=lambda p:int(p.stem.rsplit('-',1)[1]))
    assert len(paths)==3 and all(p.is_file() for p in paths), (slug, paths)
    images=[]
    for p in paths:
        data=p.read_bytes()
        assert data[:8]==b'\x89PNG\r\n\x1a\n', p
        images.append('data:image/png;base64,'+base64.b64encode(data).decode())
    decks.append(dict(id=slug,name=d['name'],current=d['formality'],images=images,source=d['source']))
template=(root/'review-offline.html').read_text()
result=template.replace('/*DECK_DATA*/[]',json.dumps(decks,ensure_ascii=True).replace('<','\\u003c'))
out=root/'output';out.mkdir(exist_ok=True)
(out/'template-classification-review.html').write_text(result)
print(f'Embedded {len(decks)*3} real PNG screenshots from {len(decks)} template designs, {len(result):,} bytes')
