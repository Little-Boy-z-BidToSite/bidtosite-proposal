# Bằng chứng kiểm chứng được / Reproducible evidence

Phiên bản ứng dụng [445473a](https://github.com/Little-Boy-z-BidToSite/bidtosite-app/tree/445473a0458f59bba186d3b6473d91aa548f1c3c), ngày 25/12/2026. Không có hồ sơ khách hàng, khóa API hoặc kết quả VNPT thật trong phép thử.

## Kiểm tra khác biệt chức năng

Đơn vị so sánh là một nhiệm vụ có đầu ra kiểm tra được. Tám nhiệm vụ có trọng số bằng nhau. Mốc đối chiếu là [Open Tender Radar 948bb9d](https://github.com/jorgitobg/open-tender-radar/tree/948bb9d70589562b85d56042d2513a052c015fa0), một công cụ sàng lọc thông báo đấu thầu mở. README, mục Scope và Reports mô tả rõ giới hạn phân tích hồ sơ. Đây là đối chiếu chức năng theo tài liệu, không phải benchmark trực tiếp trên hai máy.

| Tác vụ / Task | Mốc đối chiếu / Reference | BidToSite |
|---|---|---|
| Dùng hồ sơ doanh nghiệp / Company profile | Có | Kho năng lực |
| Sàng lọc trên máy / Offline screening | Có | Quy tắc tại trình duyệt |
| Giải thích theo tiêu chí / Explain decisions | Có | Yêu cầu, thực tế, nguồn |
| Xuất báo cáo / Export | Có | Tệp TXT có ghi chú |
| Tính ngưỡng từ nội dung HSMT / Read financial thresholds | Ngoài phạm vi phân tích thông báo | Thay 62 bằng 59 tỷ, còn một hợp đồng đủ ngưỡng 60 tỷ, chuyển sang xem xét liên danh |
| So thông tin dự án giữa hồ sơ / Cross-document identity | Ngoài phạm vi | Sai tên và địa điểm trang 2, sai cấp trang 4 |
| Đối chiếu phiên bản TCVN / Standards version | Ngoài phạm vi | Cảnh báo phiên bản 1995 ở trang 4, kiểm tra [VSQI](https://tieuchuan.vsqi.gov.vn/tieuchuan/view?sohieu=TCVN+2737%3A1995) |
| Ghép BOQ với BPTC / Map bill items to methods | Ngoài phạm vi | Hai mục có mô tả, một mục phải mở BOQ trang 1 |

4/8 = 50% **trong danh mục này so với công cụ sàng lọc đã nêu**. Bỏ tác vụ ngưỡng tài chính vì cùng chủ đề với bộ lọc giá trị thông báo, còn 3/7 ≈ 43%. Cách chọn mẫu số ảnh hưởng kết quả. Không ngoại suy ra toàn thị trường.

[VDT Tools DT-047](https://viendaotaocanbo.edu.vn/cong-cu/dau-thau/ai-kiem-tra-hsdt/) hỗ trợ ma trận đối chiếu, ngưỡng cùng đơn vị, kiểm chứng nguyên văn, đồng ý gửi AI và xuất báo cáo. Theo trang này, chế độ cục bộ chạy trên máy chủ của Viện, có bước đưa tệp lên. BidToSite đọc văn bản trong trình duyệt. [AutogenAI Extract](https://autogenai.com/uk/product-qualify-and-extract/) hỗ trợ bóc tách yêu cầu và quyết định tham gia. Không chấm tính năng vắng mặt chỉ vì trang giới thiệu chưa mô tả. Để đối chiếu tiếp, dùng cùng gói mẫu, kiểm tên sai trang 2, TCVN cũ và khe co giãn dưới sự đồng ý của chủ dữ liệu.

## Truy xuất / Passage retrieval

Dữ liệu gốc gồm [12 bộ ba](https://github.com/Little-Boy-z-BidToSite/bidtosite-app/blob/445473a0458f59bba186d3b6473d91aa548f1c3c/tests/retrieval.test.ts) gồm tên công tác, đoạn nhiễu và câu đích do nhóm đặt trước. Mỗi đoạn là một trang văn bản mô phỏng. Dùng chung [mô hình](https://github.com/Little-Boy-z-BidToSite/bidtosite-app/blob/445473a0458f59bba186d3b6473d91aa548f1c3c/src/evidence.ts) cho mọi lần chạy. Từ điển có chứa một số tên thay thế đã biết. Kết quả trên tập phát triển, không phải kiểm định độc lập.

| Chế độ | Khớp tên đầu tiên | Từ có trọng số và tên khác, hạng 1 | Thêm Naive Bayes, hạng 1 | Thêm Naive Bayes, trong 3 hạng đầu |
|---|---:|---:|---:|---:|
| Hai đoạn riêng mỗi truy vấn | 1/12 | 2/12 | 10/12 | 11/12 |
| Gộp 24 đoạn | 1/12 | 2/12 | 10/12 | 10/12 |
| Đảo thứ tự 24 đoạn | 1/12 | 2/12 | 10/12 | 10/12 |

Không cộng gộp ba dòng vì chúng dùng chung 12 nhãn. Khi gộp, hai câu đích về nạo vét kênh và đóng cọc tre nằm ngoài ba kết quả đầu. SmartBot chỉ nhận danh sách ngắn nên không thể phục hồi bằng chứng đã mất. Cần đo độ phủ trước khi tối ưu mô hình đọc.

**Thử khi thiếu bằng chứng.** Bỏ riêng câu đích của từng truy vấn, giữ 23 đoạn còn lại. Cả 12 truy vấn vẫn trả về ít nhất một ứng viên. Đây là hành vi tìm kiếm, không phải 12 kết luận sai. Trong vòng 2 phải kiểm tra SmartBot có từ chối khi thiếu bằng chứng. Không cho phép tự đóng cảnh báo.

**English.** The four document checks above distinguish BidToSite from a notice-only tool on four of eight equally weighted tasks. This is a comparison of declared scope, not a claim of market-wide uniqueness. On a shared pool of 24 synthetic passages, adding the local classifier to weighted terms and aliases moved first-place matches from 2 to 10 of 12. Reversing the pool left that count unchanged. Removing the intended answer still produced suggestions for all 12 queries. A returned passage cannot establish compliance. These tests reuse development data and do not evaluate live VNPT services.

## Run locally

Use Node.js 22.16 and npm. Place the two repositories side by side. In a clean checkout of the app at the pinned version, run

~~~sh
npm ci
npm test -- --disableConsoleIntercept
node ../bidtosite-proposal/probe.mjs .
~~~

The [probe](probe.mjs) reads the app's fixed test inputs with the TypeScript parser. It checks four document capabilities, validates the source page behind each returned passage and prints the rank of the intended answer. No credentials required.

