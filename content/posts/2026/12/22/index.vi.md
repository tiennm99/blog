---
title: "Newsletter #161"
date: 2026-12-22
tags: ["AI-Assisted", "Go", "PostgreSQL", "JavaScript", "Git", "Security", "Software Engineering"]
categories: ["Newsletter"]
---

*Mời bạn thưởng thức Newsletter #161.*

## [Zig 0.17.0 Release Notes](https://ziglang.org/download/0.17.0/release-notes.html)

Zig 0.17.0 là thành quả năm tháng phát triển với 925 bản ghi thay đổi từ 206 đóng góp viên và 329 lỗi được đóng. Điểm nhấn lớn nhất là hệ thống xây dựng thiết kế lại toàn diện: tiến trình tạo cấu hình và tiến trình thực thi đã tách thành hai tệp riêng biệt, giúp rút ngắn thời gian chạy `zig build` vì phần thực thi chỉ cần biên dịch một lần sau khi cài Zig. Bộ nhớ đệm chuyển sang định dạng nhị phân, giảm khoảng 25% dung lượng tệp và tăng tốc khớp bộ nhớ đệm từ 5% đến 10%, đồng thời bổ sung khái niệm nhiễm bẩn bộ nhớ đệm cấu hình cùng giao thức máy chủ xây dựng mới qua cờ `--listen=-` phục vụ IDE và ZLS.

Ở tầng trình biên dịch và trình liên kết, trình liên kết ELF mới được nâng cấp mạnh để hỗ trợ biên dịch gia tăng ổn định cho hầu hết dự án nhắm tới `x86_64-linux` với cờ `-fincremental --watch`. Phần biên dịch WebAssembly đạt 100% bài kiểm thử hành vi so với LLVM, còn bộ công cụ đi kèm nâng cấp lên LLVM 22.1.8, glibc 2.44, các tệp tiêu đề Linux 7.2 và macOS 27.0. Về ngôn ngữ, Zig tiến gần hơn tới cột mốc 1.0 khi ngữ pháp chính thức đã khớp hoàn toàn với bộ phân tích cú pháp, thay đổi ngữ nghĩa `@bitCast` để độc lập với thứ tự byte, loại bỏ `@cImport` và tách công cụ dịch mã C thành gói bên ngoài.

## [Gitea 28.0.0 is released](https://blog.gitea.com/release-of-28.0.0/)

Gitea chính thức phát hành phiên bản 28.0.0, bỏ tiền tố `1.` quen thuộc thay vì đánh số 1.28.0. Đây là bản cập nhật bảo mật đặc biệt quan trọng khi vá hàng loạt lỗ hổng CVE, gồm lỗi tra cứu khóa công khai SSH không phân biệt hoa thường cho phép giả mạo tài khoản, lỗi chèn mã độc lưu trữ trong kho ảnh, lỗi bỏ qua phê duyệt luồng tự động hóa từ nhánh rẽ ngoài và nhiều lỗi giả mạo yêu cầu máy chủ qua DNS. Để chặn kết nối trái phép vào mạng nội bộ, mọi thao tác mạng Git nay đi qua máy chủ trung gian nội bộ với chính sách lưu lượng ra chặt chẽ hơn. Bản này cũng yêu cầu Git từ 2.25.0 trở lên, tắt tự đăng ký theo mặc định và xóa lịch sử chạy Actions sau 400 ngày.

Về tính năng mới, quản trị viên có thêm nhật ký kiểm toán hỗ trợ lọc và xuất JSONL, quyền mạo danh người dùng để tái hiện sự cố phân quyền, tài khoản tự động hóa chuyên biệt cho bot và cấu hình Redis dùng chung. Thông báo thời gian thực chuyển từ sự kiện một chiều sang WebSocket tại `/-/ws`. Với quy trình phát triển, Gitea 28.0.0 bổ sung thẻ triển khai HTTPS theo kho lưu trữ, bộ lọc tìm kiếm tệp và phần mở rộng trong giao diện so sánh thay đổi, quy tắc bắt buộc phê duyệt theo `CODEOWNERS`, màn hình theo dõi hàng đợi Actions và tính năng xem trước tệp kết quả ngay trên trình duyệt.

## [Friendship ended with Deno, now Node is my best friend.](https://dbushell.com/2026/10/03/deno-to-node/)

Tác giả David Bushell chia sẻ hành trình quay lại sử dụng Node.js sau nhiều năm gắn bó với Deno. Khi tham gia một dự án SvelteKit cho khách hàng, ông bất ngờ thấy Node.js hiện đại đã tiến bộ vượt bậc: hỗ trợ đầy đủ cú pháp ECMAScript mới, các giao diện lập trình cũ được hiện đại hóa và lập trình viên không còn phải dùng `require()`. Để thiết lập môi trường an toàn hơn, ông chọn Fast Node Manager thay NVM để quản lý phiên bản, kết hợp PNPM thay NPM nhằm chặn các kịch bản chạy tự động sau khi cài gói. Ông còn đặt độ trễ phát hành tối thiểu một ngày và chính sách chống hạ cấp trong `pnpm-workspace.yaml` để giảm rủi ro dính mã độc từ gói mới.

Node.js 26.10.0 nay chạy trực tiếp mã nguồn TypeScript mà không cần cấu hình phức tạp, nhưng vẫn từ chối lược bỏ kiểu dữ liệu trong `node_modules` để hạn chế việc phát hành gói TypeScript thô lên NPM, buộc ông phải dùng công cụ đóng gói như Tsdown. Khi chuyển đổi trình tạo trang tĩnh cá nhân từ Deno sang Node.js, khối lượng sửa đổi nhỏ hơn dự kiến: chỉ cần thay giao diện tệp bằng `node:fs`, thay `@std/path` bằng `node:path` và dùng bộ chuyển đổi Hono cho `node:http`, giúp tốc độ xây dựng nhanh hơn tới 15%. Cuối bài, tác giả cho biết lý do rời bỏ Deno đến từ sự sa sút định hướng của công ty chủ quản cùng nhiều phiền toái như lỗi tích hợp ZSH, giới hạn tần suất quá gắt của JSR và lỗi xử lý HTTP đồng thời.

## [Ørsted builds compliance into automation, speeds firewall changes](https://www.networkworld.com/article/4229048/orsted-builds-compliance-into-automation-speeds-firewall-changes.html)

Tập đoàn năng lượng Đan Mạch Ørsted xây dựng hệ thống tự động hóa quản lý tường lửa không nhằm mục tiêu hàng đầu là tăng tốc triển khai, mà để đảm bảo tính nhất quán và tuân thủ quy định kiểm toán. Khi chuyên gia an ninh João Soares tiếp nhận bài toán gần năm năm trước, dữ liệu mạng nằm rải rác trên nhiều hệ thống thiếu giao diện lập trình và cả bảng tính Excel, khiến kỹ sư phải sao chép thủ công. Quy trình mở tường lửa cũ qua ServiceNow phải luân chuyển qua nhiều nhóm cùng hội đồng phê duyệt thay đổi, dễ bị trả lại sửa lỗi dữ liệu và kéo dài tới nhiều ngày hoặc nhiều tuần.

Ørsted chọn nền tảng mã nguồn mở Nautobot làm kho dữ liệu trung tâm nhờ khả năng phân quyền chi tiết và xây dựng bộ kiểm tra hợp lệ tùy chỉnh. Nhóm kỹ sư mô hình hóa các vùng mạng cùng chính sách bảo mật trong Nautobot, đồng thời phối hợp bộ phận an ninh phân loại luồng lưu lượng rủi ro thấp. Khoảng 60% đến 70% yêu cầu rủi ro thấp chỉ cần đồng nghiệp rà soát là có thể triển khai tự động trong khoảng 10 phút, còn yêu cầu phức tạp vẫn qua hội đồng phê duyệt. Mọi quy tắc tường lửa đều lưu nhật ký truy vết tới người gửi, giải phóng kỹ sư khỏi việc bảo trì lặp lại. Bài học lớn từ Ørsted là tự động hóa thành công cần nền tảng dữ liệu vững, sự đồng thuận giữa các nhóm và cách vận hành như một sản phẩm thực thụ.

## [Releasing AI-generated software](https://blog.ploeh.dk/2026/10/12/releasing-ai-generated-software/)

Từ dòng trạng thái gây tranh cãi của Robert C. Martin về việc không còn tự đọc mã nguồn do tác nhân AI viết mà chỉ bao bọc chúng bằng hệ thống kiểm thử và ràng buộc nghiêm ngặt, Mark Seemann phân tích hệ quả đối với kỹ thuật phần mềm và trách nhiệm pháp lý. Trước hết, ông thừa nhận con người đọc và rà soát mã nguồn chưa bao giờ đảm bảo tuyệt đối không có lỗi; ngay cả phát triển hướng kiểm thử cũng thường bỏ sót những trường hợp lập trình viên không nghĩ tới. Xét trên nguyên lý phản hồi nhanh từ các giả thuyết có thể kiểm chứng, một quy trình tạo phần mềm hoàn toàn bằng mô hình ngôn ngữ lớn không cần hoàn hảo tuyệt đối mà chỉ cần ít lỗi hơn quy trình truyền thống.

Tuy nhiên, ít lỗi hơn không có nghĩa là bằng không. Lỗi nhỏ như lệch giao diện hay sai ngôn ngữ có thể sửa và xin lỗi người dùng, nhưng sự cố gây thiệt hại hàng trăm triệu đô la hoặc đe dọa tính mạng chắc chắn kéo theo trách nhiệm pháp lý. Tác giả dẫn chứng vụ Dieselgate nơi kỹ sư cá nhân phải chịu án, và so sánh với việc cơ quan giao thông Đan Mạch cấp phép hệ thống tự lái Tesla vào tháng 6 năm 2026 với điều kiện tài xế vẫn chịu trách nhiệm hình sự nếu xảy ra tai nạn. Hệ thống tự động càng tốt, con người càng dễ chủ quan. Vì pháp luật luôn đi sau công nghệ và tòa án không thể bỏ tù AI, người ký duyệt phát hành phần mềm AI vẫn chịu trách nhiệm trước pháp luật.

## [When you just need to build a tiny desktop app: TinyJS](https://www.theregister.com/devops/2026/10/12/when-you-just-need-to-build-a-tiny-desktop-app-tinyjs/5302502)

Giữa làn sóng ứng dụng máy tính để bàn ngày càng cồng kềnh và ngốn bộ nhớ, kỹ sư Tarwin Stroh-Spijer tạo ra TinyJS — môi trường thực thi JavaScript siêu nhẹ giúp xây dựng ứng dụng dung lượng chỉ khoảng 6 MB trở xuống trên macOS, Linux và Windows. Thay vì đóng gói cả lõi trình duyệt Chromium vào từng ứng dụng như Electron khiến chương trình cơ bản cũng nặng tới 150 MB, TinyJS tận dụng trực tiếp thành phần hiển thị web sẵn có của hệ điều hành gồm WebKit trên macOS, WebView2 trên Windows và WebKitGTK trên Linux. Cách này chấp nhận khác biệt nhỏ về giao diện giữa các nền tảng để đổi lấy dung lượng gọn nhẹ, khởi động nhanh và tiết kiệm năng lượng.

Trái tim của TinyJS là môi trường thực thi siêu gọn txiki.js với gói khởi đầu khoảng 5,6 MB và trình khởi chạy khoảng 1 MB. Để trao đổi dữ liệu, TinyJS dùng trực tiếp giao tiếp liên tiến trình của hệ điều hành thay vì nhúng máy chủ HTTP nội bộ, giảm bớt rủi ro bảo mật. So với Tauri vốn tạo ứng dụng khoảng 10 MB nhưng đòi hỏi học Rust và ghép nhiều phần mở rộng rời rạc, TinyJS cho phép lập trình hoàn toàn bằng JavaScript, HTML và CSS mà không cần biên dịch hay cài Node.js, đồng thời hỗ trợ React, Vue và Svelte. Tác giả còn tạo kho 25 ứng dụng mẫu miễn phí như đồng hồ thế giới 3,8 MB (dùng khoảng 15,5 MB RAM), lịch sử bộ nhớ tạm 3,7 MB, trình duyệt SQLite 4,1 MB và bản sao Winamp 7,4 MB.

## [A 402 is a bill: what an x402 gate owes a client when things fail](https://dev.to/polycratia/a-402-is-a-bill-what-an-x402-gate-owes-a-client-when-things-fail-58m)

Khi xây dựng cổng thanh toán HTTP 402 theo giao thức x402 bằng Go (dự án `paygate402`), tác giả chỉ ra rằng phần khó nhất không nằm ở luồng thành công mà ở cách xử lý sự cố sao cho minh bạch về tiền bạc. Với yêu cầu trả phí, mã 402 đóng vai trò như một hóa đơn yêu cầu khách thanh toán. Nếu máy chủ trả nhầm 402 khi dịch vụ xác minh thanh toán bị mất kết nối, ứng dụng khách tự động sẽ hiểu lầm và ký thêm giao dịch thứ hai chỉ vì lỗi hạ tầng của máy chủ. Do đó, sự cố kết nối không thể liên hệ dịch vụ thanh toán phải trả về mã 502 báo lỗi máy chủ, còn mã 402 chỉ dùng khi giao dịch thực sự được kiểm tra và bị từ chối.

Ở phía xử lý nghiệp vụ, nguyên tắc cốt lõi là không thu tiền cho công việc chưa bàn giao thành công. Tác giả dùng bộ đệm lưu toàn bộ phản hồi trong bộ nhớ trước khi quyết toán: nếu bộ xử lý trả mã ngoài nhóm 2xx như 404, 500 hay 503, hệ thống gửi lỗi ngay mà không thu phí; ngược lại, phản hồi chỉ được gửi ra sau khi quyết toán thành công. Tuy đánh đổi khả năng truyền phát trực tiếp với tệp tải lớn, cách này rất phù hợp cho giao diện lập trình tính phí. Để tránh rủi ro trừ tiền hai lần khi quyết toán quá thời gian chờ, khóa chống lặp được ghi nhận ngay sau bước xác minh dù phía khách phải tạo thanh toán mới nếu gặp sự cố; tương tự, hạn mức miễn phí cũng được hoàn lại nếu xử lý thất bại.

## [Inside TypeScript 7: How the Compiler Finds Types You Never Wrote](https://dev.to/puffball1567/typescript-7-type-inference-how-the-compiler-finds-types-you-never-wrote-p3f)

Bài viết phân tích mã nguồn trình biên dịch TypeScript 7 viết bằng Go để giải thích cách bộ kiểm tra kiểu suy luận kiểu trả về của hàm khi không có chú thích kiểu. Qua ví dụ hàm `getUser()` trả về `{ name: "Alice", age: 20 }`, tác giả tách bạch bốn khái niệm cốt lõi: cây cú pháp trừu tượng (AST) mô tả cấu trúc mã nguồn, biểu tượng (Symbol) gắn tên gọi với khai báo theo phạm vi, kiểu dữ liệu (Type) và chữ ký hàm (Signature) lưu tham số cùng trường `resolvedReturnType`. Nhờ kiến trúc này, trình biên dịch xác định được hàm đang gọi trước khi tính kiểu trả về, đồng thời cấp phát chữ ký hiệu quả bằng vùng nhớ `core.Arena`.

Khi cần kiểu trả về, hàm `getReturnTypeOfSignature` kết hợp tính toán lười và ghi nhớ kết quả: kiểm tra bộ nhớ đệm trước, nếu chưa có mới tìm chú thích hoặc duyệt thân hàm gom các biểu thức `return`. Với đối tượng có thuộc tính thay đổi được, trình biên dịch mở rộng giá trị hằng từ `"Alice"` thành `string` và `20` thành `number`, trừ khi lập trình viên dùng `as const` để giữ kiểu hằng cùng chế độ chỉ đọc; nếu có nhiều lệnh trả về khác nhau, các kiểu được gộp thành kiểu hợp nhất. Bài viết cũng phân biệt kiểu khai báo của biến với kiểu tại từng vị trí tham chiếu nhờ phân tích luồng điều khiển khi gán lại giá trị, đồng thời nhấn mạnh việc phát hiện tệp thay đổi sau chỉnh sửa thuộc trách nhiệm của bộ xây dựng gia tăng chứ không phải bộ nhớ đệm bên trong.

## [When copy-paste goes wrong: Bugs in structurally isomorphic Go code](https://pvs-studio.com/en/blog/posts/go/1419/)

Lỗi sao chép dán mã nguồn rồi quên đổi tên biến rất dễ lọt qua rà soát thủ công vì các khối lệnh nhìn gần như giống hệt nhau. Bài viết giới thiệu quy tắc chẩn đoán V8033 trong bộ phân tích tĩnh Go mới của PVS-Studio 8.00, phát hiện loại lỗi này mà không cần mô hình AI tốn tài nguyên. Công cụ dùng thuật toán kinh nghiệm dựa trên cây cú pháp trừu tượng giản lược: tách các câu lệnh hoặc nhóm câu lệnh ngăn cách bởi dòng trống trong cùng hàm, lược bỏ tên biến và ngữ nghĩa chi tiết để giữ lại khung cấu trúc, rồi gom các đoạn mã có cấu trúc tương đồng vào cùng nhóm để so sánh từng cặp.

Khi đối chiếu hai đoạn mã liền kề giống cấu trúc, bộ phân tích phân loại biến dùng chung và biến chỉ xuất hiện ở từng đoạn. Nếu một biến dùng chung xuất hiện ít hơn ở đoạn sau nhưng vẫn nằm đúng vị trí tương đối như đoạn trước, hệ thống sẽ tìm biến ứng viên thay thế phù hợp ở đoạn sau rồi chạy qua nhiều bước lọc nhằm giảm cảnh báo giả — phần việc chiếm tới 95% công sức phát triển quy tắc của PVS-Studio. Để minh chứng, bài viết đưa ra bảy lỗi thật vừa tìm thấy trong các dự án mã nguồn mở Go lớn như Yao Agents, CDS, BFE, Hertz của ByteDance, Nuclei, LakeFS và HashiCorp Vault, từ việc gán nhầm `option.Width` thay cho `option.Height`, đóng nhầm bộ lặp `it` thay vì `itr` tới in sai biến cấu hình trong báo cáo kiểm tra sức khỏe.

## [How to Achieve Pruning When Querying by Non-Partitioned Columns in PostgreSQL](https://hakibenita.com/postgresql-partition-pruning)

Thông thường, kỹ thuật cắt tỉa phân vùng trong PostgreSQL chỉ hoạt động khi câu truy vấn lọc theo khóa phân vùng, khiến việc chọn khóa trở thành bài toán đánh đổi khó khăn. Ví dụ với bảng `event` phân vùng theo `timestamp` từng năm, truy vấn lọc theo `session_id` buộc hệ quản trị phải quét toàn bộ phân vùng dù đã tạo chỉ mục cục bộ, vì đến phiên bản 19 PostgreSQL vẫn chưa hỗ trợ chỉ mục toàn cục. Tuy nhiên, tác giả Haki Benita chỉ ra rằng nếu dữ liệu có quy luật rõ ràng — bảng chỉ ghi thêm, `session_id` tăng tuần tự theo thời gian và phiên làm việc ngắn — thì `session_id` sẽ tương quan chặt với `timestamp`, tạo thành các khoảng giá trị tách biệt trên từng phân vùng.

Vì bộ tối ưu hóa không thể tin tuyệt đối vào số liệu thống kê vốn có thể lệch, cách cung cấp đảm bảo chắc chắn cho PostgreSQL là thêm ràng buộc `CHECK` trên từng phân vùng kết hợp cơ chế `constraint_exclusion` được bật sẵn cho bảng phân vùng. Khi khai báo khoảng `session_id` cho phân vùng năm 2025 và 2026, PostgreSQL lập tức bỏ qua phân vùng không khớp ngay cả khi truy vấn không lọc theo `timestamp`. Với tình huống thực tế có giá trị ngoại lệ làm hỏng khoảng đơn (như phiên cũ năm 2025 phát sinh thêm sự kiện đầu năm 2026), tác giả lấy cảm hứng từ chỉ mục BRIN `multi-minmax` để tách ràng buộc `CHECK` thành nhiều khoảng nhỏ nối bằng toán tử `OR`, đồng thời hướng dẫn dùng truy vấn SQL tìm khoảng liên tục để sinh tự động lệnh tạo ràng buộc.

### Bonus

**Videos:**
[Cách hoạt động bên trong của Go Map: Swiss Tables](https://www.youtube.com/watch?v=TdtNViWk45I)
> Video giải thích trực quan cách cấu trúc bản đồ trong Go từ phiên bản 1.24 chuyển sang thuật toán Swiss Tables với bố cục thư mục, bảng, nhóm ô nhớ, byte điều khiển kết hợp lệnh SIMD và kỹ thuật thăm dò tam giác. Tác giả cũng so sánh hiệu năng với thiết kế cũ dùng các thùng tràn và điểm qua cải tiến `mapsplitgroup` dự kiến trong Go 1.27.

[Phân tích Escape Analysis trong Go: Stack hay Heap?](https://www.youtube.com/watch?v=BanG_wLnSfE)
> Video trình bày cơ chế phân tích thoát vùng nhớ giúp trình biên dịch Go quyết định cấp phát biến trên ngăn xếp của goroutine hay trên bộ nhớ heap, cùng cách kiểm tra thực tế bằng cờ `-gcflags=-m`. Nội dung làm rõ các quy tắc an toàn, giới hạn phổ biến như giao diện, lời gọi `fmt.Println`, kích thước mảng động không xác định trước và cải tiến mới ở Go 1.27.

[Tọa đàm cùng đội ngũ Go | GopherCon EU 2026](https://www.youtube.com/watch?v=IUpMUXmF1ug)
> Phiên hỏi đáp trực tiếp tại GopherCon Europe 2026 ở Berlin với sự tham gia của Jonathan Amsterdam (nhóm Go tại Google) và Roland Shoemaker (trưởng nhóm Bảo mật Go), dưới sự điều phối của Bill Kennedy. Các diễn giả giải đáp câu hỏi từ cộng đồng xoay quanh thư viện chuẩn, bộ công cụ phát triển, bảo mật và định hướng tương lai của ngôn ngữ Go.

---

-- *Tạo bởi Antigravity (Gemini 4 Neon) vào 25/12/2026* --
