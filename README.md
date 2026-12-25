# BidToSite cho VNPT AI Hackathon 2026

**Track 1 – The Dreamer, đề bài 06 của G-AsiaPacific.** [Thể lệ và các mốc chính thức](https://vnptai.io/sovereign-intelligence-now) ghi hạn vòng 1 ngày 26/12/2026. Đối chiếu giờ khóa và các trường nhập thực tế trong [cổng thi](https://hackathon.vnptai.io/) trước khi nộp. Đẩy tệp lên GitHub không đồng nghĩa với việc đã nộp bài.

## Bộ tài liệu song ngữ

- [Proposal DOCX](BidToSite-Proposal-VI-EN.docx) gồm 14 trang. Tiếng Việt ở trang 1–7, tiếng Anh ở trang 8–14.
- [Pitch PPTX](BidToSite-Pitch-VI-EN.pptx) gồm 20 slide Việt–Anh, có ghi chú thuyết trình và nguồn.
- [Demo MP4](BidToSite-Demo-VI-EN.mp4) dài 66 giây, có phụ đề song ngữ và không có âm thanh. Video tùy chọn giữ bản trước, chưa có phần khảo sát mới.
- [Bảng rà soát 17 tiêu chí](REVIEW.md) ghi rõ trang, slide và giới hạn của từng bằng chứng. [Phép thử PCM và 18 hạng mục mới](TESTS.md) dùng [ứng dụng BidToSite](https://github.com/Little-Boy-z-BidToSite/bidtosite-app).

**Mục 3.2** ở trang 7 và 14, slide 15–16. [Cách đếm và giới hạn](REALITY.md) cho thấy 10/21 việc cho kết quả khác cả PCM và bidlint sau khi gộp cảnh báo tên và phiên bản. Gộp thêm lịch máy với bảo lãnh rồi bác bất kỳ hai việc còn **7/20 (35%)**. Gộp luôn số đêm trước khi bác hai thì còn 6/19 (31,58%). Xem [quy tắc đã chốt](PROTOCOL-39.md) và [16 ca cùng các cặp bị bác](results39.json). Phạm vi là hai bộ xử lý đã thử. BTC chưa xác nhận cách chia việc.

**Thử khảo sát** ở trang 2 và 9, slide 5–6. Trong [ứng dụng](https://github.com/Little-Boy-z-BidToSite/bidtosite-app/tree/cb737f4), chọn cầu An Phú → Khảo sát → Nạp ví dụ VT-07. Đổi báo giá, kiểm tra xác nhận nào còn hiệu lực. Ảnh tùy chọn chỉ lưu trên máy. Khoản 60 triệu và hai đêm thiếu là giả lập.

[Bằng chứng công khai và cách chạy lại](PUBLIC.md) gồm bốn ngưỡng doanh thu, sáu hạng mục, hai bộ thử ngữ cảnh và hai PDF gốc. [HSMT thứ ba và phép thử OCR](OCR.md) kiểm tra thêm sáu chuỗi số và tình huống thiếu lớp chữ. Xem [phép thử FastViLR và chọn phiên bản](EXPERIMENT.md) và [ứng dụng có chức năng tách báo cáo](https://github.com/Little-Boy-z-BidToSite/bidtosite-app/tree/cb737f4). Chưa sử dụng hồ sơ dự thầu của khách hàng.

Số trang và số slide do đội lựa chọn cho bản song ngữ. Kiểm tra lại định dạng và dung lượng từng trường trên cổng khi nộp.

## Các phép thử bổ sung

- [64 lượt mô phỏng, hai tình huống bảo lãnh và ngưỡng hòa vốn](PILOT.md). Thời gian sàng lọc trong nghiên cứu là của hệ thống khác.
- [Bảng mở thầu cầu Vantage](BRIDGE.md). Không quy đổi thời gian máy thành thời gian kỹ sư.
- [So với Tender Radar cục bộ và công thức chuyên biệt](DECISIONS.md). Nếu loại hai việc và gộp tiếp hai việc lịch, kết quả còn 4/14, dưới 30%.

## Tóm tắt dùng trên cổng thi

Trong hồ sơ cầu An Phú giả lập, nhà thầu đạt cả sáu điều kiện năng lực đã nhận diện nhưng vẫn còn năm cảnh báo, trong đó có tên một cây cầu khác ở trang 2. BidToSite giúp trưởng phòng chọn gói để giao cho kỹ sư và giúp kỹ sư đối chiếu biện pháp thi công với hồ sơ mời thầu, tiêu chuẩn và bảng tiên lượng. Bộ quy tắc kiểm tra các ngưỡng số. Mô hình cục bộ xếp hạng đoạn mô tả thao tác. Kỹ sư mở nguồn, ghi cách xử lý và xuất báo cáo. Nhóm sẽ đo số gói sàng lọc mỗi giờ và lỗi nghiêm trọng còn sót. Nếu đi tiếp, nhóm dự kiến thử VNPT SmartBot để chọn bằng chứng hoặc trả về kết quả rỗng khi thiếu căn cứ.

In a synthetic An Phú Bridge bid, the contractor passes all six identified eligibility checks, yet five alerts remain. Page two even names a different bridge. BidToSite helps managers allocate engineering time and helps engineers compare construction methods with tender requirements, standards and the bill of quantities. Rules check numeric thresholds. A local model ranks passages describing how work is done. Engineers open the source, record decisions and export a report. The team plans to measure tenders screened per engineering hour and critical errors remaining after review. If selected, the team will test whether VNPT SmartBot can identify supporting text or abstain when evidence is missing.

## Cách đọc bộ hồ sơ

| Nội dung | Trang VI / EN | Slide |
|---|---|---|
| Hai quyết định tại cầu An Phú | 1 / 7 | 2–4 |
| Chọn bản áp dụng, tích hợp VNPT SmartBot | 2 / 8 | 5–7 |
| Đánh giá AI và dữ liệu công khai | 1, 3, 5, 6 / 7, 9, 11, 12 | 8–12 |
| Đối chứng và khác biệt | 6 / 12 | 13 |
| Giá thử, kênh tiếp cận | 4 / 10 | 14–15 |
| Kế hoạch thử nghiệm và nghiệm thu | 5 / 11 | 16–17 |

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

**Khi nào mức phí dự kiến hợp lý?** Bản cục bộ thử giá 490.000 đồng mỗi đội mỗi tháng. Nếu bớt 27 phút mỗi gói với giá trị giờ công 80.000 đồng, 10 gói còn âm 130.000 đồng, 14 gói dư 14.000 đồng và 20 gói dư 230.000 đồng. Chưa đo thực địa. Chi phí SmartBot phải được đánh giá riêng.

**Dữ liệu có rời thiết bị không?** Chế độ cục bộ lưu văn bản ở IndexedDB. Chỉ khi có cấu hình và kỹ sư xác nhận mới gửi tên công tác cùng các đoạn xem trước. Cần quy trình ẩn danh, phân quyền, mã hóa và thỏa thuận lưu trữ trước khi dùng hồ sơ thật.

**Có bảo đảm thắng thầu không?** Không. Sản phẩm hỗ trợ sàng lọc và rà lỗi. Giá, cạnh tranh và đánh giá của bên mời thầu nằm ngoài phép đo. Người phụ trách phải kiểm tra hồ sơ gốc và quyết định.

## Trước khi gửi

Kiểm tra tài khoản đội, tên đội đăng ký, thành viên, ngôn ngữ và yêu cầu định dạng của cổng. Tải tài liệu trực tiếp lên cổng theo trường tương ứng, kiểm tra quyền xem nếu sử dụng đường dẫn chia sẻ. Đối chiếu kỹ các giả định với nhóm. Lưu biên nhận sau khi gửi. Video và slide sử dụng ảnh giao diện, dữ liệu giả lập cùng minh họa cầu do ImageGen tạo cho dự án. [Bảng giấy phép phần mềm](https://github.com/Little-Boy-z-BidToSite/bidtosite-app/blob/main/public/THIRD_PARTY.txt).
