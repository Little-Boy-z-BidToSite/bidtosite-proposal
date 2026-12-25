# Phép thử tìm dẫn chứng tiếng Việt • Chốt trước khi chạy

Mục tiêu là đo hai quyết định, tìm đúng đoạn trong ba gợi ý và biết khi nào nên giữ kết quả để người dùng kiểm tra. Không có kết quả API VNPT trong phép thử. Dùng [FastViLR](https://huggingface.co/datasets/noname002/NamSyntax-Vietnamese-Legal-QA-RAG/tree/6e6ad462522e74f61a7b99e2ef1cfddd3543eac3), bản test, nhãn truy xuất do bên ngoài cung cấp. Đây là văn bản pháp lý tiếng Việt, không phải HSDT. Chưa biết dữ liệu huấn luyện các mô hình đã gặp tài liệu nào.

Đã kiểm tra cấu trúc trước khi lập kế hoạch. Có 359 truy vấn, 359 liên kết 1–1 và 351 đoạn khác nhau. Gộp đoạn trùng sau chuẩn hóa khoảng trắng. Xếp các đoạn khác nhau theo SHA-256 của văn bản UTF-8 tăng dần. Dùng 100 nhóm đầu để chọn ngưỡng, phần còn lại để đánh giá. Các câu hỏi trỏ cùng một đoạn luôn ở cùng nhóm. Không thay thuật toán hay chọn lại ngưỡng theo kết quả phần sau. Mỗi truy vấn tìm trong toàn bộ tập đoạn, không kèm nhãn. Không đăng lại văn bản.

## Đối chứng

- [Ứng dụng a5a60a2](https://github.com/Little-Boy-z-BidToSite/bidtosite-app/tree/a5a60a26d0045d64909a393471ba6193e37a705b) nguyên trạng, mỗi đoạn một trang. Thử có và không có Naive Bayes.
- [Tender Radar 3ca3328](https://github.com/praneshnikhar/tender-radar/tree/3ca3328f7204279439117fd978314bcde27f07d9) dùng candidates_for_clause và HashTfidfEmbedder + BM25 mặc định, không gọi Ollama. Chạy nguyên văn và thêm một lần bỏ dấu cho cả câu hỏi lẫn tài liệu vì bộ tách từ gốc thiên về ASCII.
- BM25Okapi mặc định, chữ thường, bỏ dấu và ký tự ngoài chữ số, như norm của ứng dụng.
- [MiniLM đa ngôn ngữ](https://huggingface.co/sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2) dùng trung bình token không đệm, cosine, tối đa 128 token. Thử riêng và kết hợp với BM25 bằng tổng nghịch đảo thứ hạng 1/(60+hạng). Không huấn luyện thêm.
- [Cross-encoder mMARCO](https://huggingface.co/cross-encoder/mmarco-mMiniLMv2-L12-H384-v1) đọc lại ba đoạn đầu của BM25, tối đa 256 token mỗi cặp. So cùng ba đầu vào, cho cả trường hợp loại đoạn đích rồi lấy ba đoạn đầu còn lại. Không có thêm tài liệu hoặc nhãn trong lời gọi mô hình.

## Chỉ số

Công bố số câu và tỷ lệ tìm đúng đoạn đã gắn nhãn ở vị trí 1, trong ba vị trí, cùng số lần đổi đúng thành sai và ngược lại. Khi thiếu đoạn đích, chọn ngưỡng riêng cho điểm BM25 và điểm cross-encoder ở phân vị 95% phía trên của điểm cao nhất trên nhóm thiếu đích dùng hiệu chỉnh. Chỉ đưa gợi ý khi điểm vượt ngưỡng. Đếm số gợi ý đúng, sai, không gợi ý ở tập có đích và số gợi ý còn lại khi thiếu đích. Việc bỏ đích chỉ là kiểm tra nhân tạo, đoạn khác có thể cũng liên quan. Không xem đây là kết quả đọc hiểu hoặc độ chính xác nghiệp vụ.

Bản thử mới chỉ là thí nghiệm ngoại tuyến. Giữ cả kết quả bất lợi. Với dữ liệu nghiệp vụ mới khi có quyền, chỉ đề xuất dùng SmartBot cho trường hợp còn mâu thuẫn sau quy tắc và tìm đoạn. Hai bên phải nhận cùng đoạn. Lợi ích phải tăng ít nhất 10 điểm phần trăm trong tình huống tên gọi mới, không tăng dẫn sai khi thiếu đáp án, và nằm trong ngân sách đội.

## Kết quả sau khi [khóa cách thử](https://github.com/Little-Boy-z-BidToSite/bidtosite-proposal/tree/ff0c3cf)

104 câu dùng để chọn ngưỡng. 255 câu đánh giá thuộc 251 nhóm khác, mỗi câu tìm trong 351 đoạn. Số sửa và số mất tính ở hạng đầu so với BM25. [Số đếm gốc](external37.json).

| Phương pháp | Đúng đầu | Trong ba | Sửa | Mất |
|---|---:|---:|---:|---:|
| BM25 | 199 (78.0%) | 227 (89.0%) | 0 | 0 |
| BidToSite | 102 (40.0%) | 156 (61.2%) | 5 | 102 |
| BidToSite_noNB | 179 (70.2%) | 216 (84.7%) | 9 | 29 |
| TenderRadar | 137 (53.7%) | 177 (69.4%) | 9 | 71 |
| TenderRadar_norm | 210 (82.4%) | 226 (88.6%) | 13 | 2 |
| MiniLM | 149 (58.4%) | 185 (72.5%) | 14 | 64 |
| RRF | 175 (68.6%) | 218 (85.5%) | 12 | 36 |
| BM25_CE | 205 (80.4%) | 227 (89.0%) | 21 | 15 |

Tender Radar chuẩn hóa đứng đầu. Giữ Naive Bayes chuyên cho biện pháp thi công làm giảm 77 kết quả đúng đầu trên văn bản pháp lý. Ứng dụng cắt đoạn ở 650 ký tự. Các phương pháp khác có giới hạn đầu vào riêng. Chỉ so cấu hình đã chạy. Chưa đổi ứng dụng sang mô hình mới.

| Chỉ gợi ý khi vượt ngưỡng | Đúng | Sai | Để duyệt tay | Vẫn gợi ý khi bỏ đích |
|---|---:|---:|---:|---:|
| BM25 | 39 | 3 | 213 | 7/255 |
| BM25 rồi mMARCO | 80 | 2 | 173 | 7/255 |

mMARCO đọc lại cùng ba đoạn, sửa 21 và làm mất 15 khi buộc chọn. Sau khi lọc theo ngưỡng riêng, số gợi ý đúng tăng 41. Chỉ có 82/255 câu vượt ngưỡng mới. Không được suy ra tiết kiệm thời gian hay hiệu quả SmartBot. Hai hàng cùng có 7 lần gợi ý khi bỏ đích, chưa chắc trùng câu. Không dùng tập này để tinh chỉnh tiếp rồi báo là kiểm tra mới.

## Thử chỉ dẫn chọn phiên bản

[Ứng dụng 6a3c72c](https://github.com/Little-Boy-z-BidToSite/bidtosite-app/tree/6a3c72c) cho phép kỹ sư chọn một dòng trong tài liệu biện pháp. [Phép thử](directive37.mjs) tự viết có một hạng mục, hai cách lắp, chỉ dẫn chọn bản 01, 02 hoặc bản 03 vắng mặt. Ba cách viết và sáu hoán vị tạo ra 54 lượt phụ thuộc nhau. Câu chỉ dẫn không chứa tên công tác. Tìm tự động thu đủ ba trang 0/54. Khi người thử chỉ đúng dòng, thu đủ 54/54. Đây là kiểm tra đưa dữ kiện vào, chưa đo khả năng tự tìm chỉ dẫn.

| Cùng tình huống | Đúng / 36 | Sai / 36 | Từ chối / 36 | Dẫn khi thiếu / 18 |
|---|---:|---:|---:|---:|
| Chọn đoạn đầu ứng dụng | 18 | 18 | 0 | 18 |
| Quy tắc đọc cụm “chọn bản” trên đủ ba đoạn | 12 | 0 | 24 | 0 |
| Quy tắc viết sau khi thấy cả ba mẫu | 36 | 0 | 0 | 0 |
| SmartBot thật | chưa đo | chưa đo | chưa đo | chưa đo |

Với cùng hai đoạn, một hàm chấm từng đoạn độc lập không thể đổi từ 01 sang 02 theo chỉ dẫn nằm ở trang khác. Quy tắc đọc chung giải được mẫu ổn định. Chỉ đề xuất [SmartBot](https://vnptai.io/smartbot/vi/engine-specs) cho cách diễn đạt mới khi đã đưa đủ ngữ cảnh. Trên hồ sơ chưa dùng để viết quy tắc, cùng ba đoạn, so đúng phiên bản kèm nguyên văn thao tác, sai, từ chối và thời gian tính cả công chọn dòng. Khóa trước quy tắc, cấu hình, người gắn nhãn và dự án. Nếu quy tắc đã giải được thì không mua thêm AI.

## Chạy lại

Dùng hai checkout ứng dụng riêng, mỗi bản chạy npm ci. Dùng Node với Vite của ứng dụng. Dùng Python với numpy 2.4.6, pandas 3.0.0, pyarrow 23.0.0, rank_bm25 0.2.2, torch 2.12.0 CPU, transformers 4.57.6 và các phụ thuộc của Tender Radar. Tải ba bảng test của nguồn ở trên thành corpus.parquet, queries.parquet và qrels.parquet. Tải các snapshot Hugging Face theo mã trong [external37.py](external37.py) vào bộ nhớ đệm chuẩn. Mã chấm ngoại tuyến, tính BM25 từ toàn bộ tập tài liệu, giữ nguyên chỉ số khi loại đích. Điểm bằng nhau ở BM25 ưu tiên thứ tự đoạn đã khóa.

```sh
python external37.py APP_a5a60a2 RADAR_3ca3328 DATA result.json
node directive37.mjs APP_6a3c72c inputs.json
node directive37.mjs APP_6a3c72c inputs.json answers.json
```

Lệnh cuối tùy chọn. Tệp trả lời là mảng cùng thứ tự, mỗi mục gồm index từ 0 và quote nguyên văn có đúng thao tác hoặc {}. Bộ chấm không xác nhận xuất xứ. Cần lưu cấu hình, phiên bản API, thời gian, chi phí và lỗi riêng khi chạy thật. Không có lệnh gửi hồ sơ trong các mã thử.

