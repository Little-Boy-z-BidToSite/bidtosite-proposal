# Kiểm chứng trước khi nộp • BidToSite

Các phép thử dùng [ứng dụng 445473a](https://github.com/Little-Boy-z-BidToSite/bidtosite-app/tree/445473a0458f59bba186d3b6473d91aa548f1c3c) đã cố định trước khi viết ca mới. Dữ liệu tổng hợp bằng tiếng Việt, không dùng hồ sơ của khách hàng, không gọi VNPT. [Kết quả ban đầu](EVIDENCE.md) vẫn giữ nguyên để so sánh.

## So sánh trực tiếp với một công cụ kiểm hồ sơ

[Proposal Compliance Matrix, PCM 0f7e329](https://github.com/RichieGarafola/proposal-compliance-matrix/tree/0f7e329e7d858f84f5c1414dac494f7e3deda209) đối chiếu yêu cầu với nội dung hồ sơ trước khi nộp. Công cụ dùng TF-IDF và cosine, gắn nhãn COMPLIANT khi độ tương đồng từ 0,25. [Bộ so khớp](https://github.com/RichieGarafola/proposal-compliance-matrix/blob/0f7e329e7d858f84f5c1414dac494f7e3deda209/src/matcher.py) chạy nguyên bản, gồm cả cấu hình từ dừng tiếng Anh. Đây là kiểm tra hành vi trên dữ kiện Việt Nam. Mỗi hệ thống nhận đúng định dạng đầu vào của mình. PCM nhận ba yêu cầu và ba tóm tắt, BidToSite nhận hồ sơ An Phú, trường năng lực và danh mục tiêu chuẩn. BidToSite có lợi thế từ dữ liệu có cấu trúc và quy tắc sẵn có. Chưa so hiệu năng chung hoặc chạy toàn bộ giao diện PCM.

| Chỉ thay một dữ kiện mỗi lần | PCM trước → sau | BidToSite trước → sau |
|---|---|---|
| Hai hợp đồng cần đạt 60 tỷ mỗi hợp đồng. Đổi 62 thành 59, giữ 85 và 40 | 0,8081 → 0,8081 | Đạt → xem xét liên danh |
| Bản thi công đổi An Phú thành Bình An | 1,0000 → 0,9199 | Không báo sai tên → báo sai tên trang 2 |
| Bản thi công đổi TCVN 2737 từ 2023 về 1995 | 1,0000 → 0,9075 | Không báo bản cũ → yêu cầu xem lại bản 1995 trang 4 |

PCM ghép đúng cả ba phần và giữ nhãn COMPLIANT trong cả ba lần đổi. Nhãn đo độ phủ theo từ vựng. Kỹ sư quyết định liệu tiêu chuẩn cũ có được phép áp dụng theo hợp đồng hay không. Hành vi “không báo” chỉ xét lỗi đang thử.

**Mẫu số cho tiêu chí 3.2.** Mỗi nhu cầu dưới đây tính một lần. Tác vụ dùng chung căn cứ vào mô tả, mã nguồn và kết quả sẵn có. Ba tác vụ riêng có thử nghiệm đổi đầu vào.

| Nhu cầu của người rà | PCM | BidToSite |
|---|---|---|
| 1. Tìm đoạn liên quan đến yêu cầu | Có | Có |
| 2. Xem các đoạn thay thế | Có | Có |
| 3. Xem mức độ đáp ứng tổng hợp | Có | Có, theo điều kiện nhận diện |
| 4. Xuất báo cáo | CSV | TXT |
| 5. Tách yêu cầu bắt buộc và mong muốn theo nhãn của ma trận | Có | Chưa hỗ trợ kiểu nhãn này |
| 6. Đếm hợp đồng đạt ngưỡng tiền | Nhãn giữ nguyên | Thay đổi quyết định |
| 7. Báo sai định danh dự án giữa hai tài liệu | Nhãn giữ nguyên | Có cảnh báo |
| 8. Đối chiếu tình trạng phiên bản tiêu chuẩn | Nhãn giữ nguyên | Có cảnh báo |

Tỷ lệ tác vụ tạo thêm đầu ra chuyên ngành là **3/8 = 37,5%** so với PCM. Nếu gộp hai thao tác tìm đoạn thành một, tỷ lệ là 3/7. Nếu gộp tên và tiêu chuẩn thành một kiểm tra nhất quán, tỷ lệ là 2/7, thấp hơn 30%. Mẫu số do nhóm chọn, không phải cách tính được BTC xác nhận. [VDT Tools](https://viendaotaocanbo.edu.vn/cong-cu/dau-thau/ai-kiem-tra-hsdt/) cũng so ngưỡng, trích nguyên văn và chạy chế độ cục bộ trên máy chủ của Viện. [AutogenAI](https://autogenai.com/uk/product-qualify-and-extract/) hỗ trợ phân tích yêu cầu và chọn gói. Chưa thử hai dịch vụ này nên không tính tính năng chưa rõ là thiếu. Không dùng công cụ chỉ lọc thông báo để chứng minh mức khác biệt trong bản mới.

## Thử thách với phương án đã bị hủy

[18 hạng mục mới](holdout.json) được viết sau khi đóng băng mô hình. Nhóm biết cơ chế xếp hạng nên đây là phép thử chẩn đoán, chưa phải kiểm định độc lập. Mỗi hạng mục có một câu mô tả, một dòng giá và một câu phủ định hoặc hẹn bổ sung. Đổi vị trí câu đúng theo nhóm ba mục. Mỗi câu là một trang văn bản mô phỏng, đưa cả 54 trang vào cùng lượt tìm. Ở biến thể khó, thay dòng giá bằng một mô tả đã hủy cố tình dùng các cụm từ quen thuộc với mô hình. Không cộng gộp các dòng trong bảng.

| Điều kiện | Đúng đầu tiên | Đúng trong ba | Có gợi ý | Lọc thêm bằng cụm từ |
|---|---:|---:|---:|---|
| 54 đoạn có giá và câu phủ định | 18/18 | 18/18 | 18/18 | 18 đúng |
| Đảo thứ tự 54 đoạn | 18/18 | 18/18 | 18/18 | 18 đúng |
| Thêm 246 dòng hành chính ít liên quan | 18/18 | 18/18 | 18/18 | 18 đúng |
| Thay giá bằng phương án đã hủy | 0/18 | 18/18 | 18/18 | 18 đúng |
| Bỏ đáp án khỏi bộ ban đầu, còn 53 đoạn | — | — | 18/18 | 4 từ chối, 14 còn gợi ý |
| Bỏ đáp án khỏi bộ có phương án đã hủy | — | — | 18/18 | 12 từ chối, 6 còn gợi ý |

Bộ lọc đối chứng chỉ nằm trong mã thử, viết sau khi biết mẫu. Bộ lọc loại năm cụm từ cố định rồi chọn ứng viên còn lại đầu tiên. Trên các mẫu đã biết, bộ lọc đơn giản đã lấy lại 18 câu đúng. Gợi ý còn lại có thể nói về hạng mục khác. Việc trả gợi ý không tự tạo quyết định tuân thủ. Thử 300 dòng rời chưa đo được tốc độ và độ chính xác đọc PDF 300 trang.

**Điều kiện thử SmartBot.** Đóng băng ba đoạn trước khi thử. Đánh giá cả cách lấy đầu tiên, bộ lọc trên và một bộ lọc bổ sung ràng buộc đúng hạng mục. So với SmartBot trên cách diễn đạt chưa thấy, phủ định kép, sai công tác và câu sửa đổi. Kỹ sư gắn nhãn đoạn có hiệu lực hoặc rỗng trước khi xem đầu ra. Đo tỷ lệ chọn đúng, số lần dẫn sai khi không có đáp án, tỷ lệ từ chối nhầm, chi phí và thời gian. Chỉ mở rộng nếu tăng ít nhất 10 điểm phần trăm trên câu diễn đạt khác so với đối chứng cục bộ tốt nhất, không tăng số lần dẫn sai và đạt ngưỡng chất lượng chung. Nếu không đạt, dùng bộ lọc và duyệt tay. Với 2/12 câu cũ ngoài ba gợi ý, cần tìm lại trước khi gửi. Không chấm lỗi truy xuất thành lỗi đọc.

## Reproduction

In a terminal in this repository, set up the pinned application next to it with Node 22 and npm ci. The Python comparison used pandas 3.0.0 and scikit-learn 1.8.0. Run the following commands in an isolated test directory or checkout. Do not use client documents.

~~~sh
git clone https://github.com/Little-Boy-z-BidToSite/bidtosite-app.git ../bidtosite-app
git -C ../bidtosite-app checkout 445473a0458f59bba186d3b6473d91aa548f1c3c
npm --prefix ../bidtosite-app ci
git clone https://github.com/RichieGarafola/proposal-compliance-matrix.git ../pcm
git -C ../pcm checkout 0f7e329e7d858f84f5c1414dac494f7e3deda209
python -m pip install pandas==3.0.0 scikit-learn==1.8.0
node probe.mjs ../bidtosite-app
node challenge.mjs ../bidtosite-app ../test-input.json
python compare_pcm.py ../pcm ../test-input.json
~~~

**What changed.** The frozen PCM matcher located all three relevant sections. Three one-field changes preserved its similarity labels while changing the corresponding BidToSite outputs. This covers three of eight team-defined tasks. The new withdrawal test moved every correct passage to second or third place. A template-aware filter recovered all 18 but still suggested text in six of 18 no-answer cases with a withdrawn procedure. SmartBot has yet to be tested against stronger local alternatives.
