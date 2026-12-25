# Kiểm tra việc người dùng phải làm sau khi tìm được đoạn

## Quy ước trước khi chạy

Giữ nguyên [15 việc và bảy đầu ra](ROBUSTNESS.md), không thêm tác vụ. Chạy lại cùng lô trên [ứng dụng 6831864](https://github.com/Little-Boy-z-BidToSite/bidtosite-app/tree/6831864). Đối chứng bổ sung [Tender Radar](https://github.com/praneshnikhar/tender-radar/tree/3ca3328f7204279439117fd978314bcde27f07d9) ở chế độ cục bộ không LLM, bộ khớp build_evidence, HashTfidfEmbedder + BM25. Đọc mã trước khi thử cho thấy chế độ đó được thiết kế để trả trích đoạn hoặc yêu cầu kiểm tra tay. Không dùng phép thử này để chứng minh sản phẩm đầy đủ không thể làm một việc.

Với mỗi yêu cầu, cấp đúng đoạn tương ứng, không có nhiễu. Chạy nguyên văn và bản bỏ dấu. Thay từng dữ kiện riêng. Ghi mã kết quả và có dẫn đúng đoạn đầu vào hay không, không coi trích dẫn chỉ để duyệt là một phán quyết sai. Để kiểm tra với chính các phép toán còn lại, gắn nhãn trường vào dữ kiện gốc, không thêm kết quả tính sẵn vào đầu vào của bộ khớp. Tên và phiên bản vẫn tính một việc. So thêm với quy tắc chuyên biệt dùng dữ kiện đã chuẩn hóa trong Python. Không tính phần trăm vượt trội so với quy tắc, bảng tính, Tender Radar toàn bộ hay toàn thị trường.

Chạy tất cả kịch bản sau và giữ cả trường hợp dưới 30%. Bỏ kiểm giá vì công thức từng dòng cũng giải được. Xem thêm trường hợp bỏ đếm hợp đồng, gộp hai kiểm tra lịch, hoặc tăng mẫu số do đối thủ có thêm tác vụ. Không xem các tổ hợp là quan sát độc lập. Ngưỡng [BTC](https://vnptai.io/sovereign-intelligence-now) dùng cho tính năng cốt lõi, không phải điểm độ chính xác.

## Kết quả

[Khóa phạm vi](https://github.com/Little-Boy-z-BidToSite/bidtosite-proposal/tree/b2472dd). [Bảng chi tiết cả 16 lượt](decisions38.json) gồm tám cặp thay đổi cho bảy việc do tên và tiêu chuẩn gộp chung. Không có hồ sơ khách hàng trong bộ này.

| Việc | Đầu ra cũ → mới của BidToSite | Kết quả đối chiếu |
|---|---|---|
| 07 | Hai → một hợp đồng đủ giá trị | Đếm trực tiếp cùng kết quả |
| 08+09 | Không lệch → lệch tên, không cũ → cũ | So văn bản và số phiên bản khớp |
| 10 | Giữ → bỏ đoạn đã hủy | Quy tắc phủ định khớp |
| 13 | Không giao → giao lịch | Phép giao hai khoảng ngày khớp |
| 14 | Không lệch → hai dòng lệch | Công thức giá khớp |
| 15 | Đủ → thiếu hai ngày | Duyệt từng ngày khớp |
| 16 | XL-01 → GT-02 và XD-03 | Liệt kê mọi tập con khớp |

Tender Radar trích được đoạn ở 16/16 lượt, cả khi giữ dấu và khi bỏ dấu, đều trả partial. Đó là kết quả hợp lệ của chế độ hỗ trợ tìm đoạn. Mỗi lượt đã cấp sẵn đúng một đoạn. Không suy ra khả năng tìm trong hàng trăm trang, độ đúng của phần LLM hoặc kết quả toàn hệ thống. Mã chuyên biệt tự viết cho bảy việc cũng giải được 16/16. Lợi ích của BidToSite nằm ở có sẵn các phép kiểm trong quy trình, không phải độc quyền thuật toán.

| Giả định trên danh sách so PCM và bidlint | Tỷ lệ |
|---|---:|
| Gộp tên và phiên bản | 7/15 = 46,67% |
| Coi kiểm giá là chung vì bảng tính làm được | 6/15 = 40% |
| Coi thêm đếm hợp đồng là chung | 5/15 = 33,33% |
| Như trên, gộp lịch máy và hiệu lực thư vào một việc, giảm cả hai vế | 4/14 = 28,57% |
| Giữ năm việc, thêm hai việc chung vào mẫu số | 5/17 = 29,41% |

Không chuyển tỷ lệ từ hai bộ xử lý ban đầu sang sản phẩm thứ ba. Khi người dùng có sẵn công thức cho cả bảy, cần đo công nhập lại và kiểm chứng nguồn. Chưa đo chi phí thiết lập hay giờ công tiết kiệm.

## Chạy lại

Dùng phiên bản ứng dụng 6831864 với npm ci và các phụ thuộc của Tender Radar theo [phép thử truy xuất](EXPERIMENT.md). Chạy từ thư mục chứa tài liệu. Tham số cuối của lệnh Node chỉ chọn phiên bản đã khóa, không đổi dữ liệu thử.

```sh
node pairs32.mjs APP_6831864 pairs.json all.json plan.json prep.json replay38
python -X utf8 decisions38.py RADAR_3ca3328 pairs.json plan.json prep.json
```
