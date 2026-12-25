# Thử bảng giá công khai và phương pháp đối chứng

Nguồn [WSDOT, I-90 Vantage Bridge, XE3453](https://wsdot.wa.gov/sites/default/files/2023-11/Contracts-bidtabulation-23Y005.pdf). Mở thầu 15/11/2023. Chỉ đăng mã xử lý và kết quả tổng hợp. Đây là bảng tổng hợp sau mở thầu của sáu bên dự thầu, không phải sáu hồ sơ kỹ thuật đầy đủ. Không đánh giá nhà thầu hoặc suy luận lý do xét thầu. SHA-256 của PDF là `28b1e4b99662bad0cd7fa5c69e22559bb892cd18ea2ddf8684c01c6212b46301`.

## Chốt trước khi đối chiếu

Đã xem cấu trúc và tọa độ ví dụ ở trang 1 và 12. Dùng toàn bộ 22 trang, 108 mã mỗi nhà thầu. Loại dòng không in khối lượng, đơn giá hoặc thành tiền. Không dùng cột dự toán của chủ đầu tư. Đối chiếu tổng tất cả thành tiền gồm cả dòng trọn gói với sáu tổng công bố để kiểm tra nhập liệu, công bố sai khác. Nếu không khớp, kiểm lại căn chỉnh cột trước khi tính.

1. Dùng [priceCheck của ứng dụng 6831864](https://github.com/Little-Boy-z-BidToSite/bidtosite-app/tree/6831864). Chuẩn hóa giá theo đơn vị 1/10.000 USD, giữ nguyên khối lượng. Đơn vị chỉ dùng làm số nguyên cho phép nhân, không quy đổi tỷ giá hay dùng nhãn đồng của giao diện. Kiểm đối chứng bằng Decimal làm tròn nửa lên đến cent. Tách riêng sai lệch do làm tròn, không gán chúng cho lỗi nhà thầu.
2. Trên các dòng khớp chính xác, ghép hai dòng liên tiếp theo thứ tự mã trong từng nhà thầu. Tăng dòng thứ nhất và giảm dòng thứ hai đúng 1 cent, giữ tổng. Dòng lẻ giữ nguyên. So kiểm tổng, hàm ứng dụng và phép nhân từng dòng tương đương công thức bảng tính. Đếm riêng lỗi cài có chủ ý, cảnh báo trên bản gốc và dòng cần xem lại. Không dùng lỗi cài làm tần suất ngoài đời.
3. Đo thời gian máy cho sáu bảng đã chuẩn hóa trong một lần chạy. Làm nóng 10 lần, báo trung vị và phân vị 95 của 100 lần, không cộng thời gian tải, nhập, xác nhận, xuất. Không quy đổi ra giờ công tiết kiệm. Phép đo đi kèm số bước nhập liệu chưa tự động hóa.
4. Không cộng tính năng mới vào tử số khác biệt. Nếu công thức bảng tính cũng tìm được lỗi, coi kiểm giá là việc chung trong một kịch bản thận trọng hơn.


## Kết quả trên hợp đồng XE3453

[Chốt cách thử trước khi chạy](https://github.com/Little-Boy-z-BidToSite/bidtosite-proposal/tree/ba11b5a) và [số đếm theo sáu cột nhà thầu](bridge38.json).

- Trong 648 dòng, 390 có đủ ba số để nhân. 258 dòng còn lại không thuộc phép thử nhân, vẫn tính trong đối chiếu tổng.
- Có 385 dòng khớp chính xác. Bản gốc có 5 cảnh báo trên các dòng 43, 46, 50, 52, 53 của cột nhà thầu thứ tư. Cả năm khớp sau khi làm tròn từng dòng đến cent. Ở độ chính xác in ra, không có bằng chứng lỗi giá trên 390 dòng.
- Trong 385 dòng khớp tuyệt đối, ghép được 190 cặp. Đổi bù ±1 cent cho mỗi cặp. 5 dòng lẻ giữ nguyên. Kiểm tổng phát hiện 0 cặp. Hàm của ứng dụng phát hiện 380/380 dòng thay đổi, công thức chuẩn từng dòng cũng đạt 380/380. Đây là phép kiểm tra có chủ ý trên số liệu thật, không phải 380 lỗi của doanh nghiệp.
- Khi cộng các số in, 5/6 bảng khớp tổng. Cột thứ tư lệch +0,02 USD. Kiểm tra bổ sung cho thấy nếu giữ tích chưa làm tròn và chỉ làm tròn tổng cuối thì cả 6/6 khớp. Khi đọc dữ liệu đã phải tính cả các điều chỉnh âm một USD và kiểm lại vị trí các cột. Không suy ra quy định làm tròn từ một bảng.
- Trên máy thử, Node 22.16.0, riêng hàm kiểm tra 390 dòng của sáu bảng có trung vị 1,10 ms và P95 1,83 ms. Tệp đầu vào đã được chuẩn hóa ngoài ứng dụng. Muốn dùng thực tế vẫn cần đọc PDF, chuẩn hóa, xác nhận kỳ và đơn vị, xử lý khác biệt rồi xuất. Không dùng số này làm thời gian hoàn thành hồ sơ.

Dùng [mã Python](bridge38.py), PyMuPDF 1.27.2.2 và [mã Node](bridge38.mjs). Chạy npm ci trong bản ứng dụng 6831864. Tải PDF gốc từ WSDOT vào máy. Không gửi dữ liệu ra ngoài.

```sh
python bridge38.py APP_6831864 Contracts-bidtabulation-23Y005.pdf
```
