# Mốc đối chứng ban đầu • 12 việc

Xem [bản hiện hành sau khi gộp hai cảnh báo](MERGED.md) để tính cả lịch máy và bảng giá. Phần dưới dùng ứng dụng 17ce48b.

**Bốn trong mười việc của BidToSite tạo đầu ra khác cả hai bộ đối chứng trong lần thử này.** So riêng với PCM có thêm hai khác biệt về nhập tệp và duyệt lại. Dùng mẫu số mở rộng gồm cả hai việc riêng của PCM, kết quả lần lượt là **4/12 với bidlint (33,3%)** và **6/12 với PCM (50%)**. Không cộng điểm của hai công cụ. Đây là tỷ lệ tác vụ trong phạm vi thử, không phải tỷ lệ chính xác, tỷ lệ thắng thầu hay tỷ lệ khác biệt với mọi sản phẩm.

[BTC](https://vnptai.io/sovereign-intelligence-now) quy định ngưỡng 30% ở tiêu chí 3.2. Nhóm chọn cách tính, [chốt quy tắc tại 969395b](https://github.com/Little-Boy-z-BidToSite/bidtosite-proposal/blob/969395b/PROTOCOL-32.md) rồi [công bố đầu ra tại 9311367](https://github.com/Little-Boy-z-BidToSite/bidtosite-proposal/blob/9311367/results32.json). Ứng dụng [17ce48b](https://github.com/Little-Boy-z-BidToSite/bidtosite-app/tree/17ce48b300d4905f47b178d7169b618916897eef) có trước cả hai mốc. Nhóm biết mã và các phép thử cũ khi thiết kế, chưa có đánh giá độc lập.

## 1. Tính trên cùng một bảng

D là số việc BidToSite đã làm, có bằng chứng cho thấy đầu ra khác về nghiệp vụ trong cấu hình đối chứng. Mỗi cột ghi 1 nếu tính vào D. Ghi 0 cho phần trùng, phần chỉ đối thủ có và phần chưa đủ bằng chứng. F01–F10 giữ đúng thứ tự [bảng trước](PUBLIC.md#3-cách-đếm-khác-biệt-so-với-pcm). F11 và F12 là hai thao tác độc lập ở đầu và cuối quy trình, đã có trong [kiểm thử giao diện cũ](https://github.com/Little-Boy-z-BidToSite/bidtosite-app/blob/17ce48b300d4905f47b178d7169b618916897eef/tests/browser.py).

| Việc người dùng làm | So với PCM | So với bidlint | Căn cứ |
|---|---:|---:|---|
| 01 Tìm bằng chứng | 0 | 0 | Có ghép đoạn hoặc thông số |
| 02 Xem lựa chọn khác | 0 | 0 | PCM có, không đòi điểm khi chưa chắc về bidlint |
| 03 Tổng hợp kết quả | 0 | 0 | Có báo cáo tổng hợp |
| 04 Xuất báo cáo | 0 | 0 | Không phân biệt định dạng |
| 05 Tách bắt buộc và mong muốn | 0 | 0 | Ghi nhận cho PCM, ngoài mười việc của BidToSite |
| 06 Tổng hợp theo tập hồ sơ | 0 | 0 | Ghi nhận cho PCM, ngoài mười việc của BidToSite |
| 07 Đếm số hợp đồng đạt sàn từ các giá trị gốc | 1 | 1 | Đếm cả danh sách, xem đối chứng tính sẵn dưới đây |
| 08 Đối chiếu định danh công trình | 1 | 1 | Cảnh báo mới kèm hai trang |
| 09 Tra bản thay thế của tiêu chuẩn | 1 | 1 | Từ mã cũ đến bản thay thế khi yêu cầu không cho sẵn năm |
| 10 Phân biệt mô tả đang dùng và đã hủy | 1 | 1 | Chuyển từ có bằng chứng sang cần kiểm tra dù vẫn khớp tên |
| 11 Nhập PDF có chữ, giữ vị trí nguồn | 1 | 0 | PCM yêu cầu CSV. bidlint hỗ trợ PDF |
| 12 Lưu xử lý, buộc duyệt lại khi đổi tài liệu | 1 | 0 | PCM xuất ma trận tĩnh. bidlint có luồng bản sửa riêng, không tính khác |
| **D** | **6** | **4** | **Giao của hai tập là 07–10** |

## 2. Một hồ sơ gốc, mỗi lượt chỉ đổi một dữ kiện

Dùng gói cầu An Phú giả lập. [Mã tạo cặp](pairs32.mjs) kiểm tra đầu ra từ [assess và audit](https://github.com/Little-Boy-z-BidToSite/bidtosite-app/blob/17ce48b300d4905f47b178d7169b618916897eef/src/engine.ts). [Mã đối chứng](compare32.py) yêu cầu chỉ một dòng bằng chứng thay đổi, chạy [PCM 0f7e329](https://github.com/RichieGarafola/proposal-compliance-matrix/blob/0f7e329e7d858f84f5c1414dac494f7e3deda209/src/matcher.py) và [bidlint 1.2.1](https://github.com/yigitcan-ozturk/bidlint/blob/6e1b9592c0020283e356f1ae787ecd83343ba714/src/bidlint/compare.py) nguyên bản. PCM nhận bốn tóm tắt tiếng Việt với từ dừng tiếng Anh. bidlint được cấp đúng khóa tham số và giá trị số, bỏ qua rủi ro tách sai. BidToSite có hồ sơ năng lực cấu trúc, tên chuẩn, danh mục ba mã TCVN và nhãn công tác. Không gọi mô hình ngoài.

| Thay đổi | PCM, điểm giống chữ | bidlint, trạng thái | BidToSite, việc tiếp theo |
|---|---|---|---|
| 07 Giữ 85 và 40, đổi 62 thành 59 tỷ. Cần hai hợp đồng từ 60 tỷ mỗi hợp đồng | 0,8081 → 0,8081 | PASS → PASS theo thứ tự này | 2 → 1. Kỹ sư xem lại phương án dự thầu |
| 08 Cầu An Phú → Bình An trong biện pháp | 1,0000 → 0,9199 | REVIEW → REVIEW | Từ không cảnh báo sang đối chiếu trang 2 với trang 1 HSMT |
| 09 TCVN 2737 từ 2023 về 1995 | 0,4201 → 0,4201 | REVIEW → REVIEW | Trỏ trang 4 và gợi ý tra bản 2023. Kỹ sư quyết định bản áp dụng |
| 10 Thêm “Phương án đã hủy” trước mô tả lắp khe co giãn | 0,4913 → 0,4372 | REVIEW → REVIEW | Trang 3 từng có mô tả, nay phải tìm lại |

PCM ghép đúng mục, cả bốn nhãn vẫn là COMPLIANT. bidlint đưa nội dung định tính về REVIEW để người dùng đánh giá, đây là phản ứng thận trọng. PASS của dòng 07 chỉ nói về một giá trị. Không diễn giải bất kỳ nhãn nào thành phán quyết pháp lý. Phép thử TCVN cũ trong [TESTS.md](TESTS.md) nêu đích danh năm 2023. Lần này yêu cầu tra danh mục không nêu năm, vì thế điểm TF-IDF khác.

### Hai cách để đối chứng làm được nhiều hơn

- **Cấp sẵn số đếm.** Với ba giá trị cùng khóa, bidlint so một giá trị phù hợp nhất. Đảo đủ sáu thứ tự cho ra 4 PASS trước và 2 PASS sau. BidToSite luôn đếm 2 trước và 1 sau. Khi chạy bidlint riêng cho từng hợp đồng rồi dùng Python đếm PASS, kết quả khớp. Giao lại số đếm, bidlint đổi PASS thành DEVIATION. Chỉ tính việc tự tổng hợp theo điều kiện, không tính phép so số.
- **Cấp sẵn năm.** Nếu đặt trước điều kiện năm bằng 2023, bidlint nhận ra 1995 khác 2023. Việc 09 đòi tìm bản thay thế khi chưa biết trước năm đích. Danh mục cục bộ rất nhỏ, chưa thay thế việc tra cứu của kỹ sư. Tên dự án có chuẩn ngay trong gói, còn bản TCVN phụ thuộc nguồn ngoài gói. Vì vậy hai việc có nguồn và cách sửa khác nhau.

### Vì sao đếm riêng tên dự án và phiên bản?

Sau lượt đối chứng, nhóm [chạy đủ 16 tổ hợp](combinations32.json) trên BidToSite với bốn thay đổi bật hoặc tắt độc lập. Cả 16 bộ đầu ra khớp kỳ vọng. Năm đầu vào ban đầu được giữ nguyên. Với số hợp đồng và biện pháp cố định, bảng dưới đây cho thấy hai cảnh báo thay đổi riêng rẽ.

| Tên trong biện pháp | TCVN 2737 | Báo sai tên | Chỉ bản thay thế |
|---|---|---|---|
| An Phú | 2023 | Không | Không |
| Bình An | 2023 | Trang 2 ↔ 1 | Không |
| An Phú | 1995 | Không | Trang 4 → 2023 |
| Bình An | 1995 | Trang 2 ↔ 1 | Trang 4 → 2023 |

Đổi tên không làm mất cảnh báo phiên bản và ngược lại. Sửa tên cần đối chiếu dự án. Với phiên bản, kỹ sư cần tra [VSQI](https://tieuchuan.vsqi.gov.vn/tieuchuan/view?sohieu=TCVN+2737%3A1995) và xem điều kiện hợp đồng trước khi chấp nhận hoặc sửa. Tách biệt về hành vi là căn cứ cho cách đếm này. Hội đồng vẫn có thể gộp hai việc theo nghiệp vụ cấp cao hơn. Đây là thử nghiệm bổ sung trên ứng dụng, không làm tăng tử số, không phải 16 hồ sơ độc lập.

### Hai đầu quy trình

[Trình nạp PCM](https://github.com/RichieGarafola/proposal-compliance-matrix/blob/0f7e329e7d858f84f5c1414dac494f7e3deda209/src/data_loader.py) đọc CSV, không mở được HSMT.pdf mẫu. [Giao diện PCM](https://github.com/RichieGarafola/proposal-compliance-matrix/blob/0f7e329e7d858f84f5c1414dac494f7e3deda209/app/main.py) lọc, chọn và tải báo cáo. [Lược đồ xuất thiếu sót](https://github.com/RichieGarafola/proposal-compliance-matrix/blob/0f7e329e7d858f84f5c1414dac494f7e3deda209/src/matrix_builder.py) không lưu trạng thái duyệt và ghi chú. [Phép thử trình duyệt](lifecycle32.py) của BidToSite mở PDF, kiểm tra nguồn, xử lý một trong bốn cảnh báo, nạp lại vẫn còn ba. Thay bằng tệp có cùng nội dung nhưng tên khác, xác nhận xóa kết quả cũ, bốn cảnh báo mở lại và ghi chú cũ không còn trong báo cáo. Bản hiện tại xóa kết quả duyệt khi thay tệp, chưa có lịch sử phiên bản như [bidlint](https://github.com/yigitcan-ozturk/bidlint/tree/6e1b9592c0020283e356f1ae787ecd83343ba714). Xem thêm [hai PDF Petrolimex](PUBLIC.md#6-đọc-trực-tiếp-hai-pdf-của-petrolimex).

## 3. Nếu hội đồng chọn mẫu số khác

| Phương án | PCM | bidlint |
|---|---:|---:|
| 10 việc của BidToSite | 6/10 = 60% | 4/10 = 40% |
| Cả bảng gồm hai việc riêng của PCM | 6/12 = 50% | 4/12 = 33,3% |
| Gộp 08 và 09 trên 10 việc | 5/9 = 55,6% | 3/9 = 33,3% |
| Gộp 08 và 09 trên 12 việc | 5/11 = 45,5% | 3/11 = 27,3% |
| Giữ 12 việc nhưng không tính 07 vì đã có phép so số | 5/12 = 41,7% | 3/12 = 25% |
| Thêm hai việc chung vào 12, giữ bốn đầu ra riêng | 6/14 = 42,9% | 4/14 = 28,6% |
| Chỉ tính 07–10, bỏ điểm 11–12, vẫn giữ mẫu số 12 | 4/12 = 33,3% | 4/12 = 33,3% |

Cách đọc thận trọng nhất trong danh mục đã chốt là bốn việc khác cả hai trên 12. Nếu bác một việc thì tỷ lệ này không còn đạt. Mẫu số 12 phục vụ phạm vi sàng lọc và rà trước nộp, không phải tổng mọi tính năng của hai sản phẩm. Chẳng hạn bidlint còn hỗ trợ IFC, xếp hạng nhà cung cấp và luồng làm rõ mà BidToSite không có. Không dùng tỷ lệ này để xếp hạng sản phẩm.

## 4. Sáu đối thủ khác có gì trùng?

| Tham chiếu | Phần đã có theo nguồn của nhà cung cấp hoặc dự án |
|---|---|
| [Dleex](https://dleex.com/vi/services/construction-tender-check) | Dịch vụ rà hồ sơ xây dựng, đối chiếu biện pháp và tiến độ, chỉ mục còn yếu hoặc thiếu |
| [VDT Tools](https://viendaotaocanbo.edu.vn/cong-cu/dau-thau/ai-kiem-tra-hsdt/) | Đối chiếu HSMT và HSDT, kiểm tra ngưỡng cùng đơn vị, trích dẫn có vị trí |
| [ThauSo](https://thauso.vn/) | Lập và rà hồ sơ thầu |
| [Tender Radar](https://github.com/praneshnikhar/tender-radar/tree/3ca3328f7204279439117fd978314bcde27f07d9) | So năng lực nhà thầu với yêu cầu, kiểm dẫn chứng và chạy cục bộ |
| [BidSense](https://github.com/Qubit1010/bid-engine) | Đọc hồ sơ, đối chiếu kho năng lực, hỗ trợ quyết định tham gia |
| [AutogenAI](https://autogenai.com/uk/product-qualify-and-extract/) | Sàng lọc cơ hội, bóc tách yêu cầu |

Dleex đặc biệt gần ở nghiệp vụ biện pháp thi công, VDT Tools gần ở đối chiếu hồ sơ Việt Nam. Sáu nguồn này bác bỏ lập luận “chưa có ai rà hồ sơ”. Chưa chạy cùng dữ liệu nên không công bố phần trăm đối với họ. Cũng không coi chế độ cục bộ, trích dẫn hay hỏi đáp là tính năng độc quyền.

## Reproduction

Use clean checkouts at the three commits linked above. Install the app with npm ci. Use Python 3.11, pandas 3.0.0, scikit-learn 1.8.0, pypdf 6.9.1 and Playwright with Chromium. From the app root start npm run dev -- --host 127.0.0.1 --port 5173 --strictPort. In another shell at that root run the following with paths adjusted to your checkouts.

~~~sh
node ../bidtosite-proposal/pairs32.mjs . ../paired32.json ../combinations32.json
python -X utf8 ../bidtosite-proposal/compare32.py . ../pcm ../bidlint ../paired32.json
python -X utf8 ../bidtosite-proposal/lifecycle32.py
~~~

Compare the second command's JSON with [results32.json](results32.json). Each run lists the changed row (0 for baseline), the BidToSite outputs in order 07–10, counts across six permutations, PCM matches and labels, bidlint statuses and both rescue controls. The browser check uses a new profile and synthetic files in samples. The engines are tested at their native input boundaries. These are targeted behavior checks, not a benchmark of all product features or accuracy.
