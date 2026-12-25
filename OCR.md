# Số biến mất trên trang vẫn có chữ

[HSMT sửa chữa trụ sở, nguồn Cục Thông tin khoa học và công nghệ quốc gia](https://vista.gov.vn/vn-uploads/dau-thau/2023_08/e-hsmt-xay-lap.pdf) có 115 trang PDF. Mã SHA-256 của tệp là `85185df5583c4cba39d3dae7abffd0658632b41aec7d699517b822a145a3e306`. Giữ tệp ở máy. Chỉ công bố sự kiện, phương pháp và số đếm.

## Chốt trước phép so PDF.js và OCR

Đã xem lớp chữ bằng PyMuPDF và ảnh hiển thị. Hai trang được chọn vì thấy mất số trong lớp chữ, có cả số đọc được để đối chứng. Đây là kiểm tra chẩn đoán có chọn lọc. Một người đọc ảnh để lập mốc, chưa có người thứ hai gắn nhãn. Số trang theo trình xem PDF.

| Trang | Vị trí | Giá trị mong đợi |
|---|---|---:|
| 27 | 8, phí nộp | 330.000 |
| 27 | 17.1, hiệu lực hồ sơ | 90 |
| 27 | 18.2, tiền bảo đảm | 50.000.000 |
| 27 | 18.2, thời hạn bảo đảm | 120 |
| 27 | 27.3, trần thầu phụ | 20 |
| 30 | 3.2, doanh thu bình quân tối thiểu | 5.603.078.000 |

Giữ nguyên [ứng dụng 6831864](https://github.com/Little-Boy-z-BidToSite/bidtosite-app/tree/6831864), kiểm lớp chữ từ readDoc. So với RapidOCR mặc định, ảnh toàn trang ở 200 dpi, không cắt biết trước vị trí. Chỉ ghi có hay không chuỗi số ở đúng trang, cho phép thay dấu phân nhóm ba chữ số bằng dấu chấm, phẩy, khoảng trắng hoặc bỏ dấu. Không khớp một phần số dài hơn. Không đánh đồng có chuỗi với nhận diện đúng điều khoản, ký hiệu so sánh hoặc đơn vị. Không sửa ngưỡng sau khi chạy.

Nếu thiếu hoặc bất đồng, chuyển kiểm tra tay. Chỉ đề xuất thử [VNPT SmartReader](https://vnptai.io/smartreader/vi/engine-specs) trên cùng trang khi có quyền. Không có dữ liệu thực thi VNPT trong phép thử.

## Kết quả trên cùng hai trang

[Quy ước trước khi chạy](https://github.com/Little-Boy-z-BidToSite/bidtosite-proposal/blob/2e6fb72/OCR.md) và [kết quả](ocr37.json). PDF.js qua ứng dụng tìm được 6/6 chuỗi. RapidOCR ở 200 dpi cũng tìm được 6/6. Không có lợi ích tăng thêm về độ phủ số trên hai trang có lớp chữ khi dùng OCR thay cho bộ đọc của ứng dụng.

Ba kiểm tra bổ sung sau phép so chính, tách riêng trong tệp kết quả.

- PyMuPDF get_text mặc định chỉ tìm thấy 90 và 20, tức 2/6. Kết quả khác biệt tùy công cụ đọc. Hai trang này được chọn theo lỗi của PyMuPDF, không đại diện cho toàn bộ PDF.
- Trên trang 30, bộ đánh giá của BidToSite tạo hai dòng doanh thu, cả hai đều báo cần kiểm tra. Số tiền có trong văn bản nhưng chưa gắn được với điều kiện. Không tự kết luận đạt. Cần người duyệt xác nhận hàng, năm, đơn vị và số tiền trước khi tính.
- Chỉ giữ ảnh của hai trang ở cùng độ phân giải trong một PDF mới. Ứng dụng từ chối vì thiếu lớp chữ. Sáu chuỗi RapidOCR tìm được ở phép thử chính cũng dùng ảnh 200 dpi. Bản quét do nhóm tạo từ PDF gốc, không có nhiễu của máy quét vật lý.

Với dữ liệu thật, không gửi mặc định. Khi được phép, thử SmartReader trên cùng ảnh, đối chiếu số, dấu so sánh, đơn vị, số năm và vị trí ô với nhãn của hai người. Chấp nhận tự điền khi tất cả trường khớp và kỹ sư xác nhận. Hủy tự điền khi có bất đồng. Chưa có kết quả SmartReader. OCR chưa được tích hợp vào ứng dụng.

Chạy ứng dụng ở 127.0.0.1 cổng 5173 với npm run dev. Dùng Playwright Chromium, PyMuPDF 1.27.2.2, rapidocr-onnxruntime 1.4.4, onnxruntime 1.26.0 và numpy 2.4.6. Chạy [mã](ocr37.py) bằng lệnh dưới đây. Trình duyệt chặn yêu cầu ngoài máy. Không gửi tệp hay lưu lại ảnh trang.

```sh
python ocr37.py e-hsmt-xay-lap.pdf
```
