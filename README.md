# BidToSite cho VNPT AI Hackathon 2026

**Track 1 – The Dreamer, đề bài 06 của G-AsiaPacific.** [Thể lệ và các mốc chính thức](https://vnptai.io/sovereign-intelligence-now) ghi hạn vòng 1 ngày 26/12/2026. Đối chiếu giờ khóa và các trường nhập thực tế trong [cổng thi](https://hackathon.vnptai.io/) trước khi nộp. Đẩy tệp lên GitHub không đồng nghĩa với việc đã nộp bài.

## Bộ tài liệu song ngữ

- [Proposal DOCX](BidToSite-Proposal-VI-EN.docx) gồm 14 trang. Tiếng Việt ở trang 1–7, tiếng Anh ở trang 8–14. Trang 1 và 8 có liên kết video, slide, mã nguồn và bảng đối chứng. [PDF để xem nhanh](BidToSite-Proposal-VI-EN.pdf) có cùng nội dung.
- [Pitch PPTX](BidToSite-Pitch-VI-EN.pptx) gồm 20 slide Việt–Anh, có ghi chú thuyết trình và nguồn.
- [Demo MP4](BidToSite-Demo-VI-EN.mp4) dài 100 giây, Full HD, không lời, có phụ đề Việt–Anh hiển thị sẵn. [Xem trực tiếp](<https://cdn.jsdelivr.net/gh/Little-Boy-z-BidToSite/bidtosite-proposal@9b6441526e3d833a11a60e15173047bd2344481b/BidToSite-Demo-VI-EN.mp4>). Cảnh khảo sát bắt đầu ở 00:34. [Phụ đề rời](BidToSite-Demo-VI-EN.srt) dành cho biên tập, không cần tải thêm khi xem.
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

## Video và kịch bản trình bày trong 100 giây

[Video song ngữ](BidToSite-Demo-VI-EN.mp4) dùng dữ liệu giả lập của gói cầu An Phú trên [ứng dụng đã kiểm tra](https://github.com/Little-Boy-z-BidToSite/bidtosite-app/tree/e3cff37ed103654b42e1779370df8ae8a43fb0d2). Xem thêm [cách dựng và kiểm tra](demo/README.md). Tình huống tương ứng trang 2 và 9 của proposal, slide 5–6. Mỗi đoạn là các trạng thái giao diện đã ghi lại và dựng rút gọn. Thời lượng không dùng để đo tốc độ xử lý.

| Thời gian | Thao tác và điểm cần quan sát |
|---|---|
| 00:00–00:16 | Mở ba tài liệu, kiểm tra doanh thu và hai hợp đồng. Sáu tiêu chí đạt vẫn chưa đủ để nộp. |
| 00:16–00:34 | Mở biện pháp thi công trang 2. Tên cầu Bình An và địa điểm cũ còn sót. Ghi chú sửa. Kiểm tra bản vẽ nếu thiếu căn cứ cho khe co giãn. |
| 00:34–00:46 | Mở Khảo sát, nạp ví dụ VT-07. Xác định bên trả phí. Ghi xe không qua cổng, điểm sang tải và mã biên bản. Ảnh là tùy chọn. |
| 00:46–01:05 | Đối chiếu đúng chặng. 800 tấn × 75.000 đ/tấn = 60 triệu. Với giá dự thầu 5 tỷ và chi phí nền 4,75 tỷ, biên lãi từ 5% còn 3,8%. TC-03 cần 10 đêm, có 8. Xác nhận đã rà hai dòng. |
| 01:05–01:23 | Chuyển sang BG-02. Khi chưa kiểm tra, VT-07 chờ xác minh. Sau khi xác nhận phí đã nằm trong báo giá, phí cộng thêm về 0. Giữ nguyên chi phí nền trong phép thử. Xác nhận TC-03 giữ nguyên. |
| 01:23–01:29 | Xác nhận lại VT-07 rồi tăng từ 30 lên 31 giờ, mỗi đêm 3 giờ. Lúc này cần 11 đêm, thiếu 3 và chỉ TC-03 mở lại. Đây là ca thử bổ sung sau ví dụ chính. |
| 01:29–01:40 | Xem trích đoạn báo cáo. Người phụ trách quyết định sửa và nộp. Ảnh lưu tại máy không đi kèm báo cáo. |

## Câu hỏi cần sẵn sàng trả lời

**Kết quả 10/12 chứng minh được gì?** Trong 12 truy vấn trên cùng 24 đoạn giả lập, khớp tên đưa câu đích lên đầu 1 lần, thêm trọng số và tên khác được 2 lần, thêm Naive Bayes được 10 lần. Chưa dùng để suy ra độ chính xác ngoài thực tế. Hai tình huống thất bại là nạo vét và đóng cọc tre. Khi bỏ đáp án, cả 12 truy vấn vẫn trả gợi ý. Xem [cách chạy lại](EVIDENCE.md).

**Đã tích hợp VNPT đến đâu?** Bộ nối cho SmartBot đã kiểm thử bằng phản hồi giả lập qua giao thức nội bộ. Tài khoản và ánh xạ API của BTC còn thiếu. SmartReader OCR là kế hoạch. Demo chính chạy bộ quy tắc, truy xuất và mô hình cục bộ. Không trình bày kết quả này như hiệu năng VNPT.

**Khi nào mức phí dự kiến hợp lý?** Bản cục bộ thử giá 490.000 đồng mỗi đội mỗi tháng. Nếu bớt 27 phút mỗi gói với giá trị giờ công 80.000 đồng, 10 gói còn âm 130.000 đồng, 14 gói dư 14.000 đồng và 20 gói dư 230.000 đồng. Chưa đo thực địa. Chi phí SmartBot phải được đánh giá riêng.

**Dữ liệu có rời thiết bị không?** Chế độ cục bộ lưu văn bản ở IndexedDB. Chỉ khi có cấu hình và kỹ sư xác nhận mới gửi tên công tác cùng các đoạn xem trước. Cần quy trình ẩn danh, phân quyền, mã hóa và thỏa thuận lưu trữ trước khi dùng hồ sơ thật.

**Có bảo đảm thắng thầu không?** Không. Sản phẩm hỗ trợ sàng lọc và rà lỗi. Giá, cạnh tranh và đánh giá của bên mời thầu nằm ngoài phép đo. Người phụ trách phải kiểm tra hồ sơ gốc và quyết định.

## Trước khi gửi

Kiểm tra tài khoản đội, tên đội đăng ký, thành viên, ngôn ngữ và yêu cầu định dạng của cổng. Tải tài liệu trực tiếp lên cổng theo trường tương ứng, kiểm tra quyền xem nếu sử dụng đường dẫn chia sẻ. Đối chiếu kỹ các giả định với nhóm. Lưu biên nhận sau khi gửi. Video và slide sử dụng ảnh giao diện, dữ liệu giả lập cùng minh họa cầu do ImageGen tạo cho dự án. [Bảng giấy phép phần mềm](https://github.com/Little-Boy-z-BidToSite/bidtosite-app/blob/main/public/THIRD_PARTY.txt).
