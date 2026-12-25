"""Run with local app 6831864 at port 5173 and the PDF from OCR.md."""
import sys,hashlib,re,json,fitz,numpy as np
from pathlib import Path
from playwright.sync_api import sync_playwright
from rapidocr_onnxruntime import RapidOCR

f=Path(sys.argv[1]).resolve()
assert hashlib.sha256(f.read_bytes()).hexdigest()=='85185df5583c4cba39d3dae7abffd0658632b41aec7d699517b822a145a3e306'
with sync_playwright() as pw:
    browser=pw.chromium.launch()
    ctx=browser.new_context(service_workers='block')
    ctx.route('**/*',lambda route:route.continue_() if route.request.url.startswith('http://127.0.0.1:5173/') else route.abort())
    p=ctx.new_page()
    p.goto('http://127.0.0.1:5173',wait_until='networkidle')
    p.evaluate("""() => {const f=document.createElement('input');f.id='fixture'; f.type='file';document.body.appendChild(f)}""")
    p.locator('#fixture').set_input_files(f)
    text=p.evaluate("""async () => {
        const {readDoc}=await import('/src/io.ts')
        const d=await readDoc(document.querySelector('#fixture').files[0],()=>{})
        return d.pages
    }""")
    # Secondary diagnostics after the primary comparison. Keep them separate.
    fields=p.evaluate("""async () => {
        const {readDoc}=await import('/src/io.ts')
        const {seed}=await import('/src/model.ts')
        const {assess}=await import('/src/engine.ts')
        const d=await readDoc(document.querySelector('#fixture').files[0],()=>{})
        const db=seed(),b=db.bids[0]
        b.docs={hsmt:d}
        return assess(b,db.sampleProfile).checks.filter(x=>x.ref.page===30 && x.label.startsWith('Doanh thu')).map(x=>x.required)
    }""")
    with fitz.open(f) as doc,fitz.open() as raster:
        for ix in [26,29]:
            page=doc[ix]
            copy=raster.new_page(width=page.rect.width,height=page.rect.height)
            copy.insert_image(copy.rect,pixmap=page.get_pixmap(dpi=200,colorspace=fitz.csRGB,alpha=False))
        p.locator('#fixture').set_input_files(dict(name="scan.pdf",mimeType="application/pdf",buffer=raster.tobytes(deflate=True)))
    status=p.evaluate("""async () => {
        const {readDoc}=await import('/src/io.ts')
        try{
          const d=await readDoc(document.querySelector('#fixture').files[0],()=>{})
          return d.pages.map(t=>t.trim().length)
        }catch(err){return err.message}
    }""")
    browser.close()
assert len(text)==115
def hit(value,s):
    pattern=r'(?<!\d)'+r'[.,\s]?'.join(value.split('.'))+r'(?!\d)'
    return bool(re.search(pattern,s))
engine=RapidOCR()
pdf=fitz.open(f)
results=[]
for page,values in [(27,['330.000','90','50.000.000','120','20']),(30,['5.603.078.000'])]:
    pix=pdf[page-1].get_pixmap(dpi=200,colorspace=fitz.csRGB,alpha=False)
    img=np.frombuffer(pix.samples,np.uint8).reshape(pix.height,pix.width,3)
    boxes,_=engine(img[:,:,::-1].copy())
    ocr='\n'.join(row[1] for row in boxes or [])
    raw=text[page-1]
    assert raw.strip()
    for value in values:
        results.append(dict(page=page,value=value,app_text=hit(value,raw),local_ocr=hit(value,ocr)))
print(json.dumps(dict(primary=results,secondary=dict(
    image_only_app=status,turnover_fields_page_30=fields,
    pymupdf=[hit(row['value'],pdf[row['page']-1].get_text()) for row in results]
)),indent=2))

