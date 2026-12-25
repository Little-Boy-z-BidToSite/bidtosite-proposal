# Mục 3.2 • Chốt phép thử khi gộp và bác thêm hai việc

[Bản trước](https://github.com/Little-Boy-z-BidToSite/bidtosite-proposal/blob/c5db89b/MERGED.md) sau khi gộp 08 và 09 có 5/13 khác cả hai công cụ. Bác thêm hai việc thì chỉ còn 3/13. Giữ đủ 14 dòng trước gộp và thêm hai công việc cho bộ phận lập hồ sơ. Dù kết quả ra sao, sau gộp mẫu số là 15. Mỗi việc chỉ tính một lần và chỉ ghi điểm nếu có đầu ra dùng được trong ứng dụng, thử đối chứng và kiểm tra lại trên báo cáo sau khi tải lại. [BTC](https://vnptai.io/sovereign-intelligence-now) nêu mốc 30%. Cách đếm và mẫu thử do nhóm chọn trước khi triển khai hai công việc này. Nhóm biết mã và kết quả của các lần chạy trước.

## 15. Đổi hạn nộp có khiến thư bảo lãnh thiếu ngày?

[Báo Đấu thầu](https://baodauthau.vn/goi-thau-tai-duc-hoa-long-an-gia-han-chop-nhoang-viet-hong-ha-thua-thiet-post165592.html) nêu tranh luận ở Đức Hòa về thời hạn bảo lãnh khi dời thời điểm đóng thầu. Kịch bản dưới đây do nhóm tạo, không diễn giải pháp luật. Người lập hồ sơ nhập kỳ hạn yêu cầu và ngày bắt đầu, kết thúc hiệu lực thư. Dùng hạn nộp của gói làm ngày đầu tiên, tính theo ngày lịch và gồm hai đầu ngày. Không tự ấn định số ngày cho mọi gói.

- Giữ thư 08/01–07/04/2027 và yêu cầu 90 ngày. Khi hạn nộp từ 08/01 đổi sang 10/01, yêu cầu phải tự cập nhật đến 09/04, chỉ ra thiếu hai ngày và gợi ý rà lại thư với bên phát hành.
- Thử cả trường hợp bắt đầu muộn, năm nhuận, thiếu ngày, khoảng ngày đảo ngược. Việc so với một ngày đích đã được người dùng tính sẵn không đủ.

## 16. Cùng một quỹ giờ, nên dành người rà những gói nào?

[Đề 06](https://vnptai.io/sovereign-intelligence-now) yêu cầu tăng khả năng tiếp cận cơ hội với nguồn lực hữu hạn. [Loopio](https://loopio.com/blog/rfp-statistics-win-rates/) ghi nhận áp lực thiếu thời gian ở các đội trả lời hồ sơ. Nhóm thử một đợt rà có cùng quỹ giờ, các gói có thể chọn độc lập. Không lập lịch thi công, không tối ưu tỷ lệ thắng và không tự quyết định tham gia.

- A cần 6 giờ và ưu tiên 9 điểm, B cần 4 giờ và được 7 điểm, C cần 4 giờ và được 6 điểm. Với 6 giờ chọn A. Với 8 giờ, chọn B và C, đạt 13 điểm. Cần trả về tập gói, số giờ và điểm. Chỉ xếp từng gói theo điểm không đủ.
- So với vét cạn trên các tập nhỏ. Kiểm tra hòa điểm, thiếu dữ liệu, No-Go và tách kho mẫu. Quỹ giờ, điểm và ước lượng do người dùng khai báo. Điểm là trọng số nội bộ, không phải xác suất.

## Cách phản biện

Chạy lại các phép trước, đối chiếu cả bốn tổ hợp hạn nộp và quỹ giờ. Cấp cho PCM 0f7e329 và bidlint 6e1b959 dữ kiện ở dạng chúng hỗ trợ. Thử cả khi tính sẵn ngày đích, giờ và điểm bằng chương trình ngoài. Chỉ nhận xét về bộ xử lý đã chạy. Khi hành vi chưa rõ không cộng điểm. Nếu tính cả hai việc, phần giao sau gộp là 7/15. Thử bỏ lần lượt mọi cặp khỏi tử số và giữ mẫu số 15, kể cả khi bỏ cả hai việc mới. Nêu thêm trường hợp bác ba việc hoặc mở rộng mẫu số. Không dùng số ví dụ làm số tính năng.
