# Dựng lại video BidToSite

Bản 100 giây dùng dữ liệu giả lập và 22 ảnh chụp từ giao diện thực của [bản ứng dụng e3cff37](https://github.com/Little-Boy-z-BidToSite/bidtosite-app/tree/e3cff37ed103654b42e1779370df8ae8a43fb0d2). Cảnh cuối trích và dàn lại một phần báo cáo TXT do ứng dụng xuất. Đồng hồ, viền chỉ dẫn và phụ đề được thêm trong lúc dựng. Video không có âm thanh. Phụ đề Việt–Anh hiển thị trực tiếp trong MP4. Tệp SRT để biên tập.

Dùng Node.js 22, Python 3.11, Playwright Chromium, FFmpeg và ffprobe. Máy dựng dùng phông Segoe UI. Trong thư mục ứng dụng chạy `npm ci` rồi `npm run build && npm run preview -- --port 5173 --strictPort` tại 127.0.0.1:5173. Cần có `@napi-rs/canvas` phiên bản 0.1.100 trong thư mục ứng dụng. Bản dựng sử dụng hình cầu và logo của chính dự án.

Ví dụ dưới đây chạy từ thư mục gốc kho tài liệu với ứng dụng ở thư mục bên cạnh. Đặt tệp trung gian ngoài kho tài liệu.

```powershell
python -m pip install playwright
python -m playwright install chromium
python -X utf8 demo/capture.py ../demo-output
node demo/render.cjs ../bidtosite-app ../demo-output --preview
node demo/render.cjs ../bidtosite-app ../demo-output
ffmpeg -loglevel error -y -i ../demo-output/BidToSite-Demo-VI-EN.mp4 -map 0:v -an -c:v libx264 -preset medium -crf 20 -x264-params "zones=0,149,b=0.34/2850,2999,b=0.34" -pix_fmt yuv420p -g 150 -movflags +faststart ../demo-output/final.mp4
python demo/verify.py ../demo-output/final.mp4
```

Kiểm tra bản có sẵn bằng `python demo/verify.py`. Mã chụp chạy trong hồ sơ trình duyệt tạm, kiểm tra các kết quả tại giao diện và trong bản xuất. Khi đổi kịch bản, đối chiếu thời lượng trong SRT với các cảnh trong render.cjs. Thời lượng video và thời điểm chuyển cảnh do biên tập, không đo tốc độ của ứng dụng. Không có cuộc gọi SmartBot thật trong demo.
