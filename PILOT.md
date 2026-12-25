# Ba giới hạn cần giữ khi đọc kết quả

## 1. SmartBot đọc được gì và ứng dụng tự chặn được gì?

Mục 4 và 5 của bảng “Danh mục tài nguyên cung cấp” trên [trang BTC](https://vnptai.io/sovereign-intelligence-now) liệt kê SmartBot và SmartReader. Track 1 đề xuất ở vòng 1 và có tài nguyên tích hợp ở vòng 2. Bộ nối hiện trỏ tới giao thức nội bộ, chưa được xác nhận với hạ tầng do BTC cấp. [Cổng SmartBot](https://console-smartbot.vnpt.vn/) và [cổng SmartReader](https://console-smartreader.vnpt.vn/) cần đăng nhập. Chưa gọi dịch vụ thật.

Kỹ sư chọn một dòng chỉ dẫn cuối danh sách. Với dạng quen thuộc, quy tắc chỉ ra vị trí trên máy hoặc giữ lại để kiểm tra. Nếu chỉ dẫn có tín hiệu cho phép áp dụng và một số bản phù hợp, nhưng không thuộc mẫu quen, người dùng có thể cho phép gửi. Phần gửi gồm công tác, tối đa hai đoạn phương pháp và chỉ dẫn. Trường hợp không ghim chỉ dẫn vẫn hỗ trợ tìm kiếm thông thường. Khi có ghim, phản hồi qua bộ nối phải có đủ chỉ số từ 0, nguyên văn thao tác và nguyên văn chỉ dẫn trong trường support. Bản đề xuất vẫn cần xác nhận trực tiếp với tệp gốc.

**Kiểm thử ứng dụng, không chấm mô hình.** Dùng bốn câu tự viết, hai thứ tự đoạn, tám dạng phản hồi giả mỗi tổ hợp. Sáu mươi tư lượt có quan hệ với nhau. Các phản hồi gồm chọn 02, chọn sai bản 01, thiếu chỉ dẫn, trích chỉ dẫn thay thao tác, bịa câu, rỗng, sai định dạng và lỗi dịch vụ.

| Kết quả | [Trước sửa](probe38-before.json) | [Sau sửa](probe38-after.json) |
|---|---:|---:|
| Đúng đoạn và bản theo nhãn thử | 6 | 6 |
| Hiện gợi ý khi chưa đủ căn cứ | 2 | 0 |
| Duyệt tay trước khi gọi | 0 | 16 |
| Không nhận câu trả lời | 40 | 30 |
| Phản hồi lỗi hoặc dịch vụ hỏng | 16 | 12 |
| Tổng | 64 | 64 |

Bản trước bỏ lọt câu còn đang xem xét ở hai thứ tự. Bản mới yêu cầu dấu hiệu hiệu lực, chặn một số cụm từ có điều kiện hoặc chưa phê duyệt. Bài kiểm tra hồi quy đã biết lỗi. Không suy ra xác suất dẫn sai trên hồ sơ mới. Một chỉ dẫn có thể có nghĩa khác dù chứa số khớp.

[Trước sửa](https://github.com/Little-Boy-z-BidToSite/bidtosite-app/tree/e77a5e7) và [sau sửa](https://github.com/Little-Boy-z-BidToSite/bidtosite-app/tree/a55d6d7), chạy npm ci rồi `node scripts/revision-probe.mjs`. Mặc định chỉ thử cục bộ. Tùy chọn gọi thật của bộ kiểm tra dùng tối đa sáu yêu cầu giả lập về nội dung khi đã có kết nối được cấp phép. Chưa sử dụng tùy chọn này. Kết quả phải kèm mã phiên bản, mã yêu cầu của nhà cung cấp, thời gian và chi phí trước khi gọi là số đo VNPT.

## 2. Điều kiện đã xuất hiện ở hồ sơ dự thầu Việt Nam

[Báo Đấu thầu](https://baodauthau.vn/nhung-cu-say-chan-dang-tiec-vi-bao-lanh-du-thau-post199325.html) ghi nhận sai thời hạn bảo lãnh trong hai vụ. Gói 3 ở Đông Mai, Quảng Ninh có 90 ngày so với 120. Gói 10 ở Quảng Ngãi có 120 so với mức tối thiểu 150. Dùng chính hai cặp thời hạn trong [mã chạy lại](field38.mjs), quy về cùng ngày bắt đầu giả định 01/01/2026 để không suy diễn ngày đóng thầu thực. Hàm guarantee chỉ ra thiếu 30 ngày ở cả hai. Bốn đối chứng tự tạo bằng và hơn một ngày đều không báo thiếu. Đây là tái hiện số liệu báo chí, không phải đọc thư gốc. [Ví dụ tại Đồng Tháp](https://baodauthau.vn/mat-co-hoi-vi-loi-so-dang-trong-bao-dam-du-thau-post197919.html) liên quan nội dung cam kết thiếu, ngoài phạm vi kiểm ngày. [Dữ liệu sáu bảng giá cầu Vantage](BRIDGE.md) cũng chỉ bao phủ phần giá sau mở thầu.

## 3. Phí thuê bao có hợp lý nếu chỉ sàng lọc?

[Diener và cộng sự, ECIS 2026, mục 4.3.1, trang PDF 10–11](https://publikationen.bibliothek.kit.edu/1000193408/181504105) thử một hệ thống khác trên 34 tài liệu thầu. Bảy trường sàng lọc ban đầu mất trung bình 222 giây khi chuyên gia tìm thủ công, 90 giây khi hệ thống xử lý gồm tải và lập chỉ mục. Phép so khác đối tượng, chưa tính đủ thời gian con người rà lại, không phải mức tiết kiệm của BidToSite.

Với giá trị giờ công giả định 80.000 đồng và 20 gói, nếu chỉ tiết kiệm 132 giây/gói thì giá trị tháng khoảng 58.667 đồng. Muốn bù 490.000 đồng cần tới 168 gói ở tốc độ đó, hoặc bớt thêm 16,175 phút/gói ở khâu rà kỹ thuật khi chỉ có 20 gói. Không thu phí thử cố định nếu chưa vượt ngưỡng đo trực tiếp. Chạy `node field38.mjs APP_a55d6d7` từ thư mục hồ sơ để kiểm số.

**Quy tắc thí điểm.** Ưu tiên khách có cả hai bước, tệp có chữ và quyền dùng. Mỗi bộ ghi riêng thời gian nhập, sàng lọc, chọn nguồn, đối chiếu, sửa, xuất và nạp lại. Tính tổng phút tiết kiệm trên các cặp cùng dự án, trừ cả công chờ, phí xử lý, thiết lập và sửa cảnh báo sai. Đếm riêng tỷ lệ lỗi còn sót. Nếu tổng tháng không đủ bù phí hoặc lỗi nghiêm trọng tăng, dừng đề nghị trả phí. Không dùng tốc độ máy để thay giờ công.

