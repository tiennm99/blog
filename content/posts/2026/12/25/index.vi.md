---
title: "Newsletter #157"
date: 2026-12-25
tags: ["AI-Assisted", "AI Agents", "Software Engineering", "SaaS", "Testing", "Security", "SRE"]
categories: ["Newsletter"]
---

*Mời bạn thưởng thức Newsletter #157.*

## [AI handles incidents, engineers lose touch with their systems](https://www.sylvainkalache.com/blog/ai-handles-incidents-engineers-lose-touch-with-their-systems)

Sylvain Kalache, trưởng nhóm AI Labs tại Rootly và cựu kỹ sư SRE của LinkedIn, cảnh báo về nghịch lý đáng lo ngại khi các công cụ AI xử lý sự cố ngày càng phổ biến. Chúng có thể tự kiểm tra cảnh báo, đặt giả thuyết, truy vấn dữ liệu giám sát, đối chiếu đợt triển khai gần đây và tự khắc phục lỗi. Tuy nhiên, giao hết sự cố thường ngày cho AI khiến kỹ sư mất cơ hội rèn trực giác về cách hệ thống vận hành và hỏng hóc. Dựa trên công trình *The Ironies of Automation* năm 1983 của Lisanne Bainbridge, tác giả dự đoán thời gian khắc phục trung bình cho sự cố thông thường sẽ giảm, nhưng thời gian xử lý sự cố phức tạp mà AI bó tay sẽ tăng vọt vì con người đã mất kết nối với hệ thống.

Để thu hẹp khoảng trống hiểu biết này, tác giả rút ra bài học từ ngành hàng không, nơi phi công vẫn phải luyện tập định kỳ sáu tháng một lần trong buồng lái mô phỏng dù hệ thống lái tự động xử lý phần lớn chuyến bay. Trong ngành phần mềm, các đội ngũ cần đưa mô phỏng sự cố vào quy trình trực hệ thống, như chương trình Rootly Academy hợp tác với Uptime Labs, nơi kỹ sư đóng vai người chỉ huy sự cố giả lập và phối hợp với các bên liên quan do LLM đóng vai trên Slack. Tác giả nhấn mạnh rằng chỉ nghe AI giải thích cách chẩn đoán là không đủ; kỹ sư cần thực hành trực tiếp dưới áp lực để duy trì kỹ năng ứng phó sự cố nghiêm trọng.

## [The bitter lesson for agent memory](https://hatchery.build/blog/the-bitter-lesson-for-agent-memory)

Arjun Kumar từ Hatchery áp dụng nguyên lý *The Bitter Lesson* của Richard Sutton vào bài toán bộ nhớ cho tác nhân AI. Thay vì xây dựng hệ thống bộ nhớ chuyên biệt phức tạp để trích xuất hay nén thông tin từ trước như Mem0, Supermemory hay Mastra, tác giả thử nghiệm kiến trúc tối giản: giữ nguyên nhật ký sự kiện bất biến trong SQLite và để tác nhân tự tìm kiếm bằng SQL cùng FTS5 khi có truy vấn. Trên năm bộ chuẩn lớn gồm DolphinBench, LongMemEval V1, LongMemEval V2, BEAM và Continual Learning Bench, phương pháp truy vấn nhật ký thô đạt hoặc vượt mức tiên tiến nhất với chi phí thấp hơn nhiều lần, như đạt 85,7% trên DolphinBench với 4,73 USD so với 70,7% ở mức 96,21 USD của Mem0.

Nghiên cứu chỉ ra khả năng truy vấn nhật ký thô tăng thuận theo độ thông minh của mô hình, nhất là khi lịch sử mở rộng tới 10 triệu token. Đáng chú ý, cơ chế phản tư và tổng hợp wiki khi nhàn rỗi chỉ giúp ích rõ rệt cho mô hình nhỏ và tầm trung, còn với các mô hình mạnh nhất như Opus 5.5 hay GPT-6.1 Terra thì gần như không còn cải thiện vì chúng tự tái tạo ngữ cảnh chính xác hơn từ nhật ký gốc. Từ góc nhìn lý thuyết thông tin và suy luận chủ động, tác giả đề xuất kiến trúc bộ nhớ ba tầng: bộ đệm nóng L0 cho dữ liệu thường dùng, chỉ mục L1 cung cấp manh mối tìm kiếm nhanh và nhật ký sự kiện L2 bất biến làm nguồn chân lý đầy đủ.

## [Has evaluating engineering performance changed in 2026?](https://lethain.com/eval-eng-perf-2026/)

Will Larson chia sẻ góc nhìn từ buổi thảo luận của ban lãnh đạo kỹ thuật tại Imprint về cách đánh giá hiệu suất kỹ sư phần mềm năm 2026, đồng thời giải đáp cách kỹ sư mới vào nghề rèn phán đoán kỹ thuật độc lập khi AI đảm nhiệm nhiều việc truyền thống. Khi tốc độ thực thi tăng vọt nhờ AI và các bản đánh giá dễ biến thành nội dung sáo rỗng do AI viết, kỳ vọng về một kỹ sư giỏi trở nên mơ hồ hơn. Đội ngũ của ông thống nhất đánh giá kỹ sư qua ba trụ cột: sự đồng bộ, năng lực phán đoán và khả năng mở rộng quy mô tác động.

Với sự đồng bộ, tốc độ cao mà lệch hướng sẽ gây hại cho cả nhóm; kỹ sư mới nên tự đề xuất danh sách ưu tiên rồi xin góp ý thay vì hỏi thụ động. Với năng lực phán đoán, tác giả khuyên rèn luyện qua ba cách: viết tài liệu thiết kế RFC nháp để nhận phản hồi thẳng thắn, đào sâu kéo dài vào một mảng cụ thể để hiểu các trường hợp biên ngoài thực tế, và duy trì lâu dài vài dự án cá nhân để học từ khó khăn vận hành. Cuối cùng, mở rộng quy mô không phải là làm việc nhiều giờ hơn mà là xây dựng cơ chế tự động hoặc chọn bài toán đòn bẩy cao, nhưng kỹ sư mới không nên nhảy thẳng sang bước này trước khi vững hai trụ cột đầu.

## [LLMs Won’t Kill SaaS. Or Developers](https://blog.luap.info/llms-wont-kill-saas-or-developers.html)

Paul, giám đốc công nghệ của một công ty khởi nghiệp SaaS, phản biện quan điểm rằng LLM sẽ xóa sổ phần mềm SaaS và lập trình viên. Theo ông, LLM chỉ đổi cách con người sử dụng phần mềm chứ không đổi lý do doanh nghiệp trả tiền. Viết mã nguồn chưa bao giờ là giá trị cốt lõi: giá trị của lập trình viên là phán đoán kiến trúc, hiểu ngữ cảnh và chịu trách nhiệm, còn giá trị của SaaS là cấu trúc đồng nhất gồm phân quyền, bảo mật, quy tắc nghiệp vụ và nhật ký kiểm toán. Các đợt sa thải gần đây chỉ là sự điều chỉnh sau giai đoạn tuyển dụng quá mức thời dịch, trong khi nhu cầu tuyển kỹ sư cấp cao vẫn chiếm 71% tăng trưởng việc làm phần mềm tại Mỹ.

Với SaaS, giao diện trò chuyện có thể thay màn hình cũ nhưng không thay tầng xử lý phía sau, vì doanh nghiệp không muốn LLM mỗi lần lại tự bịa ra quy trình mới. Thay vào đó, tương lai thuộc về các tiện ích nghiệp vụ do nhà cung cấp sở hữu và hiển thị ngay trong khung trò chuyện, như MCP Apps hay ứng dụng Salesforce trong ChatGPT. Mô hình tính phí theo tài khoản vẫn tồn tại vì doanh nghiệp trả tiền cho danh tính và quyền hạn từng người dùng. Tác giả dẫn chứng tăng trưởng người dùng của Duolingo và nêu rõ bốn điều kiện có thể chứng minh ông sai, nhưng hiện chưa có dấu hiệu nào xuất hiện.

## [Testing for coding agents](https://addyo.substack.com/p/testing-for-coding-agents)

Addy Osmani khẳng định cách hiệu quả nhất để nâng cao năng lực tác nhân lập trình AI là cho chúng cơ chế tự kiểm chứng kết quả. Nhờ vòng lặp xác thực tự động, tác nhân tự phát hiện lỗi qua thông báo thất bại và sửa trước khi con người can thiệp, giúp lập trình viên chạy đồng thời nhiều tác nhân thay vì rà soát từng thay đổi. Một bước kiểm tra tốt cần chạy bằng một lệnh duy nhất, báo đạt hoặc trượt rõ ràng, đưa thông điệp lỗi hữu ích, tất định không chập chờn và đủ nhanh để chạy liên tục, bắt đầu từ kiểm tra kiểu dữ liệu, phân tích tĩnh và biên dịch.

Bài viết phân tích từng tầng kiểm thử bổ trợ nhau. Kiểm thử đơn vị chạy nhanh nhưng dễ bị tác nhân viết sai đồng bộ cả mã nguồn lẫn kịch bản nếu thiếu đầu vào và đầu ra cụ thể. Kiểm thử tích hợp nên dùng dịch vụ thật như PostgreSQL trong container thay vì giả lập để bắt lỗi tương tác. Kiểm thử đầu cuối là hợp đồng khó gian lận nhất, miễn là đầu tư dữ liệu khởi tạo sẵn, bộ chọn ổn định và môi trường độc lập để tránh chập chờn. Với bài toán phức tạp, tác giả giới thiệu kiểm thử theo thuộc tính và đặc tả hình thức TLA+ cho hệ thống đồng thời, kèm quy trình dùng Claude Code xây dựng kiểm thử đầu cuối cùng các móc tự động bảo vệ tệp kiểm thử.

## [How to influence your coworker’s agents](https://sitong.dev/writing/how-to-influence-your-coworkers-agents)

Tác giả Sitong đặt ra vấn đề thực tế trong các nhóm kỹ thuật: bạn có thể dễ dàng uốn nắn tác nhân AI của mình bằng câu lệnh hoặc rà soát thủ công, nhưng làm sao định hướng tác nhân AI của đồng nghiệp khi tất cả cùng đóng góp vào chung kho mã nguồn mỗi ngày? Theo tác giả, các quy tắc trong tệp `AGENTS.md` thường rơi vào hai thái cực là quản lý vi mô kém hiệu quả hoặc làm phình to ngữ cảnh rồi dần mất tác dụng. Thay vì ép buộc bằng câu lệnh, giải pháp mở rộng được là biến lựa chọn đúng thành lựa chọn dễ nhất cho tác nhân.

Lấy cảm hứng từ bài nói chuyện của Lauren Tan, tác giả kết hợp mẫu kiến trúc trong kho mã nguồn với phân tích tĩnh trong CI. Vì tác nhân AI thường sao chép mẫu có sẵn xung quanh để xong việc nhanh, kho mã nguồn cần nhiều ví dụ chuẩn và không còn ví dụ xấu. Song song đó, quy tắc kiểm tra tĩnh tùy chỉnh chạy nhanh, tất định và chỉ rõ giải pháp thay thế khi có vi phạm. Tác giả minh họa bằng dự án dọn 24.000 ép kiểu trong kiểm thử TypeScript tăng thêm 3.000 mỗi tháng: nhóm tạo thư viện giả lập định kiểu chuẩn, đóng băng vi phạm cũ bằng tệp mốc, cấu hình quy tắc tĩnh dẫn tác nhân sang thư viện mới rồi quét sạch nợ cũ trong một tuần.

## [FreshBooks Incident](https://status.freshbooks.com/incidents/dt5v35rvyq3f)

Trang trạng thái của FreshBooks ghi lại toàn bộ diễn biến sự cố gián đoạn dịch vụ nghiêm trọng kéo dài nhiều ngày vào giữa tháng 12 năm 2026, ngay thời điểm cao điểm cuối năm của các doanh nghiệp nhỏ. Ban đầu sự cố được thông báo là bảo trì khẩn cấp, khiến hàng loạt dịch vụ cốt lõi bị ngừng hoạt động bao gồm nền tảng FreshBooks, nhập chi phí tự động, thanh toán FreshBooks Payments, ứng dụng di động trên Android và iOS, công cụ tạo hóa đơn miễn phí, bảng lương, hệ thống thanh toán nâng cấp và trang hỗ trợ khách hàng. Việc mất quyền truy cập đột ngột khiến nhiều chủ doanh nghiệp không thể phát hành hóa đơn, thu tiền hay theo dõi dòng tiền trong giai đoạn quan trọng.

Sau các cập nhật điều tra ban đầu, FreshBooks xác nhận rằng vào ngày 17 tháng 12 năm 2026 họ đã phát hiện một mối đe dọa bảo mật nhằm vào hệ thống của mình. Công ty quyết định chủ động cô lập toàn bộ hệ thống như một biện pháp phòng ngừa an toàn, dẫn đến dịch vụ hoàn toàn không khả dụng trong suốt ngày 18 và 19 tháng 12 trong lúc đội ngũ kỹ thuật làm việc liên tục để kiểm tra từng bước khôi phục. Đến cuối tuần, FreshBooks đưa các dịch vụ cốt lõi hoạt động trở lại bình thường, cung cấp trang câu hỏi thường gặp cho khách hàng và khẳng định rằng theo kết quả xác minh đến thời điểm thông báo, chưa có dấu hiệu nào cho thấy dữ liệu tài khoản người dùng bị ảnh hưởng, dù cuộc điều tra vẫn đang tiếp diễn.

## [Google's Workspace MCP now lets AI agents kick people out of Chat spaces](https://maccus.fr/en/workspace-mcp-chat-tasks/)

Marc Winer đưa tin Google vừa cập nhật máy chủ Workspace MCP ngày 18 tháng 12 năm 2026, cho phép tác nhân AI bên thứ ba như Claude Desktop hay Google Antigravity thực hiện nhiều thao tác ghi trên Google Chat và Google Tasks thay mặt người dùng. Năm công cụ mới trên Google Chat gồm tạo cuộc trò chuyện, thêm hoặc xóa thành viên, đổi vai trò và thả biểu tượng cảm xúc; kèm ba công cụ cho Google Tasks gồm tạo, đổi tên danh sách và di chuyển công việc. Mọi thao tác mới cũng có trên Workspace CLI kèm nhãn phân biệt lệnh đọc và ghi. Các máy chủ MCP này miễn phí tới 5.000 yêu cầu mỗi ngày ở gói tiêu chuẩn, còn gói mở rộng bắt đầu tính phí từ tháng 4 năm 2027.

Vì tác nhân nay có thể thay đổi thành viên trong không gian trò chuyện nội bộ, Google thêm hai trang quản lý trong Workspace Studio để người dùng xem lịch sử phê duyệt và thu hồi sớm quyền luôn cho phép vốn tự hết hạn sau 90 ngày. Mặc định, lệnh ghi trên Chat chỉ chạy qua điểm cuối `/mcp/v1` có hộp thoại xác nhận tương tác, và quản trị viên có thể tắt lưu quyền để buộc hỏi mỗi lần gọi. Bài viết lưu ý: ngắt kết nối ứng dụng trong tài khoản Google không xóa quyền đã lưu trong Studio, ngược lại xóa quyền trong Studio không thu hồi mã OAuth 2.0, và hộp thoại xác nhận chỉ an toàn khi ứng dụng chạy tác nhân đáng tin cậy.

## [Meta launches Muse Network, letting users' personal AI agents work together](https://www.engadget.com/2353546/meta-launches-muse-network-letting-users-personal-ai-agents-work-together/)

Engadget đưa tin Meta vừa ra mắt Muse Network, tính năng mới cho phép các tác nhân AI cá nhân Muse của những người dùng tin tưởng nhau có thể trực tiếp giao tiếp và phối hợp công việc thay mặt chủ nhân. Thay vì con người phải tự nhắn tin qua lại để sắp xếp lịch trình, các tác nhân Muse có thể thay mặt các thành viên trong gia đình, nhóm bạn hoặc đội nhóm công việc xử lý các tác vụ hành chính như đối chiếu thời gian biểu, thay đổi kế hoạch đưa đón con hay điều chỉnh lịch trình di chuyển. Khi được cấp quyền, các tác nhân này cũng có thể truy cập vào không gian dữ liệu do người quen chia sẻ để trao đổi thêm thông tin cần thiết.

Động thái này tiếp nối chuỗi cập nhật dày đặc của Meta cho hệ sinh thái Muse vào cuối năm, sau khi đưa Muse lên kính thông minh và dùng sở thích người dùng để cá nhân hóa quảng cáo. Tuy nhiên, việc để hai tác nhân AI tự trao đổi dữ liệu với nhau lập tức làm dấy lên lo ngại mới về quyền riêng tư và an toàn thông tin. Trước đó vào tháng 10, Meta từng phải tạm tắt tính năng chia sẻ đoạn hội thoại Muse sau khi các nhà nghiên cứu phát hiện lỗ hổng làm lộ thông tin cá nhân của người dùng. Meta cho biết họ đã công bố bài viết kỹ thuật giải thích các lớp kiểm soát và bảo vệ mới bên dưới hệ thống; hiện Muse Network đã có mặt trên ứng dụng Muse và sẽ sớm triển khai lên WhatsApp dù chưa có mốc thời gian cụ thể.

## [Security Saves SaaS?](https://tomtunguz.com/security-saves-saas)

Tomasz Tunguz phân tích tác động kinh tế của chi phí bảo mật thời AI, khởi nguồn từ đề xuất của Satya Nadella rằng các phòng thí nghiệm AI nên cung cấp mô hình phòng thủ an ninh mạng theo giá vốn tính toán không lợi nhuận nếu phát hành mô hình đủ mạnh để tìm lỗ hổng mới. Chi phí bảo mật AI đang tăng vọt: một tổ chức tài chính trong khảo sát của Goldman Sachs tăng ngân sách bảo mật AI gấp 10 lần sau một năm, chiếm 50% tổng chi tiêu AI chủ yếu cho phí token. Trên thị trường năm 2026, nhóm bảo mật tăng thêm 467 tỷ USD giá trị còn phần mềm ứng dụng giảm 392 tỷ USD. Yêu cầu bảo hiểm mạng tại Mỹ tăng mạnh, và vụ tấn công nghi có yếu tố AI tại Principal Financial Group khiến hệ thống phục vụ 84 triệu khách hàng ngừng hoạt động 12 ngày.

Theo tác giả, áp lực chi phí phòng thủ này có thể cứu sống phần mềm SaaS đóng gói vào năm 2027. Dù giá tính toán rẻ giúp Microsoft và các công ty khởi nghiệp bảo mật hưởng lợi ngắn hạn, bài toán lớn hơn nằm ở phía doanh nghiệp: tự bảo vệ hàng loạt ứng dụng nội bộ tùy chỉnh quá đắt đỏ với phần lớn công ty vừa và nhỏ. Chỉ những tập đoàn lớn nhất mới đủ ngân sách tự duy trì đội ngũ bảo mật cho phần mềm nội bộ, còn đa số doanh nghiệp sẽ quay lại chọn AI SaaS đóng gói vì nhà cung cấp chỉ cần bảo mật một kho mã nguồn rồi chia đều chi phí cho hàng chục nghìn khách hàng.

### Bonus

**Images:**
![Top AI Lab Model Families](https://substackcdn.com/image/fetch/$s_!9V7f!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F23d067f7-c459-4425-9604-94c19b699991_1198x1536.jpeg)
![How Do Companies Ship Agents to Production?](https://substackcdn.com/image/fetch/$s_!TPIm!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa212f67b-6f4c-48de-b63f-5b43a751df94_1270x1536.jpeg)

---

-- *Tạo bởi Antigravity (Gemini 4 Neon) vào 25/12/2026* --
