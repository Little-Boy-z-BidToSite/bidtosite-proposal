"""Capture actual UI states in a clean, local-only browser. No production data."""
from pathlib import Path
import json, sys
from playwright.sync_api import sync_playwright

out = Path(sys.argv[1]).resolve()
out.mkdir(exist_ok=True, parents=True)
url = 'http://127.0.0.1:5173/'
shots = {}
with sync_playwright() as pw:
    browser = pw.chromium.launch()
    p = browser.new_page(locale="vi-VN", viewport={"width":1110,"height":1040},device_scale_factor=2)
    p.route("**/*",lambda r:r.continue_() if r.request.url.startswith(url) else r.abort())
    p.set_default_timeout(6000)
    p.goto(url,wait_until="networkidle")
    p.evaluate("document.fonts.ready")
    def snap(name, target, *points, trim=None):
        target.scroll_into_view_if_needed()
        p.mouse.move(1,1)
        p.wait_for_timeout(150)
        p.locator(".toast").wait_for(state="hidden")
        b = target.bounding_box()
        if trim:
            top, bottom = trim
            b["y"] += top
            b["height"] -= top + bottom
        boxes = []
        for point in points:
            q = point.bounding_box()
            boxes.append([round(q['x']-b['x'],1),round(q['y']-b['y'],1),round(q['width'],1),round(q['height'],1)])
        assert b['y']>=-1 and b['height']>0,(name,b)
        p.screenshot(path=out/(name+'.png'), clip=b,animations='disabled',caret='hide')
        shots[name] = [b["width"],b["height"],boxes]
    def tab(n):
        p.locator('.tabs button').nth(n).click()
    p.locator("button.nav.quick").filter(has_text="An Phú").first.click()
    tab(0)
    docs=p.locator("main .grid3").first
    snap('docs',docs,*docs.locator('section').all())
    tab(1)
    table=p.locator("main .card.scroll").first
    snap('pass',table,*table.locator("tbody tr").all()[:2])
    tab(3)
    first=p.locator('.review article').first
    assert '5 cảnh báo' in p.locator('.review').inner_text()
    snap('flag',first,first.locator('blockquote'),first.locator('.link').first)
    first.locator('.link').first.click()
    dialog=p.locator('dialog[open]')
    assert 'Bình An' in dialog.inner_text()
    snap('source',dialog,dialog.locator('mark').first if dialog.locator('mark').count() else dialog.locator('h3').first)
    p.keyboard.press('Escape')
    first.locator('input').fill('Sửa tên cầu và địa điểm ở trang 2.')
    snap('note',first,first.locator('input'),first.locator('form button').first)
    first.locator('form button').first.click()
    missing=p.locator('.review article').filter(has_text="Lắp đặt khe co giãn").last
    snap('missing',missing,missing.locator('h3'),missing.locator('blockquote'))
    tab(2)
    s=p.locator('.site')
    box=s.locator('.sc-summary')
    cards=s.locator('.card.pad')
    def field(label):return s.get_by_label(label).first
    def fill(label,value):field(label).fill(value)
    def select(label,value):field(label).select_option(value)
    def check(label):field(label).check()
    def sign(code):box.get_by_text("Xác nhận "+code,exact=True).click()
    s.get_by_text("Nạp ví dụ VT-07").click()
    fill("Người rà kết","KS-01")
    select("Đường vào","")
    snap('ask',box,box.locator('h3'))
    select("Đường vào","transfer")
    snap('follow',box,box.locator('h3'))
    fill("Điểm sang tải","Bãi B")
    check("Đã kiểm tra trách nhiệm")
    gate=cards.nth(1)
    top=field("Vị trí khảo sát").bounding_box()['y']-gate.bounding_box()['y']-40
    bottom=gate.bounding_box()['y']+gate.bounding_box()['height']-field("Điểm sang tải").bounding_box()['y']-64
    snap('gate',gate,field('Đường vào'),field('Điểm sang tải'),field("Mã biên bản"),trim=(top,bottom+7))
    snap('photo',gate,gate.locator('input[type=file]'),trim=(gate.locator(".sc-photo").bounding_box()["y"]-gate.bounding_box()["y"]-6,0))
    def quote(name):
        card=cards.nth(2)
        top=field('Dòng báo giá').bounding_box()['y']-card.bounding_box()['y']-40
        snap(name,card,field("Dòng báo giá"),field("Phạm vi người"),field("Đơn giá bổ sung"),trim=(top,0))
    quote("quote")
    assert '60.000.000 đ' in box.inner_text() and '3,8%' in box.inner_text()
    left,right=box.locator('article').all()
    snap('cost',box,left.locator('strong'),left.locator('p').last)
    sign('VT-07')
    snap('nights',box,right.locator('p').first,right.get_by_role('button',name='Xác nhận TC-03',exact=True))
    sign('TC-03')
    snap('signed',box,right.locator('small'))
    fill("Mã báo giá hiện hành","BG-02")
    fill("Mã bản đang rà","BG-02")
    fill("Dòng báo giá","Đã bao gồm phí trung chuyển")
    assert "Chờ xác minh" in left.inner_text() and "Đã rà" in right.inner_text()
    snap('hold',box,left.locator('strong'),right.locator('small'))
    select("Phạm vi người","included")
    price=cards.nth(2)
    mark=field("Dòng báo giá").bounding_box()
    block=price.bounding_box()
    snap('match',price,field("Mã báo giá hiện hành"),field("Mã bản đang rà"),field("Dòng báo giá"),trim=(0,block["height"]-(mark["y"]-block["y"]+100)))
    quote("unchecked")
    check("Đã đối chiếu")
    quote("included")
    assert left.locator('strong').inner_text()=='0 đ' and 'Thiếu 2 đêm' in right.inner_text()
    snap('zero',box,left.locator('strong'),right.locator('strong'))
    sign('VT-07')
    snap('signed2',box,left.locator('small'))
    fill("Tổng giờ cần làm","31")
    check("Đã kiểm tra căn cứ")
    snap('work',cards.nth(3),field('Tổng giờ cần làm'),field('Số đêm được phép'))
    assert 'Thiếu 3 đêm' in right.inner_text() and 'Đã rà' in left.inner_text() and 'Đã rà' not in right.inner_text()
    snap('reopen',box,right.locator('strong'),left.locator('small'))
    with p.expect_download() as dl:
        p.get_by_text("Xuất báo cáo",exact=True).click()
    report=dl.value.path().read_text(encoding="utf8")
    assert all(v in report for v in ["Sửa tên cầu","VT-07 • 0 đ","TC-03 • Thiếu 3 đêm","HỒ SƠ GIẢ LẬP"])
    (out/'report.txt').write_text(report,encoding='utf8')
    (out/'shots.json').write_text(json.dumps(shots,indent=2),encoding='utf8')
    print(len(shots), 'verified captures and report')
    browser.close()

