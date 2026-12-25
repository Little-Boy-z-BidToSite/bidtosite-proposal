# Mục 3.2 • Phép thử mở rộng sau khi gộp hai kiểm tra

Kết quả cũ vẫn là [3/11 khi gộp 08 và 09](https://github.com/Little-Boy-z-BidToSite/bidtosite-proposal/blob/ed75905/COMPARISON.md). Đây là phiên bản sản phẩm mới. Giữ nguyên [12 việc ban đầu](PROTOCOL-32.md) và cả hai việc riêng của PCM. Chốt thêm hai nhu cầu dưới đây trước khi triển khai và chạy thử. Dù kiểm thử thất bại, vẫn giữ cả hai trong mẫu số. Mục [3.2 của BTC](https://vnptai.io/sovereign-intelligence-now) quy định ngưỡng 30%. Cách chọn việc và mẫu số do nhóm đề xuất.

## 13. Có thể điều cùng một máy cho hai gói không?

[Báo Chính phủ](https://baochinhphu.vn/co-duoc-ke-khai-thiet-bi-giong-nhau-cho-nhieu-goi-thau-102250124152529288.htm) ghi nhận trường hợp kế hoạch huy động cùng thiết bị ở nhiều gói xây lắp. Người điều phối cần mã máy, gói liên quan và khoảng ngày giao nhau để cân nhắc điều máy khác. Không tự kết luận vi phạm. Dùng lịch do đội nhập, tính cả hai đầu ngày, không so với gói đã chọn không tham gia hoặc gói mẫu trong kho thật.

Thử máy M01 ngày 10–15/01/2027 ở A, thay ngày bắt đầu ở B từ 16 sang 15, giữ ngày kết thúc 20. Mong đợi từ không trùng sang trùng ngày 15. Thử thêm khác mã, đảo thứ tự gói, thiếu dữ liệu và khoảng ngày ngược. Chỉ tính nếu tự so lịch giữa gói và chỉ ra mã máy, gói, ngày giao nhau. Danh sách gói hoặc cảnh báo chung chưa đủ.

## 14. Bảng chào giá có sai dòng dù tổng vẫn khớp không?

[Báo Đấu thầu](https://baodauthau.vn/loai-nha-thau-vi-20-ngan-dong-post12430.html) phản ánh tranh luận về lỗi số học. Tình huống sau là ví dụ tự tạo. Người lập giá cần biết dòng nào cần sửa, số tính lại và chênh lệch từng dòng. Không điều chỉnh giá hộ nhà thầu.

A01 có khối lượng 10 và đơn giá 120.000 đồng. B02 có khối lượng 5 và đơn giá 80.000 đồng. Giữ tổng 1.600.000 đồng. Đổi thành tiền từ 1.200.000 và 400.000 sang 1.220.000 và 380.000. Mong đợi hai cảnh báo +20.000 và −20.000 đồng. Kiểm tra thêm thiếu ô, số thập phân và mã trùng. Chỉ tính nếu tự nhân khối lượng với đơn giá và tìm đúng cả hai dòng từ dữ kiện gốc.

## Điều kiện ghi nhận

- Chỉ tính tính năng dùng được trong ứng dụng, có lưu trên máy, có kết quả khi tải lại và có trong báo cáo xuất. Kết quả không tự thay đổi đánh giá năng lực. Thử độc lập cả bốn kết hợp có/không xung đột và có/không lỗi tiền.
- Chạy lại PCM 0f7e329 và bidlint 6e1b959 trên dữ kiện gốc theo giao diện bộ so sánh. Chạy thêm đối chứng thuận lợi cho bidlint, cấp sẵn ngày giao hoặc thành tiền kỳ vọng để tách khả năng so số khỏi xử lý nghiệp vụ. Chỉ phát biểu về cấu hình đã thử. Không quy việc chưa biết thành khác biệt.
- Tính riêng từng cột và giao hai tập khác biệt. Khi gộp tên công trình với phiên bản tiêu chuẩn, trừ một ở cả tử và mẫu. Báo thêm trường hợp không công nhận tự đếm hợp đồng, và kịch bản bác thêm một việc. Không cộng điểm vì số dòng, số máy, số lần thử, giao diện hay xuất tệp.
