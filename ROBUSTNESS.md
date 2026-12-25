# Mục 3.2 • Gộp hai cảnh báo và bác thêm hai việc

Xem [bản mới gộp thêm hai việc lịch và bác hai việc](REALITY.md). Dưới đây là mốc trước phần khảo sát.

**Kết quả theo cách đếm của nhóm là 5/15 = 33,33%.** Giữ nguyên cả hai việc bị bác trong mẫu số. Tỷ lệ áp dụng cho hai bộ xử lý đã thử. Đây không phải điểm thi, độ chính xác hay mức khác biệt so với toàn thị trường.

[Thể lệ Track 1](https://vnptai.io/sovereign-intelligence-now) nêu ngưỡng 30% tính năng cốt lõi. BTC chưa xác nhận danh sách của nhóm. [Bản trước](https://github.com/Little-Boy-z-BidToSite/bidtosite-proposal/blob/c5db89b/MERGED.md) có 14 việc. Sau gộp còn 13 việc, bác thêm hai thì chỉ đạt 3/13. Nhóm [chốt thêm hai nhu cầu](https://github.com/Little-Boy-z-BidToSite/bidtosite-proposal/blob/996ea0d/PROTOCOL-36.md) trước khi [triển khai tính toán](https://github.com/Little-Boy-z-BidToSite/bidtosite-app/commit/a0f50f7), [đưa vào giao diện](https://github.com/Little-Boy-z-BidToSite/bidtosite-app/tree/a5a60a26d0045d64909a393471ba6193e37a705b) rồi [công bố kết quả](https://github.com/Little-Boy-z-BidToSite/bidtosite-proposal/blob/c5c66c9/results36.json). Cả hai việc mới đều được tính vào mẫu số.

## 1. Bảng sau gộp, trước khi bác hai việc

Mỗi hàng là một việc của người dùng. Một điểm khi có đầu ra nghiệp vụ khác đã kiểm tra trên cấu hình ghi trong các phép thử, không tính riêng số lần chạy, trang, trường dữ liệu, giao diện, hay kết quả xử lý lỗi. Số 0 bao gồm phần trùng, việc BidToSite chưa làm được và trường hợp thiếu bằng chứng. Cột cuối chỉ giữ việc khác cả hai đối chứng.

| Mã | Việc của người dùng | So với PCM | So với bidlint | Khác cả hai |
|---|---|---:|---:|---:|
| 01 | Tìm bằng chứng | 0 | 0 | 0 |
| 02 | Xem phương án khác | 0 | 0 | 0 |
| 03 | Tổng hợp kết quả | 0 | 0 | 0 |
| 04 | Xuất báo cáo | 0 | 0 | 0 |
| 05 | Phân loại bắt buộc và mong muốn | 0 | 0 | 0 |
| 06 | Tổng hợp theo tập hồ sơ | 0 | 0 | 0 |
| 07 | Đếm hợp đồng đạt sàn từ danh sách giá trị | 1 | 1 | 1 |
| 08 + 09 | Rà tính nhất quán của công trình và phiên bản tiêu chuẩn | 1 | 1 | 1 |
| 10 | Bỏ dẫn chứng từ phương án thi công đã hủy | 1 | 1 | 1 |
| 11 | Nhập PDF và giữ vị trí nguồn | 1 | 0 | 0 |
| 12 | Lưu xử lý và mở lại khi đổi tệp | 1 | 0 | 0 |
| 13 | Tìm máy trùng lịch giữa các gói, chỉ ra ngày giao | 1 | 1 | 1 |
| 14 | Tìm dòng giá sai dù tổng khớp | 1 | 1 | 1 |
| 15 | Tính lại số ngày thiếu của thư bảo lãnh sau đổi hạn nộp | 1 | 1 | 1 |
| 16 | Chọn nhóm hồ sơ có tổng ưu tiên cao nhất trong quỹ giờ | 1 | 1 | 1 |
| **15 việc** | **Sau gộp** | **9/15** | **7/15** | **7/15** |

[Bảng 01–12](COMPARISON.md) ghi cả hai việc riêng của PCM là 05 và 06. [Bảng 13–14](MERGED.md) kiểm tra điều máy và sai số bù trừ. Các phép trước đã chạy lại trên phiên bản mới. Việc 15 xử lý chứng từ của một gói theo thời gian, khác với 13 là điều phối một máy giữa nhiều công trình. Việc 16 trả về cả tập hồ sơ trong đợt rà, khác với 07 là đếm số hợp đồng kinh nghiệm của một nhà thầu.

## 2. Khi hạn nộp thay đổi, bảo lãnh có còn đủ ngày?

[Báo Đấu thầu](https://baodauthau.vn/goi-thau-tai-duc-hoa-long-an-gia-han-chop-nhoang-viet-hong-ha-thua-thiet-post165592.html) từng ghi nhận tranh luận về hiệu lực thư bảo lãnh sau gia hạn ở Đức Hòa. Ví dụ nhóm tự tạo dùng thời hạn 90 ngày theo giả định, lấy hạn nộp làm ngày đầu và tính cả hai đầu ngày. Đây là quy ước cho phép thử, không khẳng định quy tắc pháp lý áp dụng cho mọi gói.

Thư có hiệu lực 08/01–07/04/2027. Dời hạn từ 08/01 sang 10/01 làm ngày cuối cần có chuyển từ 07/04 sang 09/04. Dù thư vẫn còn hiệu lực vào ngày đóng thầu mới, kỹ sư cần kiểm tra ngày 08 và 09/04 với bên phát hành. Người dùng nhập ngày và số ngày yêu cầu, tự xác minh giờ, điều khoản và văn bản gốc.

## 3. Trong 8 giờ, nên rà một hay hai gói?

[Đề 06](https://vnptai.io/sovereign-intelligence-now) hướng đến tiếp cận thêm cơ hội trong giới hạn nguồn lực. [Loopio](https://loopio.com/blog/rfp-statistics-win-rates/) ghi nhận áp lực thiếu thời gian ở các đội phản hồi hồ sơ. Đây là căn cứ chọn bài toán. Các trọng số và thời lượng sau do nhóm giả lập.

| Gói | Giờ cần | Điểm ưu tiên |
|---|---:|---:|
| XL-01 | 6 | 9 |
| XD-03 | 4 | 7 |
| GT-02 | 4 | 6 |

Với 6 giờ, chọn XL-01. Với 8 giờ, chọn XD-03 và GT-02 được 13 điểm, trong khi chọn riêng gói có điểm cao nhất chỉ được 9. [Thuật toán quy hoạch động](https://github.com/Little-Boy-z-BidToSite/bidtosite-app/blob/a5a60a26d0045d64909a393471ba6193e37a705b/src/preparation.ts) chỉ chọn mỗi gói một lần. Khi hòa điểm, ưu tiên nhiều gói hơn rồi ít giờ hơn. [Kiểm thử](https://github.com/Little-Boy-z-BidToSite/bidtosite-app/blob/a5a60a26d0045d64909a393471ba6193e37a705b/tests/preparation.test.ts) so với vét cạn 64 tập con của sáu gói cho từng tình huống trong 144 tình huống nhỏ, khớp điểm, số gói và giờ.

Quỹ 1–500 giờ nguyên và trọng số 1–100 do đội đặt. Chỉ chọn trong các gói có ước lượng hợp lệ, cùng kho, không đánh dấu No-Go. Đây là một đợt độc lập. Không tự xếp lịch theo từng hạn, giữ chỗ cho gói Go, dự báo tỷ lệ thắng hoặc thay đổi quyết định của đội.

## 4. Kết quả khi thay riêng từng đầu vào

[Ảnh giao diện sau tải lại](https://github.com/Little-Boy-z-BidToSite/bidtosite-app/blob/a5a60a26d0045d64909a393471ba6193e37a705b/docs/preparation.png) · [Kiểm thử trình duyệt và xuất TXT](https://github.com/Little-Boy-z-BidToSite/bidtosite-app/blob/a5a60a26d0045d64909a393471ba6193e37a705b/tests/preparation_browser.py) · [Dữ liệu bốn ca và 21 cặp](https://github.com/Little-Boy-z-BidToSite/bidtosite-proposal/blob/c5c66c9/results36.json)

| Hạn nộp 2027 | Quỹ giờ | Cần bảo lãnh đến | Thiếu | Đề xuất của BidToSite | Tổng điểm |
|---|---:|---|---:|---|---:|
| 08/01 | 6 | 07/04 | 0 | XL-01 | 9 |
| 08/01 | 8 | 07/04 | 0 | XD-03 và GT-02 | 13 |
| 10/01 | 6 | 09/04 | 2 | XL-01 | 9 |
| 10/01 | 8 | 09/04 | 2 | XD-03 và GT-02 | 13 |

- [PCM](https://github.com/RichieGarafola/proposal-compliance-matrix/tree/0f7e329e7d858f84f5c1414dac494f7e3deda209) nhận hai yêu cầu và hai tóm tắt chứa đủ ngày, thời hạn, giờ và điểm. Tìm đúng nội dung trong bốn lượt, luôn gắn COMPLIANT theo độ giống chữ. Nhãn này không trả về số ngày thiếu hoặc nhóm gói.
- [bidlint](https://github.com/yigitcan-ozturk/bidlint/tree/6e1b9592c0020283e356f1ae787ecd83343ba714) nhận ngày quy đổi, số ngày và toàn bộ trường giờ, điểm, quỹ giờ. Hai điều kiện kiểm tra thư còn hiệu lực tại thời điểm đóng thầu và ba điều kiện giờ từng gói đều PASS, đúng với dữ kiện. Đây là phép so từng tham số. Không diễn giải PASS thành phán quyết đủ kỳ hạn hoặc tối ưu cả nhóm.
- Khi Python tính sẵn ngày cuối và vét cạn danh sách để tìm giờ và điểm tối ưu, bidlint kiểm tra đúng cả ba số, kể cả DEVIATION cho hai ca thiếu ngày. Khác biệt được tính ở bước tự suy ra khoảng thiếu và tổ hợp từ dữ kiện gốc. Không tính phép so số. Các bộ thử có phạm vi khác nhau, không kết luận công cụ khác không thể bổ sung quy tắc hay triển khai chức năng tương tự.
- [Sáu giải pháp có nghiệp vụ liên quan](COMPARISON.md#4-sáu-đối-thủ-khác-có-gì-trùng) chưa chạy cùng dữ liệu. Không dùng các mô tả thiếu thông tin để tính tỷ lệ.

## 5. Nếu hội đồng bác hai việc

| Cách chấm giả định | Khác cả hai | Tỷ lệ |
|---|---:|---:|
| Giữ riêng tên và phiên bản | 8/16 | 50% |
| Gộp tên với phiên bản | 7/15 | 46,67% |
| Gộp và bác thêm bất kỳ hai việc khác biệt nào | 5/15 | **33,33%** |
| Như trên và thêm một việc chung | 5/16 | 31,25% |
| Như trên nhưng thêm hai việc chung thay vì một | 5/17 | 29,41% |
| Gộp và bác tổng cộng ba việc khác biệt | 4/15 | 26,67% |

Có 21 cách bỏ hai trong bảy việc. Nếu bác cả 15 và 16, còn 07, 08+09, 10, 13 và 14. Nếu bác 07 và 14, còn 08+09, 10, 13, 15 và 16. Mỗi cách đều giữ mẫu số 15. Đây chỉ là phân tích độ nhạy trên danh sách đã chọn. 21 cặp không phải 21 hồ sơ thực tế. Việc hàng nào được công nhận là đánh giá nghiệp vụ của con người.

## Reproduction

Use the [previous setup](COMPARISON.md#reproduction) with [app a5a60a2](https://github.com/Little-Boy-z-BidToSite/bidtosite-app/tree/a5a60a26d0045d64909a393471ba6193e37a705b) and the two pinned comparator commits. Start the app at 127.0.0.1 port 5173. From the app root run the following commands using sibling checkouts.

~~~sh
npm test
node ../bidtosite-proposal/pairs32.mjs . ../pairs.json ../combos.json ../planning.json ../prep.json
python -X utf8 ../bidtosite-proposal/compare32.py . ../pcm ../bidlint ../pairs.json ../planning.json ../prep.json
python -X utf8 tests/preparation_browser.py
~~~

Compare the output with results36.json and combos.json with combinations32.json. The extended Python replay verifies results32.json and results34.json before reporting the new trials. The membership of the seven-item set is stated explicitly for audit. The enumeration checks arithmetic, not the validity of that classification.
