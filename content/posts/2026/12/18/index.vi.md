---
title: "Newsletter #150"
date: 2026-12-18
tags: ["AI-Assisted", "Go", "Performance", "Compiler", "AI Agents", "Static Analysis", "Developer Tools"]
categories: ["Newsletter"]
---

*Mời bạn thưởng thức Newsletter #150.*

## [Go Turns 17](https://go.dev/blog/17years)

Nhân dịp kỷ niệm 17 năm Go mở mã nguồn ngày 10/11/2026, đội ngũ Go điểm lại những bước tiến lớn của Go 1.26 và Go 1.27. Về ngôn ngữ, Go 1.27 bổ sung phương thức tổng quát trên kiểu không phải giao diện, đi kèm hàm `new` nhận giá trị khởi tạo ở Go 1.26 và cú pháp cấu trúc truy cập trực tiếp trường lồng nhau. Ở thư viện chuẩn, `encoding/json/v2` cùng `encoding/json/jsontext` chính thức ổn định với mặc định an toàn hơn và giải mã nhanh gấp tới 10 lần, còn `encoding/json` cũ chạy trên nền v2 để tương thích ngược. Go 1.27 còn ra mắt trình phân tích rò rỉ goroutine `goroutineleak`, tự động xả phần dư phản hồi HTTP/1 tăng tốc tái sử dụng kết nối tới 5 lần, cùng gói `uuid` và `errors.AsType`.

Về hiệu năng và bảo mật, bộ thu gom rác Green Tea mặc định từ Go 1.26 giảm 10–40% chi phí dọn rác, kết hợp các gói SIMD thử nghiệm (`simd`, `simd/archsimd`) và bộ cấp phát kích thước nhỏ nhanh hơn tới 30%. Mảng mật mã hậu lượng tử mở rộng với `crypto/hpke` và `crypto/mldsa`, bên cạnh phản ứng khẩn cấp trong 7,5 giờ trước sự cố chứng chỉ eMudhra. Hệ sinh thái công cụ tiến xa nhờ `go fix` viết lại với nhiều bộ hiện đại hóa, chỉ thị `//go:fix inline`, API chính thức của `pkg.go.dev` và máy chủ MCP trong `gopls`. Hướng tới Go 1.28, đội ngũ dự kiến lược kiểu thừa trong giá trị tổ hợp, thử nghiệm bộ sưu tập tổng quát và mở rộng điều hành cộng đồng.

## [Inside PGO](https://internals-for-interns.com/posts/go-compiler-pgo/)

Bài viết giải thích cơ chế Tối ưu hóa dựa trên hồ sơ chạy thực tế (PGO) trong trình biên dịch Go 1.27.3 trên `amd64`. Khác với SIMD đòi hỏi viết lại mã nguồn, PGO dùng hồ sơ CPU thu thập lúc chương trình chạy đưa vào `go build -pgo` (hoặc tệp `default.pgo` để tự kích hoạt) mà không sửa mã. Lệnh `go` cắt gọn ngăn xếp lời gọi trong hồ sơ thành các cạnh lời gọi gồm hàm gọi, hàm được gọi, độ lệch dòng so với đầu hàm và trọng số mẫu, rồi truyền tới mọi gói kể cả thư viện chuẩn. Nhờ dùng độ lệch dòng trong hàm thay vì số dòng của tệp, hồ sơ vẫn khớp khi sửa nơi khác, nhưng sẽ âm thầm mất khớp nếu chèn dòng vào ngay bên trong hàm nóng.

Từ các cạnh lời gọi, trình biên dịch thực hiện ba bước tối ưu theo thứ tự cố định. Đầu tiên là khử lời gọi ảo có bảo vệ: tại lời gọi qua giao diện, trình biên dịch chọn kiểu cụ thể nhiều mẫu nhất, chèn kiểm tra kiểu để gọi trực tiếp và giữ lời gọi giao diện làm nhánh dự phòng. Thứ hai là nội tuyến hóa: thay vì ngân sách mặc định 80, trình biên dịch chọn các cạnh nặng nhất chiếm 99% trọng số làm điểm gọi nóng và nâng ngân sách lên 2000, chỉ áp dụng tại đúng điểm gọi nóng đó. Cuối cùng, trên x86, trình biên dịch chèn `PCALIGNMAX` đệm lệnh rỗng trước đầu vòng lặp trong hàm nóng để căn thẳng ranh giới dòng bộ nhớ đệm 64 byte, giúp tăng tốc thực tế khoảng 2–14%.

## [Go PGO in Practice: What go build -pgo Changed in a Log Router, Measured](https://blogs.lamplitlabs.com/posts/go-pgo-profile-guided-optimization-measured/)

Tác giả đo đạc thực nghiệm tác động của `go build -pgo` trên `logroute`, một bộ định tuyến nhật ký viết bằng thư viện chuẩn Go, xử lý 1 triệu dòng nhật ký theo hai cấu hình `api` và `batch`. Vì thời gian thực tế trên máy dùng chung dao động tới 50%, nhóm dùng bộ đếm phần cứng từ `/usr/bin/time -l` gồm số lệnh hoàn tất và chu kỳ CPU mỗi dòng nhật ký, lặp lại với sai số dưới 0,4%. Trên Go 1.27.2, PGO giảm 8,8–10,0% số lệnh và 4,5–7,4% chu kỳ CPU mà không đổi kết quả đầu ra, kích thước tệp thực thi hay thời gian biên dịch; chu kỳ giảm ít hơn vì các lệnh bị bỏ chủ yếu là gọi hàm vốn rẻ.

Khi tách riêng từng cơ chế bằng cờ biên dịch, toàn bộ cải thiện đến từ nội tuyến hóa chứ không phải khử lời gọi ảo: tắt khử lời gọi ảo vẫn giữ mức giảm 8,7% và 10,0%, còn tắt nội tuyến hóa làm lợi ích biến mất và cấu hình `batch` chậm thêm 1,8% do thêm bước kiểm tra kiểu. Thử nghiệm độ dài hồ sơ cho thấy hồ sơ 0,4 giây quá ngắn nên gần như vô tác dụng (chỉ giảm 0,2%), củng cố khuyến nghị thu thập ít nhất 30 giây trên môi trường thực tế. Đáng chú ý, hồ sơ từ lưu lượng khác loại, hồ sơ gộp từ nhiều máy chủ, hay hồ sơ thu từ chính bản dựng đã bật PGO đều cho mức tăng tốc tương đương, giúp cập nhật `default.pgo` định kỳ mỗi bản phát hành mà không lo trôi hiệu năng.

## [collection package](https://pkg.go.dev/golang.org/x/exp/collection)

Gói `golang.org/x/exp/collection` là không gian thử nghiệm chính thức của đội ngũ Go nhằm cung cấp hệ thống cấu trúc dữ liệu bộ sưu tập tổng quát mới, đồng thời là nơi chứa tài liệu chung, khai báo, hàm trợ giúp và bộ kiểm thử dùng chung cho toàn bộ cây gói con bên dưới. Sau khi các cải tiến về kiểu tổng quát và hàm băm đã hoàn thiện, loạt đề xuất về bộ sưu tập chuẩn được chấp thuận và đưa vào `golang.org/x/exp` để cộng đồng trải nghiệm, đóng góp phản hồi trước khi cân nhắc đưa vào thư viện chuẩn trong tương lai. Mục tiêu của thiết kế này là mang lại những kiểu dữ liệu nhất quán, an toàn kiểu và dễ dùng cho các bài toán thường gặp mà lập trình viên Go trước đây phải tự cài đặt lại nhiều lần.

Cấu trúc thư mục của `collection` được phân tách rõ ràng theo đặc tính thuật toán. Gói con `set` định nghĩa kiểu `Set` — một lớp bọc tiện lợi quanh `map[T]struct{}` và là nguyên mẫu thử nghiệm cho biểu diễn tập hợp chuẩn được khuyến nghị trong các API công khai. Gói `hashed` cung cấp các cấu trúc dữ liệu dựa trên băm như `Map`, trong khi gói `sorted` cung cấp các bộ sưu tập duy trì thứ tự theo khóa dựa trên phép so sánh. Ngoài ra còn có gói `heap` cài đặt cấu trúc hàng đợi ưu tiên dạng đống cực tiểu. Ở tầng nội bộ, các gói phụ như `fmtsort` đảm nhiệm sắp xếp ổn định cho `fmt` và `text/template`, `iterfuncs` hỗ trợ thao tác trên trình lặp, còn `jsontest` cung cấp công cụ kiểm thử JSON cho toàn bộ nhóm gói bộ sưu tập này.

## [go/analysis: publish x/tools/go/analysis types in the standard library · Issue #82465 · golang/go · GitHub](https://github.com/golang/go/issues/82465)

Đề xuất #82465 của Alan Donovan trên kho mã nguồn Go — hiện đã được hội đồng duyệt đề xuất chính thức chấp thuận và triển khai xong — giải quyết một nút thắt kiến trúc quan trọng nhằm mở đường tích hợp các bộ phân tích tĩnh tùy biến trực tiếp vào lệnh `go test`. Hiện tại, mô-đun `cmd` trong thư viện hệ thống chứa một bản sao riêng của gói `golang.org/x/tools/go/analysis`, vốn định nghĩa giao diện giữa các trình phân tích mã nguồn và công cụ điều khiển như `cmd/vet`. Khi `go test` cần tự động tạo và liên kết các công cụ kiểm tra tương tự `cmd/vet` ngay lúc chạy, các kiểu trong bản sao riêng này không đồng nhất với kiểu gốc ngoài `x/tools`, gây lỗi không tương thích kiểu.

Để tháo gỡ dứt điểm, đề xuất đưa toàn bộ các kiểu cốt lõi của gói phân tích — gồm `Analyzer`, `Diagnostic`, `Fact`, `Module`, `ModuleError`, `ObjectFact`, `PackageFact`, `Pass`, `Range`, `RelatedInformation`, `SuggestedFix` và `TextEdit` (chỉ trừ hàm `Validate` và lỗi vòng lặp đi kèm) — vào thư viện chuẩn dưới tên gói mới `go/analysis`. Nhằm bảo toàn tương thích ngược tuyệt đối, toàn bộ khai báo kiểu được giữ nguyên không thay đổi, còn các kiểu tương ứng trong `golang.org/x/tools/go/analysis` sẽ trở thành bí danh trỏ thẳng về thư viện chuẩn để `std`, `cmd` và `x/tools` cùng dùng chung một hệ kiểu duy nhất. Công việc ban đầu được triển khai an toàn dưới cờ thử nghiệm `GOEXPERIMENT=goanalysis`, đồng thời nhóm tác giả cam kết giữ tài liệu hiển thị qua `go doc` của `x/tools/go/analysis` rõ ràng nhất có thể khi chuyển sang dùng bí danh.

## [Catch Go bugs that fuzzing misses with Gemini and a constraint solver](https://developers.googleblog.com/en/catch-go-bugs-that-fuzzing-misses-with-gemini-and-a-constraint-solver/)

Karl Weinmeister chia sẻ quy trình kết hợp trình biên dịch Go, Gemini 4 Argon và bộ giải ràng buộc Z3 để săn các lỗi sập chương trình tiềm ẩn mà `go test -fuzz` thường bỏ sót. Trình biên dịch Go luôn tạo nhánh gọi `runtime.panicBounds` cho mọi thao tác cắt lát hoặc truy cập chỉ mục mà pha SSA chưa chứng minh được an toàn. Tác giả biên dịch từng hàm thuần sang hợp ngữ RISC-V kèm cờ liệt kê kiểm tra biên còn sót, rồi giao cả mã Go lẫn hợp ngữ cho Argon dịch đường dẫn tới từng bẫy sập thành ràng buộc Z3. Khi Z3 tìm ra đầu vào thỏa mãn, `go test` chạy lại chính mảng byte đó để xác nhận lỗi có thật, tránh cảnh báo giả.

Quy trình này bắt được cả ba lỗi cài sẵn trong các bộ phân tích thử nghiệm và ba lỗi ẩn trong công cụ `skill-lint`, nổi bật là lỗi tràn số `uint8` trong `ParseTwoChunkFrame` và lỗi khoảng dòng chồng chéo trong `ApplyReplacementChunks`. Tác giả cũng chỉ ra lý do `go test -fuzz` bỏ lọt lỗi xảy ra tới 19,4% trường hợp: biểu thức cắt lát của Go kiểm tra theo sức chứa chứ không phải độ dài, trong khi 89% đầu vào fuzzing nằm trên bộ đệm dùng chung lớn nên hiếm khi có sức chứa bằng độ dài. Chỉ cần thêm một dòng cắt chặt sức chứa `data = data[:len(data):len(data)]`, trình fuzzing lập tức bắt được hai lỗi tràn biên trong chưa đầy một giây, còn Z3 vẫn rất giá trị cho các hàm thuần phức tạp cần phân tích sâu hơn.

## [Agent-Field/CodeAF: Open-Source Software factory for Open Models](https://github.com/Agent-Field/CodeAF)

CodeAF là khung điều phối tác nhân lập trình mã nguồn mở viết bằng Go, đóng gói thành một tệp thực thi 53 MB theo giấy phép Apache 2.0, tối ưu để khai thác các mô hình mở với chi phí thấp. Thay vì mở nhiều cửa sổ dòng lệnh riêng cho từng kho mã nguồn và tự lên lịch hay gộp nhánh, lập trình viên chỉ cần một cửa sổ điều khiển duy nhất cho mọi dự án trên máy. Khi người dùng nêu nhiều yêu cầu trong một cuộc trò chuyện, CodeAF tự tách thành các tác vụ độc lập chạy song song trên bản sao và nhánh Git riêng, tự kiểm thử rồi gộp kết quả đạt chuẩn, chỉ dừng hỏi khi cần quyết định của con người.

Điểm nổi bật là cơ chế phân vai đa mô hình cho từng tác vụ gồm người thực thi, người lập kế hoạch và người kiểm tra, kết hợp các chuyên gia dựng sẵn như `/senior-dev` viết mã, `/sec` kiểm toán bảo mật cục bộ và `/review` duyệt yêu cầu kéo GitHub. Trên bảng đo DeepSWE cùng mô hình DeepSeek V4 Flash, `/senior-dev` đứng đầu trong mười công cụ khi giải 62 trên 113 lỗi (54,9%) với chi phí thấp nhất 39,9 xu mỗi lỗi. CodeAF chỉ tốn 27 MB RAM mỗi phiên thêm mới và 507 MB cho 16 phiên chờ, gọn hơn nhiều đối thủ. Công cụ còn hỗ trợ chạy không giao diện cho CI, tự động hóa theo lịch, kết nối máy chủ từ xa qua SSH không trễ phím và triển khai mô hình tổ chức.

## [Go encoding/json v1 vs v2 under load: Go 1.26, Go 1.27 and MarshalWrite](https://huseyinbabal.dev/posts/go-json-v2-load-test/)

Huseyin Babal kiểm thử chịu tải bằng k6 trên máy chủ DigitalOcean 2 vCPU chuyên dụng để so sánh HTTP API xử lý JSON giữa ba bản dựng: `encoding/json` v1 trên Go 1.26, mã v1 biên dịch bằng Go 1.27, và `encoding/json/v2` trên Go 1.27. Dịch vụ ghi chú trong bộ nhớ chạy hai kịch bản: đọc 100 ghi chú (khoảng 25 KB JSON có UTF-8 và ký tự thoát) và ghi kèm xóa từng ghi chú. Kết quả trung vị gây bất ngờ: chỉ nâng mã v1 lên Go 1.27 đã tăng thông lượng đọc 9% (từ 5.943 lên 6.506 yêu cầu/giây) và giảm p99 từ 119,3 ms xuống 99,0 ms; nhưng chuyển sang `jsonv2.MarshalWrite` lại khiến tốc độ đọc sụt 30% xuống 4.510 yêu cầu/giây, còn tác vụ ghi chỉ nhỉnh hơn 3–4%.

Hồ sơ CPU lúc tải cao chỉ rõ nguyên nhân: ở nhánh v2, thời gian tích lũy trong `syscall.write` tăng vọt từ 10,0% lên 21,0% và `bufio.(*Writer).Flush` từ 6,1% lên 27,9%. Phép đếm số lần gọi `Write` cho thấy `json.Encoder` v1 mã hóa toàn bộ vào bộ đệm nội bộ rồi ghi ra đúng một lần, còn `MarshalWrite` truyền luồng nên xả bộ đệm tới 22 lần cho cùng phản hồi 25 KB. Trên `net/http` truyền theo khối với bộ đệm 4 KB khi CPU đã bão hòa, số lời gọi hệ thống tăng mạnh lập tức làm giảm thông lượng. Tác giả khuyên nên nâng lên Go 1.27 trước khi sửa mã, đồng thời đo đếm số lần gọi `Write` và hồ sơ CPU khi dùng `MarshalWrite` cho phản hồi lớn.

## [Slashing Go memory use for an Agent's knowledge context](https://edcrewe.blogspot.com/2026/11/slashing-go-memory-use-for-agents.html)

Khi xây dựng trợ lý AI cho Postgres AI tại EDB, tác giả gặp sự cố sát ngày phát hành: bộ tài liệu kỹ thuật viết lại tăng gấp đôi dung lượng, khiến dịch vụ vi mô Go phụ trách cơ sở tri thức cục bộ liên tục bị kết liễu vì tràn bộ nhớ. Tăng giới hạn RAM lên gấp bốn lần tuy giúp chạy lại nhưng tốn kém và làm độ trễ bộ đánh giá tệ hơn 49%. Thử nghiệm cắt mạnh ngữ cảnh gửi cho mô hình ngôn ngữ lớn cũng thất bại khi thời gian đánh giá chậm hơn 7,5 lần và tỷ lệ hoàn thành tác vụ tụt từ 0,86 xuống 0,74 vì tác nhân thiếu tín hiệu phân định và lặp vô ích.

Thay vì đoán mò, tác giả lập quy trình hai giai đoạn dùng `pprof` cục bộ lọc ứng viên giảm trên 20% bộ nhớ rồi triển khai kiểm thử A/B thực tế, chạy song song nhiều phiên tác nhân AI để thử 12 phương án trong một ngày. Bốn bản vá đã giải quyết triệt để: tính trước văn bản chuẩn hóa lúc lập chỉ mục giúp độ trễ p95 của BM25 giảm từ 3,9 giây xuống 507 ms; thay tập từ khóa `map[string]bool` bằng mảng số nguyên `[]uint64` đã sắp xếp kết hợp tìm kiếm nhị phân, bỏ giữ toàn bộ nội dung văn bản sau giải mã JSON và chỉ xếp hạng lại cụm từ cho nhóm kết quả đầu. Nhờ đó, bộ nhớ vùng đống giảm 78% (từ 276 MiB xuống 60 MiB), ổn định ở mức 512 MiB ban đầu mà chất lượng truy xuất giữ nguyên 96,8%.

## [The State of Go in 2026: What Changed In the Golang Ecosystem Since Last Year](https://blog.jetbrains.com/go/2026/11/10/state-of-golang-2026/)

Dựa trên khảo sát Hệ sinh thái Lập trình viên 2026 của JetBrains với 28.945 người tham gia (gồm 1.836 lập trình viên Go), bài viết phác họa cộng đồng Go nhân sinh nhật 17 tuổi. Lập trình viên Go nổi bật về thâm niên và thu nhập: 66% có từ 6 năm kinh nghiệm trở lên (so với 49% chung) và tỷ lệ thu nhập trên 180.000 USD cao gần gấp đôi mức trung bình. Dù dịch vụ máy chủ vẫn chiếm áp đảo (80%), mảng toàn phần tăng từ 30% lên 40%, đi cùng TypeScript với 43% dùng song hành cùng Go trong một dự án. Đáng chú ý, gói chuẩn `net/http` nhảy vọt từ 32% lên 46%, gần bắt kịp Gin (48%), nhờ bộ định tuyến mới từ Go 1.22 và xu hướng tác nhân AI ưu tiên thư viện chuẩn.

Năm 2026 cũng ghi nhận mức độ ứng dụng AI rất cao nhưng đầy tỉnh táo của cộng đồng Go. Có tới 86% dùng tác nhân AI trên dòng lệnh ít nhất mỗi tuần (so với 74% chung), nhờ `go build`, `go test`, `go vet` và `go fix` cho vòng phản hồi nhanh, tất định; 55% cho biết hơn 60% mã nguồn tháng qua do AI tạo hoàn toàn. Tuy vậy, 79% vẫn thường xuyên hoặc luôn duyệt mã AI trước khi chấp nhận, và 44% dành nhiều thời gian hơn trong trình soạn thảo như GoLand (49%), VS Code (48%) hay Zed (14%) để định hướng và kiểm chứng. Bài viết cũng điểm qua các nâng cấp cốt lõi của Go 1.26–1.27 như phương thức tổng quát, `encoding/json/v2`, `uuid`, bộ thu gom rác Green Tea và các hội nghị GopherCon toàn cầu.

### Bonus

**Images:**
![Kubernetes Explained for Busy Engineers](https://substackcdn.com/image/fetch/$s_!sEO7!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F0fe509fa-78eb-4156-abe0-ff73eaf356a1_2486x3002.png)
![How LLMs Use AI Agents with Deep Research](https://substackcdn.com/image/fetch/$s_!gm3t!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fb755ecbd-6bc9-4a06-8d35-7d59a24d9170_2508x3000.png)
![Common types of AI Agents guardrails on production](https://substackcdn.com/image/fetch/$s_!mxFP!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc9af7cba-69d4-4d18-8705-7ce91e73c983_2484x3002.jpeg)

---

-- *Tạo bởi Antigravity (Gemini 4 Neon) vào 25/12/2026* --
