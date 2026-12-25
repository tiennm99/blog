---
title: "Newsletter #141"
date: 2026-12-02
tags: ["AI-Assisted", "Go", "Distributed Systems", "AI Agents", "Security", "CI/CD", "LLM"]
categories: ["Newsletter"]
---

*Mời bạn thưởng thức Newsletter #141.*

## [Platform-independent SIMD in Go](https://go.dev/blog/simd-experiment)

Go 1.26 và 1.27 bổ sung các giao diện lập trình thử nghiệm cho SIMD (Single Instruction Multiple Data) — tính năng CPU xử lý cùng lúc nhiều phần tử dữ liệu trong một chỉ thị, giúp tăng tốc mật mã học, xử lý dữ liệu và AI. Trước đây, lập trình viên Go muốn dùng SIMD buộc phải viết hợp ngữ, khiến nhiều phần mềm bỏ phí năng lực CPU. Sau gói `archsimd` phụ thuộc kiến trúc cho amd64, arm64 và wasm, Go 1.27 giới thiệu gói `simd` hoàn toàn khả chuyển (bật qua `GOEXPERIMENT=simd`), lấy cảm hứng từ Highway của C++ để viết mã một lần, đạt hiệu năng gần hợp ngữ khi có phần cứng hỗ trợ và tự giả lập trên nền tảng khác.

Thách thức lớn nhất của SIMD đa nền tảng là khác biệt sâu sắc giữa các kiến trúc: độ dài vector cố định (128–512 bit) hay biến thiên lúc chạy (SVE trên arm64, RVV trên riscv64), cơ chế mặt nạ điều kiện và tập chỉ thị đều không đồng nhất. Gói `simd` ẩn khác biệt này bằng cách bỏ kích thước cố định khỏi hệ thống kiểu — dùng các kiểu số nhiều như `simd.Float32s` hay `simd.Uint8s` — và cung cấp tập phép toán giao chung kèm giả lập hiệu quả. Một số phép toán như `ReduceSum` sẽ có ở bản sau. Khi cần chỉ thị riêng của CPU, ta có thể chuyển qua lại với `archsimd` bằng `ToArch()` và `<Type>FromArch`, còn trình biên dịch sẽ chuyên biệt hóa để loại bỏ chi phí chuyển đổi.

## [Worker Backpressure (Part 1)](https://www.canva.dev/blog/engineering/worker-backpressure-part-1-how-we-taught-our-queue-workers-to-slow-down/)

Tại Canva, nhiều tác vụ nặng như xử lý ảnh, gửi thư hay xuất thiết kế được đẩy vào hàng đợi bất đồng bộ để tiến trình xử lý nền (worker) nhận việc liên tục. Thiết kế "tham lam" này tối ưu độ trễ lúc hệ thống khỏe, nhưng thành thảm họa khi dịch vụ phụ thuộc hoặc cơ sở dữ liệu gặp sự cố: worker vẫn kéo thông điệp hết tốc lực, đổ thêm tải vào dịch vụ đang yếu, lãng phí tài nguyên và đẩy hàng nghìn thông điệp lỗi vào hàng đợi chết (DLQ) khiến kỹ sư trực ca phải xử lý thủ công. Các cách cũ như giới hạn tốc độ cố định, bộ ngắt mạch hay giãn cách thử lại từng thông điệp đều thiếu khả năng điều tiết mềm dẻo.

Canva giải quyết bằng cơ chế **Worker Backpressure** tích hợp ngay trong thư viện hàng đợi chung. Đây là vòng lặp phản hồi cục bộ gồm ba phần: ghi nhận thành công/thất bại sau mỗi thông điệp, bộ điều khiển duy trì hệ số giảm tốc từ `0.0` đến `1.0` so với ngưỡng lỗi chấp nhận được (mặc định 5%), và cơ chế cấp phép giới hạn số thông điệp xử lý đồng thời trước mỗi lượt kéo việc. Mọi tính toán chạy tại chỗ, không cần dịch vụ điều phối ngoài. Trong hai sự cố thực tế — đợt lỗi đám mây 4 giờ và đợt quá tải hạn mức suốt 32,5 giờ — cơ chế này tự động hãm tốc rồi tăng tốc trở lại, giữ DLQ chỉ tăng 1 và 22 thông điệp (thay vì khoảng 16.000) mà không gọi kỹ sư trực ca.

## [How Notion handles concurrent editing with CRDTs](https://www.notion.com/blog/how-notion-handles-concurrent-editing-with-crdts)

Trước năm 2025, dù trang Notion chia thành nhiều khối độc lập, việc nhiều người cùng sửa chung một khối vẫn theo cơ chế "ghi sau thắng" (Last Write Wins), khiến chỉnh sửa trước bị ghi đè — rủi ro càng cao khi ra mắt chế độ ngoại tuyến. Notion đã thiết kế lại mô hình soạn thảo dựa trên CRDT (Conflict-free Replicated Data Type), dùng biến thể cây Replicated Growable Array (RGA). Mỗi chuỗi ký tự liên tiếp mang mã định danh duy nhất gồm mã phiên và đồng hồ Lamport, thao tác xóa chỉ đánh dấu "bia mộ" để giữ điểm neo cho chỉnh sửa đồng thời, còn định dạng như in đậm hay liên kết áp dụng thuật toán Peritext với điểm neo đầu/cuối phân biệt định dạng có tự mở rộng khi gõ tiếp hay không.

Thách thức đặc thù nhất là tách khối khi một người nhấn Enter giữa đoạn văn đúng lúc người khác đang gõ thêm vào cuối khối cũ. Nhóm kỹ sư đưa ra khái niệm lát văn bản (text slice), cây lát văn bản và phiên bản văn bản (text instance) để theo dõi đoạn chữ khi chúng tách sang khối mới. Nếu một khối bị tách hàng chục lần, máy chủ sẽ phải tải toàn bộ khối liên quan để tìm đúng đoạn cần sửa. Để khắc phục, mỗi lát văn bản được gắn nhãn tìm kiếm tiền tố nhị phân (`L`/`R`, mã hóa gọn gấp năm lần) trong bảng ánh xạ giúp truy vấn đúng khối mục tiêu. Hệ thống chạy chính thức từ tháng 7/2025, xử lý hàng triệu thao tác CRDT mỗi phút cho chế độ ngoại tuyến và cộng tác AI.

## [SAML: A fractal of bad design](https://blog.trailofbits.com/2026/09/21/saml-a-fractal-of-bad-design/)

Matt Schwager từ Trail of Bits phân tích vì sao giao thức xác thực SAML — nền tảng từng khai sinh ngành đăng nhập một lần (SSO) suốt 25 năm qua — nên được thay thế bằng OpenID Connect (OIDC). SAML ra đời từ việc ghép bốn giao thức XML theo kiểu thiết kế ôm đồm từ trước, khiến hầu hết triển khai thực tế chỉ dùng khoảng 10% đặc tả nhưng vẫn gánh rủi ro của 90% còn lại. Bản thân XML vốn nhiều lỗ hổng kinh điển như XXE hay mở rộng thực thể, cộng thêm nhiều thư viện phải bọc quanh `libxmlsec` phức tạp khiến các đợt tấn công bọc chữ ký XML (XSW) vẫn dai dẳng suốt hơn một thập kỷ.

Bài viết chỉ ra năm khiếm khuyết cốt lõi của SAML: dựa trên định dạng XML quá phức tạp so với JSON; cơ chế chuẩn hóa XML (Canonicalization) dễ gây sai lệch giữa các bộ phân tích cú pháp, vốn là gốc rễ hàng loạt lỗi vượt qua xác thực SSO gần đây; chữ ký lồng ngay trong dữ liệu cần ký (enveloped signature) thay vì tách rời như JWT; thiết kế "nhồi nhét mọi thứ" vi phạm nguyên lý chỉ làm thứ cần thiết; và sự cứng nhắc không theo kịp kỷ nguyên HTTPS, di động, SPA hay kiến trúc không tin cậy mặc định. Trái lại, OIDC tiến hóa dần qua các chuẩn nhỏ như PKCE, DPoP và giao tiếp trực tiếp qua kênh phụ giữa nhà cung cấp danh tính với dịch vụ. Tác giả khuyên các dịch vụ mới nên chỉ hỗ trợ OIDC, còn hệ thống cũ cần lập lộ trình chuyển đổi dần.

## [Agentic coding is straining CI. Here’s how we scaled test impact analysis at Anthropic](https://claude.com/resources/articles/agentic-coding-is-straining-ci-heres-how-we-scaled-test-impact-analysis-at-anthropic)

Khi kỹ sư Anthropic phát hành lượng mã gấp 8 lần trước đây (80% do Claude viết) và số bài kiểm thử tăng 10 lần, tổng số tác vụ CI tăng vọt 25 lần trong sáu tháng. Khi viết mã và duyệt PR không còn là nút thắt, hạ tầng CI lập tức chịu áp lực — đặc biệt là dịch vụ phân tích tác động kiểm thử (test impact analysis) chọn đúng bài kiểm thử cần chạy cho mỗi PR. Dịch vụ gồm bộ lắng nghe ghi kết quả CI và bộ chọn lọc đọc lịch sử đó; vì ban đầu chạy một tiến trình duy nhất giữ trạng thái trong bộ nhớ, chỉ cần bộ lắng nghe trễ 20 phút là hàng chục nghìn kết quả không kịp cập nhật, khiến lỗi mới hoặc kiểm thử chập chờn gây tắc nghẽn diện rộng.

Nhóm vận hành đã thử ba bản vá tạm: tăng gấp đôi CPU (cầm cự 70 ngày), chia mảnh trạng thái theo từng gói mã (cầm cự 29 ngày), và khởi động lại hằng ngày khi tràn bộ nhớ (chưa đầy một ngày). Cuối cùng, họ thiết kế lại hoàn toàn trong ba tuần: tách trạng thái ra kho dữ liệu trong bộ nhớ đóng vai trò nhật ký sự kiện. Các tiến trình lắng nghe trở nên phi trạng thái để mở rộng ngang dễ dàng, còn một tiến trình gom định kỳ tổng hợp nhật ký thành lịch sử kiểm thử cho bộ chọn lọc tra cứu nhanh. Bài học cho các đội dùng AI là hãy thiết kế sớm cho tải tăng 10–25 lần trong hai quý, tránh kiến trúc đơn điểm giữ trạng thái và đo lường tốt để người lẫn agent tối ưu nhanh.

## [The Code Nobody Reads](https://addyo.substack.com/p/the-code-nobody-reads)

Addy Osmani nhìn lại lời khuyên hai năm trước của mình — "hãy đọc kỹ từng dòng mã AI sinh ra" — và nhận định cách đó không còn thực tế khi lượng mã tăng gấp nhiều lần. Tuy nhiên, ngừng đọc từng dòng không đồng nghĩa bỏ duyệt mã: mọi thay đổi vẫn cần một người chịu trách nhiệm quyết định phát hành. Nguy hiểm nằm ở những nơi bỏ bước đọc mã nhưng không xây hệ thống kiểm chứng thay thế, đẩy kỹ sư vào "vùng hấp thụ xung lực đạo đức" — ký duyệt mã mình không có thời gian hiểu rồi gánh trách nhiệm khi sự cố xảy ra.

Theo tác giả, tốc độ chuyển dịch phụ thuộc hai chi phí: chi phí kiểm chứng mã không đọc trực tiếp và chi phí khắc phục nếu lỗi lọt ra môi trường thật. Vì AI không đảm bảo đầu ra tất định, niềm tin phải dựa vào kiểm chứng độc lập như đặc tả do người viết, bộ kiểm thử tách biệt khỏi mô hình sinh mã, triển khai từng phần và hoàn tác nhanh. Mô hình hiệu quả là để tác tử AI rà soát vòng đầu tìm lỗi, còn con người tập trung vào phần nhạy cảm có phạm vi ảnh hưởng lớn, giữ nguyên tắc chỉ duyệt khi giải thích được thay đổi làm gì và vì sao an toàn. Quản lý cần trao quyền tương xứng trách nhiệm, đo chất lượng phát hành thay vì số dòng mã, chủ động kèm cặp kỹ sư trẻ và giữ thay đổi ở quy mô con người đánh giá được.

## [S3 Is the Future, S3 Is the Past](https://btrblocks.com/blog/s3_is_the_future_and_the_past/)

Amazon S3 và các kho lưu trữ đối tượng tương tự đã thành nền móng mặc định của kiến trúc dữ liệu đám mây — từ hồ dữ liệu Iceberg/Parquet, hàng đợi WarpStream đến kho vector Turbopuffer — nhờ dung lượng gần như vô hạn, độ bền cao và chi phí rẻ, giúp tầng tính toán giữ trạng thái tối giản. Thế nhưng bài viết chỉ ra nghịch lý: kiến trúc quanh S3 đang thành chuẩn công nghiệp đúng lúc giả định phần cứng khai sinh ra nó 20 năm trước đã lỗi thời. Về bản chất, S3 vẫn giống một triệu ổ đĩa cứng cơ học sau giao diện HTTP, với độ trễ hàng chục mili giây và băng thông đơn luồng thấp.

Giới hạn vật lý của ổ cứng buộc mọi hệ thống trên S3 phải gánh "khoản thuế kiến trúc" nặng nề: thêm bộ nhớ đệm che độ trễ, gom bản ghi nhỏ thành đối tượng lớn để giảm chi phí yêu cầu, duy trì cơ sở dữ liệu siêu dữ liệu riêng như DynamoDB hay FoundationDB cho truy vấn ngẫu nhiên, và ghi lại cả đối tượng thay vì cập nhật tại chỗ. Trong khi đó, chênh lệch giá giữa SSD và ổ cứng chỉ còn khoảng 3 lần; SSD đạt độ trễ tầm 100 micro giây với hàng triệu IOPS cùng mạng trung tâm dữ liệu trên 100 Gbit. Dịch vụ S3 Express One Zone vẫn giới hạn trong một vùng sẵn sàng, độ trễ vài mili giây và giá cao nên chưa thể thay S3 chuẩn. Tác giả cho rằng rào cản giờ là sức ỳ thương mại chứ không phải công nghệ, nên cộng đồng cần tự xây hạ tầng lưu trữ phân tách trên SSD.

## [Data is the application](https://ma.ttias.be/data-is-the-application/)

Mattias Geniar chia sẻ nhận thức quan trọng khi lập trình cùng tác tử AI: gần như mọi phần của ứng dụng hiện nay đều có nút "hoàn tác" cực rẻ. Bố cục giao diện chưa ổn, bản dịch sai, luồng thao tác rối hay tính năng đi lệch hướng đều sửa và triển khai lại được trong vài phút — ngay từ điện thoại. Theo cách phân loại của Jeff Bezos, lập trình bằng agent đã biến phần lớn quyết định phát triển thành "cánh cửa hai chiều" dễ dàng quay đầu. Rủi ro lớn nhất lại nảy sinh từ chính tốc độ ấy: thói quen bước qua "cánh cửa một chiều" với tốc độ của cánh cửa hai chiều.

Tầng dữ liệu chính là cánh cửa một chiều đó. Mọi thao tác chạm vào cấu trúc bảng, di chuyển dữ liệu (migration), quyết định lưu thông tin gì và theo định dạng nào đều không thể hoàn tác bằng một lần triển khai mới. Xóa mềm, hàm `down()` trong migration hay bản sao lưu hôm qua chỉ khôi phục mã hoặc bản cũ chứ không lấy lại dữ liệu đã mất; ngay cả Event Sourcing cũng chỉ dời cánh cửa một chiều sang nhật ký sự kiện và làm phức tạp thêm việc xóa dữ liệu theo quyền riêng tư. Nếu mất toàn bộ giao diện, máy chủ hay hạ tầng, ta có thể nhờ AI dựng lại rất nhanh, nhưng mất dữ liệu người dùng thì ứng dụng chỉ còn chiếc vỏ rỗng. Vì vậy, tác giả chọn tăng tốc tối đa ở giao diện nhưng luôn ngồi xuống bàn, suy tính thật chậm mỗi khi chạm tới dữ liệu.

## [Stop burning tokens on code review](https://swizec.com/blog/stop-burning-tokens-on-code-review)

Với gần 2.900 PR mỗi quý, đội ngũ của Swizec Teller nhanh chóng rơi vào cảnh quá tải duyệt mã và thử tìm cứu cánh bằng các công cụ AI. Họ bật BugBot của Cursor với chi phí khoảng 1.000 USD mỗi tuần, nhưng công cụ này thường bắt bẻ các tình huống biên ít quan trọng, không nắm được quy ước kiến trúc riêng của nhóm và vô tình khiến người duyệt phải kiểm tra thêm cả bình luận của bot. Khi nhóm tự viết các kỹ năng duyệt mã bằng Claude và chạy tự động trên GitHub Actions, kết quả còn tệ hơn: lượng bình luận dài dòng gây nhiễu quá lớn và đốt tới 1.000 USD chỉ trong một ngày trước khi buộc phải tắt khẩn cấp.

Giải pháp cân bằng bất ngờ lại đến từ công nghệ cũ: **custom linter** (trình kiểm tra mã nguồn tùy chỉnh). Nhờ AI hỗ trợ viết luật kiểm tra trực tiếp từ các tài liệu quy ước sẵn có như `DESIGN.md`, nhóm nhanh chóng tạo ra hàng loạt quy tắc cụ thể đúng với thói quen của đội ngũ: cấm dùng mã màu cứng, buộc dùng nhật ký có cấu trúc, không nuốt lỗi, kiểm tra chiều phụ thuộc giữa tầng dịch vụ và tầng giao diện, đặt tên kiểm thử rõ ràng, hay thậm chí dùng Vale lọc văn phong rườm rà kiểu AI trong chú thích và tài liệu. Khác với bot AI mất 10–30 phút và trả kết quả thiếu nhất quán, custom linter chạy xong toàn bộ chỉ trong vài chục giây, báo lỗi ngay trong trình soạn thảo và chặn mã vi phạm từ bước pre-commit để cả người lẫn agent tự sửa trước khi đẩy lên GitHub.

## [Why your local LLM feels dumber than it is](https://forum.level1techs.com/t/why-your-local-llm-feels-dumber-than-it-is/253917)

Nhiều người từng thất vọng khi tải mô hình ngôn ngữ mở về chạy cục bộ và thấy nó "ngốc" hơn bản phòng thí nghiệm công bố dù dùng chung bộ trọng số. Tác giả thực hiện loạt thí nghiệm đo lường trên Qwen3.6-27B với ngữ cảnh gần 100.000 token từ luồng công việc thực tế có nhiều lời gọi công cụ (tool calling) — không nằm trong bộ chuẩn công khai — để truy tìm nguồn gốc hiện tượng lật token (top-1 token flip), khi xác suất token tiếp theo lệch đủ lớn khiến mô hình rẽ sang hướng sai.

Kết quả cho thấy dù giữ nguyên trọng số BF16, GPU và phần mềm vLLM, chỉ đổi bộ tính toán chú ý (attention backend) giữa Triton, FlashAttention 2 và FlashInfer đã tạo khác biệt số học tất định đủ khiến mô hình gọi nhầm cổng mạng trên bộ định tuyến Cisco rồi gọi sai dây chuyền. Lượng tử hóa bộ nhớ đệm KV (KV cache) còn gây hại nặng hơn ở ngữ cảnh dài: bản INT4 thất bại hoàn toàn không phục hồi được. So sánh năm mức lượng tử hóa trọng số cho thấy INT8 (W8A16) giữ độ trung thực tốt nhất, vượt cả bản FP8 chính hãng, còn NVFP4 và AWQ INT4 hỏng cú pháp lệnh công cụ — riêng NVFP4 lật token tới khoảng 50% ở mốc 88.000 token. Ngay cả cấu hình song song hóa tensor (TP1, TP2, TP4) cũng làm sai lệch đầu ra do đường truyền NCCL. Chất lượng LLM cục bộ phụ thuộc sâu vào toàn bộ chuỗi phần cứng, kernel và lượng tử hóa, nên cần kiểm thử trên đúng tác vụ ngữ cảnh dài thực tế.

### Bonus

**Images:**
![Top 9 Places to Use Jev](https://substackcdn.com/image/fetch/$s_!HL1C!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F9845db07-115f-4cd6-aaaa-76b90bc9ec7d_1280x1546.jpeg)
![LLM, RAG, AI Agent & Agentic AI](https://substackcdn.com/image/fetch/$s_!u_CK!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fab087dc9-2995-4014-a440-7106dab4fa8b_2484x3002.png)
![MCP vs Function calling](https://substackcdn.com/image/fetch/$s_!v7j_!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F56cc1c6a-9dfe-46c0-8cc3-7b5fd291b591_2484x3002.png)

---

-- *Tạo bởi Antigravity (Gemini 4 Neon) vào 25/12/2026* --
