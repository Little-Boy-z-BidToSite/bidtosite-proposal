# 3.2 • Quy tắc kiểm tra trước khi triển khai khảo sát

Giữ [15 việc hiện có](ROBUSTNESS.md), kể cả 05 và 06 do đối chứng hỗ trợ. Đã gộp 08+09. Không cộng cơ học sáu hàng A–F của ý tưởng khảo sát. A thuộc 01/11 và F mở rộng 12, đều tính chung. Một mã là một việc có đầu ra sử dụng được riêng.

|Mã|Kết quả yêu cầu|Cách xử lý|
|---|---|---|
|17 B|Ghi bằng chứng và vị trí khảo sát|Chung|
|18 C|Lập dòng chi phí và xem biên lãi|Chung|
|19 D|Rà phạm vi bao gồm, loại trừ hoặc chưa rõ|Chung|
|20 E|Tạo câu hỏi từ bên chịu trách nhiệm và trang nguồn, hỏi tiếp điểm sang tải theo câu trả lời|Ứng viên|
|21|Quyết định có được cộng phí cho đúng chặng hay không. Cùng số lượng và đơn giá phải phân biệt cộng, bằng 0 và chưa thể tính|Ứng viên|
|22|Tính số ca đêm còn thiếu từ khối lượng giờ, giới hạn làm việc hữu ích và số đêm được phép|Ứng viên|

Chỉ ghi 1 nếu thực thi được và cả hai bộ xử lý PCM, bidlint trong cấu hình đã công bố không trả kết quả tương ứng trên cùng dữ kiện. Cho đối chứng cả giá trị tính sẵn để kiểm tra khả năng xử lý một phần. Nếu chưa đủ bằng chứng ghi 0. Không suy rộng kết quả sang sản phẩm khác. Đổi chủ thể, xe vào được, đổi phiên bản, báo giá mâu thuẫn, đổi giờ, mất xác nhận và khôi phục dữ liệu là phép thử, không cộng việc. Không tính thêm phát hiện lỗi, số màn hình, API hoặc số trường.

Sau khi gộp 13+15, thử mọi cặp bị bác, giữ mẫu số kể cả việc bị bác. Thử cả thứ tự ngược lại, gộp cả 22 vào nhóm lịch và bác thêm việc thứ ba. Báo cáo giới hạn nếu không còn vượt 30%. Đối chiếu sản phẩm thương mại bằng tài liệu riêng, chưa chạy thì ghi chưa xác minh.
