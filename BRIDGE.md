# Thử bảng giá công khai và phương pháp đối chứng

Nguồn [WSDOT, I-90 Vantage Bridge, XE3453](https://wsdot.wa.gov/sites/default/files/2023-11/Contracts-bidtabulation-23Y005.pdf). Mở thầu 15/11/2023. Chỉ đăng mã xử lý và kết quả tổng hợp. Đây là bảng tổng hợp sau mở thầu của sáu bên dự thầu, không phải sáu hồ sơ kỹ thuật đầy đủ. Không đánh giá nhà thầu hoặc suy luận lý do xét thầu. SHA-256 của PDF là `28b1e4b99662bad0cd7fa5c69e22559bb892cd18ea2ddf8684c01c6212b46301`.

## Chốt trước khi đối chiếu

Đã xem cấu trúc và tọa độ ví dụ ở trang 1 và 12. Dùng toàn bộ 22 trang, 108 mã mỗi nhà thầu. Loại dòng không in khối lượng, đơn giá hoặc thành tiền. Không dùng cột dự toán của chủ đầu tư. Đối chiếu tổng tất cả thành tiền gồm cả dòng trọn gói với sáu tổng công bố để kiểm tra nhập liệu, công bố sai khác. Nếu không khớp, kiểm lại căn chỉnh cột trước khi tính.

1. Dùng [priceCheck của ứng dụng 6831864](https://github.com/Little-Boy-z-BidToSite/bidtosite-app/tree/6831864). Chuẩn hóa giá theo đơn vị 1/10.000 USD, giữ nguyên khối lượng. Đơn vị chỉ dùng làm số nguyên cho phép nhân, không quy đổi tỷ giá hay dùng nhãn đồng của giao diện. Kiểm đối chứng bằng Decimal làm tròn nửa lên đến cent. Tách riêng sai lệch do làm tròn, không gán chúng cho lỗi nhà thầu.
2. Trên các dòng khớp chính xác, ghép hai dòng liên tiếp theo thứ tự mã trong từng nhà thầu. Tăng dòng thứ nhất và giảm dòng thứ hai đúng 1 cent, giữ tổng. Dòng lẻ giữ nguyên. So kiểm tổng, hàm ứng dụng và phép nhân từng dòng tương đương công thức bảng tính. Đếm riêng lỗi cài có chủ ý, cảnh báo trên bản gốc và dòng cần xem lại. Không dùng lỗi cài làm tần suất ngoài đời.
3. Đo thời gian máy cho sáu bảng đã chuẩn hóa trong một lần chạy. Làm nóng 10 lần, báo trung vị và phân vị 95 của 100 lần, không cộng thời gian tải, nhập, xác nhận, xuất. Không quy đổi ra giờ công tiết kiệm. Phép đo đi kèm số bước nhập liệu chưa tự động hóa.
4. Không cộng tính năng mới vào tử số khác biệt. Nếu công thức bảng tính cũng tìm được lỗi, coi kiểm giá là việc chung trong một kịch bản thận trọng hơn.

