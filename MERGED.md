# Mốc 13 việc sau khi gộp • Ứng dụng bbad7c6

[Bản mới nhất](ROBUSTNESS.md) bổ sung bảo lãnh và quỹ giờ rồi thử bác thêm hai việc. Các kết quả dưới đây áp dụng cho bản trước.

**Tính ngay theo phương án gộp.** Kỹ sư coi sai tên công trình và sai phiên bản tiêu chuẩn là một việc rà tính nhất quán. Khi đó có 5 việc cho đầu ra khác cả hai bộ so sánh trong 13 việc đã xét, tương đương **38,46%**. Nếu không tính thêm một việc trong tử số, tỷ lệ còn **4/13 = 30,77%**. Đây là phần giao giữa hai tập khác biệt, không cộng số điểm giữa các công cụ.

[Thể lệ vòng 1](https://vnptai.io/sovereign-intelligence-now) đặt ngưỡng 30%. Phạm vi, cách đếm và các phép thử ở đây do nhóm đề xuất. [Bản cũ](https://github.com/Little-Boy-z-BidToSite/bidtosite-proposal/blob/ed75905/COMPARISON.md) chỉ đạt 3/11 sau khi gộp. Nhóm giữ nguyên các hàng cũ, [chốt thêm hai nhu cầu](https://github.com/Little-Boy-z-BidToSite/bidtosite-proposal/blob/7f16c96/PROTOCOL-34.md), thực hiện [phần tính toán](https://github.com/Little-Boy-z-BidToSite/bidtosite-app/commit/cb036c7), [giao diện và xuất báo cáo](https://github.com/Little-Boy-z-BidToSite/bidtosite-app/commit/bbad7c62b980d6b0680ed918e457801e5a5675b8) rồi [công bố kết quả](https://github.com/Little-Boy-z-BidToSite/bidtosite-proposal/blob/1b3e550/results34.json). Cả hai việc mới đều làm tăng mẫu số. Không thêm điểm vì số lượng tình huống, cảnh báo, tệp hay trang.

## 1. Đếm lại từng việc

Mỗi ô 1 là một đầu ra khác đã kiểm tra trên cấu hình ghi bên dưới. Ô 0 gồm việc trùng, chỉ đối thủ có hoặc chưa đủ bằng chứng. Giữ cả hai việc riêng của PCM trong mẫu số của cả hai cột. Dùng cùng phạm vi sàng lọc và rà trước nộp, không bao quát toàn bộ tính năng của các sản phẩm.

| Mã cũ | Việc của người dùng | So với PCM | So với bidlint | Khác cả hai |
|---|---|---:|---:|---:|
| 01 | Tìm bằng chứng | 0 | 0 | 0 |
| 02 | Xem phương án khác | 0 | 0 | 0 |
| 03 | Tổng hợp kết quả | 0 | 0 | 0 |
| 04 | Xuất báo cáo | 0 | 0 | 0 |
| 05 | Phân loại yêu cầu bắt buộc và mong muốn | 0 | 0 | 0 |
| 06 | Tổng hợp theo tập hồ sơ | 0 | 0 | 0 |
| 07 | Đếm hợp đồng đạt sàn từ danh sách giá trị | 1 | 1 | 1 |
| 08 + 09 | Rà tính nhất quán của công trình và tiêu chuẩn | 1 | 1 | 1 |
| 10 | Loại mô tả đã hủy khi đối chiếu công tác | 1 | 1 | 1 |
| 11 | Nhập PDF và giữ vị trí | 1 | 0 | 0 |
| 12 | Lưu quyết định và mở lại khi thay tệp | 1 | 0 | 0 |
| 13 | Tìm máy trùng lịch giữa các gói và ngày trùng | 1 | 1 | 1 |
| 14 | Tìm dòng chào giá lệch dù tổng khớp | 1 | 1 | 1 |
| **13 việc** | **Tổng sau gộp** | **7/13** | **5/13** | **5/13** |

[Bằng chứng cho 01–12](COMPARISON.md) gồm [năm lượt so sánh](results32.json) và [16 tổ hợp](combinations32.json). Đã chạy lại các đầu ra này trên ứng dụng mới và so với dữ liệu đã lưu. Giữ nguyên 0 điểm khác biệt chung cho nhập PDF và duyệt lại. Hai việc 13–14 có đầu vào, người xử lý và hành động tiếp theo riêng. Sửa lịch máy không làm bảng giá khớp và sửa giá không giải phóng thiết bị.

## 2. Hai phép thử bổ sung

[Ảnh chụp từ giao diện dùng dữ liệu giả lập](https://github.com/Little-Boy-z-BidToSite/bidtosite-app/blob/bbad7c62b980d6b0680ed918e457801e5a5675b8/docs/planning.png) · [Mã xử lý](https://github.com/Little-Boy-z-BidToSite/bidtosite-app/blob/bbad7c62b980d6b0680ed918e457801e5a5675b8/src/planning.ts) · [Kiểm thử trình duyệt](https://github.com/Little-Boy-z-BidToSite/bidtosite-app/blob/bbad7c62b980d6b0680ed918e457801e5a5675b8/tests/planning_browser.py)

![Lịch M01 và hai dòng giá sau khi nạp lại](https://raw.githubusercontent.com/Little-Boy-z-BidToSite/bidtosite-app/bbad7c62b980d6b0680ed918e457801e5a5675b8/docs/planning.png)

- **Điều máy.** [Báo Chính phủ](https://baochinhphu.vn/co-duoc-ke-khai-thiet-bi-giong-nhau-cho-nhieu-goi-thau-102250124152529288.htm) nêu tình huống một thiết bị được kê khai ở nhiều gói. Trong dữ liệu giả lập, XL-01 cần M01 từ 10 đến 15/01/2027. XD-03 cần máy đến ngày 20. Dời ngày bắt đầu từ 16 về 15 tạo giao đúng ngày 15. Người điều phối có thể dời lịch hoặc thay máy. Không suy diễn điều kiện loại thầu.
- **Rà giá.** [Báo Đấu thầu](https://baodauthau.vn/loai-nha-thau-vi-20-ngan-dong-post12430.html) ghi nhận một tranh luận về lỗi số học. Ví dụ sau do nhóm tạo. Dòng A01 cần 10 × 120.000, B02 cần 5 × 80.000 đồng. Khi nhập 1.220.000 và 380.000 đồng, tổng vẫn là 1.600.000 đồng nhưng từng dòng lệch +20.000 và −20.000. Người lập giá cần xem lại từng dòng.

| XD-03 bắt đầu | Giá A01 và B02 (đồng) | BidToSite báo trùng lịch | BidToSite báo dòng giá lệch |
|---|---|---|---|
| 16/01 | 1.200.000 và 400.000 | Không | Không |
| 16/01 | 1.220.000 và 380.000 | Không | A01 và B02 |
| 15/01 | 1.200.000 và 400.000 | M01 ngày 15/01 | Không |
| 15/01 | 1.220.000 và 380.000 | M01 ngày 15/01 | A01 và B02 |

[Đầu vào và đầu ra từng lượt](results34.json) theo thứ tự lịch, A01, B02. [PCM 0f7e329](https://github.com/RichieGarafola/proposal-compliance-matrix/tree/0f7e329e7d858f84f5c1414dac494f7e3deda209) nhận yêu cầu và tóm tắt có đủ mã, số, ngày. Bộ ghép tìm đúng từng mục, vẫn gắn COMPLIANT theo độ giống chữ. [bidlint 1.2.1](https://github.com/yigitcan-ozturk/bidlint/tree/6e1b9592c0020283e356f1ae787ecd83343ba714) nhận khóa tham số chính xác, ngày đã quy đổi và các trường số. Quy tắc giao hai khoảng và công thức nhân hai trường chưa có một giá trị đích cố định trong giao diện so tham số. Bộ so sánh trả REVIEW ở cả ba mục, để người dùng quyết định.

Khi Python tính trước số ngày giao và hai thành tiền kỳ vọng rồi truyền phép so bằng, bidlint gắn đúng PASS hoặc DEVIATION cho cả 12 đầu ra. Phần khác biệt nằm ở việc tự đối chiếu các trường gốc trong quy trình làm hồ sơ. Không đánh đồng REVIEW với kết luận sai. Không loại trừ khả năng bổ sung công thức ở công cụ khác.

Người dùng dán dữ liệu có cấu trúc vào màn hình Sàng lọc năng lực. Chưa tự bóc lịch hoặc giá từ PDF. Chỉ đối chiếu mã máy giống nhau, tính cả ngày đầu và cuối, bỏ qua gói No-Go, tách kho mẫu và kho thật. Dòng thiếu dữ kiện, mã dòng lặp và phần lẻ đồng cần kiểm tra. Không tự sửa giá, không tính thuế hay giảm giá. Thay tài liệu cần kiểm tra lại dữ liệu đã dán.

## 3. Nếu giám khảo chấm chặt hơn

| Cách đếm | Khác cả hai | Tỷ lệ |
|---|---:|---:|
| Chưa gộp | 6/14 | 42,86% |
| Gộp 08 và 09 | 5/13 | 38,46% |
| Gộp thêm bất kỳ hai việc khác biệt thành một | 4/12 | 33,33% |
| Gộp 08 và 09, bác một việc như tự đếm hợp đồng, vẫn giữ mẫu số 13 | 4/13 | 30,77% |
| Gộp 08 và 09, thêm ba việc chung | 5/16 | 31,25% |
| Gộp 08 và 09, bác hai việc, giữ mẫu số 13 | 3/13 | 23,08% |

Chỉ kết luận về hai bộ xử lý ở phiên bản và cách nhập đã thử, không khẳng định độc quyền hoặc hơn toàn thị trường. [Sáu giải pháp khác](COMPARISON.md#4-sáu-đối-thủ-khác-có-gì-trùng) chưa chạy cùng dữ liệu. Không lấy việc nhà cung cấp không đề cập một tính năng làm bằng chứng thiếu tính năng.

## Reproduce

Use the [same dependencies and comparator commits](COMPARISON.md#reproduction) with the app at bbad7c62b980d6b0680ed918e457801e5a5675b8. Run in the app checkout with the development server on 127.0.0.1 port 5173. The optional final argument selects the extended replay. Omit it only for the old app at 17ce48b.

~~~sh
npm test
node ../bidtosite-proposal/pairs32.mjs . ../paired.json ../combinations.json ../cases.json
python -X utf8 ../bidtosite-proposal/compare32.py . ../pcm ../bidlint ../paired.json ../cases.json
python -X utf8 tests/planning_browser.py
~~~

Compare the Python output with results34.json and the 16 combinations with combinations32.json. The Python replay also checks the five previous runs against results32.json. These are regression and behavior checks on synthetic examples, not independent estimates of real-world accuracy.
