---
title: "Newsletter #147"
date: 2026-12-15
tags: ["AI-Assisted", "Golang", "Security", "Networking", "Concurrency", "Performance", "TinyGo"]
categories: ["Newsletter"]
---

*Mời bạn thưởng thức Newsletter #147.*

## [Our Response To The eMudhra Key Disclosure Incident](https://go.dev/blog/emudhra-incident)

Ngày 19 tháng 10 năm 2026, đội ngũ bảo mật Go phát hành bản vá khẩn cấp đầu tiên theo quy trình URGENT để bảo vệ người dùng trước sự cố rò rỉ khóa liên quan đến tổ chức cấp chứng chỉ eMudhra. Hai ngày trước đó, Mozilla đã đưa tám chứng chỉ trung gian của eMudhra vào danh sách chặn OneCRL trên Firefox, khiến các nhà nghiên cứu phát hiện khóa bí mật của chúng quá yếu đến mức có thể khôi phục trong vài micro giây. Vì chứng chỉ gốc của eMudhra được tin cậy rộng rãi, kẻ tấn công có thể tự ký chứng chỉ TLS hợp lệ cho bất kỳ tên miền nào để tấn công xen giữa. Do Linux thiếu cơ chế kiểm tra thu hồi thống nhất như Windows hay macOS, Go quyết định chặn trực tiếp ở thư viện chuẩn.

Chưa đầy bảy tiếng rưỡi sau khi nhận cảnh báo lúc 11 giờ 45 phút, đội ngũ đã hoàn thiện bản vá, kiểm thử bằng chứng chỉ ký từ khóa bị lộ và phát hành Go 1.27.3 cùng Go 1.26.10 lúc 19 giờ 13 phút trước khi khóa yếu bị công bố sáng hôm sau. Lần đầu chạy quy trình khẩn cấp cũng cho thấy cần rút ngắn thời gian phát hành hiện hơn bốn giờ và sớm thông báo trước để cộng đồng chuẩn bị. Về lâu dài, Go sẽ ưu tiên bổ sung cơ chế kiểm tra thu hồi trên Linux bằng cách nghiên cứu dự án UPKI, đồng thời khuyến nghị lập trình viên nâng cấp và kiểm tra tệp thực thi qua `govulncheck`.

## [crypto/tls: support UPKI revocation checking · Issue #82402 · golang/go · GitHub](https://github.com/golang/go/issues/82402)

Đề xuất này bổ sung cơ chế kiểm tra thu hồi chứng chỉ máy chủ ngoại tuyến, mặc định bật cho gói `crypto/tls` dựa trên bộ nhớ đệm cục bộ theo đặc tả C2SP `upki-revocation`. Trên Linux và các nền tảng không tích hợp bộ xác thực gốc, Go tự kiểm tra chuỗi chứng chỉ mà không có cơ chế thu hồi tổng quát; ngay cả bộ xác thực Windows cũng không tự yêu cầu CRL hay OCSP. Dựa trên CRLite của Mozilla, UPKI lưu dữ liệu thu hồi nén gọn ngay tại máy để tránh rủi ro quyền riêng tư và độ trễ của OCSP, đồng thời cho phép cập nhật độc lập với ứng dụng. Go không liên kết mã nguồn Rust của UPKI mà chỉ đọc tệp chỉ mục `index.bin` và bộ lọc do dịch vụ hệ thống tạo sẵn như trên Ubuntu 26.10 hoặc NixOS.

Về giao diện lập trình, đề xuất thêm cấu trúc `UPKIRevocationConfig` vào `tls.Config` cùng lỗi `ErrUPKIRevoked` khi phát hiện chứng chỉ lá bị thu hồi. Từ Go 1.28, trình khách TLS mặc định tự tìm bộ nhớ đệm theo thứ tự thư mục người dùng trước rồi đến hệ thống, mở lại chỉ mục mỗi lần kiểm tra để nhận cập nhật mà không cần khởi động lại. Nếu thiếu dữ liệu, thiếu dấu thời gian minh bạch SCT hoặc chứng chỉ ngoài phạm vi bộ lọc, kết nối vẫn tiếp tục theo chính sách mở, nhưng người dùng có thể siết chặt qua `MissingData`, `MissingSCTs` và `NotCovered`. Bước kiểm tra chạy sau xác thực tên miền, trước `VerifyPeerCertificate`, và mã nguồn đã hoàn thiện cho Go 1.28.

## [GO-2026-6860 - Go Packages](https://pkg.go.dev/vuln/GO-2026-6860)

Báo cáo lỗ hổng bảo mật GO-2026-6860 (được gán mã định danh CVE-2026-78661) ghi nhận một lỗi hiệu năng nghiêm trọng có thể dẫn đến tiêu tốn tài nguyên quá mức trong gói phân tích cú pháp HTML tiêu chuẩn mở rộng `golang.org/x/net/html`. Nguyên nhân gốc rễ nằm ở quá trình gộp các nút văn bản liền kề trong hai hàm nội bộ `addText` và `fosterParent`. Khi trình phân tích gặp chuỗi dữ liệu đầu vào cần nối thêm vào một nút văn bản đã tồn tại, mã nguồn cũ sử dụng phép cộng chuỗi trực tiếp `n.Data += text`, khiến hệ thống phải cấp phát lại vùng nhớ mới và sao chép toàn bộ nội dung chuỗi tích lũy ở mỗi token đi qua.

Với những tài liệu HTML được tạo có chủ đích chứa rất nhiều đoạn văn bản ngắn xen kẽ bởi các thẻ đóng bị bỏ qua, chẳng hạn lặp lại mẫu ký tự `a</x>`, hành vi cộng chuỗi liên tục này đẩy độ phức tạp cấp phát bộ nhớ và sao chép dữ liệu lên mức bình phương O(n^2). Kẻ tấn công có thể lợi dụng điều này để làm chậm hệ thống hoặc gây cạn kiệt bộ nhớ khi dịch vụ phân tích HTML từ nguồn không tin cậy. Lỗi ảnh hưởng đến toàn bộ các phiên bản `golang.org/x/net/html` trước bản `v0.62.0` thông qua các hàm công khai như `Parse`, `ParseFragment`, `ParseWithOptions` và `ParseFragmentWithOptions`. Cách khắc phục được triển khai là tích lũy văn bản gộp vào lát cắt byte riêng cho từng nút trong suốt quá trình phân tích cú pháp, sau đó mới chuyển đổi sang kiểu chuỗi một lần duy nhất khi kết thúc, giúp loại bỏ hoàn toàn chi phí sao chép lặp lại.

## [proposal: net: Disable MPTCP by default · Issue #82717 · golang/go · GitHub](https://github.com/golang/go/issues/82717)

Cuộc thảo luận trên kho mã nguồn Go xoay quanh đề xuất tắt mặc định giao thức truyền tải đa đường MPTCP cho bộ lắng nghe mạng trong gói `net`, sau khi Anthropic công bố nghiên cứu về lỗ hổng nhân Linux CVE-2026-98432. Bài nghiên cứu cho thấy kẻ tấn công có thể khai thác lỗi sử dụng bộ nhớ sau giải phóng trong xử lý TCP IPv4 để thực thi mã từ xa trên máy chủ có bộ lắng nghe MPTCP, vốn được Go bật mặc định từ bản 1.24. Tuy nhiên, đội ngũ Go làm rõ rằng lỗi gốc nằm ở khâu xử lý gói TCP SYN chứa tùy chọn tiêu đề IPv4 chứ không riêng MPTCP, nên cách xử lý triệt để nhất là vá nhân Linux, còn người dùng muốn giảm thiểu tạm thời có thể đặt `GODEBUG=multipathtcp=0`.

Từ sự cố này, cộng đồng tranh luận sâu hơn về việc liệu Go có nên tự động bật MPTCP khi hầu hết ngôn ngữ khác và máy chủ như nginx đều tắt mặc định. Nhiều ý kiến phản đối việc tắt vì lỗi nhân hệ điều hành không nên buộc thư viện chuẩn thụt lùi, trong khi MPTCP hỗ trợ chuyển mạng mượt mà, tổng hợp băng thông và gần như không tốn chi phí nếu phía khách chỉ dùng TCP thường. Ở chiều ngược lại, một số thành viên nhấn mạnh việc mở rộng bề mặt giao thức luôn kéo theo rủi ro bảo mật mới, nên cần lý do thuyết phục về lợi ích thực tiễn thay vì mặc định giao thức mới luôn tốt hơn.

## [Go concurrency distilled](https://antonz.org/go-concurrency-distilled/)

Cuốn sách điện tử tương tác ngắn gọn của Anton Zhiyanov là tài liệu ôn tập toàn diện về lập trình đồng thời trong Go với các ví dụ có thể chỉnh sửa và chạy trực tiếp. Nội dung đi từ nền tảng như goroutine gọn nhẹ, nhóm chờ `sync.WaitGroup` gồm cả phương thức `WaitGroup.Go`, cho đến các kênh có đệm, không đệm, kênh một chiều và câu lệnh `select`. Tác giả giải thích rõ cách kết hợp chúng thành mô hình đường ống xử lý dữ liệu, quản lý tín hiệu hủy bằng `context`, cũng như dùng bộ định thời `time.Timer` và `time.Ticker` tiết kiệm bộ nhớ bằng cách đặt lại thay vì tạo mới trong vòng lặp.

Phần sau đi sâu vào các vấn đề khi chia sẻ trạng thái và cách bảo vệ an toàn. Tài liệu phân biệt rành mạch giữa tranh chấp dữ liệu có thể phát hiện bằng cờ `-race` với điều kiện tranh đua logic mà công cụ không bắt được, đồng thời trình bày khóa `sync.Mutex`, khóa đọc ghi `sync.RWMutex`, đèn hiệu semaphore, biến điều kiện `sync.Cond`, `sync.Once`, bể tái sử dụng đối tượng `sync.Pool` và phép toán nguyên tử `sync/atomic`. Sách cũng cập nhật cách kiểm thử mã nguồn đồng thời với gói `synctest` dùng đồng hồ giả lập, giải thích cách bộ lập lịch Go ánh xạ hàng vạn goroutine lên luồng hệ điều hành, và hướng dẫn chẩn đoán sự cố bằng số liệu đo lường, hồ sơ hiệu năng `pprof` cùng `FlightRecorder`.

## [Go 1.28 HTTP/2 Parking: Measuring Memory Savings](https://abdolirad.me/articles/go-1-28-http2-parking-memory/)

Bài viết đo đạc thực nghiệm mức tiết kiệm bộ nhớ của cơ chế HTTP/2 parking đang phát triển cho Go 1.28. Trước đây, mỗi kết nối HTTP/2 mở tới máy chủ đều giữ một goroutine chạy vòng lặp `serveLoop` ngồi chờ ngay cả khi không có luồng dữ liệu nào hoạt động. Với cơ chế mới, khi `serveLoop` rảnh và thỏa điều kiện an toàn, goroutine đó có thể thoát để giải phóng ngăn xếp, rồi hệ thống tạo goroutine mới đảm nhiệm lại khi có việc. Để đánh giá chính xác, tác giả thử nghiệm trên cùng một tệp thực thi Go 1.28 khi bật và tắt cờ tạm `GODEBUG=http2serveparking=0`, đồng thời so sánh với Go 1.27.2 ở mốc 0, 1.000 và 5.000 kết nối nhàn rỗi.

Kết quả qua ba đợt đo trên Linux cho thấy chênh lệch lớn nhất ở 5.000 kết nối nhàn rỗi. Khi bật cơ chế mới, bộ nhớ vật lý RSS giảm từ 218–224 MiB xuống 129–133 MiB, tiết kiệm 84,7 đến 92,6 MiB (khoảng 38,9% đến 41,4%). Số goroutine giảm đúng 5.000, kéo bộ nhớ ngăn xếp `StackInuse` giảm gần 78 MiB từ 99 MiB xuống 21 MiB, còn ở mức 1.000 kết nối lượng RSS giảm 15,7 đến 16,6 MiB. Ngược lại, chỉ số `HeapAlloc` biến động không đồng nhất giữa các lần chạy, nhắc nhở không nên chỉ nhìn một thông số duy nhất. Tác giả lưu ý đây mới là kết quả trên bản phát triển với kết nối nhàn rỗi, nhưng rất đáng để các hệ thống nhiều kết nối HTTP/2 dài hạn tự kiểm chứng với tải thực tế.

## [Partial updates with field masks](https://rednafi.com/go/patch-field-mask/)

Khi xây dựng giao diện lập trình REST bằng Go, lập trình viên thường vướng bài toán với yêu cầu cập nhật một phần `PATCH`: làm sao phân biệt trường bị bỏ qua (giữ giá trị cũ), trường mang giá trị `null` (xóa dữ liệu) và trường chứa giá trị mới để ghi đè. Nếu chỉ dùng con trỏ như `*string` trong cấu trúc Go, giá trị `nil` sẽ nhập nhằng vì không rõ phía khách không gửi khóa đó hay cố tình gửi `null`. Thay vì tạo kiểu bọc phức tạp để giải mã JSON ba trạng thái, bài viết đề xuất tách bạch giá trị dữ liệu khỏi ý định cập nhật bằng kỹ thuật mặt nạ trường theo hướng dẫn thiết kế API của Google và Protobuf `FieldMask`.

Với cách này, phía khách gửi danh sách trường muốn thay đổi trong tham số truy vấn như `?update_mask=name,address`, còn thân yêu cầu chứa các giá trị tương ứng. Khi `address` có trong mặt nạ và thân chứa chuỗi mới, máy chủ cập nhật địa chỉ; nếu `address` có trong mặt nạ nhưng thân gửi `null` hoặc để trống, giá trị giải mã là chuỗi rỗng nên địa chỉ bị xóa; còn nếu `address` không nằm trong mặt nạ, máy chủ bỏ qua trường đó dù thân yêu cầu truyền gì. Nhờ vậy, cấu trúc `User` chỉ cần dùng kiểu chuỗi thường thay vì con trỏ, hàm xử lý gọn thành vòng lặp duyệt các đường dẫn trong mặt nạ, trả lỗi 400 cho trường lạ và dễ mở rộng sang trường lồng nhau dạng `address.city`.

## [Go 1.27 Turned 100 Connections Into 1](https://lleg.dev/posts/go-127-http1-connection-reuse-256kb/)

Từ Go 1.27, gói `net/http` tự động tái sử dụng kết nối HTTP/1 ngay cả khi chương trình gọi `resp.Body.Close()` mà chưa đọc hết phần thân phản hồi. Trước đây, nếu chỉ đọc mã trạng thái hoặc dùng `json.NewDecoder` dừng trước các byte cuối, dữ liệu thừa còn trên đường ống khiến Go phải hủy kết nối và mở kết nối TCP mới. Go 1.27 khắc phục bằng cách âm thầm xả phần thân chưa đọc ở nền sau khi đóng, nhưng áp giới hạn cứng tối đa 256 KB theo `Content-Length` và 50 mili giây thời gian chờ. Tác giả so sánh trực tiếp Go 1.26.2 và 1.27.0 qua 100 yêu cầu GET tuần tự kèm độ trễ mô phỏng 20 mili giây mỗi lần bắt tay để tìm các giới hạn thực tế.

Với phản hồi 1 KB hoặc 64 KB, số kết nối TCP giảm từ 100 xuống còn 1, kéo thời gian chạy từ hơn 2,2 giây xuống 29 mili giây. Nhưng khi chạm ngưỡng 256 KB, tranh đua xảy ra vì yêu cầu kế tiếp chạy trước khi xả nền xong nên số kết nối tăng lên 11 đến 26; vượt 256 KB, máy chủ dừng quá 50 mili giây hoặc gửi `Connection: close` thì số kết nối quay về 100. Đổi lại, trình khách phải tải trọn phần thân lên tới 256 KB dù định bỏ đi (ví dụ 63,5 KB thay vì 4 KB cho thân 64 KB), nên với tài nguyên lớn vẫn cần dùng `HEAD` hoặc tự xả có kiểm soát.

## [Resource-focused static analysis for Go](https://gohawk.dev/)

gohawk là công cụ phân tích tĩnh cấp công nghiệp dành cho Go, tập trung phát hiện các lỗi quản lý tài nguyên, đồng thời và xử lý lỗi ngay lúc biên dịch. Thay vì kiểm tra phong cách viết mã thông thường, công cụ nhắm vào những khiếm khuyết tinh vi dễ gây treo hệ thống hoặc rò rỉ tài nguyên trên môi trường vận hành. Hiệu quả của gohawk đã được chứng minh khi giúp tìm và sửa lỗi trong các dự án mã nguồn mở lớn như Docker, Kubernetes và Caddy. Một ví dụ điển hình là bộ phân tích `lockorder` giúp phát hiện thứ tự khóa mutex mâu thuẫn giữa hai hàm khác nhau, ngăn chặn nguy cơ bế tắc tiến trình từ sớm.

Về khả năng tích hợp, gohawk được thiết kế để bổ trợ chứ không thay thế các công cụ quen thuộc như `go vet`, Staticcheck hay go-critic. Điểm mạnh về trải nghiệm là sự gọn nhẹ và dễ triển khai: lập trình viên có thể chạy gohawk như chương trình độc lập hoặc gắn trực tiếp làm trình phân tích của `go vet` mà không cần duy trì tệp cấu hình, vì mọi quy tắc đều bật tắt qua cờ dòng lệnh. Khi phát hiện lỗi, gohawk cung cấp thông báo chẩn đoán giàu ngữ cảnh, chỉ rõ chính xác vùng mã nguồn vi phạm, trình bày bằng chứng cụ thể như nhánh lệnh trả về gây rò rỉ tệp tin và gợi ý cách khắc phục.

## [TinyGo 0.44 - Smaller, Faster, Better](https://tinygo.org/blog/2026/tinygo-0.44-smaller-faster-better/)

TinyGo 0.44 ra mắt chỉ vài tuần sau bản 0.43 với ba mục tiêu: tệp thực thi nhỏ gọn hơn, chạy nhanh hơn và ổn định hơn trên vi điều khiển lẫn WebAssembly. Để tiết kiệm bộ nhớ, gói `interp` xử lý trước nhiều bước khởi tạo khi biên dịch như tra cứu bản đồ, `memset`, băm giao diện và khởi tạo trì hoãn, còn gói `os` bỏ qua khâu chuẩn bị tệp tạm không dùng tới. Trình biên dịch cũng loại bỏ kiểm tra giới hạn lát cắt thừa, hạn chế sao chép mảng byte khi so sánh chuỗi và bỏ tính toán PLL khỏi lúc khởi động trên RP2040, RP2350. Hỗ trợ đa nhân bổ sung gắn goroutine vào nhân cụ thể, sửa lỗi tranh chấp khóa bộ lập lịch và mở rộng sang hai nhân Xtensa LX7 của ESP32-S3.

Phiên bản mới hỗ trợ thêm Arduino Uno R4 (lần đầu chạy trên vi xử lý Renesas), NUCLEO-F401RE và M5Stack StampFly. Trên WebAssembly, bộ thu gom rác chỉ quét phần đang sống của ngăn xếp Asyncify giúp tăng tốc chương trình nhiều goroutine, còn bản dựng Linux nhanh hơn nhờ liên kết `wasm-opt` với `mimalloc`. Hệ sinh thái đi kèm cũng cập nhật mạnh: `drivers` 0.37 thêm 10 thiết bị ngoại vi tránh cấp phát vùng đống; `espradio` hỗ trợ Bluetooth trên ESP32 cổ điển, chạy radio riêng trên nhân 0 của ESP32-S3 và dùng ngăn xếp mạng `lneto`; còn `bluetooth` 0.17 chạy được Bluetooth từ WebAssembly qua Web Bluetooth API và nâng độ phủ kiểm thử lên 87%.

### Bonus

**Images:**
![AI Terms You Need to Know](https://substackcdn.com/image/fetch/$s_!4n-C!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fcfe11eb9-4763-408f-8292-93c70f52c133_2528x3376.jpeg)
![GPT-2 to GPT-6: What Actually Changed](https://substackcdn.com/image/fetch/$s_!UAL4!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F34853732-822d-46a0-9158-36c451d6aadd_2484x3002.png)
![Al Topics to Learn before Taking Al/ML Interviews](https://substackcdn.com/image/fetch/$s_!-Zr7!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fb904abe3-0129-461d-9aa9-879fca0134eb_2360x2960.png)

---

-- *Tạo bởi Antigravity (Gemini 4 Neon) vào 25/12/2026* --
