---
title: "Newsletter #148"
date: 2026-12-09
tags: ["AI-Assisted", "Java", "Security", "Linux", "Performance", "Algorithms", "MCP"]
categories: ["Newsletter"]
---

*Mời bạn thưởng thức Newsletter #148.*

## [“They had no concept of a duty of care to their users.”](https://unsung.aresluna.org/they-had-no-concept-of-a-duty-of-care-to-their-users/)

Marcin Wichary trích lại một bài đăng trên Mastodon của nhà khoa học máy tính David Chisnall, người dùng vim từ khoảng năm 2000. Tính năng ông yêu thích là hoàn tác bền vững: lịch sử chỉnh sửa được lưu thành tệp, nên dù máy gặp sự cố hay sáu tháng sau mới mở lại tài liệu, bạn vẫn lùi về được trạng thái cũ. Vim đã giữ tính năng này hoạt động suốt khoảng 20 năm. Khi thử NeoVim lúc dự án còn rất mới, ông phát hiện hoàn tác không chạy, và khi mở lại tệp bằng vim thì hoàn tác cũng mất. NeoVim đã đổi định dạng tệp hoàn tác, nhưng không nâng cấp tệp cũ hay dùng tên khác, mà xóa luôn tệp của vim rồi thay bằng tệp vim không đọc được.

Khi báo lỗi, ông được trả lời rằng định dạng này chưa ổn định, người dùng không nên trông chờ dữ liệu được giữ lại, và nó có thể còn thay đổi. Chisnall có thể tha thứ cho một lỗi, nhưng không chấp nhận thái độ coi nhẹ dữ liệu của người dùng, nên ông từ bỏ NeoVim. Wichary rút ra rằng người dùng luôn nhớ những lần phần mềm làm mất công sức của họ. Ông cũng nhắc lại ba định luật của Jef Raskin trong cuốn *The Humane Interface* (2000): máy tính không được làm hại công việc của bạn hoặc để nó bị hại do không hành động; không được lãng phí thời gian hay bắt bạn làm nhiều hơn mức thật sự cần; và một giao diện nhân văn phải đáp ứng nhu cầu, đồng thời thấu hiểu những điểm yếu của con người.

## [I Missed One TLB Shootdown and Somehow Ended Up Controlling a Page Table](https://blog.himanshuanand.com/2026/09/i-missed-one-tlb-shootdown/)

Tác giả kể lại quá trình khai thác một lỗi nhân Linux đã công khai (CVE-2025-37964, bản `lts-6.12.96`) để lấy được một cờ trong chương trình kernelCTF của Google. TLB là bộ nhớ đệm giúp mỗi lõi CPU nhớ địa chỉ ảo ứng với trang vật lý nào. Khi một ánh xạ bị gỡ, nhân phải báo các lõi khác quên bản ghi cũ, gọi là TLB shootdown. Lỗi nằm ở thứ tự thao tác trong `arch/x86/mm/tlb.c`: CPU1 gỡ ánh xạ đúng lúc CPU0 đang chuyển tiến trình, nên CPU1 không thấy CPU0 để gửi thông báo, còn CPU0 đã đọc số thế hệ cũ và tưởng mình vẫn cập nhật. Kết quả là CPU0 tiếp tục truy cập trang vật lý qua đường dẫn lỗi thời. Nếu Linux tái sử dụng trang đó làm bảng trang, một tiến trình không có đặc quyền sẽ sửa được chính bản đồ bộ nhớ của hệ thống.

Phần đáng học nhất là cách gỡ từng vướng mắc bằng bằng chứng. Hàng triệu lần thử ngẫu nhiên đều thất bại cho đến khi tác giả dùng futex sắp đặt đúng thời điểm chuyển ngữ cảnh. Đọc được dữ liệu cũ chưa đủ, vì có thể chỉ là lỗi trang bình thường, nên anh đối chiếu thêm `/proc/self/pagemap`. Trang nhớ mãi không được tái sử dụng, và tracefs chỉ ra một tham chiếu ẩn trong `mlock_fbatch`, chứ không phải do cấp phát chưa đủ nhiều. Bản nộp đầu tiên thoát trước cả lần thử đầu vì đòi hỏi một cờ tính năng TSC mà CPU của Google ẩn đi; cách sửa là đo trực tiếp độ lệch đồng hồ giữa hai CPU. Với người mới, tác giả khuyên bắt đầu từ `strace`, `mmap()` và một máy ảo QEMU cô lập.

## [Would You Kindly... Search Without an Index?](https://boyter.org/posts/would-you-kindly-search-without-index/)

Ben Boyter giới thiệu phiên bản 3.2.0 của codespelunker (`cs`), công cụ tìm kiếm mã nguồn có xếp hạng độ liên quan mà không cần dựng chỉ mục trước. Khi tìm từ "nvidia" trong mã nguồn nhân Linux trên MacBook Air M1, thời gian chạy thực tế giảm từ 3,594 xuống 2,765 giây, còn thời gian CPU ở chế độ người dùng giảm từ khoảng 9,5 xuống 2,6 giây. Trên máy dùng 9950x3D, bản mới chỉ mất 196 mili giây so với 376,8 mili giây, tức nhanh hơn khoảng 1,92 lần.

Một phần cải thiện đến từ thư viện duyệt tệp `gocodewalker`: đưa việc biên dịch biểu thức chính quy ra khỏi vòng lặp và bỏ các bước kiểm tra trùng lặp. Tác giả thừa nhận những cải thiện kiểu này thường chỉ là sửa lại lỗi của chính mình trước đây. Phần thú vị hơn nằm ở `go-string`, thư viện tìm chuỗi không phân biệt hoa thường. Khi nhờ LLM tìm hiểu các thuật toán hay trong kho mã nguồn của `fzf`, tác giả phát hiện một thuật toán SIMD dò hai ký tự cùng lúc. Anh kết hợp nó với ý tưởng từ ripgrep: chọn ký tự hiếm nhất trong từ khóa dựa trên bảng tần suất tính sẵn, dùng SIMD nhảy đến các vị trí có ký tự đó, rồi mới kiểm tra xem cả từ có khớp hay không. Bảng này cố tình thiếu chữ `s` và `k`, vì chúng có biến thể Unicode là ſ (chữ s dài) và ký hiệu Kelvin. Nếu từ khóa chỉ gồm những ký tự như vậy, thư viện quay về cách cũ chậm hơn: liệt kê mọi biến thể rồi tìm chúng. Tái sử dụng vùng nhớ cũng góp phần đáng kể.

## [On programming, statistics, and Java](https://waytoounoriginal.github.io/programming/stats/optimizations/2026/09/26/on-programming-stats-and-java.html)

Một thực tập sinh kể lại lần dùng xác suất thống kê để giảm bộ nhớ cho dịch vụ lưu trữ dữ liệu viết bằng Java, với mục tiêu nạp được 1TB mỗi lần. Điểm nghẽn là một `HashSet<String>` giữ mọi giá trị đã xử lý, nên bộ nhớ tăng theo dữ liệu. Ban đầu, tác giả tưởng đó là chuỗi băm SHA-256 dài 64 byte và thay bằng một lớp chứa bốn biến `long`, tức 32 byte, và kỳ vọng giảm một nửa. Thực tế chỉ giảm 18%, vì mỗi đối tượng Java phải mang thêm phần đầu 12–16 byte, chưa kể chi phí riêng của `HashSet`.

Hướng tiếp theo là thư viện fastutil với tập hợp kiểu nguyên thủy gần như không có chi phí phụ, nhưng chỉ hỗ trợ khóa 8 byte. Rút gọn mã băm làm tăng nguy cơ dương tính giả, nên người hướng dẫn yêu cầu tính xác suất trước. Với 500 triệu dòng mỗi lần nạp, một tập hợp 8 byte đạt 50% khả năng gặp ít nhất một lần nhầm chỉ sau khoảng 10 lần chạy. Tuy nhiên, nếu dùng hai tập hợp cho hai đoạn 8 byte khác nhau và chỉ coi là trùng khi cả hai cùng khớp, con số này tăng lên khoảng 1,94 triệu lần chạy, với giả định hai xác suất độc lập. Kết quả đo cho thấy bộ nhớ giảm 75% như dự kiến, không tính 2,3GB container cấp phát ban đầu. Trong phần cập nhật, tác giả xét thêm Bloom Filter: cùng mức xác suất, nó cần khoảng 5,9GB, ít hơn một chút nhưng dùng tới 70 hàm băm, và chưa được đo thử. Bài học: Java không hợp với việc giữ rất nhiều đối tượng nhỏ, và toán học đôi khi rất hữu ích.

## [Decapsulation: Breaking Java Strong Encapsulation](https://wouter.coekaerts.be/2026/decapsulation)

Qua nhiều phiên bản, Java dần đóng kín phần nội bộ của JDK để thư viện bên ngoài không làm hỏng tính toàn vẹn của nền tảng. Wouter Coekaerts đóng vai một tác giả thư viện "không biết tự kiềm chế", tìm mọi cách lấy được đối tượng `Lookup` toàn quyền, thứ truy cập được mọi thành viên riêng tư, kể cả để sửa `String` bất biến. Anh thử 11 cách trên JDK 11 đến 27. Reflection đã bị chặn từ JDK 16. `Unsafe` và JNI vẫn chạy nhưng in cảnh báo từ JDK 24, còn nạp Java agent động thì cảnh báo từ JDK 21. Bốn cách dùng FFM (từ JDK 22) cũng kèm cảnh báo, chẳng hạn gọi JNI hoàn toàn từ Java, quét vùng heap để tráo kiểu đối tượng, hay vá bytecode trong bộ nhớ sau khi trình kiểm tra đã duyệt xong.

Ba cách còn lại chạy êm trên mọi phiên bản được thử. Cách thứ nhất nhờ hệ điều hành sửa bộ nhớ tiến trình, qua `/proc/self/mem` trên Linux hoặc PowerShell trên Windows. Cách thứ hai vá tạm tệp `lib/modules` của JDK trên đĩa rồi khôi phục. Bất ngờ nhất là `ReflectionFactory.newConstructorForSerialization`, vốn phục vụ tuần tự hóa nhưng lại mở khóa hàm khởi tạo riêng tư của `Lookup`. Tác giả nhấn mạnh đây không phải lỗ hổng bảo mật, vì tính đóng gói của JDK không phải ranh giới an ninh. Chạy ứng dụng trong container bất biến với quyền tối thiểu sẽ chặn được phần lớn các chiêu này, nhưng quan trọng hơn là cộng đồng chấp nhận thư viện đi xa đến đâu. Sau khi bài đăng, JDK 28 đã xử lý cách cuối: phương thức hai tham số bị đánh dấu sẽ loại bỏ và mặc định ném `UnsupportedOperationException`.

## [A Sorter Example in Lava](https://raintown.org/lava/sorter/)

Satnam Singh hướng dẫn xây dựng mạch sắp xếp phần cứng bằng Lava, ngôn ngữ mô tả mạch dựa trên Haskell. Ý tưởng cốt lõi là đệ quy: chia đầu vào thành hai nửa, sắp xếp từng nửa, đảo ngược kết quả của nửa trên rồi trộn lại. Bước đảo ngược là bắt buộc vì bộ trộn bitonic của Batcher yêu cầu một nửa dãy tăng dần và nửa kia giảm dần. Bản thân bộ trộn là một mạng hình cánh bướm ghép từ các mạch nhỏ chỉ sắp xếp hai số.

Tác giả định nghĩa vài phép kết hợp mạch rồi lắp ghép chúng. `riffle` xen kẽ hai nửa của danh sách, còn `unriffle` làm ngược lại. `two` đặt hai bản sao của một mạch, mỗi bản xử lý một nửa đầu vào. `ilv` cho một bản xử lý các vị trí chẵn và bản kia xử lý các vị trí lẻ. `evens` áp dụng cùng một mạch cho từng cặp đầu vào liền kề. Từ đó, mạng cánh bướm chỉ cần hai dòng mã đệ quy, và cả bộ sắp xếp cũng chỉ thêm vài dòng nữa. Mạch hai số được truyền vào như tham số, nên có thể thay bằng bộ so sánh khác. Điểm đặc biệt là các phép kết hợp trong Lava mang theo cả thông tin bố trí, không chỉ kết nối. Nhờ vậy, mạch tạo ra nằm gọn trong một vùng hình chữ nhật trên FPGA. Theo tác giả, một phiên bản sắp xếp 32 số 16 bit ở mỗi nhịp đồng hồ, chạy ở tần số 165MHz trên chip XC2V3000 với độ trễ 14 nhịp. Với tập dữ liệu lớn hơn, có thể lưu số vào BlockRAM rồi lặp lại các bước sắp xếp và trộn.

## [Vulnerability Discovery and Exploitation Trends in the AI Era](https://cloud.google.com/blog/topics/threat-intelligence/vulnerability-discovery-and-exploitation-trends-in-the-ai-era)

Nhóm tình báo mối đe dọa của Google (GTIG) phân tích các lỗ hổng được công bố từ tháng 1/2025 đến tháng 8/2026 để đánh giá tác động của AI. Số lỗ hổng công bố mỗi tháng tăng hơn gấp đôi, từ 5.045 vào tháng 1/2026 lên 10.740 vào tháng 8. So với năm 2025, số lỗ hổng bị khai thác trung bình mỗi tháng cũng tăng từ 10,5 lên 18, trong khi zero-day chỉ tăng nhẹ từ 8 lên 11. Nhóm cho rằng phần tăng chủ yếu đến từ việc nhanh chóng vũ khí hóa các lỗ hổng đã công khai, có thể nhờ LLM phân tích bản vá. Tuy vậy, số liệu thô dễ gây hiểu nhầm: riêng nhân Linux chiếm khoảng 5.000 CVE mà không ghi nhận zero-day nào bị khai thác, và chỉ 0,23% lỗ hổng công bố trong năm 2026 thực sự bị tấn công.

Lỗ hổng do AI tìm ra có đặc điểm khác hẳn: 58% ở mức rủi ro trung bình so với 28% của nhóm còn lại, và 50% dẫn đến thực thi mã từ xa so với 26% trên toàn hệ sinh thái. Báo cáo lưu ý điều này nhiều khả năng phản ánh việc các nhà nghiên cứu chủ động hướng AI vào những hạ tầng quan trọng. Ở chiều ngược lại, chính các công cụ AI cũng trở thành mục tiêu với 2.076 CVE được ghi nhận. Các khung điều phối tác tử như Langflow, Flowise chiếm khoảng một nửa trong năm 2026, dù mới có ít lỗ hổng bị khai thác thực tế. GTIG khuyến nghị ưu tiên vá theo thông tin tình báo thay vì vá hàng loạt, cô lập các tác tử tự động, và dùng AI rà soát mã nguồn trước khi phát hành.

## [MCP Beyond the Spec: Inside Codex and Claude Code](https://www.outflank.nl/blog/2026/09/30/mcp-design/)

Đặc tả MCP quy định cách máy khách và máy chủ giao tiếp, nhưng để máy khách tự quyết định mô hình thực sự nhìn thấy gì. Outflank phân tích Codex 0.157.1 và Claude Code 2.1.283 để chỉ ra những điều MCP Inspector không hiển thị. Cả hai đều mặc định hoãn nạp công cụ để tiết kiệm ngữ cảnh. Claude Code luôn thấy tên công cụ và hướng dẫn của máy chủ, rồi tìm định nghĩa theo từ khóa; với Codex chạy GPT-5.6 trở lên, mô hình ban đầu không thấy thông tin MCP nào mà phải viết JavaScript để lọc danh sách. Về phê duyệt, chế độ mặc định của Codex đòi xác nhận khi công cụ thiếu chú thích, còn Claude Code dùng `readOnlyHint` cho chế độ lập kế hoạch và để quyết định chạy song song.

Codex cắt mô tả dài quá 1.000 byte với máy chủ cài dạng Agent Plugins, đồng thời bỏ các từ khóa lược đồ như `default`, `minimum`, `pattern`, nên ràng buộc cần ghi trong mô tả. Claude Code cắt mô tả vượt 2.048 ký tự. Khi kết quả thành công có `structuredContent`, Claude Code bỏ phần văn bản trong `content`, nhưng khi báo lỗi thì chỉ hiển thị `content`. Với kết quả dài, Codex cắt phần giữa để còn khoảng 40.000 byte, còn Claude Code ghi văn bản trên 50.000 ký tự ra tệp và chỉ cho mô hình xem trước 2.000 ký tự đầu. Bài viết cũng nhắc đến "code mode": cung cấp API để mô hình viết mã thay vì gọi từng công cụ. Anthropic từng giảm hơn 98% token trong một quy trình nhờ cách này. Hãy kiểm thử với đúng máy khách mà người dùng ưa chuộng, vì hành vi có thể đổi theo phiên bản.

## [Making your own dithered QR codes](https://www.andrewt.net/dithered-qr-codes/wtf/)

Bài viết giải thích cách nhúng ảnh vào mã QR mà điện thoại vẫn quét được. Mã QR gồm hai phần: các mẫu chức năng giúp máy quét định vị, cần thật rõ ràng, và các mô-đun dữ liệu chứa thông tin, có thể biến tấu nhiều hơn. Vì máy quét chỉ nhìn vào tâm của từng ô, ta có thể chia mỗi ô thành lưới 3×3, dùng điểm ở giữa để lưu dữ liệu và dành tám điểm xung quanh cho bức ảnh. Để ảnh chỉ có hai màu vẫn thể hiện được sắc độ, tác giả dùng thuật toán Floyd–Steinberg. Mỗi điểm ảnh được làm tròn thành đen hoặc trắng, rồi phần sai số được phân tán sang các điểm lân cận chưa xử lý. Chẳng hạn, một điểm sáng 70% bị đổi thành trắng sẽ khiến các điểm xung quanh tối đi tổng cộng 30%. Nhờ vậy, độ sáng trung bình của từng vùng gần với ảnh gốc, và hoa văn không đều giúp che bớt nhiễu.

Mẹo chính là phân tán hai lượt. Màu của các điểm dữ liệu đã cố định từ trước, nên lượt đầu tiên phân tán sai số của riêng chúng sang tám điểm xung quanh, sau đó mới xử lý phần ảnh còn lại. Sai số ở đây có thể lên tới 95%, nên việc bù trừ giúp ảnh sạch hơn hẳn. Công cụ đi kèm còn cho phép xoay mã hoặc hy sinh một phần khả năng sửa lỗi của QR, nhưng cách sau hầu như không làm ảnh đẹp hơn mà khiến mã khó quét hơn. Khi dùng thật, hãy chừa lề quanh mã, tắt làm mờ khi phóng to bằng CSS, và nhớ rằng mã quét được trên máy bạn chưa chắc quét được trên máy khác.

## [Railway-Oriented Programming](https://kciter.so/posts/railway-oriented-programming/en/)

Lập trình hướng đường ray (ROP) là phương pháp xử lý lỗi do Scott Wlaschin đề xuất, trong đó mỗi hàm đều rẽ sang nhánh thành công hoặc thất bại. Lee Sun-Hyoup trước hết điểm lại hai trường phái: kiểm tra điều kiện trước khi thực hiện (LBYL), như mệnh đề bảo vệ đặt ở đầu hàm, và cứ làm rồi xử lý ngoại lệ sau (EAFP), như try-catch. Try-catch hữu ích với các chương trình không được phép dừng như máy chủ, nhưng khiến luồng chạy bị nhảy, khó đọc, và người gọi phải biết trước hàm có thể ném lỗi gì.

Bài viết dùng Kotlin để giải thích functor và monad. Functor giống chiếc hộp: lấy giá trị ra, áp dụng hàm rồi đặt lại vào hộp, tương ứng với `map`. Nếu bản thân hàm cũng trả về một chiếc hộp, ta sẽ có hộp lồng hộp; monad giải quyết việc này bằng `flatMap`. Kiểu `Result` với hai trạng thái `Success` và `Failure` vì thế trở thành nền tảng của ROP, với ba nguyên tắc: các hàm chạy tuần tự, mỗi hàm đều chia thành thành công hoặc thất bại, và chương trình không bao giờ được sụp đổ. Ngoài ra còn có nhánh phục hồi, dùng `recover` để đưa một lỗi trở lại nhánh thành công. Kết hợp với `sealed class`, trình biên dịch kiểm tra được rằng mọi loại lỗi đều đã được xử lý. ROP cũng có giới hạn. Khi bước sau cần giá trị của bước trước, mã vẫn bị lồng nhau nếu ngôn ngữ thiếu cú pháp như `for ~ yield` của Scala. Việc kết hợp nhiều monad còn cần đến kiểu bậc cao mà ít ngôn ngữ hỗ trợ. Tác giả khuyên chỉ áp dụng `Result` cho những hàm thật sự cần.

### Bonus

**Images:**
![How SSH Works](https://substack-post-media.s3.amazonaws.com/public/images/b82e3306-362f-49f6-b2ad-eef6c7c36340_2484x3002.png)
![Top 6 Techniques to Make Your AI System Efficient](https://substack-post-media.s3.amazonaws.com/public/images/11e2ea11-7a54-4e06-b5c2-de141a0b64fb_2484x3002.png)
![How do you know if your AI app actually works?](https://substack-post-media.s3.amazonaws.com/public/images/45b8fa27-b1f7-4edb-8e55-25f097d5f285_2484x3002.png)

---

-- *Tạo bởi Claude Code (Opus 5.6) vào 25/12/2026* --
