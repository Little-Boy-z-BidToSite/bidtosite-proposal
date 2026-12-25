"""Offline check of the app's actual browser import path. No document is uploaded.
Run with two locally downloaded PDF paths. Start the app on 127.0.0.1:5173 first.
"""
from pathlib import Path
from hashlib import sha256
import sys
from playwright.sync_api import sync_playwright

hashes = [
    "6a3177872095c261fded43f4aae303fe8f47b13300f48da67060e055aa95aa45",
    "f1766bc9d00ffb897e2aa0dad6b6a2f56165abbf2b59242793074c40efd33eb5"
]
verify = sys.argv[3:] == ["--verify"]
if len(sys.argv)!=3 and not verify:
    raise SystemExit("Expected two local PDF paths, in the order in PUBLIC.md")
with sync_playwright() as pw:
    browser=pw.chromium.launch()
    ctx=browser.new_context(service_workers='block')
    ctx.route("**/*",lambda route: route.continue_() if route.request.url.startswith('http://127.0.0.1:5173/') else route.abort())
    p=ctx.new_page()
    p.goto("http://127.0.0.1:5173",wait_until="networkidle")
    p.evaluate("""() => {const f=document.createElement('input');f.id='fixture'; f.type='file';document.body.appendChild(f)}""")
    for n,arg in enumerate(sys.argv[1:3]):
        f=Path(arg).resolve()
        if sha256(f.read_bytes()).hexdigest()!=hashes[n]:
            raise SystemExit("Source differs from the recorded PDF. Recheck before comparing.")
        p.locator("#fixture").set_input_files(f)
        result=p.evaluate(r"""async () => {
          const {readDoc}=await import('/src/io.ts')
          const {seed}=await import('/src/model.ts')
          const {norm,assess}=await import('/src/engine.ts')
          const db=seed(),b=db.bids[0]
          const d=await readDoc(document.querySelector('#fixture').files[0],()=>{})
          b.docs={hsmt:d}
          const a=assess(b,db.sampleProfile)
          const hits=regex=>d.pages.flatMap((t,i)=>regex.test(t)?[i+1]:[])
          return {pages:d.pages.length,empty:hits(/^\s*$/),amountText:hits(/750[., ]000[., ]000/),
           site:d.pages.flatMap((t,i)=>norm(t).includes('cua hang xang dau hong liu')?[i+1]:[]),
           pvcAt35:norm(d.pages[34]).includes('cut nhua pvc'),
           turnover:a.checks.filter(x=>x.label.startsWith('Doanh thu')&&x.required.includes('0,75 ')).map(x=>x.ref.page),
           route:a.result}
        }""")
        print(n+1,result)
        if verify:
            expected = [
                dict(pages=87, empty=[1,2], amountText=[28,34], site=[], pvcAt35=False,
                     turnover=[28,34], route="Cần kiểm tra"),
                dict(pages=132, empty=[1], amountText=[], site=[3,74,117], pvcAt35=True,
                     turnover=[], route="Cần kiểm tra"),
            ][n]
            if result != expected:
                raise SystemExit(f"Unexpected PDF {n+1} result. Expected {expected}")
    ctx.close()
    browser.close()

