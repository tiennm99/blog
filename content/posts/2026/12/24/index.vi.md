---
title: "Newsletter #156"
date: 2026-12-24
tags: ["AI-Assisted", "Go", "AI", "Open Source", "Performance", "Security", "OpenTelemetry"]
categories: ["Newsletter"]
---

*Mời bạn thưởng thức Newsletter #156.*

## [Go Contributions in the LLM Era](https://go.dev/blog/llm-era)

Đội ngũ phát triển Go công bố chính sách mới cho các đóng góp có sự tham gia của LLM khi số Change List (CL) gửi tới tăng hơn gấp đôi trong ba tháng qua so với cùng kỳ năm trước. Số đóng góp không thường xuyên tăng gấp ba lần, nhưng tỷ lệ được chấp nhận lại giảm một nửa còn 30%. Khi việc sinh mã nguồn trở nên quá rẻ, giá trị cốt lõi chuyển dịch từ làm cái gì sang lý do tại sao thay đổi đó đáng giá. Nhóm nhấn mạnh dù lập trình theo cảm tính có thể hợp với ứng dụng thử nghiệm, các hệ thống nền tảng như trình biên dịch, thư viện và cơ sở dữ liệu đòi hỏi sự đơn giản, dễ đọc và khả năng bảo trì lâu dài mà chỉ con người mới đủ phán đoán để giữ vững.

Chính sách mới yêu cầu người đóng góp chịu hoàn toàn trách nhiệm về mã nguồn, tài liệu và báo cáo lỗi, dù có dùng AI hay không. Trước khi gửi duyệt mã, tác giả phải tự rà soát kỹ, tuân thủ quy chuẩn dự án, giải thích được từng dòng thay đổi và không ghi AI làm đồng tác giả. Báo cáo lỗi cần nêu rõ mức độ ảnh hưởng thực tế, còn mô tả CL phải có tóm tắt ngắn gọn ở đầu, ưu tiên tự viết tay. Đóng góp không đạt chuẩn có thể bị đóng ngay không cần xem xét, còn tài khoản vi phạm nhiều lần sẽ bị cấm. Dự án cũng cân nhắc thêm tệp `AGENTS.md` và cơ chế tự cam kết.

## [AI-Assisted Pull Requests: The Scourge](https://www.dolthub.com/blog/2026-12-16-open-source-vibes/)

Neil Macneale tại DoltHub chia sẻ góc nhìn về làn sóng Pull Request (PR) do tác nhân AI tạo ra đang tràn ngập mã nguồn mở năm 2026. Trước đây, viết mã nguồn luôn tốn công hơn đọc mã nguồn, nhưng tác nhân AI đã đảo ngược hoàn toàn quy luật này. Theo khảo sát của Linux Foundation với 234 người đóng góp và duy trì, các dự án lớn ước tính gần một phần ba thay đổi gửi tới có chất lượng thấp hoặc do AI sinh ra, và cứ mười dự án lại có một dự án cấm hoàn toàn mã AI như Zig, Godot hay Gentoo. Tình trạng nghiêm trọng đến mức GitHub phải thêm tính năng chặn hoàn toàn PR bên ngoài.

Tại DoltHub, số PR bên ngoài tăng vọt lên 425 lượt trong năm, nhưng hơn một nửa là các PR "ghé qua" từ tài khoản chưa từng tương tác, thường giao AI sửa vấn đề tồn đọng bất kỳ để làm đẹp hồ sơ hoặc lấy điểm bài tập. Tác hại lớn nhất của kiểu đóng góp này là đảo lộn thứ tự ưu tiên, buộc kỹ sư tốn thời gian xem xét lỗi biên chưa cần sửa ngay. DoltHub quyết định đóng thẳng các PR dạng này kèm lời nhắn đề nghị tác giả nêu rõ nhu cầu thực tế. Nhóm khuyến khích cộng đồng mở vấn đề trao đổi trước trên kho Dolt, Doltgres, DoltLite, DumboDB hoặc tham gia Discord để được hỗ trợ tốt hơn.

## [Go 1.28 Release Notes](https://go.dev/doc/go1.28)

Bản nháp ghi chú phát hành Go 1.28, dự kiến ra mắt tháng 2 năm 2027, mang đến nhiều cải tiến về cú pháp, tốc độ biên dịch, hiệu năng và bảo mật. Về ngôn ngữ, lập trình viên có thể lược bỏ tên kiểu lặp lại trong biểu thức khởi tạo cấu trúc khi trình biên dịch suy luận được từ ngữ cảnh gán, đồng thời cấm chuyển số nguyên bất kỳ sang chuỗi ngoài `byte` và `rune`. Nhờ kỹ thuật xuất dữ liệu kiểu sớm cùng tối ưu biên dịch kiểu tổng quát, tốc độ biên dịch nhanh hơn khoảng 20% và tệp đối tượng nhỏ hơn 20%, kết hợp dọn bộ nhớ đệm thông minh hơn. Biến môi trường `GORESTRICTEDBUILD=1` giúp hạn chế gọi công cụ ngoài khi kiểm tra mô-đun không tin cậy.

Ở thư viện chuẩn và môi trường thực thi, Go 1.28 thêm gói `simd` và `simd/archsimd` khai thác tập lệnh véc-tơ phần cứng, kiểu `sync.Counter` phân mảnh giảm tranh chấp bộ đếm đồng thời, cùng hồ sơ bộ nhớ tiến trình `procmem` phản ánh sát RAM thực tế hơn hồ sơ heap cũ. Gói `net/http` nâng cấp bộ quản lý kết nối hợp nhất cho HTTP/1, HTTP/2 và siết giới hạn phân tích biểu mẫu. Về bảo mật, Go thêm chữ ký hậu lượng tử ML-DSA-44 cho `sum.golang.org` và tự động kiểm tra thu hồi chứng chỉ TLS qua bộ đệm UPKI cục bộ. Bản phát hành còn có cổng `wasip1/wasm32` cùng hai thử nghiệm `GOEXPERIMENT=vetfiles` và `GOEXPERIMENT=cgobindings` gọi thư viện C biên dịch sẵn không cần trình biên dịch C.

## [crypto/ecdh, crypto/ecdsa: improve P-384 and P-521 performance [freeze exception] · Issue #83950 · golang/go · GitHub](https://github.com/golang/go/issues/83950)

Trong yêu cầu ngoại lệ đóng băng cho Go 1.28, Filippo Valsorda giải thích lý do cấp bách cần tăng tốc hai đường cong mật mã P-384 và P-521 trong thư viện chuẩn. Sau khuyến cáo bảo mật ngày 2 tháng 12, Go 1.26.12, 1.27.5 và 1.28 chuyển máy khách TLS sang gửi khóa chia sẻ P-384 thay X25519 cho kết nối chưa hỗ trợ trao đổi khóa hậu lượng tử. Quyết định này chống giải mã thụ động nhưng gây suy giảm hiệu năng lớn nhất lịch sử Go, làm CPU mỗi lần bắt tay TLS 1.3 trên amd64 tăng 147% và TLS 1.2 tăng 175%. Nếu không kịp tối ưu ở Go 1.28, mô-đun FIPS 140-3 v1.28.0 sẽ giữ hiệu năng chậm này tới cuối năm 2028.

Để xử lý nhanh mà vẫn tin cậy, Filippo nhờ Daniel Morsing phối hợp với dự án Verified Garbage sinh nhân hợp ngữ được kiểm chứng hình thức từ đặc tả mật mã cấp cao xuống tập lệnh CPU cho amd64 và arm64. Đề xuất nhận được sự ủng hộ từ Noise, Nebula, Tailscale và cộng đồng kiểm chứng hình thức. Tuy vậy, thảo luận cũng nêu nhiều thách thức trước khi hợp nhất: tệp đối tượng nặng 1,1 MB, dùng chỉ thị `BYTE` và cờ `NOFRAME` gây khó truy vết, xử lý trạng thái CPU, vấn đề ngắt ưu tiên trong môi trường thực thi Go và độ lớn cơ sở tin cậy. Nhóm hướng tới thay đổi tối thiểu an toàn cho Go 1.28 rồi hoàn thiện dần ở Go 1.29.

## [The Anthropic and OpenAI SDKs blew up my Go binary size by 75 MB](https://jo3-l.dev/posts/chonky-sdk/)

Joseph Liu chia sẻ trải nghiệm bất ngờ khi một dự án Go nhỏ chỉ gọi vài API mô hình ngôn ngữ lại tạo tệp thực thi nặng hơn 100 MB, trong đó riêng hai SDK của Anthropic và OpenAI chiếm 75 MB. Dù phần lớn mã nguồn của hai thư viện này được sinh tự động từ đặc tả API, kích thước quá lớn vẫn gây khó chịu khi so với các thư viện Go tương đương như AWS vốn không kéo theo nhiều mã thừa cho tác vụ cơ bản. Bài viết phân tích hai nguyên nhân kỹ thuật khiến cơ chế loại bỏ mã chết của trình liên kết Go không phát huy tác dụng.

Nguyên nhân thứ nhất đến từ hạn chế lâu năm của trình liên kết Go: bất kỳ chỗ nào trong dự án dùng phản chiếu lúc chạy qua `reflect.Value.MethodByName` với tham số không xác định tĩnh sẽ vô hiệu hóa việc loại bỏ mã chết cho mọi phương thức xuất khẩu trên toàn cục. Dự án của tác giả không gọi `reflect` trực tiếp nhưng dùng `html/template` cho trang web tĩnh, vô tình kéo khoảng 500 phương thức dịch vụ không dùng tới vào tệp nhị phân. Ngay cả khi gỡ `html/template`, hai thư viện vẫn chiếm dung lượng lớn do nguyên nhân thứ hai: chúng dùng hàm `init()` để đăng ký toàn bộ kiểu hợp nhất vào bộ chuyển đổi JSON lúc khởi động, khiến mọi kiểu đều bị tham chiếu. Cuối cùng, tác giả thay cả hai SDK bằng lời gọi HTTP trực tiếp và lấy lại tốc độ biên dịch nhanh gọn.

## [You're using a too-old browser](https://utcc.utoronto.ca/~cks/cspace-bad/cspace-old-browser.html)

Chris Siebenmann viết trang thông báo này nhằm giải thích lý do một số người đọc gặp trang chặn khi truy cập blog Wandering Thoughts hoặc hệ thống wiki CSpace của ông. Kể từ đầu năm 2025, mạng web chứng kiến làn sóng trình thu thập dữ liệu lưu lượng lớn, một phần phục vụ huấn luyện mô hình ngôn ngữ lớn, thường giả mạo chuỗi định danh trình duyệt rất cũ, đặc biệt là các phiên bản Chrome lỗi thời. Nhằm giảm tải cho máy chủ cá nhân, tác giả triển khai biện pháp thử nghiệm chặn toàn bộ các trình duyệt có phiên bản quá cũ đáng ngờ. Nếu người dùng đang sử dụng trình duyệt mới mà vẫn bị chặn nhầm, ông khuyến khích liên hệ trực tiếp kèm chuỗi định danh chính xác để kiểm tra.

Bên cạnh lời giải thích chung, bài viết còn dành các lưu ý riêng cho những công cụ phổ biến hay vướng vào cơ chế lọc này. Với người dùng trình đọc tin Inoreader và Feedly, tác giả khẳng định ông không chặn trình lấy nguồn tin chính thức của họ, nhưng hai dịch vụ này đôi khi lại lấy trang bằng chuỗi định danh trình duyệt cũ giả mạo rồi lưu nhầm trang báo lỗi này để hiển thị cho độc giả. Người dùng trình duyệt Vivaldi, kể cả phiên bản mới nhất, có thể phải tắt tính năng giả dạng tên trình duyệt để tự nhận là Vivaldi thay vì Google Chrome. Cuối cùng, ông lưu ý các dịch vụ lưu trữ như `archive.today`, `archive.ph` hay `archive.is` có hành vi thu thập khó phân biệt với kẻ xấu nên bị chặn, và gợi ý dùng `archive.org` thay thế.

## [From 13 minutes to 8 seconds: optimizing our log block worker](https://depot.dev/blog/optimizing-log-block-worker)

Wito Delnat tại Depot kể lại hành trình tối ưu dịch vụ xử lý khối nhật ký từ độ trễ p99 13,6 phút xuống 8 giây trong sáu tuần. Dịch vụ đọc nhật ký OTLP nén gzip từ S3, giải mã song song vào bộ đệm sắp xếp rồi mã hóa thành khối Parquet tải lên S3. Nút thắt đầu tiên nằm ở bộ nhớ: dùng `proto.Unmarshal` biến 72 MB dữ liệu nén thành khoảng 6,5 GB đối tượng Go nhỏ lẻ, dễ tràn bộ nhớ. Nhóm thay bằng bộ quét tự viết dựa trên `protowire` chỉ lưu vị trí lệch trên mảng byte gốc và kiểm thử ngẫu nhiên đối chiếu bộ giải mã chuẩn. Họ cũng tách tác vụ thành hai pha để tái sử dụng RAM và lập lịch theo kích thước ước lượng cho phân vùng nóng, đưa số lần tràn đĩa về không.

Ở CPU và mạng, nhóm đo đạc liên tục trên môi trường vận hành bằng bộ lập hồ sơ và dấu vết không lấy mẫu, xử lý từng điểm nghẽn lớn nhất thay vì phỏng đoán. Phép đo chỉ ra thao tác tưởng chậm do đĩa thực chất là tranh chấp khóa; gộp 1.024 dòng mỗi lần khóa giúp giảm 35% thời gian chạy thử nghiệm 8 luồng. Nhóm song song hóa mã hóa nhóm dòng Parquet giảm pha ghi từ 2,7 giây xuống 0,8 giây, đồng thời tự viết `parquetfooter` và `parquetappend` thay `parquet-go` nặng phản chiếu, giúp giải mã chân tệp nhanh gấp 4 lần và mã hóa nhanh gấp 13 lần. Cuối cùng, bộ thu nhận gộp và sắp xếp nhật ký theo phân vùng trước khi ghi lên S3, giúp giảm 76% lưu lượng đọc S3.

## [Analyzers and Go vet](https://internals-for-interns.com/posts/analyzers-and-go-vet/)

Jesús Espino giải thích chi tiết hoạt động bên trong `go vet` trên Go 1.27.5, công cụ phân tích tĩnh tích hợp giúp bắt lỗi hợp lệ cú pháp nhưng gần như chắc chắn sai logic. Tệp `cmd/vet/main.go` chỉ dài 22 dòng và chuyển toàn bộ cho `unitchecker.Main(vet.Suite...)`, trong đó `vet.Suite` gồm 35 bộ phân tích độc lập xây trên khung `go/analysis` dùng chung với `gopls` và `staticcheck`. Mỗi bộ phân tích là một cấu trúc có hai cơ chế chia sẻ dữ liệu: `Requires` chia sẻ kết quả theo chiều ngang trên cùng một gói, điển hình là `inspect` chuyển cây cú pháp thành mảng sự kiện phẳng gắn mặt nạ bit `uint64` giúp bỏ qua nhánh không liên quan và nhanh hơn khoảng 2,5 lần so với `ast.Inspect`.

Chiều chia sẻ thứ hai là `FactTypes` theo chiều dọc giữa các gói qua tệp `vet.out`, giúp bộ phân tích như `printf` ghi nhận hàm bao bọc định dạng ở gói được nhập rồi kiểm tra lời gọi tại gói nhập nó. Khi chạy `go vet ./...`, lệnh `go` dựng đồ thị tác vụ như quá trình biên dịch, tạo tệp JSON `vet.cfg` cho từng gói và tính khóa bộ nhớ đệm từ mã băm nội dung dữ liệu xuất kiểu lẫn `vet.out` phụ thuộc. Trong tiến trình vet, các bộ phân tích chạy song song trên goroutine theo đồ thị không chu trình và dùng `sync.Once` để bộ chung chỉ chạy một lần. Ngoài ra, `go test` chạy sẵn tập con tin cậy của `go vet` và bám theo phiên bản Go trong `go.mod`.

## [Announcing v1 of OpenTelemetry Go Compile-Time Instrumentation](https://opentelemetry.io/blog/2026/go-compile-time-instrumentation-v1/)

Cộng đồng OpenTelemetry ra mắt phiên bản ổn định v1 của dự án gắn đo lường thời điểm biên dịch cho Go, kết quả hợp tác trung lập giữa Alibaba và Datadog từ đầu năm 2025. Khác với Java, Python, Node.js hay .NET vốn dễ gắn tác nhân giám sát lúc khởi động, chương trình Go biên dịch thành tệp nhị phân tĩnh nên trước đây lập trình viên phải chèn mã thủ công hoặc dùng tác nhân eBPF ngoài tiến trình. Công cụ mới móc vào chuỗi công cụ Go qua cờ `-toolexec`, tự động tiêm mã thu thập dấu vết và chỉ số OpenTelemetry vào ứng dụng, thư viện bên thứ ba và thư viện chuẩn ngay lúc biên dịch mà không cần sửa mã nguồn.

Để sử dụng, đội ngũ chỉ cần đổi một dòng lệnh từ `go build` sang `otelc go build` trên máy phát triển hoặc trong quy trình dựng container CI/CD. Bản v1 hỗ trợ sẵn `net/http`, `database/sql`, gRPC, Redis cùng chỉ số môi trường thực thi Go, tuân thủ quy ước ngữ nghĩa OpenTelemetry và cho phép mở rộng thư viện mới qua định dạng quy tắc riêng. Bài viết cũng so sánh ba phương pháp bổ trợ: gắn lúc biên dịch khi có thể biên dịch lại mà không sửa mã, eBPF (OBI) khi không biên dịch lại được hoặc cần đa ngôn ngữ, và API thủ công cho nghiệp vụ đặc thù. Sắp tới, nhóm sẽ mở rộng thư viện hỗ trợ, tích hợp OpenTelemetry Registry và giảm thêm chi phí vận hành.

## [TinyGo 0.41 - The Big Release](https://tinygo.org/blog/2026/tinygo-0-41-the-big-release/)

TinyGo phát hành phiên bản 0.41 với hơn 150 thay đổi trên kho chính, bổ sung hỗ trợ Go 1.26 cùng nhiều bước tiến về phần cứng nhúng, WebAssembly và công cụ lập trình. Điểm nhấn đầu tiên là hỗ trợ WiFi cho dòng ESP32 qua gói `espradio` mới trên chip RISC-V đơn nhân `ESP32-C3` và chip XTensa LX7 hai nhân `ESP32-S3`, nhờ hợp tác với Espressif và Seeed Studio. Nhờ đó, lập trình viên có thể chạy máy chủ web hay máy khách MQTT ngay trên ESP32 bằng Go, nạp mã trực tiếp không cần công cụ ngoài với gói `espflasher`, kèm tám ví dụ mẫu cho bo mạch XIAO. Hỗ trợ Bluetooth và thêm chip khác cũng đang được phát triển.

Song song đó, TinyGo hợp tác với Arduino hỗ trợ bo mạch lai Arduino UNO Q kết hợp bộ xử lý Qualcomm Dragonwing QRB2210 chạy Linux và vi điều khiển STM32U585. Người dùng nạp chương trình qua USB-C dùng `adb` hoặc qua mạng dùng `ssh`, tận dụng đầy đủ GPIO, ADC, PWM, SPI, I2C cùng ma trận LED tích hợp trong kho trình điều khiển hơn 140 thiết bị của TinyGo. Ở mảng WebAssembly, nhờ nỗ lực từ Microsoft và Fastly, TinyGo nay biên dịch và chạy được trình biên dịch `typescript-go` nhờ cải thiện mạnh cơ chế phản chiếu, thư viện chuẩn, WASI và mạng trình duyệt. Cuối cùng, cờ `-print-allocs` tương thích với `go tool cover -html`, giúp soi lỗi cấp phát heap trên thiết bị hạn chế tài nguyên dễ dàng hơn.

---

-- *Tạo bởi Antigravity (Gemini 4 Neon) vào 25/12/2026* --
