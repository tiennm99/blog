---
title: "Newsletter #140"
date: 2026-12-08
tags: ["AI-Assisted", "AI", "Software Architecture", "Go", "PostgreSQL", "Performance", "Data Engineering"]
categories: ["Newsletter"]
---

*Mời bạn thưởng thức Newsletter #140.*

## [Building Gin: Simple Over Easy](https://manualmeida.dev/articles/gin-simple-over-easy/)

Năm 2014, Manuel Martínez-Almeida xây dựng mạng xã hội Fyve bằng Go và tạo ra Gin cho phần máy chủ. Dù Fyve không thành công, Gin vẫn phát triển suốt hơn mười hai năm. Khi ấy, Martini rất phổ biến nhờ ví dụ ban đầu ngắn gọn, nhưng lại dùng reflection để tiêm phụ thuộc trên mỗi yêu cầu, khiến luồng xử lý bị ẩn đi và khó lần dấu khi xảy ra lỗi. Lấy cảm hứng từ bài nói chuyện *Simplicity is Complicated* của Rob Pike, tác giả ưu tiên sự đơn giản thay vì chỉ dễ dùng lúc đầu: giữ luồng xử lý tường minh, không dùng reflection, đồng thời gom các thao tác lặp lại từ `net/http` như đọc tham số, xác thực và trả phản hồi vào một đối tượng `*gin.Context` duy nhất. Hai năm sau, khi Go bổ sung `context.Context`, `gin.Context` đáp ứng luôn giao diện này để chương trình cũ vẫn biên dịch bình thường.

Ở tầng định tuyến, thay vì duyệt danh sách biểu thức chính quy, Gin thu gọn cú pháp để dùng cây radix tương tự `httprouter`. Nhờ vậy, chi phí tra cứu chỉ phụ thuộc vào độ dài đường dẫn thay vì số tuyến đường; kết hợp cấp phát sẵn vùng nhớ cho tham số và dùng `sync.Pool` tái sử dụng `Context`, hệ thống giảm gánh nặng cho bộ thu gom rác và giữ độ trễ ổn định. Ngoài ra, cam kết không phá vỡ tương thích ngược cho API công khai giúp nhiều mã nguồn viết từ ngày đầu vẫn chạy tốt sau hơn một thập kỷ. Hiện Gin có khoảng 88 nghìn sao GitHub, hơn 290 nghìn dự án phụ thuộc và đã được bàn giao cho cộng đồng người bảo trì tiếp tục phát triển.

## [Postgres Is Enough](https://postgresisenough.dev/)

**Postgres Is Enough** là danh mục tổng hợp các tiện ích mở rộng và công cụ cho PostgreSQL, xoay quanh triết lý đơn giản hóa hạ tầng dữ liệu. Thay vì vội vàng thêm hàng loạt hệ thống chuyên biệt ngay từ đầu — như Redis cho bộ nhớ đệm, Elasticsearch cho tìm kiếm toàn văn, MongoDB cho tài liệu hay Kafka cho sự kiện — trang web lập luận rằng phần lớn đội ngũ đang tối ưu hóa sớm. Mỗi cơ sở dữ liệu bổ sung đều kéo theo gánh nặng vận hành riêng: triển khai, sao lưu, giám sát, vá bảo mật, nâng cấp phiên bản và xử lý sự cố khi các thành phần mất kết nối. Với đa số dự án khởi nghiệp hiếm khi chạm ngưỡng quy mô cực lớn, việc gom về một hệ thống PostgreSQL duy nhất giúp giảm mạnh chi phí bảo trì và giữ tập trung vào bài toán sản phẩm.

Trang web đối chiếu trực tiếp những nhu cầu phổ biến với giải pháp có sẵn trong PostgreSQL: bảng `UNLOGGED` và khung nhìn vật hóa thay cho bộ nhớ đệm; `SKIP LOCKED`, `pgmq` hay `pgflow` cho hàng đợi tác vụ; `tsvector`, `pg_trgm` và ParadeDB cho tìm kiếm toàn văn; `JSONB` cho tài liệu; `pgvector` cho tìm kiếm vector AI; TimescaleDB cho chuỗi thời gian; `pg_analytics` cùng DuckDB cho phân tích; Apache AGE cho đồ thị và PostGIS cho dữ liệu không gian. Dù vậy, tác giả nhấn mạnh đây không phải quan điểm cực đoan: hãy chỉ thêm hạ tầng chuyên biệt sau khi đẩy PostgreSQL tới giới hạn, chứng minh được điểm chưa đáp ứng và chấp nhận chi phí vận hành lâu dài.

## [RDEL #150: How is AI adoption affecting team motivation?](https://rdel.substack.com/p/rdel-150-how-is-ai-adoption-affecting)

Phần lớn lãnh đạo kỹ thuật đo lường việc áp dụng AI bằng năng suất, nhưng lại ít chú ý đến tác động lên động lực — yếu tố quyết định tốc độ, chất lượng và khả năng giữ chân nhân sự. AI không chỉ giúp làm nhanh hơn mà còn thay đổi bản chất nghề lập trình: trọng tâm dịch chuyển từ tự thiết kế, xây dựng giải pháp sang rà soát và sửa mã nguồn do mô hình tạo ra. Theo báo cáo năm 2026 của LeadDev khảo sát 600 lãnh đạo kỹ thuật toàn cầu, 41% cho biết đội ngũ kém động lực hơn một năm trước (giảm nhẹ so với 44% năm 2025). Nguyên nhân phổ biến nhất là công việc sáng tạo bị thay thế bằng việc kiểm duyệt và "trông chừng" mã nguồn AI. Áp lực còn thể hiện rõ ở cấp cao khi tỷ lệ CTO cảm thấy kiệt quệ tinh thần ít nhất mỗi tuần một lần tăng vọt từ 24% lên 54% chỉ trong một năm.

Bài viết cho rằng gốc rễ không nằm ở công cụ AI mà ở khoảng trống định hướng khi lập trình viên mất đi phần việc giàu ý nghĩa nhưng chưa rõ giá trị mới. Tác giả đề xuất ba cách xử lý: chủ động dành thời lượng cho thiết kế và thử nghiệm thay vì để việc rà soát lấp kín cả tuần; tránh gắn áp dụng AI với nỗi sợ như bảng xếp hạng token hay đe dọa sa thải mà nên đo kết quả chung; và định vị rõ kỹ năng điều phối, thẩm định đầu ra AI như một lộ trình phát triển nghề nghiệp thực thụ.

## [Software Design in the Agentic Age: Place Your Bets](https://verraes.net/2026/07/software-design-in-the-agentic-age/)

Từ hội thảo *Future of Software Engineering* do Thoughtworks và Martin Fowler tổ chức cùng khoảng 60 chuyên gia, Mathias Verraes tổng kết vai trò mới của thiết kế phần mềm trong kỷ nguyên phát triển bằng tác tử AI. Ở tầng chất lượng mã nguồn, dù có ý kiến cho rằng AI giúp giảm chi phí thay đổi nên không còn cần cấu trúc gọn gàng, nhiều kỹ sư lập luận ngược lại: mô hình ngôn ngữ lớn vẫn cần sự rõ ràng, giới hạn ngữ cảnh khiến mã nguồn rối rắm tốn thêm token, AI dễ bắt chước thói quen xấu sẵn có, và con người vẫn phải đứng ra gỡ lỗi những sự cố phức tạp nhất. Cách làm hiệu quả là tự động hóa kiểm soát chất lượng bằng các công cụ phân tích tĩnh song song với quy trình sinh mã.

Ở tầng thiết kế cao hơn, trọng tâm đang dịch chuyển từ mã nguồn sang mô hình miền nghiệp vụ, ngôn ngữ chung và đặc tả — thậm chí có luồng quan điểm coi đặc tả thực thi được mới là nguồn chân lý duy nhất. Tuy nhiên, Verraes chưa tin vào việc xóa mã nguồn để sinh lại tùy ý vì chi phí kiểm chứng chức năng, bảo mật và hiệu năng rất lớn; ngay cả các dây chuyền tự động hoàn toàn cũng đòi hỏi nền tảng kỹ thuật và văn hóa kiểm thử vững chắc. Cuối cùng, ông đặt cược vào hệ thống có độ phủ kiểm thử cao, ranh giới rõ ràng và chất lượng mã tốt để phòng ngừa rủi ro chi phí hay quy định siết chặt AI, đảm bảo đội ngũ luôn có thể quay về phát triển thủ công khi cần.

## [Cost Attribution in Discord’s API](https://discord.com/blog/cost-attribution-in-discords-api)

API của Discord chạy trên một kho mã nguồn Python thống nhất với hơn 1.700 điểm cuối và khoảng 700 tác vụ nền, triển khai lên hàng trăm Kubernetes deployment. Dù hóa đơn chi tiết trên GKE hay EKS cho phép tách chi phí theo từng deployment, nhóm vẫn cần biết chính xác từng tính năng hay điểm cuối tốn bao nhiêu chi phí mà không phải chia nhỏ lại kiến trúc triển khai. Chia đều theo số lượng yêu cầu không chính xác vì mức tiêu thụ tài nguyên chênh lệch lớn, còn đo theo độ trễ lại bị nhiễu bởi thời gian chờ dịch vụ phía sau và mô hình đồng thời gevent — nơi một tác vụ nặng CPU có thể làm chậm các yêu cầu khác chạy chung tiến trình.

Discord giải quyết bài toán bằng cách mở rộng bộ lấy mẫu hiệu năng trong ứng dụng Python. Mọi điểm cuối và tác vụ nền được khai báo kèm thông tin tính năng, nhóm tính năng và mức ưu tiên, rồi lưu vào `ContextVar` khi xử lý yêu cầu. Bộ lấy mẫu dùng bộ đếm thời gian CPU (`ITIMER_VIRTUAL`) chạy ở tần suất 10Hz để ghi nhận ngăn xếp đang thực thi thực sự trên CPU, đọc `ContextVar` để gắn nhãn tính năng và điểm cuối rồi gửi lên Pyroscope mỗi 5 giây. Hằng giờ, hệ thống truy vấn Pyroscope để tính tỷ lệ phần trăm CPU mỗi tính năng chiếm trong từng deployment, ghép với hóa đơn đám mây trong kho dữ liệu và đẩy lên DataDog, giúp các nhóm ước lượng chi phí khi mở rộng tính năng mới và tối ưu sớm hơn.

## [Obfuscated, self-evaluating bash script by CDN Akamai being supplied to consumers via retail stores](https://tris.sherliker.net/blog/obfuscated-self-evaluating-bash-script-by-cdn-akamai-being-supplied-to-consumers-via-retail-stores/)

Nghe tiêu đề bài viết có vẻ giống một sự cố bảo mật, nhưng thực chất đây là "quả trứng phục sinh" thú vị trên chiếc áo thun Uniqlo do Akamai thiết kế trong chiến dịch *Peace for All*. Mặt trước chiếc áo màu be gợi nhớ vỏ máy tính đời đầu in hình trái tim trong cặp ngoặc nhọn, còn mặt sau là khối ký tự dày đặc mở đầu bằng dòng shebang `#!/bin/bash` cùng chuỗi Base64 được nạp thẳng vào `eval` qua lệnh `base64 --decode`. Quá tò mò khi thấy kiểu viết "giống hệt cách phát tán mã độc" lại được bán ngoài cửa hàng, tác giả Tris Sherliker đã mua áo về và quyết định giải mã toàn bộ đoạn kịch bản.

Thử thách lớn nhất là Base64 không có cơ chế tự sửa lỗi, nên chỉ cần nhận diện sai một ký tự là thất bại. Khác với một mẫu áo khác cùng bộ sưu tập bị cắt cụt mã nguồn không thể chạy, đoạn chuỗi trên áo này còn nguyên vẹn cả dấu đệm kết thúc. Tác giả phải kết hợp ba công cụ nhận diện ký tự — khoanh tròn tìm kiếm trên Android, Tesseract và Claude — rồi đối chiếu từng sai khác để chép lại chính xác tuyệt đối. Kết quả giải mã là một kịch bản Bash được chú thích bằng cả tiếng Anh lẫn tiếng Nhật, dùng `tput` và `bc` để tạo hiệu ứng sóng hình sin 256 màu hiển thị dòng chữ `♥PEACE♥FOR♥ALL♥` liên tục trên cửa sổ dòng lệnh. Tác giả cũng chia sẻ chi tiết thú vị về phông chữ Roboto Mono trên áo cùng thông điệp tri ân Linux của Akamai.

## [Why AI hasn’t replaced software engineers, and won’t](https://www.normaltech.ai/p/why-ai-hasnt-replaced-software-engineers)

Dựa trên dữ liệu thị trường lao động và nghiên cứu kỹ nghệ phần mềm, bài viết phản bác kịch bản AI sẽ gây ra làn sóng sa thải hàng loạt kỹ sư phần mềm. Nhiều đợt cắt giảm gắn mác AI thực chất là "tẩy trắng bằng AI" để che áp lực tài chính: 59% nhà tuyển dụng Mỹ thừa nhận nhấn mạnh yếu tố AI để làm hài lòng cổ đông, còn hồ sơ sa thải bắt buộc tại New York chỉ ghi nhận khoảng 0,2% lao động bị ảnh hưởng trực tiếp bởi AI. Dù lượng mã nguồn AI sinh ra tăng mạnh, việc làm ngành phần mềm vẫn tăng trưởng — chỉ chậm hơn khoảng 3 điểm phần trăm mỗi năm so với kịch bản không có AI.

Lý do cốt lõi nằm ở mô hình "bánh kẹp quyết định – thực thi – bàn giao": viết mã chưa bao giờ là nút thắt lớn nhất. Tác tử AI nén mạnh lớp thực thi ở giữa — nghiên cứu trên 100.000 lập trình viên GitHub cho thấy số dòng mã tăng gấp 8 lần nhưng số bản phát hành chỉ tăng 30% — trong khi hai đầu vẫn thuộc về con người là xác định yêu cầu, kiểm chứng, chịu trách nhiệm bàn giao và hiểu sâu hệ thống. Bài viết phân biệt rõ "vibe coding" thiếu giám sát (gây lỗ hổng bảo mật cao gấp 9 lần theo dữ liệu SWE-chat) với "kỹ nghệ tác tử" có kiểm soát nơi kỹ sư như người lái cần cẩu, đồng thời dự báo khi chi phí làm phần mềm giảm, nhu cầu kỹ sư thích nghi tốt vẫn sẽ tăng.

## [On Data Quality](https://pivotal.substack.com/p/on-data-quality-1-basics)

Trong phần đầu loạt bài về chất lượng dữ liệu, Abraham Thomas khẳng định dữ liệu không có "chất lượng bẩm sinh"; chất lượng chỉ tồn tại gắn liền với mục đích sử dụng và giá trị nó mang lại. Các chuẩn như ISO 8000 hay ISO 25012 thường quá chung chung hoặc chỉ liệt kê thuộc tính thiếu ngữ cảnh. Thay vào đó, tác giả đề xuất "chiếc thang chất lượng" gồm bốn tầng phụ thuộc nhau: chất lượng từng bản ghi (chính xác, mới, nhất quán), chất lượng tập dữ liệu (độ phủ, loại trùng lặp, tính đại diện, ổn định), độ phù hợp với mục đích (đủ thông tin, sẵn sàng vận hành, kịp thời), và giá trị kinh doanh thực tế.

Trên chiếc thang này, tầng dưới làm nền cho tầng trên, còn tầng trên định hướng ý nghĩa cho tầng dưới; nhiều tranh cãi trong công ty thực chất xuất phát từ việc kỹ sư dữ liệu và lãnh đạo đang nhìn ở hai bậc khác nhau. Chẳng hạn, số liệu doanh thu chuẩn xác cho kiểm toán có thể lại quá chậm để lãnh đạo ra quyết định trong tháng, hoặc quá chi tiết khiến bộ phận khác không dùng được. Cách tiếp cận này giúp tránh hai sai lầm phổ biến: sa đà hoàn thiện các chỉ số kỹ thuật dễ đo mà không tạo ra giá trị kinh doanh, hoặc bỏ qua nền tảng dữ liệu sạch để chạy thẳng tới mục tiêu kết quả. Cách rút ngắn duy nhất là dựa vào nguồn dữ liệu uy tín đã được kiểm chứng, song giá trị cuối cùng vẫn phụ thuộc vào cách tổ chức hành động từ dữ liệu đó.

## [Five studies that are changing how I think about AI in software engineering](https://newsletter.getdx.com/p/five-studies-that-are-changing-how)

Bài viết tổng hợp năm nghiên cứu độc lập cùng chỉ ra một kết luận chung: chúng ta đang tạo mã nguồn nhanh hơn tốc độ xây dựng hệ thống để hiểu, kiểm chứng và phát hành an toàn. Theo dõi 16.223 lập trình viên trong 43 tuần cho thấy tuần dùng GitHub Copilot nhiều nhất giúp hoàn thành thêm khoảng 40% PR mỗi giờ viết mã, rõ nhất ở các PR lớn. Tuy nhiên, phân tích trên hơn 100.000 lập trình viên GitHub của Demirer chỉ ra mức tăng vọt ở khâu viết mã (tới +180% commit với tác tử tự động) giảm mạnh khi tới bản phát hành, chỉ còn +30%, cho thấy AI và con người vẫn bổ trợ nhau.

Về trải nghiệm thực tế, nghiên cứu sáu tháng của Vella phát hiện "nghịch lý năng suất – trải nghiệm": dù 84% kỹ sư thấy năng suất tăng, tỷ lệ trải nghiệm làm việc suy giảm gần như tăng gấp đôi (từ 14% lên 27%), nhất là độ tập trung và tải nhận thức. Khảo sát 860 kỹ sư Microsoft của Choudhuri cho thấy nút thắt đang dồn sang duyệt PR, gỡ lỗi và tài liệu; họ muốn AI hỗ trợ kiểm chứng nhưng giữ "ủy quyền có giới hạn" để con người nắm kiến trúc và quyết định cốt lõi. Cuối cùng, Margaret-Anne Storey cảnh báo AI giảm nợ kỹ thuật nhưng làm tăng "nợ nhận thức" và "nợ ý định", đòi hỏi đội ngũ coi sự thấu hiểu chung là sản phẩm bàn giao chính thức khi nút thắt đã chuyển xuống hạ nguồn mà công cụ, chỉ số và cách tổ chức nhóm chưa kịp thích ứng.

## [A software architecture reading list](https://www.bcs.org/articles-opinion-and-research/a-software-architecture-reading-list)

Nhìn lại 25 năm làm kiến trúc sư phần mềm cùng luận án trích dẫn 113 bài báo học thuật, Tiến sĩ Andrew Leigh chọn lọc danh sách tài liệu đọc xoay quanh bốn bài học thực tiễn. Thứ nhất, công cụ chỉ được đón nhận khi hợp thực tế: khảo sát về UML cho thấy 70% lập trình viên không dùng nó, số còn lại chỉ chọn lọc vài biểu đồ để giao tiếp, lý giải vì sao mô hình C4 bốn tầng của Simon Brown dễ áp dụng hơn. Thứ hai, các "mùi kiến trúc" như giao diện thiếu ổn định hay phụ thuộc vòng là vấn đề có thật: nghiên cứu trên 10 dự án Java lớn cho thấy chúng làm tăng tỷ lệ lỗi, còn nợ kỹ thuật có thể ngốn gần 25% thời gian làm việc — nên cần chủ động tái cấu trúc và quản lý theo hướng dẫn trong sách *Sustainable Software Architecture*.

Thứ ba, mọi kiến trúc đều có sự đánh đổi bất chấp làn sóng cường điệu — phân tích 51 bài viết về microservices ghi nhận 29 nhược điểm bên cạnh 34 lợi ích, minh họa rõ qua việc Istio quay từ microservices về nguyên khối. Thứ tư, qua năm thời kỳ phát triển hệ thống phần mềm, trách nhiệm kiến trúc cần được chia sẻ trong cả nhóm vì đây luôn là cuộc chơi kết hợp giữa con người và công nghệ. Cuối bài, tác giả gợi ý thêm bốn nghiên cứu sau năm 2021 về kiến trúc phần mềm cho AI, tiêu thụ năng lượng, công nghệ bền vững và hệ thống hóa các chiến thuật kiến trúc.

### Bonus

**Images:**
![How Docker Works Under the Hood](https://substackcdn.com/image/fetch/$s_!7Ide!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fea8d5fa1-18fc-4c6f-9fea-f6bf68792757_2484x3034.png)
![git merge vs git rebase](https://substackcdn.com/image/fetch/$s_!M8Hg!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F9e009a74-0c8d-4a53-8ae8-0ac4bd22cf48_1280x1547.png)
![Pagination Strategies for Large Systems](https://substackcdn.com/image/fetch/$s_!7icl!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F60813ae1-b030-4f14-8a11-523848707008_2484x3002.png)

---

*Bài viết đã được tạo bởi Antigravity với Gemini 4 Neon vào ngày 09/12/2026.*
