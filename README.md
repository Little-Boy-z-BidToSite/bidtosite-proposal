# BidToSite cho VNPT AI Hackathon 2026

**Track 1 – The Dreamer, đề bài 06 của G-AsiaPacific.** [Thể lệ và các mốc chính thức](https://vnptai.io/sovereign-intelligence-now) ghi hạn vòng 1 ngày 26/12/2026. Đối chiếu giờ khóa và các trường nhập thực tế trong [cổng thi](https://hackathon.vnptai.io/) trước khi nộp. Đẩy tệp lên GitHub không đồng nghĩa với việc đã nộp bài.

## Bộ tài liệu song ngữ

- [Proposal DOCX](BidToSite-Proposal-VI-EN.docx) gồm 14 trang. Tiếng Việt ở trang 1–7, tiếng Anh ở trang 8–14.
- [Pitch PPTX](BidToSite-Pitch-VI-EN.pptx) gồm 23 slide Việt–Anh, có ghi chú thuyết trình và nguồn.
- [Demo MP4](BidToSite-Demo-VI-EN.mp4) dài 66 giây, có phụ đề song ngữ và không có âm thanh. Video bổ trợ là tùy chọn.
- [Bảng rà soát 17 tiêu chí](REVIEW.md) ghi rõ trang, slide và giới hạn của từng bằng chứng. [Phép thử PCM và 18 hạng mục mới](TESTS.md) dùng [ứng dụng BidToSite](https://github.com/Little-Boy-z-BidToSite/bidtosite-app).

**Mục 3.2** ở trang 3 và 10, slide 6–9. [Bảng 15 việc sau gộp](ROBUSTNESS.md) ghi nhận bảy việc cho đầu ra khác cả PCM và bidlint trong cấu hình đã thử. Bác thêm hai việc, giữ mẫu số 15 thì còn 5/15 (33,33%). Xem [cách thử trước khi triển khai](PROTOCOL-36.md), [bốn tổ hợp đầu vào và 21 cặp bị bác](results36.json), [mốc đối chiếu lịch máy và giá](MERGED.md) cùng [đối chiếu ban đầu và sáu giải pháp liên quan](COMPARISON.md). Tỷ lệ do nhóm tính, chưa được BTC xác nhận.

[Bằng chứng công khai và cách chạy lại](PUBLIC.md) gồm bốn ngưỡng doanh thu, sáu hạng mục, hai bộ thử ngữ cảnh và hai PDF gốc. Xem [phiên bản ứng dụng đã kiểm tra](https://github.com/Little-Boy-z-BidToSite/bidtosite-app/tree/a5a60a2). Chưa sử dụng hồ sơ dự thầu của khách hàng.

Số trang và số slide do đội lựa chọn cho bản song ngữ. Kiểm tra lại định dạng và dung lượng từng trường trên cổng khi nộp.

## Tóm tắt dùng trên cổng thi

Trong hồ sơ cầu An Phú giả lập, nhà thầu đạt cả sáu điều kiện năng lực đã nhận diện nhưng vẫn còn năm cảnh báo, trong đó có tên một cây cầu khác ở trang 2. BidToSite giúp trưởng phòng chọn gói để giao cho kỹ sư và giúp kỹ sư đối chiếu biện pháp thi công với hồ sơ mời thầu, tiêu chuẩn và bảng tiên lượng. Bộ quy tắc kiểm tra các ngưỡng số. Mô hình cục bộ xếp hạng đoạn mô tả thao tác. Kỹ sư mở nguồn, ghi cách xử lý và xuất báo cáo. Nhóm sẽ đo số gói sàng lọc mỗi giờ và lỗi nghiêm trọng còn sót. Nếu đi tiếp, nhóm dự kiến thử VNPT SmartBot để chọn bằng chứng hoặc trả về kết quả rỗng khi thiếu căn cứ.

In a synthetic An Phú Bridge bid, the contractor passes all six identified eligibility checks, yet five alerts remain. Page two even names a different bridge. BidToSite helps managers allocate engineering time and helps engineers compare construction methods with tender requirements, standards and the bill of quantities. Rules check numeric thresholds. A local model ranks passages describing how work is done. Engineers open the source, record decisions and export a report. The team plans to measure tenders screened per engineering hour and critical errors remaining after review. If selected, the team will test whether VNPT SmartBot can identify supporting text or abstain when evidence is missing.

## Đối chiếu thang điểm vòng 1

| Nhóm | Điểm tối đa | Trang VI / EN | Slide | Bằng chứng chính |
|---|---:|---|---|---|
| Phù hợp | 20 | 1, 3–4 / 8, 10–11 | 2–5, 10–11, 20, 23 | Vai trò người dùng, vụ Khánh Hòa, điều kiện công khai và lỗi PDF |
| Giá trị và tiềm năng | 15 | 1–2, 5–6 / 8–9, 12–13 | 3–5, 17–19, 21 | Quy mô, giờ công, chi phí và điều kiện dừng |
| Đổi mới sáng tạo | 15 | 2–4 / 9–11 | 6–11, 17–19 | Đối chứng PCM và bidlint, 21 cách bỏ hai việc và kế hoạch tiếp cận |
| Phương pháp AI | 25 | 4–7 / 11–14 | 10–16, 21–22 | Xếp hạng, phiên bản bị hủy, cách xử lý khi thiếu đáp án |
| Thiết kế và kiến trúc | 15 | 1, 5, 7 / 8, 12, 14 | 3–5, 15–16, 22 | Luồng dữ liệu, kiểm tra dẫn chứng và đầu ra MVP |
| Khả thi và rủi ro | 10 | 4–7 / 11–14 | 15–16, 20–23 | Quyền sử dụng, tệp gốc, lỗi trích dẫn và mất kết nối |

## Kịch bản thuyết trình trực tiếp trong 100 giây

Kịch bản này dành cho người thao tác ứng dụng khi trình bày. Video đính kèm có thời lượng riêng là 66 giây.

| Mốc | Thao tác và lời dẫn |
|---|---|
| 0–20 giây | Mở gói cầu An Phú. “Nếu cả sáu tiêu chí đều đạt, anh chị có sẵn sàng nộp không?” |
| 20–40 giây | Mở Sàng lọc năng lực, bấm HSMT trang 2. Chỉ ra doanh thu bình quân 150 tỷ và hai hợp đồng đạt ngưỡng. |
| 40–65 giây | Mở Rà soát BPTC. Bấm trang 2 và trang 1 của HSMT. Chỉ ra cầu Bình An ở Đồng Nai còn sót trong hồ sơ cầu An Phú. |
| 65–85 giây | Mở hạng mục khe co giãn. Phân biệt chưa tìm thấy bằng chứng với kết luận hồ sơ thiếu. Giải thích vai trò của tên gọi khác và mô hình cục bộ. |
| 85–100 giây | Lưu ghi chú, xuất báo cáo. Kết bằng câu hỏi đo lường “Mỗi giờ kỹ sư có thể kiểm tra thêm bao nhiêu gói mà không bỏ sót lỗi nghiêm trọng?” |

## Câu hỏi cần sẵn sàng trả lời

**Kết quả 10/12 chứng minh được gì?** Trong 12 truy vấn trên cùng 24 đoạn giả lập, khớp tên đưa câu đích lên đầu 1 lần, thêm trọng số và tên khác được 2 lần, thêm Naive Bayes được 10 lần. Chưa dùng để suy ra độ chính xác ngoài thực tế. Hai tình huống thất bại là nạo vét và đóng cọc tre. Khi bỏ đáp án, cả 12 truy vấn vẫn trả gợi ý. Xem [cách chạy lại](EVIDENCE.md).

**Đã tích hợp VNPT đến đâu?** Bộ nối cho SmartBot đã kiểm thử bằng phản hồi giả lập qua giao thức nội bộ. Tài khoản và ánh xạ API của BTC còn thiếu. SmartReader OCR là kế hoạch. Demo chính chạy bộ quy tắc, truy xuất và mô hình cục bộ. Không trình bày kết quả này như hiệu năng VNPT.

**Khi nào mức phí dự kiến hợp lý?** Kiểm chứng mức 1,5 triệu đồng/đội/tháng bằng số giờ tiết kiệm sau khi tính thời gian xử lý cảnh báo sai. Với giả định 200.000 đồng/giờ, cần tiết kiệm 7,5 giờ. Nếu một giờ chỉ tạo ra 80.000 đồng, cần tiết kiệm 18,75 giờ.

**Dữ liệu có rời thiết bị không?** Chế độ cục bộ lưu văn bản ở IndexedDB. Chỉ khi có cấu hình và kỹ sư xác nhận mới gửi tên công tác cùng các đoạn xem trước. Cần quy trình ẩn danh, phân quyền, mã hóa và thỏa thuận lưu trữ trước khi dùng hồ sơ thật.

**Có bảo đảm thắng thầu không?** Không. Sản phẩm hỗ trợ sàng lọc và rà lỗi. Giá, cạnh tranh và đánh giá của bên mời thầu nằm ngoài phép đo. Người phụ trách phải kiểm tra hồ sơ gốc và quyết định.

## Trước khi gửi

Kiểm tra tài khoản đội, tên đội đăng ký, thành viên, ngôn ngữ và yêu cầu định dạng của cổng. Tải tài liệu trực tiếp lên cổng theo trường tương ứng, kiểm tra quyền xem nếu sử dụng đường dẫn chia sẻ. Đối chiếu kỹ các giả định với nhóm. Lưu biên nhận sau khi gửi. Video và slide sử dụng ảnh giao diện, dữ liệu giả lập cùng minh họa cầu do ImageGen tạo cho dự án. [Bảng giấy phép phần mềm](https://github.com/Little-Boy-z-BidToSite/bidtosite-app/blob/main/public/THIRD_PARTY.txt).
