---
title: "Newsletter #151"
date: 2026-12-19
tags: ["AI-Assisted", "Go", "HTTP", "SIMD", "Performance", "Database", "Developer Tools"]
categories: ["Newsletter"]
---

*Mời bạn thưởng thức Newsletter #151.*

## [RFC 2068: Hypertext Transfer Protocol -- HTTP/1.1](https://www.rfc-editor.org/info/rfc2068/)

RFC 2068 là tài liệu đặc tả chuẩn đầu tiên của giao thức HTTP/1.1, do Roy Fielding, Jim Gettys, Jeffrey Mogul, Henrik Frystyk và Tim Berners-Lee công bố vào tháng 1 năm 1997. Dù sau này được thay thế bởi RFC 2616 và các phiên bản mới hơn, tài liệu vẫn mang ý nghĩa nền tảng vì định hình cách web hiện đại vận hành. Trước đó, HTTP/0.9 chỉ truyền dữ liệu thô đơn giản và HTTP/1.0 tuy có thông điệp dạng MIME nhưng chưa xử lý tốt proxy phân tầng, bộ nhớ đệm, kết nối bền vững và lưu trữ nhiều tên miền trên cùng một địa chỉ IP.

Để khắc phục những hạn chế đó, RFC 2068 giới thiệu loạt cơ chế cốt lõi mà lập trình viên web vẫn dùng hàng ngày. Đáng chú ý là kết nối bền vững mặc định giúp tái sử dụng kết nối TCP cho nhiều yêu cầu, tiêu đề `Host` bắt buộc hỗ trợ máy chủ ảo, truyền dữ liệu theo khối khi chưa biết trước kích thước, thương lượng nội dung giữa máy khách và máy chủ, cùng yêu cầu tải từng phần theo dải byte. Tài liệu cũng hệ thống hóa các phương thức như `GET`, `HEAD`, `OPTIONS`, `POST`, `PUT`, `DELETE`, `TRACE`, toàn bộ mã trạng thái từ 1xx đến 5xx, mô hình xác thực cơ bản và tóm lược, cùng bộ quy tắc lưu đệm với `Cache-Control`, `ETag` và `Last-Modified`, giúp người đọc hiểu rõ nguồn gốc cấu trúc web ngày nay.

## [RFC 9110: HTTP Semantics](https://www.rfc-editor.org/info/rfc9110/)

RFC 9110, công bố vào tháng 6 năm 2022 với mã chuẩn Internet STD 97 bởi Roy Fielding, Mark Nottingham và Julian Reschke, định nghĩa lại toàn bộ ngữ nghĩa cốt lõi của giao thức HTTP cho web hiện đại. Thay đổi quan trọng nhất của đặc tả này là tách biệt hoàn toàn phần ngữ nghĩa dùng chung khỏi cú pháp truyền tin của từng phiên bản như HTTP/1.1, HTTP/2 hay HTTP/3 và tách riêng phần lưu đệm sang tài liệu khác. Nhờ sự phân tách đó, mỗi phiên bản có thể cải tiến độc lập ở tầng vận chuyển như ghép kênh trên TCP hay QUIC trên UDP mà vẫn giữ chung một tập quy tắc ứng xử, đồng thời thay thế loạt tài liệu cũ như RFC 2818, RFC 7231, RFC 7232, RFC 7233, RFC 7235 và RFC 7538.

Về kiến trúc, RFC 9110 mô tả HTTP như một giao thức phi trạng thái theo mô hình yêu cầu và phản hồi, cung cấp giao diện đồng nhất để tương tác với tài nguyên qua các bản biểu diễn độc lập với cách triển khai phía máy chủ. Tài liệu chuẩn hóa vai trò của mọi thành phần trên đường truyền gồm trình khách, máy chủ gốc, proxy, cổng đảo ngược, đường hầm và bộ nhớ đệm, đồng thời cảnh báo rủi ro bảo mật từ proxy chặn giữa đường không minh bạch. Đặc tả cũng quy định chuẩn tuân thủ theo vai trò, cách phân tích phòng thủ trước dữ liệu sai chuẩn, độ dài URI khuyến nghị tối thiểu 8.000 octet và định nghĩa chính thức cho lược đồ `http` và `https`.

## [Probabilistic data structures in Go](https://antonz.org/probabilistic-data-structures/)

Bài viết của Anton Zhiyanov giải thích năm cấu trúc dữ liệu xác suất phổ biến và giới thiệu thư viện mã nguồn mở `unsure` viết bằng Go, không dùng thư viện ngoài, với phần lõi mỗi cấu trúc chỉ dài 100 đến 300 dòng mã. Điểm chung của nhóm cấu trúc này là chấp nhận sai số nhỏ có kiểm soát để đổi lấy mức tiết kiệm bộ nhớ rất lớn so với tập hợp hay bảng băm thông thường. Với một triệu chuỗi 8 byte, Bloom filter chỉ tốn 1,24 MB thay vì 64 MB để kiểm tra phần tử có thể tồn tại hay chắc chắn không tồn tại; Count-min sketch chỉ cần 0,55 MB để ước lượng tần suất; còn HyperLogLog chỉ dùng 16 KB để đếm phần tử duy nhất với sai số khoảng 0,8%, nhỏ hơn gần 4.000 lần.

Tác giả phân tích cả nguyên lý toán học lẫn kỹ thuật tối ưu thực tế trong `unsure` cho hai cấu trúc còn lại là T-digest dùng ước lượng phân vị như trung vị hay p99 trong 8 KB bộ nhớ và Top-k sketch dựa trên HeavyKeeper để tìm các phần tử xuất hiện nhiều nhất. Để đạt tốc độ cao, thư viện áp dụng Bloom filter chia khối 512 bit khớp dòng đệm CPU, hàm băm `wyhash` gọn nhẹ không cần hợp ngữ, cập nhật bảo thủ với bộ đếm 32 bit cho Count-min sketch, bộ ước lượng theo biểu đồ tần suất của Otmar Ertl cho HyperLogLog, và ngưỡng suy giảm tính sẵn cho HeavyKeeper. Kết quả đo cho thấy `unsure` thường nhanh gấp nhiều lần các thư viện Go phổ biến khác mà vẫn giữ độ chính xác cao.

## [simd, simd/archsimd: portable and architecture-specific SIMD · Issue #83009 · golang/go · GitHub](https://github.com/golang/go/issues/83009)

Đề xuất #83009 do Austin Clements khởi xướng trên kho mã nguồn Go đề nghị đưa một tập con lớn của hai gói `simd` và `simd/archsimd` ra khỏi cờ thử nghiệm `GOEXPERIMENT=simd` để sẵn sàng sử dụng rộng rãi. Trước đó, Go 1.26 đã thử nghiệm hàm nội tại SIMD cho AMD64, rồi Go 1.27 mở rộng sang ARM64 NEON, WebAssembly SIMD và bổ sung gói `simd` di động không phụ thuộc độ rộng véc-tơ. Tập API đề xuất ổn định lần này bao phủ AMD64 gồm AVX, AVX2, AVX-512, ARM64 NEON, WebAssembly cùng cơ chế mô phỏng phần mềm cho các nền tảng còn lại, còn ARM64 SVE vẫn tạm giữ ở dạng thử nghiệm.

Điểm tựa giúp nhóm phát triển Go tự tin chuẩn hóa API đồ sộ này là một bản đặc tả thực thi viết hoàn toàn bằng Go thuần. Bản đặc tả áp đặt nghiêm ngặt nguyên tắc một tên gọi chỉ mang một ý nghĩa duy nhất trên mọi nền tảng và mọi kiểu véc-tơ hay mặt nạ, đồng thời làm nguồn sinh tài liệu thống nhất và kiểm thử tuân thủ tự động, thậm chí từng phát hiện lỗi trong trình giả lập QEMU. Thảo luận cũng giải quyết các câu hỏi thiết kế quan trọng như giữ `Equal` trả về mặt nạ từng phần tử và cho phép dùng toán tử `==` để so sánh toàn bộ véc-tơ, thống nhất quy ước đặt tên thao tác lấy nửa thấp, cũng như cách chuyển đổi hình dạng véc-tơ. Cuối cùng, đề xuất đã đạt đồng thuận, được chấp nhận chính thức và hoàn tất tích hợp vào Go.

## [Proposed Go SIMD API as of 2026-11-16](https://gist.github.com/aclements/bfd1590c261802cf6ac8fa673387b489/8d5fe455e1d203f858fd931a872eec6bf51f04dc)

Tài liệu này tổng hợp chi tiết bộ API của hai gói `simd` và `simd/archsimd` được sinh trực tiếp từ đặc tả `simd/internal/spec` cho cấu hình `GOEXPERIMENT=simdstable`. Các kiểu dữ liệu chia thành hai nhóm chính: nhóm véc-tơ và nhóm mặt nạ, với phiên bản độ rộng cố định như `Int32x4` hay `Mask32x4` trong `archsimd` và phiên bản co giãn theo phần cứng như `Int32s` hay `Mask32s` trong gói di động `simd`. Trên AMD64, API hỗ trợ cả ba độ rộng 128, 256 và 512 bit, còn ARM64 và WebAssembly hỗ trợ 128 bit cho các kiểu số nguyên có dấu, không dấu và số thực 32 bit lẫn 64 bit. Mọi giá trị véc-tơ và mặt nạ đều so sánh được bằng toán tử `==`, riêng số thực giữ quy tắc `NaN` khác chính nó.

Bên cạnh hệ thống kiểu dữ liệu, tài liệu mô tả các công cụ kiểm tra năng lực phần cứng lúc chạy và cầu nối chuyển đổi giữa mã di động với mã tối ưu theo kiến trúc. Gói `simd` cung cấp `VectorBits()` để biết độ dài bit thực tế đang dùng cùng `Emulated()` để kiểm tra có đang chạy mô phỏng phần mềm hay không, và lập trình viên có thể thu nhỏ kích thước véc-tơ qua biến môi trường `GODEBUG=simd`. Ở tầng kiến trúc, `archsimd` khai báo sẵn các biến kiểm tra tập lệnh như `X86.AVX2()`, `X86.AVX512()`, `X86.FMA()` hay `ARM64.PMULL()` biên dịch được trên mọi máy. Tài liệu còn liệt kê bảng hỗ trợ theo từng nền tảng cho chuyển đổi `ToArch`/`TFromArch`, truy cập phần tử, tách ghép nửa thấp nửa cao, xen kẽ phần tử và trượt cửa sổ.

## [proposal: cmd/cgo: cgo without a C toolchain · Issue #81450 · golang/go · GitHub](https://github.com/golang/go/issues/81450)

Đề xuất #81450 giải quyết trở ngại lớn nhất khi dùng `cgo` trong Go: buộc phải cài trình biên dịch C trên máy người dùng và cấu hình phức tạp khi biên dịch chéo, kể cả khi gói Go chỉ gọi sang thư viện C đã biên dịch sẵn dạng `.so` hay `.a`. Hướng thiết kế mới tách quy trình làm hai bước. Tác giả gói thư viện khai báo giao diện C bằng cú pháp Go có chú thích liên kết, viết tay hoặc sinh một lần qua lệnh `go tool cgo -gen-binding` rồi lưu vào kho mã nguồn. Khi người dùng chạy `go build`, công cụ `cmd/cgo` đọc tệp liên kết đó, tự tính quy ước gọi hàm theo ABI của nền tảng và sinh mã cầu nối hoàn toàn bằng Go cùng hợp ngữ Go, đồng thời viết lại `runtime/cgo` không còn mã C.

Tính năng này đã có mặt trong Go 1.28 dưới cờ thử nghiệm `GOEXPERIMENT=cgobindings` và `CGO_ENABLED=bindings` để thu thập phản hồi cộng đồng trước khi chốt thiết kế. Các báo cáo thử nghiệm trên `go-libghostty` và `go-libddwaf` cho thấy mã Go gọi hàm C, truyền cấu trúc theo giá trị và chạy hàm gọi lại từ C sang Go thành công mà không cần trình biên dịch C, với tốc độ tương đương hoặc nhanh hơn 2 đến 3% ở phép truyền cấu trúc so với `cgo` truyền thống. Tuy vậy, cộng đồng cũng chỉ ra các điểm cần hoàn thiện thêm như kiểm tra chữ ký `//export` khớp nguyên mẫu C, xử lý kiểu `union`, hỗ trợ hàm biến thiên và đơn giản hóa liên kết tĩnh bằng trình liên kết nội bộ của Go.

## [Migrating Our Email API to Go](https://resend.com/blog/migrating-our-email-api-to-go)

Resend chia sẻ hành trình viết lại API gửi email cốt lõi từ Node.js sang Go trong bảy tuần với khoảng 140 yêu cầu hợp nhất mã nguồn. Dịch vụ Node.js cũ dễ bị treo cả tiến trình khi gặp đợt lưu lượng chứa nội dung lớn, bởi thao tác phân tích và tuần tự hóa JSON tiêu tốn nhiều CPU chạy đồng bộ làm nghẽn vòng lặp sự kiện, kể cả với các yêu cầu đã bị bộ giới hạn tốc độ từ chối. Ngoài ra, lỗi hết thời gian chờ từ Amazon S3 cũng thường xuyên đẩy mã lỗi 408 và 524 ra khách hàng. Mục tiêu của đội ngũ là vừa tăng tốc vừa giữ nguyên hành vi cũ, kể cả những chi tiết đặc thù của Node.js để không làm hỏng tích hợp hiện có.

Để đảm bảo tương thích tuyệt đối, Resend dựng bộ kiểm thử đối chiếu gửi cùng một yêu cầu tới cả Node.js và Go rồi so sánh phản hồi HTTP, dữ liệu cơ sở dữ liệu, tệp trên S3, tính bất biến và bộ chuyển đổi HTML sang văn bản thuần qua 60 mẫu chuẩn. Khi triển khai thực tế, họ vẫn phải tăng công suất trước giờ cao điểm đầu giờ, thêm giới hạn thời gian cho lượt tải lên S3 và tinh chỉnh nhóm kết nối Redis. Ở mốc chia 50% lưu lượng, dịch vụ Go giảm độ trễ trung vị của `POST /emails` gần một nửa từ 58 ms xuống 31 ms, độ trễ p99 giảm 16%, CPU mỗi yêu cầu giảm 62%, bộ nhớ mỗi tác vụ giảm bảy lần từ 1,3 GB xuống 180 MB và số tác vụ đỉnh giảm từ 34 xuống 10.

## [Accepted proposal: omit the type in composite literals](https://rednafi.com/shards/2026/11/go-untyped-composite-literals/)

Bài viết của Redowan Delowar phân tích đề xuất #12854 của Damien Neil cho phép lược bỏ tên kiểu dữ liệu trong biểu thức khởi tạo tổ hợp của Go, sau hơn mười năm thảo luận với khoảng 260 bình luận và dự kiến phát hành trong Go 1.28 vào tháng 2 năm 2027. Trước đây, Go chỉ cho bỏ tên kiểu bên trong mảng, lát cắt hoặc bản đồ, còn khi trả về giá trị rỗng trong `return`, truyền cấu trúc tùy chọn vào hàm, gán trường cấu trúc hay gửi qua kênh cấu trúc ẩn danh thì vẫn phải lặp lại tên kiểu khá dài dòng. Với quy tắc mới bổ sung vào phần khả năng gán của đặc tả ngôn ngữ, bạn chỉ cần viết `{...}` nơi trình biên dịch đã biết chắc kiểu đích, kể cả bỏ luôn dấu `&` khi ngữ cảnh mong đợi con trỏ.

Tác giả cũng nêu rõ giới hạn của tính năng: trình biên dịch báo lỗi khi không thể suy luận kiểu như lúc khai báo bằng `:=`, gán cho `any`, viết `&{...}` hay truyền vào tham số kiểu tổng quát chưa suy luận được. Tranh luận gay gắt nhất xoay quanh khả năng đọc mã, khi Alan Donovan thử xóa mọi tên kiểu có thể trên `x/tools` và nhận thấy mã khó đọc hơn vì người xem phải tự suy luận kiểu. Dù vậy, nhóm duyệt vẫn chấp nhận quy tắc tổng quát để tránh ngoại lệ rắc rối và khẳng định `gofmt -s` sẽ không tự xóa kiểu hàng loạt. Lập trình viên nên giữ tên kiểu khi ngữ cảnh ở xa, đồng thời có thể bật gợi ý kiểu nội tuyến của `gopls` khi đọc mã.

## [JetBrains Air in GoLand: Build, Review, and Profile Go Code With Agents](https://blog.jetbrains.com/go/2026/11/20/jetbrains-air-in-goland/)

Dominika Stankiewicz hướng dẫn cách xây dựng, rà soát và tối ưu dịch vụ nhận webhook bằng Go trong GoLand 2026.3 thông qua JetBrains Air, không gian làm việc AI mặc định mới hỗ trợ Codex, Claude Code, Junie và mọi tác tử tương thích giao thức ACP. Tác giả bắt đầu từ tệp mô tả yêu cầu ngắn gọn quy định dịch vụ chỉ dùng thư viện chuẩn, xác thực chữ ký HMAC kiểu Stripe, chặn yêu cầu cũ quá năm phút và lưu mỗi sự kiện đúng một lần. Sau khi Codex dựng xong phần lõi, lập trình viên kiểm tra bản thay đổi theo danh sách lỗi bảo mật thường gặp của webhook như so sánh thời gian hằng số bằng `hmac.Equal` hay giới hạn kích thước thân bằng `http.MaxBytesReader`, rồi gửi phản hồi ngay trên từng dòng mã khác biệt.

Điểm nổi bật của quy trình là khả năng chạy song song ba tác tử trong các nhánh làm việc Git tách biệt để cùng lúc bổ sung tầng lưu trữ SQLite thuần Go, viết bộ kiểm thử cửa sổ thời gian và tạo tệp yêu cầu cho trình khách HTTP tích hợp của GoLand. Sau khi gộp nhánh và kiểm tra dữ liệu thực tế bằng công cụ cơ sở dữ liệu trong IDE, tác giả giới thiệu kỹ năng `goland-profiler` giúp tác tử tự chạy bộ phân tích hiệu năng CPU dưới tải giả lập. Tác tử nhanh chóng phát hiện hàm `validateEventID` biên dịch biểu thức chính quy trên mỗi yêu cầu chiếm tới 69% CPU. Chuyển `regexp.MustCompile` lên mức gói giúp giảm thời gian xử lý từ 13.141 ns xuống 2.748 ns, nhanh gấp 4,6 lần và giảm 80% lượt cấp phát bộ nhớ.

## [Field pointers as column names in Go](https://skudra.net/blog/field-pointers-as-column-names)

Alberts Liepiņš giới thiệu `ant`, thư viện ORM thử nghiệm cho Go tận dụng phương thức tổng quát mới trên Go 1.27 để dung hòa hai trường phái truy vấn cơ sở dữ liệu. Thay vì dùng chuỗi tên cột dễ gõ sai lúc chạy như GORM hay Bun, hoặc phải viết lược đồ riêng rồi sinh mã như ent và sqlc, `ant` dùng thẳng con trỏ tới trường cấu trúc như `ant.Gt(&Users.Age, 18)`. Nhờ đó, trình biên dịch Go và `gopls` kiểm tra tên cột, kiểu dữ liệu lẫn quan hệ ngay lúc gõ mã mà không cần bước sinh mã. Cơ chế phía sau dùng một đối tượng thăm dò rỗng được ghim cố định bằng `runtime.Pinner`, từ đó tính độ lệch địa chỉ kết hợp kiểu tĩnh để ánh xạ ngược về tên cột trong khoảng 21 ns và không cấp phát bộ nhớ.

Bên cạnh cú pháp nối chuỗi từ trên xuống nhờ phương thức tổng quát, `ant` áp dụng cơ chế theo dõi thay đổi lấy cảm hứng từ Entity Framework Core. Khi gọi `SaveChanges`, thư viện đối chiếu đối tượng hiện tại với bản chụp lúc tải để chỉ cập nhật các cột bị sửa, xử lý đúng cả giá trị rỗng như `0`, `false` hay chuỗi trống. Phép đo trên PostgreSQL cho thấy khi tắt theo dõi, `ant` đọc 1.000 dòng nhanh ngang SQL thuần và tốn ít bộ nhớ hơn GORM, Bun hay ent. Tác giả cũng nêu rõ các lỗi trình biên dịch chưa bắt được như dùng nhầm biến cục bộ hay cột bảng khác cần công cụ `antvet` hỗ trợ, đồng thời chia sẻ cách kết hợp ORM với thủ tục lưu trữ SQL.

### Bonus

**Images:**
![Docker vs Kubernetes](https://substackcdn.com/image/fetch/$s_!4Jzx!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F535e9159-310b-47bc-b6fa-408c09bf5f30_2484x3002.png)
![How Redis Works Under the Hood](https://substackcdn.com/image/fetch/$s_!VMSJ!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fdd55179c-107b-4089-a472-6857271a3da8_2484x3002.png)
![Open Weights vs Closed Models: 7 Tradeoffs in 1 Diagram](https://substackcdn.com/image/fetch/$s_!0L5_!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fd9f55dc3-8e6b-4b79-b7c0-912217a51d1a_2484x3002.jpeg)

---

-- *Tạo bởi Antigravity (Gemini 4 Neon) vào 25/12/2026* --
