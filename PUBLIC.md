# Thử trên dữ kiện công khai / Public evidence

Ngày đối chiếu 25/12/2026. Dữ liệu về bên mời thầu gồm số liệu được chép tay và tên công tác rút gọn. Nhóm tự viết các câu thử, dùng hồ sơ nhà thầu giả lập. Không sao chép hay chia sẻ hồ sơ dự thầu của doanh nghiệp. Chưa đo khả năng đọc nguyên tệp, tỷ lệ thắng thầu hoặc chất lượng API VNPT.

## 1. Doanh thu tối thiểu ở mục 2.2

| Nguồn DauThau.info | Kỳ tính | Ngưỡng (đồng) | Hạng mục chọn cho phép thử riêng |
|---|---|---:|---|
| [Cầu Trê, mã trang 1078217](https://dauthau.asia/thongbao/moithau/goi-thau-so-05-thi-cong-xay-dung-cong-trinh-nang-cap-mo-rong-cau-duong-gtnt-ap-thong-luu-xa-hoa-minh-cau-tre-1078217.html) | 3 năm | 2.442.331.000 | 10, 11 |
| [Đường và mương, 1084911](https://dauthau.asia/thongbao/moithau/goi-thau-so-01-xl-duong-va-muong-thoat-nuoc-ha-tang-khu-dan-cu-xen-dam-to-dan-pho-4-phuong-ha-huy-tap-1084911.html) | 3 năm | 7.358.000.000 | 22, 24 |
| [Thi công xây dựng, 1075466](https://dauthau.asia/thongbao/moithau/goi-thau-so-1-thi-cong-xay-dung-1075466.html) | 3 năm | 11.343.024.000 | 11, 12 |
| [Thi công xây dựng, 650319](https://dauthau.asia/thongbao/moithau/goi-thau-so-01-thi-cong-xay-dung-cong-trinh-650319.html) | 3 năm | 24.000.000.000 | Không lấy hạng mục |

Đây là mẫu thuận tiện, chỉ giữ các dòng có số tiền và kỳ tính rõ. [Dữ kiện](public-tenders.json) được nhập vào một mẫu câu thống nhất. Ở mỗi ngưỡng M, hai năm có doanh thu M trừ và cộng 100 triệu. Năm thứ ba bằng M trừ 3 đồng, bằng M, bằng M cộng 3 đồng hoặc bỏ trống. Nhãn chuẩn dùng tổng bằng số nguyên so với 3M. Ứng dụng tự tính bình quân. Kết quả đúng 16/16 nhánh gồm bốn dưới ngưỡng, bốn bằng, bốn trên và bốn cần xác minh. “Cần liên danh” là gợi ý xem xét khi thiếu ngưỡng trong bản thử. Quyền liên danh phụ thuộc điều khoản thực tế.

[PCM](https://github.com/RichieGarafola/proposal-compliance-matrix/tree/0f7e329e7d858f84f5c1414dac494f7e3deda209) được cung cấp mức bình quân tính sẵn và ba đoạn tóm tắt bằng tiếng Việt cho 12 ca đủ số. PCM tìm đúng đoạn doanh thu 12/12, nhưng điểm tương đồng 0,6555–0,9333 đều vượt ngưỡng COMPLIANT. Bốn hồ sơ dưới ngưỡng vẫn nói đúng chủ đề. Không dùng nhãn phủ từ vựng của PCM làm quyết định tài chính.

## 2. Đối chiếu sáu hạng mục

Hai bộ xử lý nhận cùng sáu nhãn và cùng câu minh họa ở từng lượt. Gói nguồn và số thứ tự nằm trong [mã thử](coverage-check.mjs). Chỉ xác định có mô tả còn áp dụng hay cần xem lại. Chưa đánh giá chất lượng biện pháp theo chuyên môn.

| Câu do nhóm đặt | Nên có mô tả | PCM gắn COMPLIANT | BidToSite trước sửa | BidToSite sau sửa |
|---|---:|---:|---:|---:|
| Mô tả đang áp dụng | 6 | 6 | 6 | 6 |
| Loại khỏi phạm vi | 0 | 6 | 0 | 0 |
| Phương án đã hủy | 0 | 6 | 6 | 0 |
| Chỉ nhắc giá | 0 | 6 | 6 | 0 |

PCM ghép đúng mục ở 24/24 câu. Hai cột BidToSite đo số mục ứng dụng đánh dấu đã tìm thấy. Chênh lệch 12 trường hợp do [sửa quy tắc nhận diện](https://github.com/Little-Boy-z-BidToSite/bidtosite-app/commit/22a0abb016b1fa2e36a92cc1e9ffc7c346e97f06) sau khi đã biết ca lỗi. Đây là kiểm tra hồi quy. Cụm từ mạnh như “bảng giá” cũng có thể loại một đoạn hợp lệ. Cần duyệt tay và đo cả lỗi bỏ sót.

## 3. Cách đếm khác biệt so với PCM

Giữ nguyên [tám tác vụ ban đầu](TESTS.md) và nêu rõ hai tác vụ bổ sung cho cả hai bên. Không tính riêng từng ca, số phiên bản hay ngưỡng tiền thành tính năng mới.

| Tác vụ nghiệp vụ | PCM | BidToSite |
|---|---|---|
| 1–4. Tìm đoạn phù hợp, xem phương án khác, tổng hợp mức đáp ứng, xuất báo cáo | Có | Có |
| 5. Tách yêu cầu bắt buộc và mong muốn | Có | Chưa có |
| 6. Tổng hợp theo tập hồ sơ (volume) | Có | Chưa có |
| 7. Kiểm tra ngưỡng tài chính bằng phép tính | Nhãn tương đồng giữ nguyên khi thiếu ngưỡng | Tính doanh thu và đếm hợp đồng |
| 8. Cảnh báo sai định danh giữa hai tệp | Nhãn giữ nguyên | Có |
| 9. Cảnh báo phiên bản tiêu chuẩn theo danh mục | Nhãn giữ nguyên | Có |
| 10. Phân biệt dòng giá, phủ định, bản đã hủy với mô tả thi công | Nhãn giữ nguyên | Giữ lại để duyệt |

Trong danh mục mở rộng, bốn đầu ra chuyên ngành chiếm 4/10. Gộp 8 và 9 còn 3/9. Nếu tính thêm hai tác vụ chung và gộp 8 với 9 thì chỉ còn 3/11. Đây là cách kiểm tra độ nhạy của cách đếm do nhóm chọn. Không tuyên bố ưu thế 40% trên thị trường. [VDT Tools](https://viendaotaocanbo.edu.vn/cong-cu/dau-thau/ai-kiem-tra-hsdt/) đã so ngưỡng và trích dẫn. [ThauSo](https://thauso.vn/) giới thiệu cả lập và rà hồ sơ. Chưa chạy hai dịch vụ này. PCM dùng từ dừng tiếng Anh, BidToSite có quy tắc tiếng Việt và dữ liệu có cấu trúc.

## 4. Tách lựa chọn ngữ cảnh khỏi truy xuất

[Chương trình đánh giá](context-check.mjs) cấp sẵn ba đoạn cho từng câu. Mỗi bộ có 12 ca cần chọn đúng và 12 ca cần từ chối. Các câu do nhóm viết theo mẫu, dùng lại sáu tên công tác. Đầu ra đúng cần trỏ vào đoạn đích và trích đủ câu hành động. Chỉ {} được tính là chủ động từ chối. Câu sai cấu trúc hay bị chặn được đếm riêng.

| Bộ thử | Đối chứng cục bộ chọn đúng khi có đáp án | Đưa dẫn chứng khi thiếu đáp án | Quy tắc biết trước mẫu |
|---|---:|---:|---|
| Nội dung cũ để tham khảo, giá, dự định tương lai | 0/12 | 12/12 | 12 đúng, 12 từ chối |
| Hai bản thi công và chỉ dẫn chọn số bản | 6/12 | 12/12 | 12 đúng, 12 từ chối |

Đối chứng cục bộ lọc theo tên, chặn cụm từ và xếp theo mô hình thao tác. Quy tắc biết trước mẫu được viết riêng trong bộ đo. Điều này cho thấy trước hết nên dùng quy tắc nếu tài liệu có cấu trúc ổn định. Hai bộ này dùng kiểm tra kết nối. So sánh chính phải dùng cách diễn đạt chưa thấy, khóa nhãn trước, giữ cùng ba đoạn cho mỗi bên và đối chiếu SmartBot với phương án cục bộ mạnh nhất. Ghi số câu từ chối nhầm, dẫn sai, thiếu câu đích trước khi đọc, thời gian và phí mỗi gói. Không có kết quả SmartBot thật.

## 5. Nhu cầu và giá

- [Chia sẻ của giám đốc Việt Hoàng](https://dauthau.asia/news/tin-tuc/tu-co-hoi-dau-tien-den-nguon-viec-on-dinh-nho-tiep-can-thi-truong-msc-voi-dauthau-info-1933.html) do nhà cung cấp đăng mô tả việc dùng VIP1 để tìm cơ hội. Đây là bằng chứng thứ cấp về hành vi tìm gói. Chưa xác nhận nhu cầu mua BidToSite của doanh nghiệp đó.
- [ThauSo](https://thauso.vn/) niêm yết gói Chuyên nghiệp 499.000 đồng/tháng và gói Doanh nghiệp 1.499K. Phạm vi và số tài khoản khác nhau. Không suy ra mức sẵn lòng trả cho BidToSite.
- [SmartBot GenAI 01](https://vnptai.io/smartbot/vi/price) công bố 30.250.000 đồng/tháng cho 50.000 yêu cầu. 605 đồng mỗi yêu cầu chỉ đạt khi dùng hết. Với hai đội, mỗi đội 200 lượt/tháng, nếu phải mua cả gói thì chi phí hiệu dụng là 75.625 đồng/lượt. Với phí 1,5 triệu và 0,3 triệu hỗ trợ mỗi đội, cần tròn lên 26 đội để bù riêng gói đó và hỗ trợ, trước các chi phí khác và chỉ khi điều kiện dịch vụ cho phép. Bản thử 1 tháng có 3.000 lượt, chưa xác nhận hỗ trợ đúng API. Không giả định được dùng chung dữ liệu hay dùng thử cho thương mại.
- [Thông số SmartBot](https://vnptai.io/smartbot/vi/engine-specs) nêu khả năng duy trì ngữ cảnh và tạo văn bản theo khuôn. Chưa xác minh đầu ra JSON, thời hạn lưu, cách tách phiên và quyền dùng API của BTC. Trước khi có xác nhận, không gửi hồ sơ thật.

## Reproduction

Use the sibling checkouts and Python environment from [TESTS.md](TESTS.md). Use the frozen app at 22a0abb, and ee74567 in a separate checkout for the before column. All commands run offline after setup. Paths below assume a shell in the proposal folder.

~~~sh
node public-check.mjs ../bidtosite-app ../numeric.json
python public-pcm.py ../pcm ../numeric.json
node coverage-check.mjs ../bidtosite-app ../coverage.json
python coverage-pcm.py ../pcm ../coverage.json
node context-check.mjs ../bidtosite-app ../coverage.json
~~~

Set VERSION_CHECK=1 to score the version-selection set. Set PRINT_CASES=1 to print the three passages without labels. An optional file after the coverage path may contain 24 captured JSON answers in order. Verify service, account authorization, timestamps and provenance separately. The tool cannot authenticate a provider. No customer data, credentials or outside API calls are needed to repeat the local tests.
