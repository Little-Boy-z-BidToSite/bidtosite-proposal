# Mục 3.2 • Quy tắc so sánh trước lượt chạy mở rộng

[Thể lệ Track 1, vòng 1](https://vnptai.io/sovereign-intelligence-now) đặt ngưỡng khác biệt từ 30% tính năng cốt lõi khi đã có sản phẩm tương tự. Công thức dưới đây do nhóm đề xuất. Chốt sau khi đã xem mã và kết quả cũ, trước khi chạy bộ so sánh mới. Đây là kiểm tra có chủ đích của tác giả, chưa phải đánh giá mù.

## Đơn vị và mẫu số

Một việc của người dùng tính một lần. Không tách theo tên gọi, loại lỗi cùng trường, số tệp, số trang, ngôn ngữ, thuật toán hay số ví dụ. Giữ nguyên thứ tự mười tác vụ của [bảng cũ](https://github.com/Little-Boy-z-BidToSite/bidtosite-proposal/blob/cbe7b1c/PUBLIC.md#3-cách-đếm-khác-biệt-so-với-pcm). Thêm hai đầu việc đã có trong [bản ứng dụng 17ce48b](https://github.com/Little-Boy-z-BidToSite/bidtosite-app/tree/17ce48b300d4905f47b178d7169b618916897eef) trước lượt so sánh này. Một việc xảy ra trước khi so khớp và một việc sau khi kỹ sư đã xử lý. Không thêm tác vụ sau khi thấy kết quả.

| Mã | Người dùng cần làm gì? | Khi nào mới được tính khác? |
|---|---|---|
| 01 | Tìm bằng chứng liên quan | Không lấy điểm nếu đối chứng có ghép đoạn hoặc tham số |
| 02 | Xem lựa chọn thay thế | Không lấy điểm kể cả khi chưa rõ |
| 03 | Xem kết quả tổng hợp | Không lấy điểm nếu có tổng hợp |
| 04 | Xuất báo cáo | Không phân biệt định dạng |
| 05 | Phân nhóm bắt buộc và mong muốn | Ghi nhận cho PCM, BidToSite chưa có |
| 06 | Tổng hợp theo tập hồ sơ | Ghi nhận cho PCM, BidToSite chưa có |
| 07 | Từ danh sách hợp đồng, tính có đủ số hợp đồng đạt giá trị sàn không | Đổi một giá trị để mất hợp đồng thứ hai, giữ nguyên giá trị lớn nhất. Đối chứng phải nhận được các giá trị gốc. Thử thêm trường hợp tính sẵn để nhận diện khả năng so ngưỡng chung |
| 08 | Ngăn chép nhầm công trình | Một định danh đổi, cảnh báo phải phân biệt hai trạng thái và chỉ đúng nơi cần sửa |
| 09 | Tra tình trạng mã tiêu chuẩn | Đổi năm, danh mục giữ nguyên. Phải chỉ được bản thay thế, không chỉ phát hiện hai số khác nhau |
| 10 | Kiểm tra công tác còn biện pháp áp dụng | Giữ nguyên tên và thao tác, thay hiệu lực. Chỉ tính khi chuyển việc đã hủy về duyệt mà giữ việc đang áp dụng |
| 11 | Nạp trực tiếp PDF và giữ vị trí nguồn | Chỉ tính nếu đối chứng xác nhận không đọc PDF, có thử nhập tệp và ứng dụng giữ đúng trang |
| 12 | Lưu cách xử lý rồi yêu cầu rà lại khi thay tài liệu | Kiểm tra sau tải lại, xuất ghi chú và thay tệp. Chỉ tính khi có bằng chứng đối chứng không có vòng xử lý này. Có quản lý phiên bản hoặc chưa rõ thì nhường điểm |

Tử số D chỉ gồm việc BidToSite thực hiện và đầu ra nghiệp vụ khác đã xác nhận theo từng đối chứng. Việc chưa kiểm chứng nhận 0. Không cộng khác biệt giữa các đối thủ. Báo cáo D/10 cho mười việc của BidToSite (01–04, 07–12), D/12 cho toàn bảng kể cả hai việc riêng của PCM. Kiểm tra thêm khi gộp 08 và 09, khi coi 07 chỉ là so số và khi thêm hai tác vụ chung vào bảng 12. Không xem 12 là hợp của mọi tính năng trên thị trường.

## Chọn đối chứng

- [Proposal Compliance Matrix](https://github.com/RichieGarafola/proposal-compliance-matrix/tree/0f7e329e7d858f84f5c1414dac494f7e3deda209) cùng mục tiêu kiểm tra độ phủ trước nộp. Giữ cấu hình mặc định và cung cấp tóm tắt theo yêu cầu.
- [bidlint 1.2.1](https://github.com/yigitcan-ozturk/bidlint/tree/6e1b9592c0020283e356f1ae787ecd83343ba714) kiểm tuân thủ hồ sơ kỹ thuật. Thử trực tiếp bộ so sánh có cấu trúc, cấp sẵn đúng tên tham số. Cho điểm trùng đối với PDF, quy trình bản sửa và phép so số đơn giản. Kiểm tra thêm nếu đã có sẵn số lượng đạt chuẩn.
- [Tender Radar](https://github.com/praneshnikhar/tender-radar), [BidSense](https://github.com/Qubit1010/bid-engine), [Dleex](https://dleex.com/vi/services/construction-tender-check), [VDT Tools](https://viendaotaocanbo.edu.vn/cong-cu/dau-thau/ai-kiem-tra-hsdt/), [ThauSo](https://thauso.vn/) và [AutogenAI](https://autogenai.com/uk/product-qualify-and-extract/) dùng để phản biện các tuyên bố về thị trường. Không coi tài liệu im lặng là bằng chứng thiếu tính năng.

Mỗi bộ so khớp nhận dữ kiện ở định dạng gốc nó hỗ trợ. Chỉ so đầu ra trong cấu hình nêu rõ. Không so tốc độ, độ chính xác chung, chất lượng triển khai tại khách hàng hay khả năng viết thêm quy tắc. Không tính SmartBot, OCR dự kiến và các tính năng chưa chạy.
