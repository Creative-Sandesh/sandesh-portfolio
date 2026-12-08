from pathlib import Path
import base64,mimetypes,json
root=Path(__file__).resolve().parents[1];p=root/'public';body=(p/'body.html').read_text();css=(p/'site.css').read_text();js=(p/'site.js').read_text()
assets={x.name:'data:'+mimetypes.guess_type(x.name)[0]+';base64,'+base64.b64encode(x.read_bytes()).decode() for x in (p/'assets').iterdir()}
for name,url in assets.items():body=body.replace('assets/'+name,url)
js=js.replace("'assets/'+({classic:'classic',noir:'noir',glitch:'hero',miles:'hero'}[v]||'hero')+'.webp'", "window.__art[({classic:'classic',noir:'noir',glitch:'hero',miles:'hero'}[v]||'hero')]")
art={n:assets[n+'.webp'] for n in ['hero','noir','classic']}
for n in ['software','ai','research']:body=body.replace('href="'+assets[n+'.pdf']+'" download','href="'+assets[n+'.pdf']+'" download="Sandesh-'+n+'-CV.pdf"')
(root.parent/'codeverse-preview.html').write_text('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Across the Code-Verse</title><style>'+css+'</style></head><body>'+body+'<script>window.__art='+json.dumps(art)+';'+js+'</script></body></html>')
