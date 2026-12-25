# Kiểm tra việc người dùng phải làm sau khi tìm được đoạn

## Quy ước trước khi chạy

Giữ nguyên [15 việc và bảy đầu ra](ROBUSTNESS.md), không thêm tác vụ. Chạy lại cùng lô trên [ứng dụng 6831864](https://github.com/Little-Boy-z-BidToSite/bidtosite-app/tree/6831864). Đối chứng bổ sung [Tender Radar](https://github.com/praneshnikhar/tender-radar/tree/3ca3328f7204279439117fd978314bcde27f07d9) ở chế độ cục bộ không LLM, bộ khớp build_evidence, HashTfidfEmbedder + BM25. Đọc mã trước khi thử cho thấy chế độ đó được thiết kế để trả trích đoạn hoặc yêu cầu kiểm tra tay. Không dùng phép thử này để chứng minh sản phẩm đầy đủ không thể làm một việc.

Với mỗi yêu cầu, cấp đúng đoạn tương ứng, không có nhiễu. Chạy nguyên văn và bản bỏ dấu. Thay từng dữ kiện riêng. Ghi mã kết quả và có dẫn đúng đoạn đầu vào hay không, không coi trích dẫn chỉ để duyệt là một phán quyết sai. Để kiểm tra với chính các phép toán còn lại, gắn nhãn trường vào dữ kiện gốc, không thêm kết quả tính sẵn vào đầu vào của bộ khớp. Tên và phiên bản vẫn tính một việc. So thêm với quy tắc chuyên biệt dùng dữ kiện đã chuẩn hóa trong Python. Không tính phần trăm vượt trội so với quy tắc, bảng tính, Tender Radar toàn bộ hay toàn thị trường.

Chạy tất cả kịch bản sau và giữ cả trường hợp dưới 30%. Bỏ kiểm giá vì công thức từng dòng cũng giải được. Xem thêm trường hợp bỏ đếm hợp đồng, gộp hai kiểm tra lịch, hoặc tăng mẫu số do đối thủ có thêm tác vụ. Không xem các tổ hợp là quan sát độc lập. Ngưỡng [BTC](https://vnptai.io/sovereign-intelligence-now) dùng cho tính năng cốt lõi, không phải điểm độ chính xác.
