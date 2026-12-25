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
