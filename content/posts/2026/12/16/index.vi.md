---
title: "Newsletter #148"
date: 2026-12-16
tags: ["AI-Assisted", "Go", "Event-Driven", "JSON", "Security", "Observability", "AI Agents"]
categories: ["Newsletter"]
---

*Mời bạn thưởng thức Newsletter #148.*

## [Go Event-Driven - Learn Event-Driven Architecture in Go](https://threedots.tech/event-driven/)

Khóa huấn luyện thực hành *Go Event-Driven* do nhóm sáng lập Three Dots Labs — tác giả thư viện Watermill — xây dựng giúp lập trình viên Go làm chủ kiến trúc hướng sự kiện cho hệ thống phía máy chủ dễ mở rộng và tự phục hồi. Thay vì xem video thụ động, người học tự tay xây dựng hệ thống tổng hợp vé kết hợp Redis Streams, Kafka, PostgreSQL và các dịch vụ ngoài ngay trong trình soạn thảo quen thuộc. Công cụ dòng lệnh đi kèm chạy kiểm thử mô phỏng vận hành thật, như gửi hai mươi yêu cầu đặt vé đồng thời để phát hiện lỗi bán vượt số lượng và trả phản hồi trong vài giây.

Lộ trình chia thành nhiều bài tập ngắn, đi từ xử lý bất đồng bộ với goroutine và thử lại, đến tích hợp bộ trung gian thông điệp, thiết kế cấu trúc sự kiện kèm tiêu đề siêu dữ liệu, cũng như tổ chức tầng trung gian ghi nhật ký và truyền mã tương quan. Người học còn thực hành mẫu Outbox chuyển tiếp tin nhắn từ cơ sở dữ liệu sang hệ thống xuất bản và đăng ký, tách luồng đọc ghi theo CQRS, xử lý tin nhắn hỏng, tắt dịch vụ an toàn không mất dữ liệu và viết kiểm thử thành phần. Khóa học cũng hỗ trợ làm việc cùng trợ lý AI theo hướng người học giữ quyền quyết định kiến trúc cốt lõi như thiết kế khóa chống trùng lặp theo từng vé.

## [How //go:embed Works: From Source Files to Binary](https://internals-for-interns.com/posts/how-go-embed-works/)

Bài viết phân tích hành trình của chỉ thị `//go:embed` từ dòng chú thích trong mã nguồn Go đến khi dữ liệu nằm gọn trong tệp thực thi. Ra mắt từ Go 1.16, tính năng này cho phép nhúng tệp tĩnh vào biến chuỗi, lát cắt byte hoặc hệ thống tệp chỉ đọc `embed.FS` thỏa mãn giao diện `fs.FS`, loại bỏ rắc rối đường dẫn khi triển khai. Tác giả lần theo sáu bước biên dịch qua ba tiến trình tách biệt: lệnh `go` quét gói và dùng bộ phân tích từ vựng tìm dòng `//go:embed` khi tệp nhập gói `embed`, rồi hàm `resolveEmbed` mở rộng mẫu thành danh sách tệp thật và ghi tệp JSON `embedcfg` cho trình biên dịch.

Tiếp đó, bộ phân tích cú pháp gắn chỉ thị và khai báo biến vào cùng một nút trên cây cú pháp trừu tượng để trình biên dịch kiểm tra tính hợp lệ, đọc dữ liệu và đóng gói thành vùng chỉ đọc trước khi trình liên kết ghép mọi gói với bộ chạy Go thành tệp thực thi có dữ liệu trong phân vùng `rodata`. Khi chạy, `embed.FS` tìm kiếm nhị phân trên danh sách tệp đã sắp xếp thay vì gọi hệ điều hành; `Open` đọc theo luồng không cấp phát thêm, còn `ReadFile` sao chép toàn bộ vào vùng nhớ động mỗi lần gọi. Tác giả khuyên tuyệt đối không nhúng bí mật vì dễ trích xuất, nên dùng `testing/fstest` kiểm thử và nhận `fs.FS` thay vì `embed.FS` để dễ đổi sang thư mục thật lúc phát triển.

## [Go 1.28 Release Notes](https://tip.golang.org/doc/go1.28)

Bản ghi chú phát hành dự thảo của Go 1.28 (dự kiến ra mắt tháng 2 năm 2027) mang đến nhiều nâng cấp về ngôn ngữ, tốc độ biên dịch, hiệu năng và bảo mật. Lập trình viên nay có thể lược bỏ tên kiểu của biểu thức khởi tạo phức hợp khi trình biên dịch suy luận được từ ngữ cảnh gán, đồng thời việc đổi số nguyên sang chuỗi chỉ còn chấp nhận `byte`, `rune` hoặc hằng ký tự. Tốc độ biên dịch nhanh hơn khoảng hai mươi phần trăm nhờ kỹ thuật xuất dữ liệu kiểu sớm, giảm khối lượng biên dịch kiểu tổng quát và thu nhỏ tệp đối tượng khoảng hai mươi phần trăm, kèm dọn bộ nhớ đệm thông minh hơn. Bản phát hành thêm biến `GORESTRICTEDBUILD` hạn chế gọi công cụ ngoài khi biên dịch mã chưa tin cậy, cùng hai thử nghiệm `GOEXPERIMENT=vetfiles` tự chạy bộ phân tích tĩnh trong `go test` và `GOEXPERIMENT=cgobindings` gọi thư viện C sẵn có không cần trình biên dịch C.

Ở thư viện chuẩn và bộ chạy, Go 1.28 bổ sung gói `simd` và `simd/archsimd` khai thác tập lệnh vectơ phần cứng, kiểu `sync.Counter` phân mảnh giảm tranh chấp khi nhiều goroutine tăng đếm đồng thời, cùng hồ sơ bộ nhớ `procmem` phản ánh sát dung lượng bộ nhớ thực tế. Gói `net/http` thêm giới hạn kích thước truy vấn và biểu mẫu, tách bạch hai loại dữ liệu này, đồng thời viết lại nhóm kết nối `Transport` thống nhất giữa HTTP/1 và HTTP/2. Go còn tăng cường mật mã hậu lượng tử với ML-DSA-44 cho `sum.golang.org`, tự kiểm tra thu hồi chứng chỉ TLS qua UPKI, hỗ trợ Landlock cho tiến trình con trên Linux và thêm cổng `wasip1/wasm32`.

## [[experiment] support App Router route.go handlers by timneutkens · Pull Request #100130 · vercel/next.js · GitHub](https://github.com/vercel/next.js/pull/100130)

Yêu cầu kéo thử nghiệm trên kho mã nguồn Next.js này mở ra khả năng viết trình xử lý định tuyến App Router bằng Go qua tệp `route.go` khi bật cờ `experimental.goRoutes: true` cùng bộ đóng gói Turbopack. Lập trình viên chỉ cần khai báo gói `main` với các hàm chuẩn như `func GET(w http.ResponseWriter, r *http.Request)` hoặc `POST`, hệ thống sẽ tự sinh lớp điều phối hỗ trợ sẵn HEAD và OPTIONS, đồng thời nhờ trình biên dịch Go kiểm tra chữ ký hàm. Phần khám phá mã nguồn, phân tích khai báo, biên dịch, lưu đệm bền vững và quản lý vòng đời nằm trong `turbopack-go`, còn yêu cầu kéo này bổ sung quy ước định tuyến Next.js, điểm vào HTTP tự sinh, siêu dữ liệu điểm cuối và tích hợp chạy thực tế.

Khi phát triển cục bộ hay tự triển khai bằng `next start`, phần định tuyến, quy tắc viết lại đường dẫn và `proxy.ts` vẫn chạy trên Node.js rồi chuyển tiếp yêu cầu sang các tiến trình con Go được giám sát. Kiến trúc này bảo toàn truyền dữ liệu theo luồng, tiêu đề HTTP, cookie, tham số, hủy yêu cầu và tự phục hồi sau khi sửa mã nguồn hoặc gặp lỗi tiến trình, đồng thời tự thử lại nếu tiến trình con khởi động lỗi tạm thời ở môi trường vận hành. Với bộ chuyển đổi triển khai, đầu ra tuyến đường gắn nhãn môi trường chạy `go` cùng đường dẫn tệp thực thi theo kiến trúc đích như amd64 hoặc arm64, cho phép máy chủ chạy độc lập không cần Next.js hay bộ công cụ Go.

## [collection/...: generic collection types · Issue #80590 · golang/go · GitHub](https://github.com/golang/go/issues/80590)

Đề xuất tổng thể đã được nhóm đánh giá Go chấp thuận này vạch ra lộ trình bổ sung bộ cấu trúc dữ liệu tập hợp dùng kiểu tổng quát và bộ lặp vào `golang.org/x/exp`, hướng tới đưa vào thư viện chuẩn sau khi nhận phản hồi thực tế. Trước nay, Go có rất ít cấu trúc tập hợp, buộc lập trình viên mô phỏng bằng `map[T]struct{}` và thiếu hoàn toàn cấu trúc có thứ tự dùng cây cân bằng. Nhóm công tác đề xuất các gói dưới tiền tố `collection` (tránh nhầm với thùng chứa Linux) gồm `set.Set[T]` cho phần tử so sánh được, `hashed.Map` và `hashed.Set` dùng hàm băm tùy biến `hash/maphash.Hasher`, `sorted.Map` và `sorted.Set` hỗ trợ truy vấn khoảng, `heap.Heap` thay thế hàng đợi ưu tiên cũ, cùng bản đồ băm giữ thứ tự chèn.

Về thiết kế, nhóm dùng các giao diện ràng buộc đệ quy nội bộ nhằm thống nhất tên gọi và chữ ký phương thức giữa các kiểu tập hợp, nhưng chưa công khai để tránh ràng buộc sớm. Các phép toán tập hợp như hợp, giao, hiệu đều có hai biến thể: dạng thuần hàm trả về tập hợp mới an toàn và dạng hậu tố `With` sửa trực tiếp tại chỗ để tiết kiệm cấp phát bộ nhớ; phương thức xóa có điều kiện `DeleteFunc` được giữ lại để tránh giảm hiệu năng thuật toán trên cây. Đề xuất cũng định rõ cách chuyển đổi JSON theo `encoding/json/v2`: bản đồ chuyển như bản đồ tích hợp và tôn trọng tùy chọn thứ tự tất định, tập hợp chuyển thành mảng JSON, còn cấu trúc đống không có chuyển đổi mặc định.

## [The MustCreate Pattern for Go Tests](https://mtlynch.io/notes/go-must-create-pattern/)

Bài viết giới thiệu một mẫu thiết kế nhỏ gọn giúp mã kiểm thử trong Go sáng sủa hơn và loại bỏ đoạn mã lặp nhàm chán khi gọi hàm khởi tạo có thể trả về lỗi. Khi kiểm thử hàm nghiệp vụ nhận tham số `Username` tạo từ `NewUsername(raw string) (Username, error)`, lập trình viên thường phải lặp lại khối kiểm tra `if err != nil` rồi gọi `t.Fatalf` dù biết chắc dữ liệu kiểm thử hợp lệ. Trước đây, tác giả viết từng hàm trợ giúp riêng như `MustCreateUsername` cho mỗi kiểu dữ liệu, nhưng cách này nhanh chóng làm kho mã nguồn tràn ngập các hàm `MustCreateFoo`, `MustCreateBar` trùng lặp cấu trúc.

Tận dụng kiểu tổng quát từ Go 1.18, tác giả gom tất cả thành duy nhất một hàm `MustCreate[RawInput, CreatedValue any]` nhận `testing.TB`, hàm khởi tạo `create` và dữ liệu đầu vào thô. Hàm gọi `t.Helper()` để báo đúng dòng lỗi, chạy hàm khởi tạo, dừng kiểm thử bằng `t.Fatalf` nếu gặp lỗi và trả trực tiếp giá trị hợp lệ để truyền thẳng vào lời gọi kiểm thử. Nhờ cơ chế suy luận kiểu của Go, người viết không cần ghi rõ tham số kiểu mà chỉ cần viết ngắn gọn như `testutil.MustCreate(t, NewUsername, "joe123")`. Với hàm khởi tạo nhận hai tham số như `NewRange(start, end)`, tác giả bổ sung thêm hàm `MustCreate2` tương tự, giúp loại bỏ thao tác lặp lại không cần thiết và giữ bài kiểm thử tập trung trọn vẹn vào phần xác nhận kết quả mong đợi.

## [Sandboxing Subprocesses with Landlock in Go 1.28](https://abdolirad.me/articles/go-1-28-landlock-subprocess-sandboxing/)

Bài viết hướng dẫn cách cô lập tiến trình con trên Linux gọn gàng hơn trong Go 1.28 nhờ tích hợp trực tiếp cơ chế bảo mật Landlock vào `syscall.SysProcAttr`. Mặc định, khi ứng dụng Go chạy lệnh ngoài bằng `os/exec`, tiến trình con thừa hưởng toàn bộ quyền truy cập tệp và thư mục của ứng dụng cha, gây rủi ro bảo mật cho công cụ tự động hóa hoặc công cụ phát triển. Landlock là mô-đun bảo mật từ nhân Linux 5.13 cho phép ứng dụng tự giới hạn quyền theo danh sách cho phép mà không cần quyền quản trị. Trước Go 1.28, do Go quản lý nhiều luồng hệ điều hành nên việc chỉ khóa tiến trình con mà giữ nguyên quyền ứng dụng cha khá phức tạp và thường cần thêm trình khởi chạy trung gian.

Trong Go 1.28, lập trình viên chỉ cần cấu hình các trường mới trên `cmd.SysProcAttr` gồm `NoNewPrivs`, `UseLandlock`, `LandlockFD` và `LandlockFlags` để Go áp dụng tập quy tắc lên tiến trình con trước khi thực thi. Tác giả minh họa bằng ví dụ hoàn chỉnh dùng gói `golang.org/x/sys/unix` gọi lệnh hệ thống `SYS_LANDLOCK_CREATE_RULESET` tạo quy tắc chặn tạo thư mục `LANDLOCK_ACCESS_FS_MAKE_DIR`, chứng minh lệnh `mkdir` ở tiến trình con bị từ chối trong khi tiến trình cha vẫn tạo thư mục bình thường. Go 1.28 chỉ áp dụng chứ không tự tạo quy tắc, và sẽ hủy chạy tiến trình con nếu không thực thi được chính sách. Tác giả cũng lưu ý Landlock phụ thuộc phiên bản nhân Linux và không chặn được bộ mô tả tệp tin kế thừa, nên đôi khi cần thêm lớp cô lập khác.

## [GoLand 2026.3 Is Now Available!](https://blog.jetbrains.com/go/2026/11/05/goland-2026-3-is-now-available/)

GoLand 2026.3 đánh dấu bước chuyển mạnh sang phát triển cùng tác tử AI khi tích hợp sẵn JetBrains Air ngay trong môi trường phát triển. Lớp công cụ này cho phép chạy, theo dõi và kiểm chứng nhiều tác tử như Claude Agent, Codex, Gemini, GitHub Copilot, OpenCode hay Junie Lite miễn phí qua giao thức ACP, tận dụng trực tiếp gói đăng ký hoặc khóa API sẵn có mà không cần mua gói AI của JetBrains. Người dùng có thể rà soát thay đổi mã nguồn ngay cạnh ngữ cảnh dự án, gắn phản hồi vào đúng dòng khác biệt và dùng kỹ năng phân tích hiệu năng tích hợp để nhờ tác tử thu thập hồ sơ chạy chương trình, chỉ ra hàm tiêu tốn tài nguyên nhất.

Bản cập nhật cũng cải tiến mạnh quy trình làm việc song song với Git worktree bằng cách tự động sao chép cấu hình cục bộ trong `.idea`, hỗ trợ khai báo tệp cần sao chép ở `.worktreeinclude` và chạy kịch bản cài phụ thuộc khi tạo nhánh làm việc mới. Kết nối phát triển từ xa qua SSH nay dùng OpenSSH hỗ trợ khóa phần cứng, thêm chế độ nhẹ giúp sửa tệp, tìm kiếm và dùng dòng lệnh trên máy chủ Linux ngay trước khi phần mềm phía xa tải xong. Ngoài ra, GoLand 2026.3 sửa nhiều lỗi treo giao diện, thêm tín hiệu âm thanh cho tác vụ và tác tử, hỗ trợ Figma Connect gửi trực tiếp thiết kế giao diện cho tác tử, cho phép sửa tệp và kết nối cơ sở dữ liệu trong cụm Kubernetes, cùng màn hình trang chủ tối giản mở nhanh tệp lẻ.

## [Observability your agents can operate.](https://pitot.dev/)

Pitot là nền tảng giám sát mã nguồn mở theo giấy phép Apache-2.0 được thiết kế để cả kỹ sư phần mềm lẫn tác tử AI trực tiếp vận hành. Toàn bộ hệ thống gói gọn trong duy nhất một tệp thực thi cùng một thư mục dữ liệu, tiếp nhận đầy đủ dấu vết, nhật ký và chỉ số theo chuẩn OpenTelemetry (OTLP) rồi lưu dưới định dạng Parquet do người dùng tự quản lý. Dù kiến trúc tinh gọn, Pitot đạt thông lượng ấn tượng trong thử nghiệm hơn năm phút trên máy chủ tám nhân ảo với trung bình 507.311 mục dữ liệu đo lường mỗi giây, gồm hơn sáu mươi mốt nghìn dấu vết, hai trăm hai mươi bốn nghìn dòng nhật ký và hai trăm hai mươi mốt nghìn điểm chỉ số.

Điểm nổi bật của Pitot là khả năng phối hợp tự nhiên với tác tử AI qua tác tử tích hợp sẵn hoặc kết nối ngoài bằng giao thức MCP. Chỉ từ một câu yêu cầu, tác tử có thể tự dựng và lưu bảng điều khiển tổng quan hiển thị lưu lượng yêu cầu, tỷ lệ lỗi, độ trễ phân vị thứ chín mươi lăm theo từng dịch vụ, bản đồ phụ thuộc và các truy vấn chậm nhất, đồng thời tự kiểm tra từng biểu đồ trước khi lưu. Khi xảy ra sự cố, người dùng chỉ cần hỏi trực tiếp để tác tử truy vấn dữ liệu đo lường, đối chiếu dấu vết và giải thích kèm bằng chứng cụ thể. Mọi thao tác truy vấn và lưu bảng điều khiển đều mở qua công cụ MCP định kiểu rõ ràng, dễ kết nối từ Claude Code và xác thực ngay trên trình duyệt.

## [A new Go API for JSON](https://go.dev/blog/jsonv2)

Sau khoảng sáu năm phát triển cùng cộng đồng, hai gói `encoding/json/v2` và `encoding/json/jsontext` đã ổn định và chính thức ra mắt trong Go 1.27 để giải quyết tận gốc các hạn chế của `encoding/json` đời đầu. Phiên bản cũ có nhiều khiếm khuyết khó sửa vì cam kết tương thích Go 1, như chấp nhận chuỗi UTF-8 lỗi hay khóa trùng lặp dễ gây lỗ hổng bảo mật, chuyển lát cắt và bản đồ rỗng thành `null`, so khớp tên trường không phân biệt hoa thường và không truyền được tùy chọn xuống hàm chuyển đổi tùy chỉnh. Về hiệu năng, giao diện cũ buộc phải cấp phát bộ nhớ và đọc toàn bộ dữ liệu vào bộ đệm thay vì xử lý luồng, dễ rơi vào độ phức tạp bậc hai khi gọi đệ quy.

Thiết kế mới tách bạch hai tầng rõ ràng: `encoding/json/jsontext` xử lý thuần cú pháp theo luồng không dùng phản chiếu và không cấp phát thừa cho từng thẻ cú pháp, còn `encoding/json/v2` phụ trách ánh xạ ngữ nghĩa giữa JSON và kiểu dữ liệu Go. Các hàm `MarshalWrite`, `UnmarshalRead` cùng giao diện luồng `MarshalerTo`, `UnmarshalerFrom` giúp tốc độ giải mã nhanh gấp tới mười lần bản cũ trong nhiều bài đo chuẩn, đồng thời cho phép truyền tùy chọn linh hoạt và ghi đè cách chuyển đổi ngay tại điểm gọi. Đặc biệt, phiên bản cũ được cài đặt lại trên nền phiên bản mới với bộ tùy chọn tương thích, giúp hai phiên bản tương tác trơn tru trong cùng ứng dụng và hỗ trợ di chuyển từng bước an toàn.

### Bonus

**Images:**
![6 frequently used orchestration frameworks in an AI system](https://substackcdn.com/image/fetch/$s_!3b7A!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fded076f5-1d02-49c3-ac12-adff29fdd143_2484x3002.jpeg)
![Top 6 Cost Optimization Strategies in AI Systems](https://substackcdn.com/image/fetch/$s_!dTMB!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fe2136557-40c3-4634-bf2d-70eea7872e73_2484x3002.png)
![How a SQL Query Executes Inside a Database](https://substackcdn.com/image/fetch/$s_!VdZe!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F044535fb-39e0-4c57-9a11-5f71eaaf2974_2484x3002.png)

---

-- *Tạo bởi Antigravity (Gemini 4 Neon) vào 25/12/2026* --
