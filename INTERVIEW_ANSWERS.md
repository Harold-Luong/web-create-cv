# Câu trả lời mẫu và cách trình bày khi phỏng vấn

Đi cùng INTERVIEW_PREP.md, tài liệu này trả lời các nhóm kiến thức và bài tập trong 16 mục ôn tập. Câu trả lời dùng ngôi “em” để tập nói; ví dụ thiết kế mới là bài luyện, không phải thành tích đã có. Chỉ dùng những chi tiết kinh nghiệm đúng với bản thân. Đối chiếu tài liệu ngày 12/09/2026 và phiên bản framework thực tế của dự án.

## 1. Cách trả lời câu hỏi kỹ thuật

### Nên trình bày một câu trả lời theo cấu trúc nào?

**Mẫu:** “Khái niệm này giải quyết [vấn đề]. Nó hoạt động bằng [cơ chế]. Trong trường hợp [ví dụ], em chọn nó vì [lý do]. Đánh đổi là [giới hạn], nên em kiểm tra bằng [test/log/đo đạc].”

**Cách nói:** dành 15 giây cho câu trả lời trực tiếp, 30–45 giây cho cơ chế và ví dụ, rồi dừng để người phỏng vấn hỏi sâu. Với câu hỏi chỉ cần định nghĩa, không kéo thành bài thuyết trình.

**Tự kiểm tra:** câu trả lời có giải thích “vì sao” hay chỉ liệt kê tên công nghệ?

### Khi chưa biết hoặc chưa từng làm thì trả lời ra sao?

**Mẫu:** “Em chưa trực tiếp vận hành phần này. Theo hiểu biết của em, nó giải quyết [vấn đề]. Nếu cần triển khai, em sẽ làm rõ [yêu cầu], đọc tài liệu đúng phiên bản và thử [thí nghiệm nhỏ]. Phần em đã làm gần nhất có liên quan là [ví dụ thật].”

Nếu không nhớ giới hạn cụ thể: “Em không nhớ chính xác con số nên sẽ kiểm tra tài liệu; quyết định thiết kế còn phụ thuộc vào timeout và kích thước tải thực tế.” Không đoán thông số thành sự thật.

### Làm sao chọn độ sâu và ưu tiên ôn theo JD?

**Mẫu:** “Em có nền tảng Java/Spring và gần đây dùng Node.js/Vue. Với vị trí thiên backend Java, em sẽ đi sâu transaction, SQL và kiểm thử; phần cloud em trình bày theo luồng đã tham gia.”

Trước buổi phỏng vấn, đánh dấu từng yêu cầu JD là đã làm, đã luyện hoặc mới tìm hiểu. Ôn dự án mới và nhóm P0 trước, rồi lấp các phần còn yếu. Khi được hỏi rộng, xác nhận người hỏi muốn cơ chế, ví dụ code hay thiết kế tổng thể.

## 2. Giới thiệu bản thân và dự án

### Giới thiệu bản thân bằng tiếng Việt thế nào?

**Mẫu:** “Em là Full-Stack Developer, có kinh nghiệm với Java/Spring Boot, REST API và gần đây là Node.js. Tại EVERISE VIETNAM, em tham gia nền tảng marketing của Fast Retailing/UNIQLO, phát triển API, refactor và viết test. Hiện em làm Ads Video Analysis trên AWS/GCP, tập trung vào API prediction job, đồng bộ kết quả, giao diện Vue 3 và kiểm thử. Em muốn phát triển ở vị trí backend/full-stack, nơi em có thể đóng góp vào chất lượng code và thiết kế luồng xử lý.”

**Cách nói:** 60–90 giây, không đọc toàn bộ Technical Skills. Kết thúc bằng điểm nối với yêu cầu vị trí ứng tuyển.

### Giới thiệu bản thân bằng tiếng Anh thế nào?

**Mẫu:** “I'm a full-stack developer with experience in Java, Spring Boot, and REST APIs, and more recently Node.js and Vue 3. At EVERISE Vietnam, I contributed to the Fast Retailing marketing platform through API development, refactoring, and automated testing. I'm currently working on an AWS/GCP video ad analysis platform, focusing on prediction-job APIs, result synchronization, frontend workflows, and tests. I'm looking for a role where I can contribute to backend quality and reliable application workflows.”

**Cách luyện:** nói chậm, chia thành bốn ý. Dùng từ mình giải thích được thay vì cố dùng từ học thuật.

### Tóm tắt UNIQLO, FUJINET và các kỳ thực tập ra sao?

**Mẫu UNIQLO:** “Nền tảng giúp đội marketing quản lý chiến dịch. Em làm REST API với Java/Spring Boot, MyBatis/PostgreSQL, refactor và unit test; đồng thời phối hợp làm rõ yêu cầu với stakeholder và khách hàng Nhật.”

**Mẫu FUJINET:** “Em tham gia hệ thống cấp phép trên nền Intra-mart, xử lý business logic, SQL và trigger theo yêu cầu.”

**Mẫu thực tập:** “Ở DHSOFT, em làm giao diện React và tích hợp API; ở FPT, em làm chức năng CRUD đặt vé và hỗ trợ kiểm thử.”

Sau mỗi đoạn, chuẩn bị một chức năng thật để giải thích sâu. Thời gian dự án, khoảng trống và kỳ thực tập trùng nhau phải được trả lời theo lịch sử thực tế, không có câu trả lời dựng sẵn.

## 3. Ads Video Analysis — câu hỏi dự án gần nhất

### Dự án làm gì và phần em trực tiếp phụ trách là gì?

**Mẫu:** “Hệ thống cho phép upload nhiều video quảng cáo và so sánh điểm dự đoán View Rate, Click, Brand Lift. AWS quản lý báo cáo và giao diện; GCP quản lý các job chấm điểm. Em phát triển API tạo/tra cứu job, signed upload URL, checker đồng bộ GCS về Firestore, thư viện job-lib, luồng Vue 3 và kiểm thử. Inference model do thành phần riêng thực hiện.”

**Nói sâu:** chọn một API hoặc checker mình làm, đi từ input đến output và một nhánh lỗi. Không nhận toàn bộ kiến trúc hoặc thuật toán ML là đóng góp cá nhân.

### Dữ liệu đi từ upload đến hiển thị điểm thế nào?

**Mẫu:** “Web tạo report trên AWS, nhận URL và upload video lên S3. AWS dispatcher lấy video, tạo job GCP, chuyển file sang GCS rồi lưu job ID. GCP dispatcher gọi inference job. Inference ghi kết quả vào GCS; checker cập nhật Firestore. AWS checker lấy kết quả về DynamoDB, web đọc report để hiển thị.”

AWS report ID khác GCP job ID. Report cha Complete chỉ nghĩa các video đã kết thúc, vẫn có thể có video Error. Khi debug phải xem từng subreport.

### Vì sao async, polling và hai cloud? Có nên đổi sang queue?

**Mẫu:** “Inference có thể kéo dài nên API trả job ID để tra cứu, thay vì giữ kết nối chờ xong. Polling đơn giản nhưng có độ trễ theo lịch và truy vấn lặp. Queue hoặc callback có thể giảm độ trễ, đổi lại phải xử lý giao nhận lặp, retry và xác thực callback.”

Việc chia AWS/GCP là kiến trúc đang có theo GUIDE. Nếu không quyết định ban đầu, nói rõ điều đó. Khi đánh giá, cân nhắc tích hợp thành phần sẵn có, chi phí truyền video và khả năng truy vết hai phía. Queue là phương án thảo luận, không phải tính năng đã có.

### Tạo job thành công nhưng upload lỗi hoặc URL hết hạn thì sao?

**Mẫu:** “Job có thể ở Pending vì dispatcher chưa thấy file. Em sẽ phân biệt lỗi tạo job và lỗi upload, cho giao diện biết file nào cần làm lại. Nếu cấp lại URL, backend vẫn phải kiểm tra người dùng có quyền trên job. Một cải tiến là trạng thái AwaitingUpload, kiểm tra object và thời hạn dọn job mồ côi.”

GUIDE mô tả URL GCP có hạn 15 phút. Không đổi job thành thành công chỉ vì API tạo job trả 200. Bước xác nhận upload và cơ chế dọn dẹp ở đây là đề xuất.

### Upload năm file, một file lỗi hoặc hai file trùng tên thì sao?

**Mẫu:** “Em giữ ID riêng cho mỗi file và trạng thái upload riêng, không lấy filename làm khóa duy nhất. `Promise.all` báo lỗi khi một Promise reject nhưng không hủy các upload đang chạy. Em có thể dùng kết quả theo từng file, retry file lỗi và giới hạn số upload đồng thời.”

Nếu hủy, cần cơ chế như AbortController; không chỉ bỏ qua Promise. Trình bày riêng trạng thái upload và chấm điểm. Tránh khẳng định cơ chế retry theo file đã tồn tại nếu mới là bài cải thiện. [Promise.all](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all).

### Hai worker cùng nhận job hoặc retry tạo trùng xử lý thế nào?

**Mẫu thiết kế:** “Em dùng thao tác nhận job có điều kiện, gắn owner, lease và attempt/version. Chỉ worker nhận được quyền mới dispatch. Idempotency key giúp bên nhận nhận diện tác vụ lặp. Nếu gọi inference xong nhưng chưa lưu DB, cần đối soát execution; chỉ transaction trong DB không giải quyết được toàn bộ.”

GUIDE chưa đảm bảo chống trùng hoàn chỉnh. Đừng nói hệ thống đã đạt exactly-once. Transaction Firestore có thể chạy lại callback khi xung đột; tránh gọi dịch vụ ngoài gây side effect trong callback. [Firestore transactions](https://docs.cloud.google.com/firestore/native/docs/manage-data/transactions).

### Lease hết hạn nhưng worker cũ vẫn chạy thì sao?

**Mẫu thiết kế:** “Worker mới nhận version lớn hơn. Khi ghi kết quả, hệ thống kiểm tra version/owner hiện tại để từ chối kết quả cũ. Với side effect ở hệ thống ngoài, cần bên nhận hỗ trợ fencing hoặc idempotency; khóa trong DB không tự ngăn một worker cũ tiếp tục gọi API.”

Đặt state transition hợp lệ: job đã kết thúc không bị kết quả cũ kéo về Running. Lease/heartbeat và reconciliation cần được thiết kế cùng nhau. Đây là hướng cải thiện để thảo luận.

### Model xong nhưng web vẫn Running thì debug thế nào?

**Mẫu:** “Em đi theo report ID đến job ID, kiểm tra Firestore rồi `result.json` trong GCS. Chưa có file thì xem execution/log inference; có file nhưng DB chưa cập nhật thì xem GCP checker. Firestore đã xong thì kiểm tra AWS checker và DynamoDB. Cuối cùng kiểm tra response API và state Vue.”

**Cách nói:** nêu bước và bằng chứng cần xem, không đề xuất restart toàn bộ ngay. Log cần correlation ID và nguyên nhân lỗi; không ghi credential hoặc signed URL còn hiệu lực.

### File kết quả thiếu, hỏng JSON, thiếu score hoặc score bằng 0 thì sao?

**Mẫu:** “File chưa có có thể là công việc chưa xong; JSON hỏng hoặc schema sai là lỗi dữ liệu cần log rõ. Chỉ ghi Succeeded khi status và score hợp lệ. Score 0 không đồng nghĩa thiếu dữ liệu: em kiểm tra kiểu số hữu hạn và miền giá trị theo contract.”

Checker cần quyết định rõ lỗi một job có chặn batch không. Khi DB tạm lỗi, giữ khả năng xử lý lại; khi đã Failed, không giữ score cũ như một kết quả thành công. Hợp đồng score phải thống nhất với thành phần inference.

### Vì sao tách job-lib và kiểm thử bằng emulator?

**Mẫu:** “Nhiều service dùng chung model, enum trạng thái và thao tác Firestore nên em tách job-lib để giảm lặp và giữ contract nhất quán. Đánh đổi là thay đổi thư viện ảnh hưởng nhiều service; cần test các bên sử dụng. Emulator giúp kiểm tra query/write qua SDK, còn mock phù hợp lỗi cô lập.”

Tách dữ liệu test theo lần chạy, dọn sau test. Emulator không xác nhận IAM, index và môi trường cloud hoàn toàn giống production. [Firestore Emulator](https://firebase.google.com/docs/emulator-suite/connect_firestore).

### Em triển khai cloud và làm ML đến mức nào?

**Mẫu:** “Trong phạm vi tài liệu đóng góp, em có cập nhật Dockerfile, bundle và tài liệu scheduler; em làm API và đồng bộ kết quả. Thuật toán inference là thành phần tích hợp riêng. Với hạ tầng/IAM do đồng đội phụ trách, em nói rõ phần mình phối hợp và phần mình chưa trực tiếp vận hành.”

Nếu được hỏi scale hoặc độ chính xác model, dùng số liệu thực sự có và nguồn đo. GUIDE không xác nhận toàn bộ pipeline production đã chạy thành công, nên không dùng nó để suy ra thành tích production.

## 4. Java Core — nền tảng và bài tập

### OOP, interface và abstract class khác nhau thế nào?

**Mẫu:** “Đóng gói bảo vệ trạng thái và invariant; abstraction cung cấp hợp đồng; đa hình cho phép dùng các implementation qua cùng kiểu; kế thừa tái sử dụng quan hệ is-a. Interface mô tả vai trò/hợp đồng, abstract class phù hợp khi cần chia sẻ trạng thái và hành vi nền. Em ưu tiên composition khi chỉ cần tái sử dụng chức năng.”

**Ví dụ luyện:** interface `ScoreReader` có implementation đọc GCS và implementation giả cho test. Đây là ví dụ thiết kế, không mặc định là tên class trong dự án.

### `==`, `equals`, `hashCode` và mutable key cần nhớ gì?

**Mẫu:** “Với object, `==` so sánh reference; `equals` thể hiện bằng nhau theo định nghĩa của class. Hai object equals phải cùng hash code, chiều ngược lại không bắt buộc. Field dùng tính hash nên ổn định khi object đang làm key, vì thay đổi có thể làm tra cứu đi sai bucket.”

Immutable object không đổi trạng thái sau khi tạo; nếu chứa collection mutable thì cần bản sao hoặc kiểm soát truy cập. Viết test hai key cùng ID và tình huống đổi field sau khi put để giải thích bằng hành vi.

### Chọn List, Set, Map và xử lý dữ liệu trùng thế nào?

**Mẫu:** “List giữ chuỗi phần tử và cho phép trùng; Set phù hợp uniqueness; Map ánh xạ khóa đến giá trị. Với campaign trùng ID, em cần quy tắc giữ bản đầu, bản cuối hay báo lỗi trước khi code. Nếu cần giữ thứ tự xuất hiện, em chọn cấu trúc giữ thứ tự phù hợp.”

`ArrayList` phù hợp truy cập theo index; không nên chọn LinkedList chỉ vì nghe nói thêm/xóa nhanh mà bỏ qua chi phí tìm vị trí. HashMap không tự an toàn khi nhiều thread cùng cập nhật. [HashMap](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashMap.html).

### `volatile`, `synchronized`, atomic và ConcurrentHashMap khác nhau ra sao?

**Mẫu:** “Visibility là thread thấy cập nhật, atomicity là thao tác không bị chen giữa. `volatile` không làm `count++` thành nguyên tử. Em dùng atomic operation cho bộ đếm đơn, hoặc lock khi bảo vệ invariant nhiều bước. ConcurrentHashMap hỗ trợ truy cập đồng thời nhưng chuỗi get rồi put tự ghép vẫn có thể race; dùng thao tác như compute/putIfAbsent khi phù hợp.”

Không giữ lock lâu khi gọi I/O. Giải thích invariant trước rồi chọn công cụ. [Java concurrency](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/package-summary.html).

### Generics, exception và try-with-resources giúp gì?

**Mẫu:** “Generics biểu diễn kiểu dữ liệu và bắt lỗi kiểu sớm; em tránh raw type và cast không cần thiết. Checked exception cần được khai báo/xử lý, unchecked thường thể hiện lỗi runtime hoặc hợp đồng bị vi phạm. Em bắt lỗi ở tầng có thể xử lý hoặc bổ sung ngữ cảnh, không nuốt lỗi. Try-with-resources đóng tài nguyên AutoCloseable ngay cả khi block phát sinh exception.”

Nói thêm cách dịch lỗi data access thành lỗi nghiệp vụ/API mà vẫn giữ nguyên nhân cho log. Không catch mọi exception rồi trả success.

### Stream khác vòng lặp và parallel stream khi nào phù hợp?

**Mẫu:** “`map` biến đổi, `filter` chọn phần tử, `flatMap` làm phẳng và `collect` gom kết quả. Em dùng Stream khi biểu đạt pipeline rõ hơn, không coi nó luôn nhanh hơn loop. Với state thay đổi phức tạp, vòng lặp có thể dễ debug hơn. Parallel stream cần cân nhắc kích thước dữ liệu, chi phí chia việc và thread safety; em đo trước khi chọn.”

**Bài tập campaign:** validate input; dùng Map theo ID để loại trùng theo quy tắc đã chốt; nhóm theo status; cộng budget bằng BigDecimal nếu là tiền. Test empty, null, ID trùng và budget không hợp lệ.

### Heap, stack, GC và memory leak ở mức ứng dụng là gì?

**Mẫu:** “Stack gắn với lời gọi method và dữ liệu thực thi của thread; heap chứa object được quản lý bởi GC. GC thu hồi object không còn reachable, không tự sửa việc app giữ reference không cần thiết. Khi memory tăng, em xem xu hướng heap/GC, tải, cache không giới hạn, listener hoặc collection giữ object, rồi dùng heap dump/profiler khi phù hợp.”

Không quy mọi OOM là heap; cần xem loại lỗi và native/thread memory. Nêu công cụ mình đã dùng, nếu chưa dùng thì mô tả đây là cách sẽ điều tra.

## 5. Spring Boot, MVC, MyBatis và Hibernate

### IoC/DI, constructor injection và bean scope là gì?

**Mẫu:** “Container tạo và nối các dependency thay vì class tự tìm chúng. Constructor injection làm dependency bắt buộc rõ ràng và thuận tiện truyền mock khi test. Bean singleton là một instance trong container, không có nghĩa state mutable của nó tự thread-safe. Em giữ service stateless khi phục vụ nhiều request.”

Bean thường trải qua khởi tạo, inject, callback khởi tạo và hủy theo vòng đời container. Tránh dependency vòng và constructor có quá nhiều trách nhiệm. [Spring DI](https://docs.spring.io/spring-framework/reference/core/beans/dependencies/factory-collaborators.html).

### Spring Boot auto-configuration và cấu hình môi trường hoạt động ra sao?

**Mẫu:** “Boot cung cấp cấu hình theo classpath, bean và điều kiện của ứng dụng để giảm cấu hình lặp. Em có thể khai báo cấu hình cụ thể khi mặc định không phù hợp. Profile/config tách giá trị theo môi trường, còn secret được cấp qua cơ chế phù hợp ở runtime. Khi hành vi bất ngờ, em kiểm tra cấu hình có hiệu lực và điều kiện auto-configuration.”

Không nói Boot bỏ nhu cầu hiểu Spring. Khi được hỏi phiên bản, dùng phiên bản từng làm và đối chiếu API tương ứng.

### Request đi qua Controller, Service, Mapper và DTO thế nào?

**Mẫu:** “Controller nhận HTTP và validate DTO; Service thực hiện nghiệp vụ/transaction; Mapper hoặc Repository truy cập dữ liệu; response DTO thể hiện contract API. Em không đưa SQL và business rule lặp vào nhiều controller. DTO giúp không vô tình lộ field nội bộ hoặc buộc API thay đổi theo entity.”

Ví dụ: tạo campaign → validate input → kiểm tra quy tắc → lưu campaign/channel → trả ID. Dùng xử lý exception tập trung để trả mã lỗi nhất quán, còn chi tiết kỹ thuật nằm trong log.

### `@Transactional` có những bẫy nào?

**Mẫu:** “Ở chế độ proxy mặc định, lời gọi cần đi qua proxy để advice áp dụng. Self-invocation không kích hoạt transaction mới chỉ nhờ annotation. Thông thường RuntimeException/Error gây rollback, checked exception cần xem rollback rules; app có thể cấu hình khác. Catch rồi nuốt exception có thể khiến transaction commit ngoài ý muốn.”

**Demo luyện:** lưu campaign và channel, ném lỗi giữa chừng rồi kiểm tra DB. Đổi kiểu exception và đường gọi để thấy khác biệt. [Spring transactions](https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/annotations.html).

### Propagation, isolation và HTTP call trong transaction cần hiểu gì?

**Mẫu:** “Propagation quyết định tham gia transaction đang có hay tạo transaction khác. Isolation quyết định mức quan sát giữa transaction đồng thời. Em bắt đầu từ invariant dữ liệu và transaction boundary ngắn. Gọi HTTP chậm khi giữ transaction có thể chiếm connection/lock; transaction DB cũng không rollback được side effect ở dịch vụ ngoài.”

Với cập nhật DB rồi gửi sự kiện cần tính nhất quán, có thể thảo luận outbox. Đây là lựa chọn thiết kế theo yêu cầu, không phải lúc nào cũng cần áp dụng.

### MyBatis khác JPA/Hibernate, `#{}` khác `${}` thế nào?

**Mẫu:** “MyBatis tập trung vào SQL và mapping nên em kiểm soát query rõ; JPA là chuẩn ORM, Hibernate là một implementation quản lý entity và persistence context. Chọn theo query, mô hình dữ liệu và nhu cầu dự án. Trong MyBatis, `#{}` bind tham số, `${}` chèn chuỗi; sort động phải qua allowlist thay vì chèn input tùy ý.”

`resultMap` mô tả mapping phức tạp, dynamic SQL giúp tạo điều kiện tùy input nhưng vẫn cần kiểm tra query sinh ra. [MyBatis XML](https://mybatis.org/mybatis-3/sqlmap-xml.html).

### Entity lifecycle, lazy loading và N+1 là gì?

**Mẫu:** “Entity managed được persistence context theo dõi thay đổi; detached không còn được theo dõi trong context đó. Lazy loading trì hoãn tải quan hệ. N+1 xảy ra khi lấy danh sách rồi phát sinh query riêng cho từng phần tử. Em xem SQL thực tế, cân nhắc projection, fetch join, entity graph hoặc batch fetching theo dữ liệu cần dùng.”

Không đổi tất cả sang eager; còn phải xét phân trang và số dòng nhân lên khi join. [Hibernate fetching](https://docs.hibernate.org/orm/7.1/userguide/html_single/#fetching).

## 6. SQL, PostgreSQL/MySQL, DynamoDB và Firestore

### JOIN, GROUP BY, HAVING, NULL và constraint dùng thế nào?

**Mẫu:** “JOIN kết hợp bản ghi; LEFT JOIN giữ hàng bên trái dù không có hàng khớp. WHERE lọc trước nhóm, HAVING lọc kết quả nhóm. NULL thể hiện thiếu/không biết nên dùng IS NULL, và phải phân biệt COUNT(*) với COUNT(cột). PK xác định bản ghi, FK bảo vệ quan hệ, unique constraint bảo vệ quy tắc không trùng ngay ở DB.”

Subquery/CTE tổ chức truy vấn; window function tính theo nhóm mà vẫn giữ từng hàng. Đừng biến LEFT JOIN thành INNER JOIN ngoài ý muốn bằng điều kiện WHERE trên bảng phải.

### API chậm thì chọn index và đọc EXPLAIN thế nào?

**Mẫu:** “Em lấy query cùng tham số thật, kiểm tra số lần gọi DB, lượng dữ liệu và execution plan. Index thiết kế theo filter, sort và độ chọn lọc; nhiều index tăng chi phí ghi. Với composite index, thứ tự cột quan trọng. Em đo lại sau thay đổi thay vì mặc định index luôn tốt.”

`EXPLAIN ANALYZE` chạy câu lệnh thật. Chọn môi trường phù hợp, đặc biệt câu lệnh ghi. [PostgreSQL EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html).

### Transaction, isolation, lost update và deadlock xử lý ra sao?

**Mẫu:** “Transaction gom thay đổi thành đơn vị commit/rollback. Isolation kiểm soát tương tác đồng thời, không đồng nghĩa mọi mức đều tránh mọi anomaly. Lost update xảy ra khi ghi dựa trên giá trị cũ đè cập nhật khác. Em có thể dùng update nguyên tử, version check hoặc row lock theo invariant. Deadlock cần giảm vùng khóa, thống nhất thứ tự và retry có giới hạn khi thích hợp.”

Optimistic locking hợp khi xung đột ít và có thể retry; pessimistic lock giữ quyền trong transaction nhưng làm giảm concurrency. Không suy ra cùng một tên isolation có mọi hành vi giống nhau giữa PostgreSQL và MySQL.

### Offset/cursor và trigger có những đánh đổi gì?

**Mẫu:** “Offset dễ dùng nhưng offset lớn tốn đọc và dữ liệu mới có thể làm lệch trang. Cursor dựa trên sort ổn định như created_at và id giúp lấy tiếp từ vị trí cuối, nhưng khó nhảy tùy ý đến trang bất kỳ. Trigger thực thi ở DB giúp bảo vệ/cập nhật quy tắc nhưng tạo side effect khó nhìn từ code app; cần tài liệu và test transaction.”

Ở FUJINET, chuẩn bị trigger thật: sự kiện kích hoạt, hàng nào thay đổi, điều kiện và cách tránh tác động không mong muốn.

### Trả lời năm bài SQL trong lộ trình thế nào?

**Giả định luyện:** PostgreSQL, các ID là duy nhất, dùng dữ liệu giả; giá trị status phải khớp enum thực tế.

```sql
-- 1. Bao gồm campaign chưa có report.
SELECT c.id, COUNT(r.id) AS report_count
FROM campaigns c
LEFT JOIN reports r ON r.campaign_id = c.id
GROUP BY c.id;

-- 2. Tối đa 3 video/report, cùng điểm thì dùng id làm tie-breaker.
WITH ranked AS (
  SELECT id, report_id, score,
    ROW_NUMBER() OVER (
      PARTITION BY report_id ORDER BY score DESC, id ASC
    ) AS position
  FROM video_results
  WHERE status = 'Succeeded' AND score IS NOT NULL
)
SELECT id, report_id, score FROM ranked WHERE position <= 3;

-- 3. Chưa kết thúc, tạo quá một giờ (khác thời gian thực sự chạy).
SELECT id, status, created_at FROM reports
WHERE status IN ('Open', 'Running')
  AND created_at < CURRENT_TIMESTAMP - INTERVAL '1 hour';

-- 4. Index ứng viên cho filter client_id và sort ổn định.
CREATE INDEX campaigns_client_created_idx
  ON campaigns (client_id, created_at DESC, id DESC);

-- 5. Bài optimistic locking: giả định có thêm cột version.
UPDATE campaigns SET status = $1, version = version + 1
WHERE id = $2 AND version = $3;
```

**Cách giải thích:** nếu cần giữ tất cả video đồng hạng, cân nhắc RANK/DENSE_RANK và chốt lại số hàng mong muốn. Query 5 phải kiểm tra số hàng cập nhật: 0 có thể là conflict hoặc không tồn tại. Index 4 là ứng viên phải kiểm chứng bằng plan, không phải đảm bảo tối ưu mọi dữ liệu. [PostgreSQL window functions](https://www.postgresql.org/docs/current/tutorial-window.html).

### SQL hay DynamoDB/Firestore? Query, Scan, GSI khác gì?

**Mẫu:** “Em chọn từ access pattern và invariant. SQL thuận tiện cho quan hệ, join và transaction; document/key-value phù hợp khi thiết kế truy cập rõ. DynamoDB Query dựa trên partition key và điều kiện sort key; Scan đọc rộng rồi lọc. GSI hỗ trợ access pattern khác, đổi lại thêm chi phí ghi và eventual consistency.”

Strong read có thể chọn cho bảng/LSI, không có cho GSI. Partition key phân bố kém có thể tạo hot partition. [DynamoDB consistency](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html).

### Firestore index, transaction và cập nhật subreport đồng thời thế nào?

**Mẫu:** “Em xem query filter/sort để xác định index, thay vì tải cả collection về lọc. Transaction hoặc conditional write bảo vệ quy tắc đọc rồi cập nhật. Nếu nhiều worker ghi lại cả report chứa mảng subreport từ snapshot cũ, có thể mất cập nhật; em cần update theo đơn vị dữ liệu phù hợp, version check hoặc thiết kế tách subreport.”

Chọn DB không loại bỏ nhu cầu xử lý race condition. Phần emulator cần kiểm chứng bổ sung trên môi trường thật cho các khác biệt index/quyền.

## 7. JavaScript, Node.js và Express

### Scope, closure, this, destructuring và shallow copy là gì?

**Mẫu:** “Closure giữ quyền truy cập biến ở lexical scope nơi hàm được tạo. `this` của function thường phụ thuộc cách gọi, còn arrow function dùng `this` từ scope bao ngoài. Destructuring tách giá trị, không mặc định clone sâu. Spread object chỉ copy nông nên object con có thể vẫn dùng chung reference.”

Ví dụ: copy report bằng spread rồi sửa nested subReports có thể ảnh hưởng bản gốc. Em chọn cập nhật immutable đúng tầng hoặc clone phù hợp kiểu dữ liệu, không dùng JSON stringify cho mọi trường hợp.

### Event loop, Promise, async/await và CPU-bound khác nhau ra sao?

**Mẫu:** “Async/await giúp biểu đạt chuỗi Promise, không biến code đồng bộ nặng thành xử lý song song. Event loop bị chiếm bởi tính toán dài sẽ trì hoãn request khác; tác vụ I/O có cơ chế bất đồng bộ phù hợp. Với CPU nặng, em cân nhắc worker hoặc job riêng và đo độ trễ event loop.”

`finally` phù hợp dọn tài nguyên/trạng thái. Tránh chạy hàng nghìn request đồng thời chỉ vì có Promise.all. [Node event loop](https://nodejs.org/learn/asynchronous-work/dont-block-the-event-loop).

### Fetch, timeout, retry và error handler cần thiết kế thế nào?

**Mẫu:** “Fetch không tự reject chỉ vì HTTP 4xx/5xx, nên em kiểm tra response.ok/status trước khi parse. Em đặt timeout/cancellation rõ ràng; retry lỗi tạm thời có giới hạn và cân nhắc idempotency. Express 5 chuyển reject của Promise được route trả về tới error handling, còn callback tách rời cần chuyển lỗi đúng cách.”

Error handler `(err, req, res, next)` đặt sau routes; phân loại lỗi client/server, không trả stack nội bộ. [Express errors](https://expressjs.com/en/guide/error-handling/).

### Bài giới hạn tối đa ba tác vụ đồng thời giải thế nào?

**Mẫu:** “Em tạo số worker hữu hạn. Mỗi worker lấy index tiếp theo, chờ một task xong rồi mới nhận task mới. Kết quả giữ theo index/ID, lỗi của một task được ghi riêng. Concurrency khác rate limit: ba task đồng thời chưa giới hạn tổng số request mỗi giây.”

```js
async function mapLimited(items, limit, task) {
  if (!Number.isInteger(limit) || limit < 1) throw new Error('Invalid limit')
  const results = new Array(items.length)
  let next = 0
  async function worker() {
    while (next < items.length) {
      const index = next++
      try {
        results[index] = { id: items[index].id, value: await task(items[index]), ok: true }
      } catch (error) {
        results[index] = { id: items[index].id, error, ok: false }
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker))
  return results
}
```

**Giới hạn:** đây là code luyện, task phải tự xử lý HTTP status, timeout và cancellation. Giả định input là array hợp lệ có ID; task trả Promise. Một task không kết thúc sẽ chiếm worker. Test peak concurrency, empty input, một lỗi, thứ tự kết quả và limit không hợp lệ.

### ESM và bundle liên quan lỗi deploy thế nào?

**Mẫu:** “ESM dùng import/export; cách resolve module phụ thuộc runtime và bundler. Alias hoặc import thiếu extension chạy qua bundler chưa chắc chạy trực tiếp bằng Node giống nhau. Em kiểm tra entry point thực sự chạy, package type, import path, artifact đã build và phiên bản Node.”

Trong GUIDE, Dockerfile copy bundle tạo sẵn, nên cần build đúng source trước khi đóng image. Không kết luận local chạy được là container chắc chắn chạy được.

## 8. REST API và Security

### Thiết kế API job, status code, PUT/PATCH và hủy job thế nào?

**Mẫu thiết kế:** “POST /jobs tạo job, trả ID và Location; 201 khi resource đã tạo, 202 nếu mới nhận yêu cầu xử lý. GET /jobs/:id trả state. PATCH cập nhật một phần theo contract; PUT thường thay representation tại resource. Hủy job cần phân biệt đã nhận yêu cầu hủy với worker đã dừng, không báo canceled ngay khi chưa bảo đảm.”

Input sai trả lỗi client phù hợp; không tồn tại là 404; chưa xác thực là 401; không đủ quyền là 403 hoặc chính sách 404 để tránh tiết lộ. Endpoint này là bài thiết kế, không phải route hiện có của dự án.

### Retry POST và idempotency key triển khai thế nào?

**Mẫu thiết kế:** “Em đặt uniqueness cho key trong phạm vi user và thao tác, lưu fingerprint payload, trạng thái và kết quả. Cùng key/cùng payload trả lại kết quả đã có; cùng key nhưng payload khác báo conflict. Hai request đồng thời phải được xử lý bằng thao tác nguyên tử, không chỉ kiểm tra rồi insert riêng.”

Cần chính sách hết hạn và xử lý request đang chạy. Idempotent nói về hiệu ứng mong muốn khi lặp, không buộc mọi lần phải trả status giống nhau.

### Authentication, authorization và ownership khác nhau thế nào?

**Mẫu:** “Authentication xác định danh tính; authorization xác định người đó được làm gì. Đã đăng nhập vẫn phải kiểm tra report thuộc user hoặc vai trò được cấp. Em kiểm tra ở server trên thao tác đọc, sửa, xóa và cấp URL tải file; ẩn nút ở frontend không bảo vệ API.”

Tập test user A truy cập ID của B, request chưa đăng nhập và quyền đã bị thu hồi. [OWASP REST](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html).

### JWT, access token, ID token và session khác nhau ra sao?

**Mẫu:** “JWT là định dạng token, chữ ký không mặc định mã hóa payload. Access token dùng để truy cập resource theo contract; ID token phục vụ client xác minh đăng nhập OIDC, không dùng thay access token tùy ý. Session dùng session ID để tra cứu trạng thái server, thuận tiện thu hồi nhưng cần nơi lưu chung nếu nhiều instance.”

Với token cần kiểm tra chữ ký, algorithm cho phép, issuer, audience và thời hạn. Logout phải xử lý trạng thái server/cookie theo cơ chế đang dùng; xóa token ở giao diện không tự thu hồi mọi bản sao. [OWASP token validation](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html).

### Okta Authorization Code + PKCE hoạt động thế nào?

**Mẫu:** “Client tạo verifier và challenge, chuyển người dùng đến authorization server. Sau đăng nhập, client nhận code ở redirect URI; khi đổi code lấy token phải đưa verifier tương ứng. PKCE giảm nguy cơ code bị chặn rồi dùng bởi bên khác. Client vẫn cần kiểm tra các giá trị chống giả mạo theo flow như state/nonce khi áp dụng.”

Theo GUIDE, backend xác thực ID token và tạo session DynamoDB. Phân biệt phần hiểu flow với phần tự triển khai. [Okta PKCE](https://developer.okta.com/docs/guides/implement-grant-type/authcodepkce/main/).

### HttpOnly, Secure, SameSite, XSS, CSRF và CORS giải thích thế nào?

**Mẫu:** “HttpOnly hạn chế JavaScript đọc cookie; Secure chỉ gửi qua HTTPS; SameSite kiểm soát việc gửi cookie giữa site. XSS là script không mong muốn chạy trong trang; CSRF lợi dụng credential tự gửi để tạo request ngoài ý định người dùng. CORS là chính sách browser cho truy cập cross-origin, không thay authorization và không chặn mọi HTTP client.”

Em dùng escape/render dữ liệu an toàn, hạn chế HTML tùy ý, thiết kế CSRF protection theo session/flow và tránh đưa secret vào bundle frontend. Các lớp bảo vệ bổ sung nhau, không có một flag giải quyết mọi rủi ro.

## 9. AWS/GCP theo một luồng ứng dụng

### Signed URL, S3/GCS và lỗi upload giải thích thế nào?

**Mẫu:** “Backend sau khi kiểm tra quyền cấp URL tạm thời cho thao tác cụ thể trên object. Client upload trực tiếp để API không phải giữ kết nối nhận toàn bộ file. Em kiểm tra method, object key, thời hạn, header đã ký, CORS và quyền người ký khi upload lỗi.”

Presigned URL không mặc định dùng một lần; credential hết hạn có thể làm URL hết hiệu lực sớm. Không coi Content-Type khai báo là bằng chứng file thật sự là video. [S3 presigned URL](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html).

### EC2, Docker, ECS, ECR và Lambda khác nhau ra sao?

**Mẫu:** “EC2 cung cấp VM; Docker đóng gói/chạy container; ECR lưu image; ECS điều phối container. Pipeline build image, push registry, runtime kéo đúng version chạy. Lambda chạy function theo mô hình dịch vụ quản lý, phù hợp tác vụ có giới hạn rõ; em xét timeout, cold start, concurrency và cơ chế retry của nguồn kích hoạt.”

Rollback nên chọn lại artifact đã biết, không rebuild một tag mơ hồ. Container chia sẻ kernel với môi trường host nên không phải VM thu nhỏ theo mọi nghĩa. [AWS compute](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/compute-services.html).

### ALB, API Gateway, CloudFront và Route 53 nằm ở đâu?

**Mẫu:** “Route 53 xử lý DNS; CloudFront phân phối nội dung qua edge/cache; ALB phân phối request HTTP theo rule đến target và dùng health check; API Gateway cung cấp lớp quản lý API trước backend. Chọn theo routing, auth, traffic và vận hành, không đưa tất cả dịch vụ vào mọi kiến trúc.”

Cache key cần xét path/query/header liên quan; nội dung riêng tư không được dùng chung cache sai phạm vi. Health check phải phản ánh khả năng phục vụ mà không gây tải nặng. [AWS networking](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/networking-services.html).

### ACM, IAM, Secrets Manager và WAF giải quyết gì?

**Mẫu:** “ACM quản lý chứng chỉ cho tích hợp phù hợp; IAM quy định principal được làm action nào trên resource; Secrets Manager lưu và hỗ trợ quản lý/luân chuyển secret; WAF lọc request theo rule. WAF không biết đầy đủ nghiệp vụ ownership nên app vẫn cần authorization.”

Em cấp quyền tối thiểu theo nhiệm vụ và dùng identity runtime thay vì hard-code credential. Khi secret đổi, cần xét cache/connection của app để nhận giá trị mới. [AWS security services](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/security-services.html).

### RDS khác PostgreSQL/MySQL và quản lý connection thế nào?

**Mẫu:** “PostgreSQL/MySQL là database engine; RDS là dịch vụ quản lý triển khai các engine phù hợp, hỗ trợ công việc như backup và vận hành. App vẫn phải thiết kế schema/query, quản lý connection pool và giới hạn tổng connection khi scale nhiều instance.”

Em cấp credential theo môi trường, kiểm tra TLS/network, pool timeout và query chậm trước khi tăng pool tùy ý. [Amazon RDS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html).

### Cloud Run Service, Job và Cloud Scheduler khác nhau thế nào?

**Mẫu:** “Service phục vụ request; Job thực hiện công việc đến khi hoàn tất. Scheduler kích hoạt theo lịch, không phải nơi thực thi inference. Em phân biệt identity kích hoạt job với service account runtime đọc GCS/Firestore. Khi lịch chạy trùng hoặc task retry, logic xử lý phải chịu được tác vụ lặp.”

GUIDE mô tả API và batch theo các vai trò này; không dùng tài liệu cấu hình để khẳng định deployment đang hoạt động. [Cloud Run](https://docs.cloud.google.com/run/docs/overview/what-is-cloud-run).

### File video, trạng thái job và chi phí cần tổ chức ra sao?

**Mẫu:** “File lớn nằm ở object storage, metadata/state nằm DB; job ID liên kết chúng. Em xét thời hạn giữ file, object mồ côi, băng thông giữa cloud, polling và số lần đọc/ghi. Log/metric theo từng bước giúp tìm nơi nghẽn trước khi tăng tài nguyên.”

Khi được hỏi tải hiện tại mà chưa có số liệu, nói chưa có số liệu đã xác minh. Trong bài thiết kế, nêu rõ giả định và cách đo để kiểm chứng.

## 10. Vue 3, React và HTML/CSS

### ref, reactive, computed và watch khác nhau thế nào?

**Mẫu:** “ref chứa giá trị qua .value trong JavaScript; reactive tạo proxy cho object. computed biểu diễn giá trị suy ra, watch thực hiện side effect khi nguồn đổi. Em không giữ hai bản state có thể tính từ nhau nếu không cần, vì dễ mất đồng bộ.”

Destructure primitive từ reactive object có thể mất liên kết theo dõi nếu không dùng cách phù hợp. Hiểu template unwrap và cập nhật DOM theo batch. [Vue reactivity](https://vuejs.org/guide/essentials/reactivity-fundamentals.html).

### Props/emits, form và danh sách upload nên quản lý thế nào?

**Mẫu:** “Parent sở hữu dữ liệu, truyền props xuống; child phát event để yêu cầu cập nhật. Form có validation, loading/error/empty state. Danh sách file dùng ID ổn định làm key, giữ trạng thái riêng từng file và khóa hành động gây request trùng khi cần.”

Không sửa props trực tiếp hoặc dùng index làm key cho danh sách có đổi thứ tự. Thông báo lỗi gắn với đúng input/file, cho người dùng biết có thể retry thao tác nào.

### Đổi report A sang B nhưng response A trả sau thì sao?

**Mẫu:** “Em hủy request cũ nếu API client hỗ trợ và/hoặc dùng request ID để chỉ nhận response còn đúng với selection hiện tại. Cleanup khi watcher chạy lại hoặc component rời trang. Em cũng dọn interval, subscription và object URL đã tạo cho preview file.”

Chỉ set loading=false khi request còn sở hữu state đó, tránh request cũ tắt loading của request mới. API cleanup cụ thể cần theo phiên bản Vue. [Vue watchers](https://vuejs.org/guide/essentials/watchers.html).

### React props/state, hooks, stale closure và effect là gì?

**Mẫu:** “Props là input, state là dữ liệu component quản lý; em cập nhật state qua setter thay vì mutate trực tiếp. Hooks phải được gọi theo quy tắc ổn định. Closure có thể giữ giá trị của render cũ, nên callback/effect phải có dependency đúng hoặc dùng functional update khi phù hợp.”

Effect dùng để đồng bộ với hệ thống bên ngoài, có cleanup. Giá trị suy ra thường tính khi render. Strict Mode development có thể chạy thêm setup/cleanup để phát hiện lỗi. [React effects](https://react.dev/learn/synchronizing-with-effects).

### Controlled form và debug render React thế nào?

**Mẫu:** “Controlled input lấy value từ state và cập nhật qua onChange, giúp validation rõ ràng. Khi render nhiều, em xem state thay đổi ở đâu, props/reference và cấu trúc component; dùng profiler khi cần. Memoization chỉ áp dụng khi đã xác định chi phí, không bọc mọi thứ mặc định.”

Stable key giúp React nhận diện item khi thêm/xóa/sort. Cleanup request/subscription bảo đảm component không giữ tác vụ cũ.

### HTML, CSS, SASS, Ant Design, JSP và Thymeleaf cần trả lời gì?

**Mẫu:** “Em dùng HTML semantic, label liên kết input, keyboard focus và thông báo lỗi dễ hiểu. Flex phù hợp bố trí theo một trục; Grid hữu ích khi bố trí hàng/cột. Responsive cần thử nội dung dài và viewport nhỏ. SASS tổ chức biến/mixin; Ant Design cung cấp component nhưng vẫn cần nối state, validation và accessibility đúng.”

JSP/Thymeleaf render template phía server, khác SPA cập nhật chủ yếu phía client. Khi render dữ liệu người dùng cần escape theo ngữ cảnh; không chèn HTML thô tùy ý. Chọn một form thật từ dự án để minh họa.

## 11. JUnit, Mockito, AssertJ, Vitest và kiểm thử

### Chọn unit, integration, web slice và E2E ra sao?

**Mẫu:** “Unit test kiểm tra logic nhỏ với dependency cô lập; integration kiểm tra thành phần phối hợp thật; web slice tập trung contract HTTP; E2E kiểm tra luồng người dùng trên browser. Em chọn tầng thấp nhất vẫn bắt được lỗi cần kiểm tra, rồi bổ sung integration cho query/config.”

`@SpringBootTest` tải context rộng, không cần cho mọi phép tính service. [Spring Boot testing](https://docs.spring.io/spring-boot/reference/testing/spring-boot-applications.html).

### JUnit, Mockito và AssertJ có vai trò gì?

**Mẫu:** “JUnit tổ chức/chạy test, lifecycle, parameterized case và assertion exception. Mockito tạo stub/mock dependency và kiểm tra tương tác cần thiết; AssertJ giúp assertion trên object/collection dễ đọc. Em theo Arrange–Act–Assert và ưu tiên kết quả hành vi, không verify từng lời gọi nội bộ khiến refactor vô hại làm vỡ test.”

Argument captor hữu ích khi cần kiểm tra dữ liệu gửi ra dependency. Spy gọi implementation thật ở một số tình huống nên cần hiểu side effect, không dùng để che thiết kế khó test.

### Jest/Vitest async, fake timer và cleanup mock cần nhớ gì?

**Mẫu:** “Test async phải await/return Promise để runner biết khi nào hoàn tất. Fake timer giúp kiểm tra timeout/retry mà không chờ thật, nhưng phải restore sau test. Clear xóa lịch sử gọi, reset còn tác động implementation, restore đưa spy về implementation gốc theo API công cụ.”

Dùng lifecycle phù hợp để test không phụ thuộc thứ tự. Không dùng sleep dài làm bằng chứng tính đúng. [Vitest mocking](https://vitest.dev/guide/mocking.html).

### Mock hết DB và emulator có thể bỏ sót lỗi gì?

**Mẫu:** “Mock theo kỳ vọng của em có thể bỏ sót query sai, mapping và contract SDK. Emulator giúp chạy thao tác dữ liệu thật hơn với dữ liệu riêng mỗi lần test, nhưng có khác biệt với cloud nên không chứng minh IAM hoặc index production đúng. Em tách rõ test logic, data access và kiểm tra môi trường.”

Nightwatch dùng cho luồng browser; chọn locator ổn định và chờ theo trạng thái thay vì delay cố định. [Firestore Emulator](https://firebase.google.com/docs/emulator-suite/connect_firestore).

### Result checker cần test những nhánh nào và kể một test thật ra sao?

**Mẫu:** “Em kiểm tra file chưa có, JSON sai, thiếu score, score 0 hợp lệ, Failed, DB lỗi, một job lỗi trong batch và chạy lại kết quả cũ. Mỗi case xác định trạng thái/score được ghi và side effect không được xảy ra.”

**Khung kể test thật:** “Trước đây [hành vi lỗi đã xảy ra hoặc case cần bảo vệ]. Em tạo dữ liệu [input], thực hiện [action], assert [output]. Sau thay đổi, test xác nhận [hành vi].” Điền sự kiện thật; ma trận gợi ý không chứng minh bạn đã viết đủ mọi test hay đã bắt một bug production cụ thể.

## 12. Docker, Jenkins, Git và công cụ

### Docker image, container, layer, volume và environment là gì?

**Mẫu:** “Image là artifact để tạo container; container là instance chạy với lớp ghi riêng. Layer hỗ trợ tái sử dụng build cache; volume lưu dữ liệu ngoài vòng đời container theo cấu hình. Environment truyền cấu hình runtime, còn secret không nên được bake vào image hoặc log.”

`.dockerignore` giảm build context; multi-stage build tách công cụ build khỏi runtime. Dependency nên được khóa phiên bản phù hợp để tái lập build. [Docker practices](https://docs.docker.com/build/building/best-practices/).

### Jenkins CI/CD và rollback nên trình bày thế nào?

**Mẫu thiết kế:** “Pipeline checkout đúng commit, cài dependency theo lockfile, lint/test, build bundle rồi image, gắn version/commit và push registry. Deploy đúng artifact, kiểm tra health và tín hiệu lỗi; rollback về artifact đã biết nếu cần. Migration DB phải tương thích với việc rollout/rollback.”

CI tích hợp và kiểm tra thay đổi; delivery giữ bản có thể phát hành, deployment tự đưa qua bước triển khai theo chính sách. Nêu đúng phần bạn từng sửa trong Jenkins, không nhận mình thiết kế toàn pipeline nếu chưa làm.

### Vì sao local chạy nhưng container lỗi hoặc chạy code cũ?

**Mẫu:** “Em xem command/entry point, log, runtime version, env, import path, port/network và quyền tài nguyên. Sau đó kiểm tra bundle trong image có khớp commit không. GUIDE cho thấy Dockerfile copy bundle tạo sẵn, nên sửa source mà không build có thể đóng gói code cũ.”

Không bắt đầu bằng thay mọi cấu hình. Chọn một giả thuyết, xem bằng chứng rồi thử thay đổi nhỏ.

### Git branch, merge, rebase, conflict và revert khác nhau ra sao?

**Mẫu:** “Branch tách luồng phát triển. Merge kết hợp lịch sử, rebase đặt lại commit lên base khác và thay lịch sử commit. Em tránh rewrite branch dùng chung khi chưa thống nhất. Conflict cần hiểu ý định hai thay đổi, không chọn ours/theirs máy móc. Revert tạo commit đảo thay đổi, phù hợp lịch sử đã chia sẻ.”

Trước review, đọc diff, kiểm tra test và mô tả trigger trước/sau. GitHub hỗ trợ PR/review/automation quanh repository Git; không đồng nghĩa bản thân Git cần GitHub.

### PM2, esbuild, Webpack, Vite và OpenAPI/Swagger dùng làm gì?

**Mẫu:** “PM2 quản lý process Node như start/restart/log theo cấu hình. esbuild/Webpack/Vite tham gia build/bundle với mục tiêu và plugin khác nhau; cần biết dự án đang dùng công cụ nào ở frontend/backend và artifact nào deploy. OpenAPI mô tả contract API; Swagger là nhóm công cụ để hiển thị/làm việc với contract.”

Spec cần schema, status lỗi, auth và ví dụ khớp implementation. Bundle không tự kiểm chứng business logic; có spec cũng không thay test API.

## 13. System design, SOLID và behavioral

### Thiết kế hệ thống chấm điểm video trong 20 phút thế nào?

**Mẫu mở đầu:** “Em cần biết số video, dung lượng, thời gian chờ chấp nhận được, quyền truy cập và thời hạn lưu. Em giả định xử lý bất đồng bộ. Metadata vào DB, file vào storage; API cấp URL sau kiểm tra quyền, worker gọi inference, kết quả cập nhật theo job ID.”

**Trình tự:** 3 phút yêu cầu/giả định; 5 phút data/API; 5 phút flow/state; 5 phút lỗi/scale; 2 phút đánh đổi. Thảo luận queue/polling, retry, idempotency, version, object mồ côi và observability. Chỉ dùng số liệu giả khi nói rõ giả định; không gán tải giả cho dự án thật.

### Modular backend, microservices và database ownership khác gì?

**Mẫu:** “Module tách trách nhiệm trong cùng ứng dụng, giúp tổ chức code với chi phí vận hành thấp hơn. Microservices tách deploy/runtime nhưng thêm network failure, version API và consistency. Em tách service khi boundary, nhu cầu scale hoặc tổ chức đủ rõ, không chỉ vì số dòng code.”

Service sở hữu dữ liệu nên các bên khác dùng contract thay vì sửa trực tiếp DB của nó. Shared library giảm lặp nhưng phải quản lý thay đổi interface/version để tránh coupling khó kiểm soát.

### Cache/CDN, load balancing và rate limit chọn thế nào?

**Mẫu:** “Em chỉ cache dữ liệu cho phép cũ trong thời gian xác định, thiết kế key/TTL/invalidation và quyền truy cập. Load balancer phân phối request; state phiên đăng nhập nên chia sẻ qua store phù hợp hoặc thiết kế token rõ ràng. Rate limit bảo vệ theo user/IP/action, còn concurrency limit kiểm soát số công việc đang chạy.”

Giới hạn số lần tạo job khác quota dung lượng upload và chi phí inference. Có thể thảo luận token bucket/sliding window theo yêu cầu; không nói queue tự giải quyết quá tải nếu consumer vẫn không theo kịp.

### Xóa report khi job đang chạy, retry và quan sát hệ thống ra sao?

**Mẫu thiết kế:** “Em xác định delete là ẩn, đánh dấu hủy hay xóa vật lý. Dùng trạng thái/tombstone để checker không tạo lại report đã xóa; file được dọn theo chính sách sau khi xử lý race. Retry lỗi tạm thời có backoff/jitter, giới hạn lần và nơi lưu thất bại để xử lý tiếp.”

Metric nên có thời gian chờ/chạy, lỗi theo bước, số job kẹt và retry; log theo correlation ID. Kết quả cũ cần version check, không được ghi đè trạng thái mới chỉ vì đến muộn.

### SOLID và design patterns giải thích bằng ví dụ thế nào?

**Mẫu:** “SRP tách lý do thay đổi; OCP mở rộng qua điểm mở hợp lý; LSP giữ hợp đồng khi thay implementation; ISP tránh interface ép client phụ thuộc chức năng không dùng; DIP phụ thuộc abstraction phù hợp. Em không tách class chỉ để đủ tên nguyên tắc.”

Ví dụ luyện: Strategy chọn cách đọc/chấm theo KPI; Adapter bọc SDK storage; Factory tạo implementation theo cấu hình. Với job-lib, giải thích trách nhiệm chung và test contract, không áp tên pattern nếu code không thật sự theo pattern đó.

### Kể chuyện làm rõ yêu cầu với khách hàng thế nào?

**Khung mẫu cần điền:** “Yêu cầu [chức năng thật] còn mơ hồ ở [điểm]. Em tổng hợp ví dụ input/output và các trường hợp biên, trao đổi với [vai trò], ghi lại điều đã thống nhất. Sau đó em triển khai và kiểm tra theo acceptance criteria. Kết quả là [kết quả xác nhận được].”

Theo CV, bạn từng phối hợp khách hàng Nhật ở UNIQLO; chi tiết câu chuyện phải do bạn điền. Nêu hành động cá nhân rõ, không kể chung “team đã làm tốt”.

### Kể chuyện refactor mà không thay hành vi thế nào?

**Khung mẫu:** “Đoạn [chức năng thật] có [lặp/trách nhiệm trộn]. Em ghi nhận hành vi bằng test, chia thay đổi nhỏ, tách [phần cụ thể], chạy kiểm tra và review. Kết quả [code dễ sửa hơn/loại logic thừa đã xác nhận]. Nếu có thay đổi nghiệp vụ, em tách yêu cầu đó khỏi refactor.”

Không tự thêm con số giảm bug hoặc tăng tốc. Chuẩn bị before/after ở mức pseudocode nếu không thể chia sẻ code công ty.

### Kể chuyện debug và test bắt lỗi thế nào?

**Khung mẫu:** “Triệu chứng là [thật]. Em tái hiện với [input], theo log/query để thu hẹp đến [nguyên nhân]. Em sửa [phần], bổ sung test bảo vệ [hành vi], rồi xác nhận [kết quả]. Điều em học được là [bài học].”

Phân biệt triệu chứng, nguyên nhân và giải pháp. Nếu chưa gặp lỗi production tương tự, dùng bài giả định và nói rõ đó là cách sẽ xử lý, không kể như sự kiện đã xảy ra.

### Khi bất đồng review, yêu cầu đổi hoặc gần deadline thì sao?

**Mẫu:** “Em hỏi tiêu chí quyết định: correctness, độ rõ ràng, hiệu năng hay thời hạn. Em đưa ví dụ/test để so sánh phương án, chấp nhận thay đổi khi bằng chứng hợp lý. Nếu thiếu thời gian, em làm rõ phạm vi tối thiểu, rủi ro và phần hoãn với người phụ trách; không tự bỏ test quan trọng mà không trao đổi.”

Trong Scrum/Agile, liên hệ refinement, planning, daily, review và retrospective với công việc thật; nghi thức không thay giao tiếp khi có blocker.

## 14. Coding interview — đáp án và cách giải thích

### Nên giải một bài live coding theo trình tự nào?

**Mẫu:** “Em xin xác nhận input, output, dữ liệu trùng/rỗng và ràng buộc. Em sẽ làm cách đơn giản trước để kiểm chứng, sau đó tối ưu điểm tốn chi phí. Trong khi code em nói invariant và tự test vài edge case. Cuối cùng em nêu time/space complexity và đánh đổi.”

Đừng im lặng quá lâu hoặc code ngay khi chưa hiểu đề. Khi mắc lỗi, đọc ví dụ nhỏ và sửa theo giả thuyết, không xin lỗi liên tục.

### Map/Set, two pointers và sliding window áp dụng khi nào?

**Mẫu:** “Map phù hợp đếm/tra cứu theo khóa, Set cho membership/uniqueness. Two pointers hữu ích khi cấu trúc dữ liệu cho phép dịch hai vị trí để thu hẹp bài toán; sliding window giữ invariant trên đoạn liên tiếp và cập nhật khi mở/thu cửa sổ.”

Ví dụ luyện: chuỗi dài nhất không lặp ký tự dùng Map vị trí xuất hiện gần nhất và biên trái không lùi. Tổng thời gian O(n) theo số phần tử duyệt, bộ nhớ theo số ký tự khác nhau. Chốt cách xử lý Unicode trước nếu đề quan tâm ký tự hiển thị.

### Stack, queue, sorting, binary search, tree và graph dùng thế nào?

**Mẫu:** “Stack LIFO hợp dấu ngoặc/DFS; queue FIFO hợp BFS/công việc theo thứ tự. Binary search cần dữ liệu hoặc predicate có tính đơn điệu. Sort giúp khai thác thứ tự nhưng tốn chi phí và có thể thay đổi input. Với graph, visited tránh vòng lặp; BFS tìm đường ngắn nhất theo số cạnh khi cạnh không có trọng số khác nhau.”

DFS/BFS thường O(V+E) với adjacency list. Tránh dùng shift lặp cho queue lớn nếu cần bảo đảm chi phí; có thể giữ head index.

### Bài kiểm tra ngoặc có đáp án mẫu thế nào?

```js
function balancedBrackets(text) {
  const stack = []
  const pairs = new Map([
    [')', '('],
    [']', '['],
    ['}', '{'],
  ])
  for (const character of text) {
    if ('([{'.includes(character)) stack.push(character)
    else if (pairs.has(character) && stack.pop() !== pairs.get(character)) return false
  }
  return stack.length === 0
}
```

**Cách nói:** “Giả định bỏ qua ký tự không phải ngoặc. Stack giữ các ngoặc mở chưa khớp; ngoặc đóng phải khớp phần tử mới nhất. Duyệt một lần O(n), stack tối đa O(n). Em test chuỗi rỗng, ngoặc đóng trước, sai thứ tự và còn dư ngoặc mở.”

Đây là bài luyện, không phải parser code đầy đủ: ngoặc trong string/comment vẫn được tính theo giả định trên.

## 15. Lịch ôn và cách luyện trả lời

### Một buổi ôn hai giờ nên làm gì?

**Mẫu kế hoạch:** “Em dành 20 phút nhắc lại không nhìn tài liệu, 45 phút học chỗ hổng, 40 phút viết code/SQL hoặc vẽ flow, 15 phút trả lời thành tiếng. Em chọn chủ đề theo lịch 14 ngày ở Lộ trình và kết thúc bằng một sản phẩm tự kiểm tra.”

Ngày 1–2: giới thiệu/dự án; 3–6: Java/Spring/SQL; 7–9: Node/security/cloud; 10–12: testing/frontend/CI; 13–14: design và mock interview. Nếu chỉ còn ba ngày, ưu tiên dự án mới, nhóm chính của JD và các lỗi hiểu sai vừa phát hiện.

### Dùng trang Luyện trả lời hiệu quả thế nào?

Chọn chủ đề, đọc câu hỏi rồi nói thành tiếng trước khi mở đáp án. Viết vài gạch đầu dòng bằng lời của mình, đối chiếu với mẫu và tự chấm 0–3. Điểm 0–1 cần ôn lại; điểm 2 là giải thích được với ví dụ; điểm 3 là trả lời thêm lỗi và đánh đổi. Ghi chú/điểm trên trang được lưu riêng trên trình duyệt nếu LocalStorage khả dụng.

Không cần nói giống từng chữ trong đáp án. Tự đặt một câu hỏi tiếp như “Nếu retry?”, “Nếu có hai request đồng thời?” hoặc “Em đã kiểm tra bằng gì?”.

## 16. Mock interview và tự đánh giá

### Một buổi mock interview 60 phút nên chạy thế nào?

**Kịch bản:** 5 phút giới thiệu; 15 phút dự án mới; 15 phút Java/Node/SQL; 10 phút thiết kế hoặc coding; 10 phút behavioral; 5 phút câu hỏi cho nhà tuyển dụng. Có thể nhờ người khác hỏi tiếp hoặc tự ghi âm rồi nghe lại.

Chấm độ chính xác, ví dụ thật, cấu trúc, cách xử lý khi chưa biết. Sau buổi luyện chỉ chọn năm điểm cần sửa trước, tránh biến checklist thành việc học thuộc mọi chi tiết.

### Nên hỏi nhà tuyển dụng gì và kết thúc ra sao?

**Mẫu:** “Trong ba tháng đầu, người ở vị trí này cần đạt kết quả gì? Phần backend/frontend được chia thế nào? Team review, test và deploy ra sao? Thách thức kỹ thuật lớn nhất hiện tại là gì?”

**Kết thúc:** “Qua trao đổi, em thấy kinh nghiệm [phần phù hợp thật] có thể đóng góp vào [nhu cầu vừa nghe]. Phần [chưa làm sâu] em muốn tìm hiểu thêm. Em cảm ơn anh/chị đã chia sẻ về công việc.”

### Tự đánh giá đã sẵn sàng thế nào?

Bạn sẵn sàng hơn khi giải thích được mỗi mục P0 bằng một ví dụ và trả lời được một nhánh lỗi. Tự ghi: phiên bản đã dùng, API trực tiếp làm, bug/test/refactor thật, phạm vi cloud, ba điểm còn yếu. Kiểm tra timeline CV theo lịch sử của mình; tài liệu không thể trả lời thay những chi tiết cá nhân chưa được cung cấp.

Mục tiêu là trình bày đúng và rõ kinh nghiệm, có khả năng suy luận khi gặp tình huống mới. Nếu được hỏi ngoài phạm vi, áp dụng cấu trúc ở mục 1 rồi đưa ra cách kiểm chứng.
