---
title: "Newsletter #142"
date: 2026-12-10
tags: ["AI-Assisted", "Go", "AI Agents", "Database", "Performance", "Networking", "Systems"]
categories: ["Newsletter"]
---

*Mời bạn thưởng thức Newsletter #142.*

## [What good is a best-effort exclusive lock, anyway?](https://gaultier.github.io/blog/what_good_is_a_best_effort_exclusive_lock_anyway.html)

Bài viết giải thích nghịch lý khi dùng `SELECT ... FOR UPDATE` trên CockroachDB so với PostgreSQL hay MySQL. Ở PostgreSQL hoặc MySQL, khóa độc quyền ngăn chặn hoàn toàn các giao dịch đồng thời đọc hoặc ghi cùng một dòng dữ liệu cho đến khi giao dịch kết thúc. Ngược lại, tài liệu CockroachDB khẳng định rằng dưới mức cô lập mặc định `SERIALIZABLE`, khóa `FOR UPDATE` chỉ mang tính nỗ lực tối đa và không đảm bảo tính đúng đắn. Điều này dễ khiến lập trình viên muốn hạ mức cô lập xuống `READ COMMITTED`, nhưng lựa chọn đó lại mở ra nhiều bất thường đồng thời rất khó kiểm soát trong logic ứng dụng.

Thực tế, tính đúng đắn đã được mức `SERIALIZABLE` đảm bảo nhờ cơ chế phát hiện xung đột đọc-ghi và ghi-ghi, buộc các giao dịch xung đột chạy lại từ đầu để giữ thứ tự tuần tự. Vậy khóa nỗ lực tối đa tồn tại để làm gì? Tác giả lấy ví dụ bài toán bán vé hòa nhạc với mười nghìn yêu cầu đồng thời cập nhật cùng một dòng: nếu không có khóa, hầu hết giao dịch phải chạy lại từ đầu gây nghẽn nghiêm trọng. Nhờ dùng khóa trong bộ nhớ không sao chép, `SELECT ... FOR UPDATE` giúp phần lớn giao dịch chờ đến lượt thay vì tranh chấp đồng loạt. Dù khóa có thể bị hủy khi chuyển quyền quản lý hoặc tách gộp phân vùng, đây vẫn là kỹ thuật tối ưu hiệu năng rất đáng giá.

## [Brownfield Agentic Engineering](https://addyosmani.com/blog/brownfield-agentic-engineering/)

Addy Osmani chia sẻ kinh nghiệm đưa tác nhân AI vào các hệ thống phần mềm lâu năm, nơi mã nguồn không còn phản ánh đủ quy tắc nghiệp vụ, dịch vụ kế thừa và kỳ vọng của các nhóm khác. Thay vì thả tác nhân tự do sửa đổi, nhóm cần phân chia mã nguồn thành ba vùng rủi ro do con người vẽ bản đồ: vùng xanh có kiểm thử tốt cho phép tác nhân lặp nhanh; vùng vàng chất lượng lẫn lộn đòi hỏi viết kiểm thử đặc tả hành vi hiện tại trước khi sửa; và vùng đỏ nhạy cảm như xác thực, thanh toán hay phân quyền buộc con người đồng hành từng bước. Tác giả khuyên chỉ nên ghi tài liệu những gì mã nguồn không tự nói lên được như đánh đổi thiết kế và bối cảnh lịch sử, đồng thời lưu kết quả khảo sát thành tài liệu bền vững cho các phiên sau.

Để mở rộng quy mô an toàn, mọi lỗi lặp lại khi rà soát mã nên được chuyển thành quy tắc kiểm tra tự động, kiểm thử hoặc cơ chế bảo vệ thay vì ghi chú văn bản. Khi di chuyển kiến trúc, hãy hoàn thành trọn vẹn từng đơn vị và xóa sạch đường dẫn cũ để tránh gây nhiễu cho tác nhân, như bài học từ Bun, Stripe, Spotify và Asana. Cuối cùng, chỉ nên chạy song song nhiều tác nhân sau khi một đơn vị đã có cơ chế thẩm định đáng tin cậy và đường khôi phục nhanh, đồng thời đo hiệu quả bằng thời gian hoàn thành, lỗi lọt lưới và mã cũ đã gỡ bỏ.

## [Go JSON v2 Migration: What Breaks in Go 1.27](https://importstatic.com/go/go-json-v2-migration)

Go 1.27 đưa `encoding/json/v2` và gói cú pháp mức thấp `encoding/json/jsontext` vào thư viện chuẩn, đồng thời thay bộ máy bên dưới của `encoding/json` cũ bằng động cơ v2 kèm tùy chọn tương thích. Nhờ vậy, dù chưa đổi câu lệnh nhập gói, các bài kiểm thử so sánh chuỗi lỗi cố định vẫn có thể thất bại vì nội dung thông báo thay đổi, nên cần kiểm tra theo kiểu lỗi thay vì chuỗi văn bản. Khi chuyển hẳn sang `encoding/json/v2`, nhiều mặc định thay đổi: lát cắt và ánh xạ rỗng mã hóa thành `[]` và `{}` thay vì `null`; `omitempty` không còn bỏ qua `false` hay `0` mà cần đổi sang `omitzero`; khớp tên trường phân biệt hoa thường; khóa trùng lặp và UTF-8 lỗi bị từ chối; `time.Duration` không có định dạng mặc định; và cơ chế thoát HTML tắt mặc định.

Bài viết chỉ cách viết nhãn cấu trúc tương thích cho cả hai phiên bản để đầu ra giống hệt nhau, đồng thời tận dụng tùy chọn `RejectUnknownMembers` nhằm chặn trường lạ trong yêu cầu liên quan đến phân quyền. Với dự án lớn, lộ trình an toàn là chuyển sang gọi hàm v2 kèm `DefaultOptionsV1()` rồi bật dần từng hành vi mới, hoặc dùng `jsonsplit` để chạy song song hai động cơ trên lưu lượng thật. Phép đo trên Go 1.27.1 cho thấy giải mã nhanh hơn khoảng 25% và giảm 29% cấp phát bộ nhớ, nhưng mã hóa chậm hơn 39% trên mẫu thử, vì vậy các nhóm nên tự đo trên đường nóng trước khi triển khai.

## [Don't couple your Go code to GitHub](https://iain.rocks/blog/dont-couple-your-go-code-to-github)

Một điểm mạnh của Go là cơ chế đặt tên gói gắn liền với đường dẫn tải mã nguồn, giúp lập trình viên dễ dàng tìm kho lưu trữ và phân phối thư viện mà không cần hệ thống quản lý gói tập trung. Tuy nhiên, tác giả chỉ ra rằng gắn đường dẫn nhập gói trực tiếp vào tên miền nhà cung cấp lưu trữ như GitHub lại tạo ra sự phụ thuộc nguy hiểm. Nếu tổ chức muốn chuyển kho mã nguồn sang GitLab hay nền tảng khác, toàn bộ dự án đang dùng thư viện đều phải sửa đường dẫn nhập, nếu không sẽ tiếp tục tải phiên bản cũ. Tác giả từng gặp một công ty phải trả phí đồng thời cho GitHub, GitLab và Azure DevOps chỉ vì chi phí đổi đường dẫn quá lớn, khiến anh phải viết công cụ đồng bộ mã nguồn qua lại giữa các nền tảng.

Giải pháp đơn giản nhưng bền vững là sử dụng tên miền tùy chỉnh riêng của cá nhân hoặc tổ chức, tương tự cách Uber hay MongoDB đang áp dụng. Khi tên miền riêng làm lớp trung gian trỏ tới kho mã nguồn thực tế, mọi lệnh cài đặt và câu lệnh nhập gói của người dùng giữ nguyên ngay cả khi kho lưu trữ bên dưới đổi nhà cung cấp. Bài viết cung cấp sẵn cấu hình nginx và tệp HTML mẫu gọn nhẹ: khi công cụ Go gửi yêu cầu kèm tham số `go-get=1`, máy chủ trả về thẻ meta `go-import` và `go-source` chỉ hướng đến kho Git hiện tại; còn khi người dùng truy cập bằng trình duyệt, máy chủ chuyển hướng thẳng sang trang dự án trên GitHub.

## [Arch-specific SIMD in Go](https://go.dev/blog/archsimd)

Blog chính thức của Go giới thiệu gói thử nghiệm `simd/archsimd` trong Go 1.27, mở rộng tập lệnh song song dữ liệu sang hai kiến trúc mới là `arm64` và `wasm` bên cạnh `amd64` từ Go 1.26. Khi bật cờ biên dịch `GOEXPERIMENT=simd`, lập trình viên có thể trực tiếp khai thác thanh ghi rộng của phần cứng mà không cần viết hợp ngữ thủ công. Thay vì sao chép nguyên xi tên lệnh phần cứng khó nhớ, đội ngũ Go thiết kế các kiểu cấu trúc thể hiện rõ kích thước vectơ như `Float32x4` hay `Uint8x16` cùng tên phương thức nhất quán như `Add`, đồng thời tách tên khi hành vi biên khác nhau giữa các kiến trúc và gắn hậu tố `Grouped` cho lệnh hoạt động theo từng làn 128-bit. Gói cũng cải tiến chuyển đổi kiểu không tốn chi phí và cung cấp kiểu mặt nạ giúp trình biên dịch tự động gộp lệnh trên AVX-512, AVX2 hay NEON.

Qua hai ví dụ thực tế là đảo thứ tự bit bằng `GaloisFieldAffineTransform` và chuyển vị ma trận 8x8 trên AVX2, bài viết rút ra ba nguyên tắc quan trọng. Thứ nhất, luôn bọc mã SIMD bằng kiểm tra tính năng CPU lúc chạy để tránh lỗi sập chương trình trên máy không hỗ trợ, đồng thời gợi ý cho trình biên dịch gộp lệnh tốt hơn. Thứ hai, viết điều kiện vòng lặp cẩn thận để trình biên dịch loại bỏ bước kiểm tra vượt biên mảng. Thứ ba, tránh gom nhiều vectơ SIMD vào mảng hay cấu trúc lớn vì trình biên dịch hiện tại sẽ đẩy chúng xuống bộ nhớ thay vì giữ trong thanh ghi, trước khi SVE, SVE2 và kiến trúc khác ra mắt ở Go 1.28.

## [cmd/cgo: add cgo without a C toolchain as a GOEXPERIMENT · Issue #81662 · golang/go · GitHub](https://github.com/golang/go/issues/81662)

Đề xuất số 81662 trên kho mã nguồn Go yêu cầu bổ sung cờ thử nghiệm `cgobindings` thuộc cơ chế `GOEXPERIMENT` nhằm phục vụ cho đề xuất số 81450 về việc dùng `cgo` mà không cần cài bộ công cụ biên dịch ngôn ngữ C. Đặt tính năng sau cờ thử nghiệm giúp đội ngũ Go từng bước đưa mã nguồn triển khai vào nhánh chính, liên tục tinh chỉnh thiết kế và giúp cộng đồng dễ dàng dùng thử để gửi phản hồi sớm. Theo quy trình chuẩn của Go, cờ này bị tắt mặc định trong suốt giai đoạn đánh giá: nếu đề xuất chính được thông qua thì tính năng sẽ được bật mặc định và gỡ bỏ cờ, ngược lại nếu bị từ chối thì toàn bộ mã nguồn liên quan sẽ được xóa bỏ.

Diễn biến thảo luận cho thấy đề xuất nhanh chóng nhận được sự đồng thuận cao từ hội đồng rà soát và chính thức được chấp thuận mà không gặp trở ngại. Sau khi bản vá thêm cờ `cgobindings` được hợp nhất và tác giả xác nhận phần triển khai đã hoàn tất, vấn đề từng được mở lại ngắn hạn để bổ sung mục tương ứng vào ghi chú phát hành Go 1.28 cùng tài liệu hướng dẫn `cgo`. Với các lập trình viên Go thường gặp rắc rối khi biên dịch chéo hoặc đóng gói ứng dụng có phụ thuộc thư viện C, cột mốc này hứa hẹn giảm đáng kể sự phức tạp của môi trường xây dựng phần mềm trong tương lai gần.

## [Writing Something Real in OctoGo: A PDP-11/40 That Boots Unix V6](https://modern-c.blogspot.com/2026/09/writing-something-real-in-octogo-pdp.html)

Tác giả kiểm chứng tính thực tiễn của OctoGo, ngôn ngữ giống Go không cấp phát bộ nhớ động, qua trình giả lập máy tính cổ PDP-11/40 tên `p2-11` chạy trên vi điều khiển Propeller 2. Chương trình khởi động được Unix V6 lẫn RT-11 từ thẻ SD, đăng nhập quản trị và tự biên dịch mã C trên phần cứng thật trong 95 giây. Dự án hoàn thành trong bốn ngày nhờ Claude Code với 57 trên 58 lần gửi mã nguồn. Tác giả nhấn mạnh yếu tố giúp AI tạo phần mềm đáng tin là kỷ luật kỹ thuật: dùng SimH làm chuẩn đối chiếu cho gần ba nghìn ca kiểm thử, chỉ tin số đo trên bo mạch thật, biến mọi góp ý rà soát thành kiểm thử lỗi trước khi sửa và giữ tệp ghi chú hơn chín nghìn từ làm trí nhớ dự án.

Ứng dụng thực tế này đã bộc lộ nhiều điểm nghẽn của trình biên dịch OctoGo, nổi bật là chi phí gọi hàm quá đắt khiến việc tách nhỏ hàm theo thói quen Go làm tốc độ giảm hơn năm lần. Nhờ đó, phiên bản OctoGo mới đã bổ sung nội tuyến hàm nhỏ, sửa lỗi hằng số và phép so sánh số không dấu. Năm lõi vi điều khiển phối hợp đọc ghi cổng nối tiếp, đếm xung nhịp và truy xuất thẻ SD mà không cần khóa hay kênh truyền bằng cách quy định mỗi biến chung chỉ có một bên ghi. Tác giả khép lại bằng phép so sánh thú vị giữa cỗ máy gần trăm nghìn đô la năm 1976 với bo mạch một trăm đô la ngày nay.

## [Self-hosted HTTP tunnels with SSH and nginx](https://vincent.bernat.ch/en/blog/2026-http-over-ssh)

Khi cần chia sẻ nhanh một dịch vụ web đang chạy cục bộ cho đồng nghiệp xem thử, lập trình viên thường dùng ngrok, Cloudflare Quick Tunnels hay frp, nhưng chúng đòi hỏi dịch vụ bên thứ ba hoặc phần mềm máy khách riêng. Vincent Bernat giới thiệu giải pháp tự lưu trữ gọn nhẹ, chỉ tận dụng OpenSSH và nginx vốn có sẵn trên hầu hết máy chủ Linux. Bằng cách chuyển tiếp cổng từ xa với số cổng bằng không, máy chủ SSH tự cấp phát một cổng trống ngẫu nhiên, sau đó nginx dùng biểu thức chính quy trên tên miền phụ đại diện kết hợp chứng chỉ Let's Encrypt để chuyển tiếp lưu lượng HTTPS trực tiếp về cổng cục bộ trên máy cá nhân.

Vì số cổng ngẫu nhiên chưa đủ an toàn trước nguy cơ dò quét, tác giả thêm lớp kiểm soát truy cập bằng mô-đun `ngx_http_secure_link_module` của nginx. Chuỗi băm MD5 tính từ thời điểm hết hạn, số cổng và khóa bí mật cùng dấu thời gian được nhúng vào phần tên người dùng của URL để trình duyệt và `curl` gửi qua xác thực cơ bản HTTP; nginx trả về lỗi 401 nếu sai khóa hoặc 410 nếu hết hạn, xóa tiêu đề xác thực trước khi chuyển tiếp và hỗ trợ cả WebSocket. Để thao tác gọn trong một lệnh, tác giả viết thêm kịch bản máy chủ tự tìm cổng của phiên `sshd-session`, sinh liên kết có thời hạn rồi giữ phiên mở. Phần cập nhật cuối bài cho biết anh đã chuyển sang Caddy kết hợp dịch vụ xác thực nhỏ bằng Go để đưa mã bảo mật vào tên miền.

## [Home Page](https://learn.appliedgo.net/)

Trang chủ Applied Go giới thiệu lộ trình học ngôn ngữ Go theo hướng trực quan và hệ thống, dành cho lập trình viên muốn tăng năng suất phát triển phần mềm mà không bị lạc giữa vô số tài liệu rời rạc trên mạng. Tác giả chia sẻ trải nghiệm cá nhân khi học một ngôn ngữ mới: kiến thức thường đến rời rạc từng mảnh, mỗi bài viết nhắm đến một nhóm độc giả khác nhau khiến người học dễ hiểu chắp vá và tốn nhiều thời gian ghép nối thành bức tranh hoàn chỉnh. Từ đó, Applied Go gom toàn bộ kiến thức cốt lõi vào một chương trình mạch lạc, dẫn dắt người học từ những bước đầu tiên đến các tính năng nâng cao của Go.

Điểm nhấn tạo nên sự khác biệt của nền tảng là hệ thống hình ảnh động trực quan minh họa nhiều khái niệm quan trọng như lát cắt dữ liệu hay kênh truyền thông. Tác giả lập luận rằng bộ não con người tiếp thu thông tin hình ảnh và mô hình đồ họa hiệu quả hơn nhiều so với việc chỉ đọc văn bản khô khan, nhất là với những chủ đề phức tạp. Trang chủ giới thiệu hai khóa học chủ lực bổ trợ cho nhau là Master Go và Concurrency Deep Dive. Master Go là khóa học toàn diện đưa người mới đến mức thành thạo thực chiến, còn Concurrency Deep Dive dành cho người đã biết Go muốn đào sâu tư duy và bộ công cụ điều phối goroutine để xây dựng ứng dụng nhanh, phản hồi tốt, và khóa học này cũng nằm sẵn trong Master Go.

## [Master Go](https://learn.appliedgo.net/courses/mastergo)

Trang giới thiệu khóa học Master Go của Applied Go trình bày một chương trình tự học toàn diện về ngôn ngữ Go, kết hợp giữa video hoạt hình minh họa, tài liệu văn bản và bài tập thực hành. Khóa học bao gồm cả học phần chuyên sâu về xử lý đồng thời Concurrency Deep Dive, dù tại thời điểm ghi nhận khóa học đang tạm đóng đăng ký. Thay vì buộc người học theo dõi hàng giờ bài giảng dài dòng hay những giáo trình lý thuyết khô cứng, Master Go truyền tải kiến thức qua các video ngắn gọn, trực quan và sinh động, giúp việc tiếp cận Go trở nên nhẹ nhàng và thú vị hơn mà vẫn đảm bảo chiều sâu kỹ thuật.

Chương trình được thiết kế dành riêng cho những lập trình viên thực dụng, coi trọng việc hoàn thành công việc hiệu quả, ưa chuộng mã nguồn rõ ràng dễ đọc hơn là những mẹo viết mã cầu kỳ, và muốn tập trung giải quyết bài toán nghiệp vụ thay vì vật lộn với sự phức tạp của ngôn ngữ. Khóa học nhấn mạnh ba cam kết cốt lõi cho người học bận rộn: không phải hướng dẫn nhập môn hời hợt để lại hàng loạt câu hỏi bỏ ngỏ mà cung cấp đầy đủ chi tiết cần biết; tôn trọng thời gian bằng cấu trúc súc tích thay vì các buổi giảng kéo dài; và trình bày những chủ đề như xử lý lỗi hay kênh đồng thời một cách gần gũi, dễ tiếp cận, giúp lập trình viên học sâu theo đúng nhịp độ riêng.

### Bonus

**Images:**
![How SSH Works](https://substackcdn.com/image/fetch/$s_!BK7k!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fb82e3306-362f-49f6-b2ad-eef6c7c36340_2484x3002.png)
![Top 6 Techniques to Make Your AI System Efficient](https://substackcdn.com/image/fetch/$s_!8hIH!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F11e2ea11-7a54-4e06-b5c2-de141a0b64fb_2484x3002.png)
![How do you know if your AI app actually works?](https://substackcdn.com/image/fetch/$s_!6I0C!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F45b8fa27-b1f7-4edb-8e55-25f097d5f285_2484x3002.png)

---

-- *Tạo bởi Antigravity (Gemini 4 Neon) vào 25/12/2026* --
