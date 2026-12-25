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
