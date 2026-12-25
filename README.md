# BidToSite cho VNPT AI Hackathon 2026

**Track 1 – The Dreamer, đề bài 06 của G-AsiaPacific.** [Thể lệ và các mốc chính thức](https://vnptai.io/sovereign-intelligence-now) ghi hạn vòng 1 ngày 26/12/2026. Đối chiếu giờ khóa và các trường nhập thực tế trong [cổng thi](https://hackathon.vnptai.io/) trước khi nộp. Đẩy tệp lên GitHub không đồng nghĩa với việc đã nộp bài.

## Bộ tài liệu song ngữ

- [Proposal DOCX](BidToSite-Proposal-VI-EN.docx) gồm 8 trang. Tiếng Việt ở trang 1–4, tiếng Anh ở trang 5–8.
- [Pitch PPTX](BidToSite-Pitch-VI-EN.pptx) gồm 13 slide Việt–Anh và ghi chú thuyết trình kèm nguồn.
- [Demo MP4](BidToSite-Demo-VI-EN.mp4) dài 66 giây, có phụ đề song ngữ, không có âm thanh. Video bổ trợ cho proposal.
- [Ứng dụng và hướng dẫn chạy](https://github.com/Little-Boy-z-BidToSite/bidtosite-app). Không đưa khóa API hay tài liệu khách hàng vào bộ nộp.

## Tóm tắt dùng trên cổng thi

BidToSite giúp đội đấu thầu xây dựng sàng lọc nhiều cơ hội hơn với cùng số kỹ sư. Phần mềm đối chiếu năng lực với hồ sơ mời thầu, sau đó rà tên dự án, địa điểm, cấp công trình, tiêu chuẩn và hạng mục thi công. Trong hồ sơ cầu An Phú giả lập, nhà thầu đạt 6/6 tiêu chí nhưng vẫn còn 5 cảnh báo. Kỹ sư mở nguồn, ghi nhận cách xử lý và xuất báo cáo. Mô hình cục bộ ưu tiên các đoạn mô tả thao tác. Vòng 2 dự kiến dùng VNPT SmartBot để tìm bằng chứng khi cách diễn đạt khác nhau và SmartReader cho tài liệu quét.

BidToSite helps construction bid teams screen more opportunities with the same engineers. It checks company qualifications against tender requirements, then compares the method statement with project facts, standards and the bill of quantities. In a synthetic bridge case, the bidder passes six checks but receives five technical alerts. Engineers open the source, record decisions and export a report. A local classifier prioritizes passages describing actual work. The round-two plan uses VNPT SmartBot to find evidence across wording variations and SmartReader for scanned pages.

## Đối chiếu thang điểm vòng 1

| Nội dung | Điểm tối đa | Bằng chứng |
|---|---:|---|
| Phù hợp | 20 | Trang 1 và 5, ví dụ cầu ở Lâm Đồng, vai trò của kỹ sư và trưởng phòng |
| Giá trị và tiềm năng | 15 | Trang 1 và 5, giả định 20 hồ sơ, 15 giờ tiết kiệm và giá thử |
| Đổi mới | 15 | Trang 2 và 6, đối chiếu Excel, AutogenAI, hai tính năng chuyên ngành cần kiểm chứng |
| Phương pháp AI | 25 | Trang 3–4 và 7–8, slide 7–10 và 13, phép thử có đối chứng |
| Thiết kế và kiến trúc | 15 | Slide 3–10 và video từ ứng dụng thật |
| Khả thi và rủi ro | 10 | Trang 3–4 và 7–8, quyền chia sẻ, giả lập dữ liệu, giới hạn và kế hoạch tích hợp |

## Kịch bản trực tiếp

| Mốc | Thao tác và lời dẫn |
|---|---|
| 0–20 giây | Mở gói cầu An Phú. “Nếu cả sáu tiêu chí đều đạt, anh chị có sẵn sàng nộp không?” |
| 20–40 giây | Mở Sàng lọc năng lực, bấm HSMT trang 2. Chỉ ra doanh thu bình quân 150 tỷ và hai hợp đồng đạt ngưỡng. |
| 40–65 giây | Mở Rà soát BPTC. Bấm trang 2 và trang 1 của HSMT. Chỉ ra cầu Bình An ở Đồng Nai còn sót trong hồ sơ cầu An Phú. |
| 65–85 giây | Mở hạng mục khe co giãn. Phân biệt chưa tìm thấy bằng chứng với kết luận hồ sơ thiếu. Giải thích vai trò của tên gọi khác và mô hình cục bộ. |
| 85–100 giây | Lưu ghi chú, xuất báo cáo. Kết bằng câu hỏi đo lường “Mỗi giờ kỹ sư có thể kiểm tra thêm bao nhiêu gói mà không bỏ sót lỗi nghiêm trọng?” |

## Câu hỏi cần sẵn sàng trả lời

**Kết quả 10/12 chứng minh được gì?** Phép thử nội bộ đo đoạn đúng ở vị trí đầu, gồm 12 cặp giả lập có đoạn nhiễu và tên gần nghĩa đã biết. Chưa dùng để suy ra độ chính xác ngoài thực tế. Hai tình huống thất bại là nạo vét và đóng cọc tre. Có thể chạy lại trong repo ứng dụng.

**Điểm nào đã dùng VNPT?** Bộ nối cho SmartBot đã kiểm thử bằng phản hồi giả lập qua giao thức nội bộ. Tài khoản và ánh xạ API của BTC còn thiếu. SmartReader OCR là kế hoạch. Demo chính chạy bộ quy tắc, truy xuất và mô hình cục bộ. Không trình bày kết quả này như hiệu năng VNPT.

**Vì sao khách hàng trả phí?** Kiểm chứng mức 1,5 triệu đồng/đội/tháng bằng số giờ tiết kiệm sau khi tính thời gian xử lý cảnh báo sai. Với giả định 200.000 đồng/giờ, khách hàng cần tiết kiệm tối thiểu 7,5 giờ để bù chi phí dịch vụ.

**Dữ liệu có rời thiết bị không?** Chế độ cục bộ lưu văn bản ở IndexedDB. Chỉ khi có cấu hình và kỹ sư xác nhận mới gửi tên công tác cùng các đoạn xem trước. Cần quy trình ẩn danh, phân quyền, mã hóa và thỏa thuận lưu trữ trước khi dùng hồ sơ thật.

**Có bảo đảm thắng thầu không?** Không. Sản phẩm hỗ trợ sàng lọc và rà lỗi. Giá, cạnh tranh và đánh giá của bên mời thầu nằm ngoài phép đo. Người phụ trách phải kiểm tra hồ sơ gốc và quyết định.

## Trước khi gửi

Kiểm tra tài khoản đội, tên đội đăng ký, thành viên, ngôn ngữ và yêu cầu định dạng của cổng. Tải tài liệu trực tiếp lên cổng theo trường tương ứng, kiểm tra quyền xem nếu sử dụng đường dẫn chia sẻ. Đối chiếu kỹ các giả định với nhóm. Lưu biên nhận sau khi gửi. Video và slide sử dụng ảnh giao diện, dữ liệu giả lập cùng minh họa cầu do ImageGen tạo cho dự án. [Bảng giấy phép phần mềm](https://github.com/Little-Boy-z-BidToSite/bidtosite-app/blob/main/public/THIRD_PARTY.txt).


