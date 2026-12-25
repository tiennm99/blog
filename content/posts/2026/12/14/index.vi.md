---
title: "Newsletter #146"
date: 2026-12-14
tags: ["AI-Assisted", "Go", "Kubernetes", "Performance", "Concurrency", "Security", "Testing"]
categories: ["Newsletter"]
---

*Mời bạn thưởng thức Newsletter #146.*

## [Deploy & Scale Containerized Applications](https://master.dev/courses/kubernetes/)

Khóa học thực hành về Kubernetes trên Master.dev do giảng viên Erik hướng dẫn giúp lập trình viên xây dựng tư duy cốt lõi để triển khai và vận hành ứng dụng đóng gói trong môi trường thực tế. Lộ trình chia thành ba giai đoạn gồm thử nghiệm cục bộ, xây dựng cấu hình khai báo ổn định cho nhóm phát triển, và đưa lên môi trường chạy thật có khả năng tự mở rộng. Ở phần nền tảng, người học nắm bắt vòng lặp đối chiếu liên tục giữa trạng thái mong muốn và thực tế, tạo cụm trên máy bằng Kind trong Docker, rồi làm quen với pod, deployment, cơ chế tự phục hồi, service, lưu trữ bền vững cho Postgres và thuật toán đồng thuận Raft trong etcd.

Từ thao tác dòng lệnh thủ công, khóa học chuyển sang quản lý hạ tầng khai báo bằng tệp YAML trong Git, kết hợp nhãn, bộ chọn, kiểm tra sức khỏe ứng dụng, ConfigMap, Secret và chuẩn định tuyến Gateway API. Để sẵn sàng vận hành thực tế, nội dung đi sâu vào CloudNativePG Operator cho cơ sở dữ liệu bền vững, tổ chức cấu hình theo môi trường với Kustomize, tự mở rộng bằng Horizontal Pod Autoscaler, phân quyền tối thiểu RBAC cùng quy trình GitOps qua Argo CD và Sealed Secrets. Cuối cùng, cụm được chuyển lên Amazon EKS với lưu trữ động EBS CSI, cân bằng tải AWS ALB, giám sát nền tảng và hướng dẫn dọn dẹp tài nguyên đám mây để tránh chi phí ngoài ý muốn.

## [crypto/x509: mitigation for security concerns with a specific Certificate Authority · Issue #82345 · golang/go · GitHub](https://github.com/golang/go/issues/82345)

Vấn đề số 82345 trên kho mã nguồn chính thức của Go công bố biện pháp giảm thiểu rủi ro bảo mật khẩn cấp liên quan đến một tổ chức cấp phát chứng chỉ cụ thể trong gói thư viện chuẩn `crypto/x509`. Nhóm phát triển Go quyết định chặn sự tin cậy đối với một tập hợp nhỏ các chứng chỉ trung gian vì phát hiện những lo ngại bảo mật nghiêm trọng xoay quanh cách thức vận hành của chúng. Theo đó, hàm xác thực `Verify` sẽ tự động lọc bỏ mọi chuỗi chứng chỉ chứa các chứng chỉ trung gian bị liệt kê, ngăn không cho chúng được trả về cho phía gọi hàm trong ứng dụng.

Sự cố này được gắn mã lỗ hổng CVE-2026-111943 và xử lý theo luồng bảo mật khẩn cấp của dự án Go, kèm khuyến nghị mạnh mẽ rằng các đội ngũ cần nâng cấp ngay lên bản phát hành mới nhất để đảm bảo an toàn kết nối. Ngay sau khi bản vá được đưa vào nhánh chính, hệ thống tự động đã mở các yêu cầu chuyển ngược cho cả hai nhánh phát hành Go 1.26 và Go 1.27 thông qua các bản vá tương ứng. Ngoài thay đổi kỹ thuật nhằm thu hồi sự tin cậy trong gói `crypto/x509`, nhóm bảo trì cũng bổ sung tài liệu giải thích rõ lý do áp dụng cơ chế chặn tùy chỉnh này, giúp lập trình viên hiểu bối cảnh và theo dõi minh bạch các cập nhật bảo mật của hệ sinh thái Go.

## [runtime/pprof: add a process memory profile type (procmem) · Issue #79179 · golang/go · GitHub](https://github.com/golang/go/issues/79179)

Đề xuất số 79179 giới thiệu loại hồ sơ bộ nhớ mới trong gói `runtime/pprof` nhằm cung cấp bức tranh toàn diện về mức tiêu thụ bộ nhớ của tiến trình Go, phục vụ xử lý sự cố và tối ưu chi phí. Với mặc định `GOGC=100`, hồ sơ vùng nhớ đang dùng (`inuse_space`) thường chỉ phản ánh chưa tới một nửa bộ nhớ thực tế vì bỏ qua vùng nhớ đã chết chờ dọn, ngăn xếp goroutine, phần quản trị nội bộ cùng bộ nhớ ngoài Go như tệp thực thi, thư viện chia sẻ, `mmap` hay cgo. Trước đây, kỹ sư phải tự đối chiếu thủ công giữa RSS của hệ điều hành, số liệu runtime và hồ sơ heap.

Hồ sơ mới (ban đầu đặt tên `memory`, đang cân nhắc đổi thành `procmem` cho Go 1.28) chụp ảnh nhất quán vào cuối pha đánh dấu của bộ thu gom rác để phân tách toàn bộ bộ nhớ Go gồm vùng sống, vùng chết kèm dấu vết lời gọi, vùng trống, ngăn xếp goroutine và siêu dữ liệu. Khi hệ điều hành hỗ trợ đọc RSS như Linux qua `/proc/self/statm` hay macOS qua `task_info`, hồ sơ bổ sung nhánh bộ nhớ ngoài Go, tách trang chia sẻ gắn tệp và bộ nhớ ẩn danh trên Linux. Dù bộ nhớ ảo và vật lý có khác biệt nhất định, cách tiếp cận này giúp xác định nhanh nguyên nhân tăng RAM trên một công cụ duy nhất, hạn chế độ trễ dừng thế giới và cho phép tắt qua biến môi trường.

## [SIMD and Go](https://internals-for-interns.com/posts/go-simd/)

Bài viết giải thích cách tận dụng phần cứng SIMD (một lệnh xử lý đồng thời nhiều dữ liệu) trong Go không cần hợp ngữ thủ công nhờ hai gói thử nghiệm `simd/archsimd` từ Go 1.26 và gói di động `simd` từ Go 1.27 qua cờ `GOEXPERIMENT=simd`. Thay vì cộng tuần tự từng cặp `float32`, thanh ghi véc-tơ rộng 128, 256 hoặc 512 bit chia thành nhiều làn song song để xử lý bằng một lệnh CPU theo chu trình nạp dữ liệu, tính toán dọc và ghi kết quả. Tác giả minh họa các phép toán quen thuộc như phát tán hằng số, nhân cộng hợp nhất (`MulAdd`), so sánh tạo mặt nạ, trộn điều kiện thay `if/else`, hoán vị làn, cộng ngang từng cặp và nạp từng phần cho phần tử dư cuối mảng.

Ở tầng trình biên dịch, các phương thức của `simd/archsimd` là lệnh nội tại không có thân hàm, được chuyển thẳng thành thao tác SSA và mã máy như `VADDPS` trên amd64, đồng thời người dùng tự kiểm tra hỗ trợ CPU để tránh lỗi lệnh không hợp lệ. Ngược lại, gói `simd` dùng bước viết lại midway để biên dịch hàm thành nhiều phiên bản cho 128, 256, 512 bit và bản dự phòng thuần Go, rồi tự chọn lúc khởi chạy. Với ví dụ tích vô hướng trên 4096 số thực, bản SIMD nhanh gấp khoảng chín lần vòng lặp thường, nhưng mã nguồn khó đọc và bảo trì hơn nên chỉ nên dùng cho vòng lặp nóng sau khi đo đạc kỹ.

## [Spinning is a bounded bet](https://alexrios.me/blog/go-spinlocks-bounded-bet/)

Bài viết phân tích bản chất khóa xoay vòng trong Go và lý do cài đặt tự viết chỉ gồm tám dòng mã nguyên tử lại thiếu phần cốt lõi là chính sách chờ. Khi goroutine gặp khóa đang bị giữ, nó có hai lựa chọn: xoay vòng chiếm trọn một lõi CPU để phản ứng trong vài nano giây, hoặc tạm dừng để bộ lập lịch đánh thức lại với chi phí chuyển ngữ cảnh tính bằng micro giây. Xoay vòng là canh bạc đặt cược thời gian giữ khóa ngắn hơn chi phí đánh thức, nhưng ẩn chứa điều kiện tiên quyết là luồng giữ khóa phải đang chạy song song trên một lõi khác.

Dựa trên mô hình bộ lập lịch G-M-P của Go, tác giả chứng minh khi đặt `GOMAXPROCS=1` hoặc lúc mọi P đều bận và luồng giữ khóa nằm trong hàng đợi của cùng một P, việc xoay vòng sẽ trực tiếp cản trở luồng kia mở khóa. Trong thử nghiệm với đoạn tới hạn 50 micro giây, khóa xoay vòng tự viết mất trung vị 161 mili giây và tối đa hơn một giây, chậm gấp nghìn lần `sync.Mutex` do phải chờ `sysmon` cưỡng chế ngắt sau mỗi lát thời gian 10 mili giây. Ngoài ra, lệnh nghỉ `PAUSE` trên amd64 có độ trễ biến động mạnh qua các đời CPU, còn arm64 lại dùng cơ chế khác. Vì một bit khóa không biết trạng thái bộ lập lịch hay phần cứng, nên tin dùng `sync.Mutex` vốn đã tích hợp chiến lược xoay vòng có giới hạn.

## [ConcurrentML: Improving on Go's concurrency model](https://nikhilism.com/post/2026/golang-racket-concurrency/)

Bài viết so sánh mô hình xử lý đồng thời CSP của Go với Concurrent ML (CML) qua ngôn ngữ Racket, chỉ ra cách CML khắc phục hạn chế cố hữu của kênh và câu lệnh `select`. Trong Go, thao tác gửi nhận trên kênh thực thi ngay lập tức, còn dạng mô tả trì hoãn chỉ tồn tại bên trong `select`, khiến lập trình viên không thể đóng gói hay kết hợp chúng thành hàm tái sử dụng. Ý tưởng cốt lõi của CML là nâng thao tác giao tiếp thành một giá trị gọi là sự kiện tách biệt khỏi thời điểm thực thi, cho phép gán biến, trả về từ hàm, ghép lựa chọn bằng `choice-evt` và chỉ kích hoạt khi truyền vào `sync`.

Tác giả minh họa qua ví dụ dịch vụ máy in dùng các bộ kết hợp như `handle-evt` cho hành động sau cam kết, `guard-evt` cho bước khởi tạo trước khi chờ, và `nack-guard-evt` cho cơ chế hủy bỏ. Thay vì truyền `context.Context` xuyên suốt mọi tầng hàm như Go, CML tích hợp sẵn sự kiện báo hủy vào môi trường thực thi để dịch vụ tự biết khi phía gọi từ bỏ yêu cầu mà giao diện lập trình không đổi. Điểm vượt trội khác của CML và Racket là bộ thu gom rác có thể dọn dẹp luồng bị chặn vĩnh viễn khi không còn tham chiếu sống nào tới luồng hay sự kiện đó, giải quyết tận gốc lỗi rò rỉ goroutine mà Go mới chỉ tiếp cận ở mức công cụ phát hiện.

## [Cutting objgit’s RAM usage](https://www.tigrisdata.com/blog/objgit-ram/)

Khi các tác nhân AI liên tục đẩy và kéo mã nguồn với tần suất khó đoán, máy chủ Git chịu tải lớn và RAM trở thành tài nguyên đắt đỏ nhất. Tác giả chia sẻ quá trình dùng `pprof` để đo đạc và giảm mạnh RAM cho `objgit`, máy chủ Git lưu trữ đối tượng viết bằng Go, khi thử nghiệm trên các kho lớn như `golang/go` hay nhân Linux. Bằng cách tách quá trình đẩy mã thành từng pha và thu thập hồ sơ bộ nhớ mỗi khi chạm đỉnh mới, tác giả phát hiện pha lập chỉ mục ở bản v1.13.0 giữ lại tới 279 MiB bộ nhớ sống do cách lưu tạm gói dữ liệu kém tối ưu, khiến RAM phình to không kiểm soát và làm treo cả máy phát triển 128 GiB RAM.

Việc tự cài đặt cơ chế tương đương `git index-pack` đã giảm mức RSS đỉnh khi đẩy kho thử nghiệm từ 617 MiB xuống 199 MiB và rút thời gian từ 9,5 giây còn 1,2 giây, đưa mức RAM của `objgit` tiến sát khoảng hai lần `git` gốc trên `golang/go`. Tác giả cũng xử lý hai vấn đề khác: sửa lỗi gõ nhầm `>=` thành `>` làm đứt chuỗi sai khác 50 mắt xích của nhân Linux, và nén cấu trúc chỉ mục trong bộ nhớ từ khoảng 390 byte mỗi đối tượng xuống bảng sắp xếp cố định 60 byte gồm mã băm SHA-1 cùng bản ghi 40 byte. Nhờ đó, bộ nhớ chỉ mục cho 10 triệu đối tượng nhân Linux giảm từ gần 4 GB xuống khoảng 600 MB, mở đường cho ánh xạ đĩa hoặc chuyển sang cơ sở dữ liệu sau này.

## [Go CPU and Memory Requests and Limits in Kubernetes](https://learnkube.com/go-kubernetes-requests-limits)

Bài viết hướng dẫn thiết lập yêu cầu và giới hạn CPU lẫn bộ nhớ trên Kubernetes cho dịch vụ Go qua thực nghiệm trực tiếp với container Linux dùng cgroup v2. Từ Go 1.27, môi trường thực thi mặc định đọc giới hạn CPU của container để tự tính và cập nhật định kỳ `GOMAXPROCS` không cần khởi động lại, kể cả khi thay đổi tài nguyên tại chỗ, với mức sàn là hai luồng nếu máy có từ hai lõi trở lên. Hành vi này phụ thuộc phiên bản khai báo trong `go.mod` cùng cờ `GODEBUG`, và không xét `requests.cpu`. Thực nghiệm cho thấy đặt `GOMAXPROCS` quá cao so với hạn mức CPU khiến các luồng đốt cạn ngân sách chu kỳ 100 mili giây, gây bóp băng thông liên tục, giảm thông lượng và tăng vọt độ trễ p99.

Về bộ nhớ, Go không tự đặt `GOMEMLIMIT` theo `limits.memory` vì giới hạn mềm này chỉ tính phần bộ nhớ Go quản lý, bỏ qua tệp thực thi, cgo, `mmap` trực tiếp hay bộ đệm trang nhân Linux. Nếu đặt `GOMEMLIMIT` quá sát giới hạn cứng hoặc bỏ qua bộ nhớ ngoài Go, nhân Linux vẫn có thể chấm dứt tiến trình bằng `SIGKILL` (OOMKilled mã 137) dù heap trông bình thường. Ngoài ra, hàng chục nghìn goroutine chờ cũng chiếm hàng trăm MiB ngăn xếp mà hồ sơ heap không phản ánh. Tác giả khuyến nghị quy trình tám bước dựa trên đo đạc thực tế, đặt `GOMEMLIMIT` thấp hơn `limits.memory` từ 5% đến 10% rồi kiểm chứng lại chi phí thu gom rác, mức bóp CPU và độ trễ.

## [Dancing backwards with Go: why TDD is weird](https://bitfieldconsulting.com/posts/dancing-backwards)

Tác giả John Arundel mang đến góc nhìn dí dỏm và dễ tiếp cận về phát triển hướng kiểm thử (TDD) trong Go qua phép ẩn dụ nhảy lùi giống vũ công Ginger Rogers. Thay vì viết hàm trước rồi mới kiểm tra sau, lập trình viên tưởng tượng hàm kiểm tra mảng sắp xếp `IsSorted` đã tồn tại và viết trước ca kiểm thử mô tả hành vi mong muốn thành một câu hoàn chỉnh. Tiếp theo là viết lượng mã nguồn tối thiểu đủ để chương trình biên dịch và chứng kiến bài kiểm thử thất bại, qua đó xác minh bài kiểm thử thực sự có khả năng bắt lỗi chứ không báo đúng một cách vô nghĩa.

Bài viết dẫn dắt người đọc qua từng nhịp chu trình đỏ - xanh - tái cấu trúc với kỹ thuật viết mã đơn giản nhất để vượt qua kiểm thử, gộp các trường hợp tương đồng thành bảng kiểm thử chạy song song bằng `t.Parallel()` và `t.Run`. Khi gặp thiếu sót như phần tử đầu âm hoặc khách hàng báo hàm sập chương trình với mảng rỗng, tác giả luôn giữ nguyên tắc thêm ca kiểm thử thất bại trước rồi mới sửa mã nguồn để tái hiện và khóa lỗi vĩnh viễn. Cuối cùng, khi đồng nghiệp đề xuất thay toàn bộ vòng lặp tự viết bằng lời gọi duy nhất `slices.IsSorted` từ thư viện chuẩn, bộ kiểm thử sẵn có cùng công cụ `gotestdox` giúp xác nhận quá trình tái cấu trúc hoàn toàn an toàn tức thì.

## [Desktop apps in Go, with native UI or a web frontend](https://mygo.run/)

MyGo là bộ khung mã nguồn mở theo giấy phép MIT giúp xây dựng ứng dụng máy tính để bàn đa nền tảng bằng Go mà không cần cgo. Điểm nổi bật của MyGo là cho phép chọn hoặc kết hợp hai mô hình giao diện: giao diện thuần gốc viết hoàn toàn bằng Go và vẽ trên GPU qua Metal, Direct3D hay Vulkan không cần trình duyệt nhúng, hoặc giao diện web chạy trên webview có sẵn của hệ điều hành (WKWebView, WebKitGTK, WebView2). Nhờ không đóng gói kèm trình duyệt, ứng dụng cơ bản trên macOS chỉ có tệp thực thi khoảng 7 MB, tốn khoảng 44 MB bộ nhớ với giao diện gốc hoặc 62 MB khi dùng webview, và gần như không dùng CPU lúc nghỉ.

Với giao diện web, lập trình viên chỉ cần gắn dịch vụ Go để MyGo tự sinh mã khách TypeScript có kiểu đầy đủ, hỗ trợ luồng bất đồng bộ qua kênh và sự kiện. Bộ khung cung cấp hệ sinh thái API máy tính hoàn chỉnh gồm quản lý cửa sổ, trình đơn, biểu tượng khay, hộp thoại, thông báo, kiểm thử giao diện không cần mở cửa sổ, đóng gói cài đặt, ký số và tự động cập nhật cho macOS, Windows lẫn Linux. Cùng một mã nguồn Go còn triển khai được sang iOS, Android và biên dịch giao diện gốc thành WebAssembly chạy trên trình duyệt qua WebGL 2, đồng thời tích hợp sẵn kỹ năng cùng công cụ `mygo-automation` để tác nhân AI tương tác và kiểm chứng ứng dụng.

### Bonus

**Images:**
![RAG vs Agentic RAG](https://substackcdn.com/image/fetch/$s_!kwn1!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F406f8bb0-c31d-4fdf-a4b4-ec8242af7c33_2484x3002.png)
![OAuth (authorization) + OIDC (authentication layer)](https://substackcdn.com/image/fetch/$s_!0jRI!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F2557767f-78ba-4262-af26-7d924110f1c0_2484x3002.png)
![Understanding the Linux Directory Structure](https://substackcdn.com/image/fetch/$s_!eut4!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8ba580b5-8ba1-4e11-96a9-66430ec89ed6_2360x2960.png)

---

-- *Tạo bởi Antigravity (Gemini 4 Neon) vào 25/12/2026* --
