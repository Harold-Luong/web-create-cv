# Ôn phỏng vấn Backend / Full-Stack Developer

Tài liệu dành cho CV của **LUONG NGUYEN DUC TRONG**, dựa trên nội dung trong `src/data/faangExample.js` và GUIDE.md của dự án Ads Video Analysis do bạn cung cấp. Trọng tâm là Java/Spring Boot, Node.js, Vue 3 và luồng xử lý AWS/GCP. Tài liệu kỹ thuật được đối chiếu ngày 12/09/2026; khi luyện code, dùng đúng phiên bản của dự án bạn từng làm.

## 1. Ôn theo thứ tự nào?

Đích đến: với mỗi công nghệ quan trọng, giải thích được **nó giải quyết vấn đề gì → bạn dùng ở đâu → một tình huống lỗi → cách kiểm tra → đánh đổi**.

| Mức | Nội dung                                                                   | Liên hệ CV                                 | Mức cần đạt                                           |
| --- | -------------------------------------------------------------------------- | ------------------------------------------ | ----------------------------------------------------- |
| P0  | Ads Video Analysis                                                         | Dự án gần nhất, đang làm                   | Vẽ luồng, nói rõ đóng góp, xử lý câu hỏi tình huống   |
| P0  | Java, Spring Boot, Spring MVC, REST                                        | UNIQLO và kinh nghiệm backend              | Giải thích cơ chế, viết API nhỏ, debug transaction    |
| P0  | JavaScript, Node.js, Express 5                                             | Prediction API, result checker             | Hiểu async, xử lý lỗi và giới hạn concurrency         |
| P0  | SQL, PostgreSQL/MySQL, MyBatis                                             | UNIQLO, FUJINET                            | Viết query, chọn index, giải thích transaction        |
| P0  | Kiểm thử                                                                   | JUnit/Mockito và Vitest/Firestore Emulator | Thiết kế test cho hành vi và lỗi thực tế              |
| P1  | S3/GCS, DynamoDB/Firestore, Cloud Run                                      | Ads Video Analysis                         | Hiểu upload, trạng thái job, quyền và retry           |
| P1  | Vue 3, React, HTML/CSS                                                     | Giao diện dự án mới và các dự án trước     | Quản lý state, form, gọi API và cleanup               |
| P1  | Security, Docker, CI/CD, system design                                     | Nhiều mục trong CV                         | Giải thích bằng một luồng ứng dụng cụ thể             |
| P2  | Các dịch vụ AWS còn lại; JSP, Thymeleaf, SASS, Ant Design, Nightwatch, PM2 | Công nghệ bổ trợ                           | Biết vai trò, cách đã sử dụng và giới hạn kinh nghiệm |

Nếu JD thiên Java, dành thêm thời gian cho Spring, SQL và concurrency. Nếu thiên Node/full-stack, tăng thời gian cho async, Vue/React và cloud workflow. Đây là thứ tự ôn đề xuất, không phải dự đoán câu hỏi chắc chắn sẽ xuất hiện.

## 2. Chuẩn bị phần giới thiệu và bằng chứng kinh nghiệm

### Giới thiệu bản thân trong 60–90 giây

Gợi ý để tập nói, điều chỉnh theo trải nghiệm thực tế:

> Em là Full-Stack Developer, có kinh nghiệm backend với Java/Spring Boot và gần đây là Node.js. Tại EVERISE VIETNAM, em từng tham gia nền tảng marketing của Fast Retailing/UNIQLO, làm REST API, refactor và kiểm thử. Hiện em tham gia Ads Video Analysis trên AWS/GCP, phát triển API quản lý prediction job, đồng bộ kết quả, giao diện Vue 3 và các bộ test. Em muốn tiếp tục phát triển ở vị trí backend/full-stack với trọng tâm thiết kế API, chất lượng code và xử lý bất đồng bộ.

Chuẩn bị thêm phiên bản tiếng Anh bằng lời của bạn, tránh học thuộc một đoạn quá dài.

### Mỗi dự án cần một tờ ghi chú

- [ ] Mục tiêu nghiệp vụ và người sử dụng.
- [ ] Kiến trúc chính, công nghệ, dữ liệu đi qua những thành phần nào.
- [ ] Phần bạn trực tiếp làm và phần do đồng đội/thành phần khác phụ trách.
- [ ] Một thay đổi cụ thể: yêu cầu, cách triển khai, kiểm thử, kết quả có thể xác nhận.
- [ ] Một vấn đề khó và cách tìm nguyên nhân.
- [ ] Một đánh đổi hoặc hạn chế còn lại.

Với UNIQLO, chuẩn bị một API, một lần refactor và một bộ test thật. Với FUJINET, chuẩn bị một query hoặc trigger bạn từng xử lý. FPT/DHSOFT chỉ cần trình bày ngắn về chức năng và bài học chính.

Những chỗ cần tự đối chiếu trước khi phỏng vấn: phiên bản Java/Spring đã dùng; hai kỳ thực tập đang có thời gian trùng nhau trong CV; công việc từ sau UNIQLO đến trước Ads Video Analysis nếu được hỏi. Dùng lịch sử thực tế để trả lời, không tự tạo dự án hoặc số liệu để lấp chỗ trống.

## 3. Ads Video Analysis — phần nên ôn sâu nhất

### 3.1. Mô tả dự án trong một phút

> Hệ thống hỗ trợ upload nhiều video quảng cáo và so sánh điểm dự đoán theo View Rate, Click và Brand Lift. AWS quản lý giao diện, báo cáo và upload; GCP quản lý job chấm điểm và đồng bộ kết quả. Em làm API tạo/tra cứu job, signed upload URL, checker cập nhật kết quả từ GCS về Firestore, thư viện job-lib, giao diện Vue 3 và kiểm thử. Model inference là thành phần riêng được tích hợp vào luồng xử lý.

Thông tin luồng hiện tại dưới đây lấy từ GUIDE.md. Các mục ghi **đề xuất** là phương án để thảo luận, chưa phải tính năng đã hoàn thành trong dự án.

### 3.2. Tự vẽ lại luồng không nhìn tài liệu

```mermaid
flowchart TD
  A[Vue 3: tạo báo cáo] --> B[AWS API: lưu report vào DynamoDB]
  B --> C[Trình duyệt upload MP4 lên S3]
  C --> D[AWS dispatcher: lấy video từ S3]
  D --> E[GCP API: tạo job Pending trong Firestore]
  E --> F[AWS dispatcher: upload video sang GCS bằng signed URL]
  F --> G[GCP dispatcher: kiểm tra file và gọi Cloud Run inference job]
  G --> H[Thành phần inference ghi result.json vào GCS]
  H --> I[GCP checker: cập nhật trạng thái và điểm vào Firestore]
  I --> J[AWS checker: lấy kết quả và cập nhật DynamoDB]
  J --> K[Vue 3: hiển thị trạng thái và điểm từng video]
```

Ba điều cần phân biệt:

- AWS report ID và GCP job ID khác nhau; `subReports` giữ liên kết giữa chúng.
- GCP `Succeeded` tương ứng AWS subreport `Complete`; GCP `Failed` tương ứng `Error`.
- Report cha `Complete` nghĩa là các subreport đã kết thúc, có thể có video thất bại.

### 3.3. Câu hỏi sát với phần bạn làm

| Câu hỏi                                  | Ý chính để trả lời                                                                                                                                   |
| ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Vì sao xử lý bất đồng bộ?                | Inference có thể lâu; tách API tạo job khỏi xử lý và tra cứu kết quả. Đánh đổi là quản lý trạng thái và độ trễ polling.                              |
| Vì sao chia AWS và GCP?                  | Trình bày phân công hiện có. Nếu bạn không quyết định kiến trúc ban đầu, nói rõ và phân tích chi phí truyền dữ liệu, xác thực, vận hành.             |
| Tạo job xong nhưng upload thất bại?      | Job có thể ở Pending; dispatcher bỏ qua khi chưa có file. Đề xuất: trạng thái chờ upload, xác nhận object và cơ chế hết hạn.                         |
| Upload 5 video, 1 file lỗi?              | Theo dõi kết quả từng file; phân biệt upload thành công với inference thành công. Luyện phương án retry riêng file lỗi và giới hạn upload đồng thời. |
| Hai video trùng tên?                     | Tên hiển thị không nên là định danh duy nhất. Đề xuất dùng ID riêng và ánh xạ ID → object key → upload URL.                                          |
| Signed URL hết hạn?                      | Kiểm tra thời hạn và quyền; cấp lại sau khi xác thực quyền với report/job. Không đổi trạng thái thành công khi chưa xác nhận upload.                 |
| Score bằng 0 thì sao?                    | Không dùng `if (score)` để kiểm tra tồn tại. Kiểm tra kiểu, giá trị hữu hạn và miền giá trị theo hợp đồng dữ liệu.                                   |
| `result.json` chưa có/hỏng/thiếu trường? | Phân biệt chưa hoàn thành với dữ liệu sai. Log job ID và nguyên nhân; chỉ chuyển trạng thái khi kết quả hợp lệ.                                      |
| Vì sao tách job-lib?                     | Dùng chung model, enum và data access; giảm lặp. Đánh đổi là các service phụ thuộc cùng interface/schema.                                            |
| Bạn làm phần ML nào?                     | Mô tả API, upload, điều phối hoặc checker mình làm. GUIDE không xác nhận bạn phát triển thuật toán/model.                                            |

### 3.4. Bài tập debug: model xong nhưng web vẫn Running

1. Lấy report ID và job ID tương ứng với đúng video.
2. Xem job trong Firestore: trạng thái, kết quả, thời điểm cập nhật.
3. Kiểm tra file kết quả trong GCS và schema của nó.
4. Nếu chưa có file, kiểm tra execution/log của inference và đường dẫn output.
5. Nếu có file nhưng Firestore chưa đổi, kiểm tra GCP checker.
6. Nếu Firestore đã xong, kiểm tra AWS checker, response API và subreport trong DynamoDB.
7. Nếu DB đã đúng, kiểm tra request/state giao diện và việc tải lại báo cáo.

Tập trả lời thêm: log nào giúp phân biệt lỗi upload, inference, parse dữ liệu và đồng bộ? Không ghi token hoặc signed URL còn hiệu lực vào log.

### 3.5. Bài tập thiết kế: hai worker nhận cùng một job

**Hiện trạng theo GUIDE:** chống tạo job trùng khi retry chưa được đảm bảo đầy đủ.

**Phương án đề xuất để luyện:** dùng transaction/conditional update để nhận quyền xử lý, gắn lease và idempotency key; có bước đối soát nếu worker chết sau khi gọi dịch vụ ngoài nhưng trước khi lưu trạng thái.

Firestore có thể chạy lại transaction callback khi xảy ra cạnh tranh dữ liệu. Vì vậy, không đặt lời gọi inference hoặc gửi email có tác dụng bên ngoài trực tiếp trong callback. Transaction DB cũng không tự làm lời gọi Cloud Run trở thành nguyên tử. [Firestore transactions](https://docs.cloud.google.com/firestore/native/docs/manage-data/transactions).

**Câu hỏi tiếp:** lease hết hạn trong khi worker cũ vẫn chạy thì sao? State transition nào được chấp nhận? Làm thế nào ngăn kết quả cũ ghi đè kết quả mới?

## 4. Java Core

### Checklist kiến thức

- [ ] OOP: đóng gói, kế thừa, đa hình, abstraction; interface và abstract class.
- [ ] `==`, `equals()`, `hashCode()`; immutable object và mutable key.
- [ ] `List`, `Set`, `Map`; chọn collection theo thao tác cần thực hiện.
- [ ] Generics, checked/unchecked exception, try-with-resources.
- [ ] Stream: `map`, `filter`, `flatMap`, `collect`; khi vòng lặp dễ đọc hơn.
- [ ] Thread safety, race condition, visibility, atomicity; `synchronized`, `volatile`, atomic classes.
- [ ] JVM ở mức ứng dụng: heap, stack, GC; cách bắt đầu điều tra memory leak.

### Câu hỏi phải giải thích được

| Câu hỏi                                              | Hướng trả lời / bài tập                                                                   |
| ---------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Hai object bằng nhau thì hash code phải thế nào?     | Giải thích hợp đồng `equals/hashCode`; viết ví dụ làm key của Map.                        |
| Đổi field dùng để tính hash sau khi put vào Map?     | Tự chạy ví dụ để thấy tra cứu có thể không tìm được key.                                  |
| `ArrayList` hay `HashSet` để loại trùng?             | Xác định có cần thứ tự, truy cập theo vị trí và tiêu chí bằng nhau không.                 |
| `volatile int count` rồi `count++` có an toàn không? | Phân biệt việc thấy giá trị mới với thao tác đọc–sửa–ghi nguyên tử.                       |
| Stream có luôn nhanh hơn vòng lặp?                   | Phân tích độ rõ ràng, allocation và dữ liệu; không kết luận hiệu năng khi chưa đo.        |
| Bắt `Exception` rồi bỏ qua có vấn đề gì?             | Mất thông tin lỗi, có thể tiếp tục với trạng thái không hợp lệ; nêu cách xử lý theo tầng. |

`HashMap` không tự đồng bộ cho truy cập đồng thời. Với `ConcurrentHashMap`, các chuỗi thao tác tự ghép như kiểm tra rồi ghi vẫn cần suy nghĩ về tính nguyên tử; xem các thao tác `putIfAbsent`/`compute` phù hợp. [HashMap](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashMap.html), [ConcurrentHashMap](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ConcurrentHashMap.html).

**Bài tập:** từ danh sách campaign gồm `id`, `status`, `budget`, loại trùng theo ID, nhóm theo status và tính tổng budget. Viết test cho danh sách rỗng, ID trùng và dữ liệu không hợp lệ.

## 5. Spring Boot, Spring MVC, MyBatis, JPA/Hibernate

### Checklist kiến thức

- [ ] IoC/DI; constructor injection; bean scope và vòng đời cơ bản.
- [ ] Vai trò Controller → Service → Repository/Mapper.
- [ ] Spring Boot auto-configuration; cấu hình theo môi trường.
- [ ] DTO, validation, mapping, xử lý exception tập trung.
- [ ] Transaction boundary, rollback, propagation và isolation.
- [ ] MyBatis: parameter binding, dynamic SQL, `resultMap`.
- [ ] JPA/Hibernate: entity lifecycle, persistence context, lazy loading, N+1.

### Câu hỏi trọng tâm

**`@Transactional` hoạt động thế nào?**

Trong cơ chế proxy mặc định, lời gọi cần đi qua proxy để transaction advice được áp dụng. Gọi một method transactional bằng lời gọi nội bộ cùng object không tạo transaction mới nhờ annotation đó. Mặc định thông thường rollback với `RuntimeException`/`Error`; checked exception cần cấu hình phù hợp. Luôn kiểm tra rollback rules thực tế của ứng dụng. [Spring transaction annotations](https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/annotations.html).

**Bài tập transaction:** lưu campaign và các channel; chủ động gây lỗi giữa chừng. Kiểm tra dữ liệu DB có rollback, rồi thử trường hợp service bắt lỗi nhưng không ném lại.

**MyBatis `#{value}` khác `${value}` thế nào?**

`#{}` tạo tham số cho prepared statement; `${}` thay trực tiếp chuỗi vào SQL. Không đưa input người dùng tùy ý vào `${}`. Với cột sort động, ánh xạ từ danh sách cột được phép. [MyBatis mapper XML](https://mybatis.org/mybatis-3/sqlmap-xml.html).

**N+1 là gì?**

Một query lấy danh sách, rồi thêm nhiều query khi truy cập dữ liệu liên quan. Kiểm tra SQL thực tế; cân nhắc fetch join, entity graph, projection hoặc batch fetching theo dữ liệu cần lấy. Chuyển mọi quan hệ sang eager không phải cách sửa tổng quát. [Hibernate fetching](https://docs.hibernate.org/orm/7.1/userguide/html_single/#fetching).

**Các câu tự luyện thêm:**

1. Vì sao business logic nên có nơi tập trung thay vì lặp ở controller?
2. MyBatis và JPA phù hợp những kiểu truy vấn nào? Bạn thực sự dùng cái nào ở UNIQLO?
3. DTO giúp giải quyết vấn đề gì khi response API khác cấu trúc DB?
4. Cách kiểm tra một request sai trả lỗi 400, thay vì lỗi 500 không rõ nguyên nhân?
5. Nếu transaction chứa HTTP call chậm, ảnh hưởng đến connection/lock như thế nào?

## 6. SQL và cơ sở dữ liệu

### PostgreSQL / MySQL

- [ ] `JOIN`, `GROUP BY`, `HAVING`, subquery, CTE, window function.
- [ ] Primary key, foreign key, unique constraint, `NULL`.
- [ ] Index đơn/composite; thứ tự cột theo query; chi phí khi ghi.
- [ ] Transaction, isolation, lost update, deadlock; optimistic/pessimistic locking.
- [ ] Phân trang offset và cursor; sort ổn định khi nhiều bản ghi cùng thời gian.
- [ ] Trigger: tác dụng, logic ẩn và cách debug — liên hệ FUJINET.

**API lấy campaign chậm thì làm gì?** Xác định query và tham số thật, xem số dòng/quy mô dữ liệu, đo plan, kiểm tra index và số lần gọi DB. `EXPLAIN ANALYZE` thực sự chạy câu lệnh, nên chọn dữ liệu/môi trường phù hợp, đặc biệt với câu lệnh ghi. [PostgreSQL EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html).

**Bài tập SQL, dùng dữ liệu giả:**

```text
campaigns(id, client_id, status, created_at)
reports(id, campaign_id, status, created_at)
video_results(id, report_id, score, status)
```

1. Đếm report của từng campaign, bao gồm campaign chưa có report.
2. Lấy 3 video có điểm cao nhất trong từng report; xác định cách xử lý đồng điểm.
3. Tìm report chưa kết thúc và được tạo quá 1 giờ.
4. Đề xuất index cho query `WHERE client_id = ? ORDER BY created_at DESC, id DESC`.
5. Viết một tình huống hai request cập nhật cùng bản ghi và cách tránh lost update.

### DynamoDB / Firestore

| Câu hỏi                                                         | Điểm cần chuẩn bị                                                                   |
| --------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Chọn SQL hay document/key-value database?                       | Bắt đầu từ access pattern, quan hệ, transaction và yêu cầu vận hành.                |
| DynamoDB partition key và sort key dùng thế nào?                | Tự thiết kế cách đọc report theo người dùng và trạng thái; nhận diện hot partition. |
| Query khác Scan thế nào?                                        | Phạm vi đọc, điều kiện key và chi phí; tránh Scan làm mặc định cho mọi truy vấn.    |
| GSI giải quyết gì?                                              | Access pattern khác khóa bảng; cân nhắc chi phí ghi và độ trễ dữ liệu.              |
| Firestore cần composite index khi nào?                          | Lấy một query filter/sort thật của job để giải thích.                               |
| Cập nhật một report chứa nhiều subreport có thể xung đột không? | Xem đơn vị ghi, conditional update/version và worker chạy đồng thời.                |

DynamoDB hỗ trợ strong read trên bảng và LSI khi chọn phù hợp; GSI chỉ hỗ trợ eventual consistency. Vì vậy, query GSI ngay sau khi ghi có thể chưa thấy thay đổi. [DynamoDB read consistency](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html).

## 7. JavaScript, Node.js và Express 5

### Những phần cần nói và viết được

- [ ] Scope, closure, `this`, destructuring; shallow copy và nested object.
- [ ] Promise, `async/await`, `try/catch/finally`, timeout và cancellation.
- [ ] Event loop; phân biệt CPU-bound và I/O-bound.
- [ ] HTTP client: kiểm tra status, parse lỗi, timeout, retry có điều kiện.
- [ ] Express middleware order, validation, authentication, error handler.
- [ ] ESM imports; đường dẫn module và ảnh hưởng của bundling.

**`async` có làm tác vụ CPU nặng không block không?** Không. Công việc JavaScript đồng bộ nặng vẫn chiếm event loop; cân nhắc chia nhỏ công việc, worker hoặc job riêng. Với dự án này, tách inference khỏi request API là điểm liên hệ tốt. [Node.js event loop](https://nodejs.org/learn/asynchronous-work/dont-block-the-event-loop).

**`Promise.all()` có hủy những upload còn lại khi một upload lỗi?** Không tự hủy. Promise tổng reject khi một phần tử reject, nhưng các tác vụ đã bắt đầu có thể tiếp tục chạy. Hãy luyện cách tổng hợp kết quả từng file và cơ chế hủy rõ ràng. [Promise.all](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all).

**Express 5 xử lý Promise bị reject thế nào?** Route/middleware trả Promise bị reject được chuyển đến error handling. Callback bất đồng bộ tách rời vẫn cần chuyển lỗi đúng cách. Error middleware có bốn tham số `(err, req, res, next)`. [Express error handling](https://expressjs.com/en/guide/error-handling/).

**Bài tập:** viết hàm xử lý danh sách video, tối đa 3 tác vụ đồng thời, giữ kết quả theo ID. Tiêu chí: một file lỗi không làm mất kết quả file khác; không retry vô hạn; test được timeout, lỗi HTTP và input rỗng. Đây là bài luyện thêm, không phải khẳng định dự án đã có cơ chế này.

## 8. REST API và bảo mật

### Bài tập thiết kế API

Thiết kế một API giả định gồm tạo job, lấy trạng thái, hủy job và lấy report. Trình bày JSON request/response, trạng thái HTTP, validation, quyền sở hữu và idempotency. Không coi các endpoint mới này là route hiện có của Ads Video Analysis.

| Câu hỏi                                   | Điểm phải làm rõ                                                                         |
| ----------------------------------------- | ---------------------------------------------------------------------------------------- |
| 201 và 202 khác nhau khi tạo job?         | Resource đã tạo hay công việc mới được chấp nhận; trả ID/URL tra cứu và mô tả semantics. |
| PUT và PATCH dùng khi nào?                | Thay thế representation và cập nhật một phần; xác định hợp đồng cụ thể.                  |
| Client retry POST có tạo trùng không?     | Thiết kế idempotency key, phạm vi theo người dùng và payload, thời hạn lưu kết quả.      |
| 401 và 403 khác nhau?                     | Vấn đề xác thực và vấn đề quyền truy cập; áp dụng nhất quán trong API.                   |
| Người A đổi report ID thành report của B? | Kiểm tra ownership phía server ở từng thao tác, kể cả download URL.                      |

### JWT, session và Okta

JWT có chữ ký không đồng nghĩa payload được mã hóa. Với token dùng cho API, kiểm tra chữ ký, thuật toán cho phép, issuer, audience và thời hạn. Xác thực danh tính không thay thế kiểm tra quyền trên từng resource. Không coi CORS là cơ chế phân quyền API. [OWASP REST Security](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html).

Theo GUIDE, hệ thống sử dụng Okta Authorization Code + PKCE, xác thực ID token và session lưu ở DynamoDB. Tập vẽ browser → redirect đăng nhập → callback → session → API. Chỉ nhận phần triển khai mình trực tiếp phụ trách.

Các câu cần tự ôn tiếp: access token khác ID token thế nào; mục đích của PKCE; `HttpOnly`/`Secure`/`SameSite`; XSS và CSRF; logout/thu hồi session; không để secret trong frontend.

## 9. AWS/GCP — học theo luồng, không học thuộc tên dịch vụ

### Upload và xử lý video

S3 presigned URL cấp quyền tạm thời cho một thao tác theo quyền người ký; URL không mặc định dùng một lần và có thể hết hiệu lực sớm hơn thời hạn đặt nếu credential hết hạn. [S3 presigned URLs](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html).

Trong GUIDE, GCP cấp signed upload URL cho MP4 trong 15 phút. Luyện các lỗi: URL hết hạn, sai Content-Type/header đã ký, CORS không khớp, không có quyền ký hoặc quyền object. Phân biệt trình duyệt → S3 với bước dispatcher → GCS.

Theo cấu hình được mô tả, Cloud Scheduler kích hoạt Cloud Run Jobs cho dispatcher/checker. Ôn identity gọi job, quyền runtime truy cập dữ liệu, lịch chạy, log và trường hợp lần chạy mới đến khi lần cũ chưa kết thúc. [Lên lịch Cloud Run Jobs](https://docs.cloud.google.com/run/docs/execute/jobs-on-schedule).

### Các dịch vụ đã ghi trong CV: câu hỏi tự kiểm tra

| Nhóm công nghệ           | Câu hỏi cần trả lời được                                                                      |
| ------------------------ | --------------------------------------------------------------------------------------------- |
| EC2, ECS, ECR, Docker    | VM khác container runtime thế nào? Image lưu ở đâu, ai chạy image, cập nhật/rollback thế nào? |
| ALB                      | Request được chuyển đến target nào? Health check kiểm tra gì?                                 |
| RDS                      | Khác engine PostgreSQL/MySQL ở vai trò gì? App lấy credential và quản lý connection thế nào?  |
| S3, CloudFront           | Object storage và CDN phục vụ các phần nào? Cache key, TTL và nội dung riêng tư xử lý ra sao? |
| Route 53, ACM            | DNS và chứng chỉ tham gia đoạn nào khi mở một domain HTTPS?                                   |
| API Gateway, Lambda      | Chọn mô hình API/function cho workload nào? Timeout, cold start và retry cần xét gì?          |
| WAF                      | Quy tắc lọc request giải quyết gì, vì sao vẫn cần authorization trong app?                    |
| IAM, Secrets Manager     | Ai được làm gì trên resource nào? Secret được cấp và luân chuyển như thế nào?                 |
| Cloud Run Service / Job  | API nhận request khác batch chạy đến hoàn tất như thế nào?                                    |
| Cloud Storage, Firestore | File video/kết quả và trạng thái job nên lưu ở đâu?                                           |
| Cloud Scheduler          | Ai kích hoạt, lịch chạy thế nào, job lỗi hoặc chạy trùng xử lý ra sao?                        |

Với mỗi dịch vụ, ghi một ví dụ từ công việc hoặc dự án cá nhân của bạn. Dịch vụ nào mới tìm hiểu thì ghi đúng mức độ; CV hiện có nhiều tên AWS nên cần tự kiểm tra phần này trước.

## 10. Vue 3, React và giao diện

### Vue 3 — ưu tiên dự án mới

- [ ] `ref`, `reactive`, `computed`, `watch`; state gốc và state suy ra.
- [ ] Props/emits, form validation, stable key cho danh sách video.
- [ ] Loading/error/empty states; tránh submit lặp.
- [ ] Cleanup khi đổi report hoặc rời trang; tránh response cũ ghi đè dữ liệu mới.
- [ ] Quản lý trạng thái từng file: đang upload, xong, lỗi, đang chấm điểm.

**Câu hỏi:** khi đổi report A sang B mà request A trả về sau B, em xử lý thế nào? Luyện hủy request hoặc bỏ qua response cũ. Với watcher có side effect, dùng cơ chế cleanup phù hợp phiên bản Vue. [Vue watchers](https://vuejs.org/guide/essentials/watchers.html).

### React — liên hệ UNIQLO/DHSOFT

- [ ] Props/state, controlled form, cập nhật state không mutate trực tiếp.
- [ ] Hook rules, dependency của effect, stale closure, list key.
- [ ] Khi nào cần effect, khi nào có thể tính giá trị ngay khi render.
- [ ] Cleanup request/subscription và cách debug render không mong muốn.

Effect dùng để đồng bộ với hệ thống bên ngoài; cần cleanup tương ứng. Trong Strict Mode ở development, React có thể chạy thêm chu kỳ setup/cleanup để giúp phát hiện vấn đề. [React effects](https://react.dev/learn/synchronizing-with-effects).

**HTML/CSS và thư viện UI:** tự dựng form có label, thông báo lỗi, thao tác bàn phím; giải thích Flex/Grid và responsive. Với SASS/Ant Design, kể một component đã tùy chỉnh. Với JSP/Thymeleaf, giải thích render phía server và cách truyền/escape dữ liệu trong công việc đã làm.

## 11. Kiểm thử — phần cần có ví dụ thật

| Công cụ trong CV   | Bài ôn                                                        |
| ------------------ | ------------------------------------------------------------- |
| JUnit              | Test case, lifecycle, parameterized tests, kiểm tra exception |
| Mockito            | Stub dependency, argument capture, verify hành vi có ý nghĩa  |
| AssertJ            | Assertion dễ đọc trên object/collection/exception             |
| Spring Boot Test   | Chọn test service đơn vị, web slice hoặc integration          |
| Jest/Vitest        | Async test, mock module, fake timer, cleanup giữa test        |
| Firestore Emulator | Kiểm tra query/write thực tế qua SDK, tách dữ liệu test       |
| Nightwatch         | Luồng browser, locator ổn định, chờ theo điều kiện            |

`@SpringBootTest` tải application context; các test slice tập trung phạm vi nhỏ hơn. Chọn theo lỗi cần bắt, không khởi động cả ứng dụng cho mọi phép kiểm tra service. [Spring Boot testing](https://docs.spring.io/spring-boot/reference/testing/spring-boot-applications.html).

Với Vitest, ôn sự khác nhau giữa xóa lịch sử mock, reset implementation và restore; tránh để mock/timer của test trước ảnh hưởng test sau. [Vitest mocking](https://vitest.dev/guide/mocking.html).

Firestore Emulator giúp kiểm tra truy cập dữ liệu cục bộ nhưng có khác biệt với dịch vụ thật, gồm hành vi transaction/index và giới hạn. Test trên emulator không xác nhận IAM hoặc việc triển khai cloud đã đúng. [Firestore Emulator](https://firebase.google.com/docs/emulator-suite/connect_firestore).

### Ma trận test cho result checker

| Tình huống                     | Kết quả mong muốn cần thống nhất              |
| ------------------------------ | --------------------------------------------- |
| Chưa có file kết quả           | Chưa đánh dấu thành công; có thể kiểm tra lại |
| JSON không hợp lệ              | Có thông tin lỗi gắn job ID                   |
| Succeeded, score hợp lệ        | Lưu score và chuyển đúng trạng thái           |
| Score bằng 0                   | Chấp nhận nếu hợp đồng dữ liệu cho phép       |
| Thiếu score hoặc NaN           | Không lưu kết quả thành công sai              |
| Inference báo Failed           | Lưu trạng thái thất bại, không dùng score cũ  |
| Firestore tạm lỗi              | Không mất dấu công việc; có phương án retry   |
| Một job lỗi trong batch        | Quyết định rõ có tiếp tục job khác không      |
| Checker xử lý lại cùng kết quả | Kết quả ổn định, tránh side effect lặp        |

**Câu hỏi phỏng vấn:** mock hết DB thì bỏ sót loại lỗi nào? Test của em đã từng bắt được bug gì? Nếu chưa có số liệu coverage đáng tin cậy, mô tả phạm vi test bằng hành vi cụ thể.

## 12. Docker, CI/CD, Git và vận hành

- [ ] Image/container; Dockerfile, layer/cache, `.dockerignore`, environment.
- [ ] Build source → bundle → image → registry → runtime.
- [ ] Jenkins pipeline: checkout, dependency, lint/test, build, deploy, kiểm tra sau deploy.
- [ ] Git: branch, merge/rebase, conflict, revert, đọc diff trước review.
- [ ] PM2: quản lý process/restart/log trong phần đã dùng.
- [ ] esbuild/Webpack/Vite: công cụ nào bundle backend/frontend, artifact nào được deploy.
- [ ] OpenAPI/Swagger: mô tả contract, schema, response lỗi và authentication.

**Tình huống sát GUIDE:** Dockerfile copy bundle tạo sẵn. Sửa source nhưng quên build có thể tạo image chứa code cũ. Giải thích cách CI bảo đảm đúng thứ tự và gắn artifact với commit.

Ôn thêm build stage tách biệt, giảm nội dung trong build context và dùng image nguồn phù hợp. Đây là kỹ thuật để thảo luận/cải thiện pipeline; không mặc định dự án đã áp dụng. [Docker build practices](https://docs.docker.com/build/building/best-practices/).

**Bài tập miệng:** local chạy được nhưng container không chạy. Nêu thứ tự kiểm tra command, bundle, Node version, env, import path, port, quyền file, credential và log.

## 13. System design, SOLID và cách làm việc

### Thiết kế luồng upload và chấm điểm — 20 phút

Đây là bài luyện giả định, không phải số liệu của dự án. Tự đặt giả định về số video/ngày, kích thước file, thời gian xử lý và yêu cầu lưu trữ trước khi chọn giải pháp.

1. Làm rõ chức năng: upload nhiều file, trạng thái từng file, retry, quyền truy cập.
2. Tách metadata và file; vẽ API, storage, DB, worker, inference.
3. Thiết kế state machine và quyền thực hiện từng transition.
4. So sánh polling với queue/callback: độ trễ, giao nhận lặp và độ phức tạp vận hành.
5. Thiết kế idempotency, giới hạn concurrency và retry có backoff.
6. Xét object mồ côi, hết hạn upload, xóa report khi job đang chạy.
7. Chọn log/metric: queue age, thời gian xử lý, tỷ lệ lỗi theo bước, job bị kẹt.
8. Nêu một đánh đổi và cách kiểm chứng bằng tải thử.

### Các khái niệm còn lại trong CV

| Chủ đề                          | Câu hỏi luyện                                                                                    |
| ------------------------------- | ------------------------------------------------------------------------------------------------ |
| Modular backend / microservices | Khi nào tách module đã đủ? Tách service làm phát sinh vấn đề gì?                                 |
| Database ownership              | Ai có quyền thay schema/ghi dữ liệu? Tránh service khác sửa trực tiếp DB bằng cách nào?          |
| Caching/CDN                     | Dữ liệu nào cache được, hết hạn thế nào, làm sao tránh lộ report riêng tư?                       |
| Load balancing                  | Session nằm đâu khi nhiều instance? Instance hỏng thì request xử lý thế nào?                     |
| Rate limiting                   | Giới hạn theo user/IP ở bước nào? Bảo vệ tạo job khác upload dung lượng lớn ra sao?              |
| SOLID / refactoring             | Lấy một đoạn code thật, nói vấn đề trước, cách tách trách nhiệm và test bảo vệ hành vi.          |
| Design patterns                 | Giải thích một Strategy/Adapter/Factory đã dùng hoặc bài luyện cụ thể, không chỉ đọc định nghĩa. |
| Agile/Scrum / review            | Khi yêu cầu chưa rõ hoặc không đồng ý review, em làm gì để thống nhất?                           |

### Chuẩn bị 5 câu chuyện kinh nghiệm

Dùng khung **bối cảnh → nhiệm vụ → hành động của mình → kết quả → bài học**. Chọn sự kiện thật; kết quả có thể là lỗi được sửa hoặc yêu cầu được làm rõ, không bắt buộc phải có phần trăm cải thiện.

1. Làm rõ yêu cầu với stakeholder/khách hàng Nhật ở UNIQLO.
2. Refactor code mà vẫn giữ hành vi nghiệp vụ.
3. Debug một lỗi liên quan API hoặc dữ liệu.
4. Viết test cho trường hợp dễ bỏ sót.
5. Phối hợp với đồng đội khi có bất đồng kỹ thuật hoặc deadline.

## 14. Coding interview — bài tập bổ sung

Phần này hỗ trợ vòng live coding, không phải kinh nghiệm bổ sung vào CV. Chọn Java hoặc JavaScript làm ngôn ngữ chính để luyện.

- [ ] Map/Set: đếm tần suất, loại trùng, tìm phần tử theo điều kiện.
- [ ] Array/string: two pointers, sliding window, xử lý đầu vào rỗng.
- [ ] Stack/queue: kiểm tra ngoặc, xử lý danh sách công việc.
- [ ] Sorting/binary search: giải thích điều kiện áp dụng và độ phức tạp.
- [ ] Tree/graph cơ bản nếu JD/vòng phỏng vấn có thuật toán.

Mỗi bài: hỏi lại đề → ví dụ/edge case → cách đơn giản → cải thiện → code → tự test → giải thích time/space complexity. Ưu tiên code đúng và giải thích rõ trước khi tối ưu.

## 15. Lịch ôn đề xuất trong 14 ngày

Giả định 2 giờ/ngày: 20 phút nhắc lại, 45 phút kiến thức, 40 phút bài tập, 15 phút trả lời thành tiếng. Nếu có JD hoặc ngày phỏng vấn cụ thể, điều chỉnh thứ tự theo phần còn yếu.

| Ngày | Trọng tâm                  | Sản phẩm tự kiểm tra                             |
| ---- | -------------------------- | ------------------------------------------------ |
| 1    | CV và phần giới thiệu      | Nói 90 giây; lập danh sách đóng góp thật         |
| 2    | Ads Video Analysis         | Vẽ flow không nhìn, trả lời 5 tình huống lỗi     |
| 3    | Java Core                  | Bài Map/Stream, giải thích equals/hashCode       |
| 4    | Spring MVC/Boot            | Thiết kế API có validation và xử lý lỗi          |
| 5    | Transaction, MyBatis/JPA   | Demo rollback; giải thích binding và N+1         |
| 6    | SQL                        | Hoàn thành 5 bài query/index ở mục 6             |
| 7    | Node.js/Express            | Bài async có giới hạn concurrency và lỗi HTTP    |
| 8    | REST/Security              | Vẽ login/session; thiết kế ownership và retry    |
| 9    | AWS/GCP và database        | Vẽ upload, giải thích trạng thái và quyền        |
| 10   | Testing                    | Hoàn thành ma trận test cho checker              |
| 11   | Vue/React                  | Giải thích request race, cleanup và upload state |
| 12   | Docker/CI/CD               | Trình bày pipeline và debug container            |
| 13   | System design + behavioral | Thiết kế 20 phút; kể 2 câu chuyện thật           |
| 14   | Mock interview             | 60 phút không xem tài liệu, ghi 5 điểm cần sửa   |

**Nếu chỉ còn 3 ngày:** ngày 1 ôn dự án và lời giới thiệu; ngày 2 Java/Spring/SQL hoặc Node theo JD; ngày 3 testing, security, system design và mock interview. Dành thời gian sửa lỗ hổng đã phát hiện thay vì thêm hàng loạt chủ đề mới.

## 16. Tự đánh giá trước buổi phỏng vấn

Chấm từng mục P0: **0** chưa giải thích được; **1** nhớ định nghĩa; **2** có ví dụ/code; **3** giải thích được lỗi và đánh đổi. Ôn lại những mục dưới 2 trước.

- [ ] Giới thiệu bản thân và dự án gần nhất bằng tiếng Việt/Anh.
- [ ] Phân biệt rõ kiến trúc toàn hệ thống và phần mình trực tiếp làm.
- [ ] Giải thích một API Java và một API Node từ request đến DB.
- [ ] Viết query SQL có JOIN/grouping và chọn index theo access pattern.
- [ ] Giải thích transaction, async, signed URL và authorization.
- [ ] Debug được luồng report → job → file kết quả → DB → UI.
- [ ] Trình bày một test thật, một lần refactor và một tình huống phối hợp.
- [ ] Nói được vai trò của từng dịch vụ cloud còn ghi trong CV.
- [ ] Có câu hỏi cho nhà tuyển dụng: trách nhiệm vị trí, stack chính, quy trình review/test, tiêu chí thành công trong 3 tháng đầu.

### Trang ghi chú cá nhân

| Nội dung                                                | Tự điền trước khi phỏng vấn |
| ------------------------------------------------------- | --------------------------- |
| JD / vị trí / ngày phỏng vấn                            | ...                         |
| Java, Spring, Node version từng dùng                    | ...                         |
| API tiêu biểu tôi trực tiếp làm                         | ...                         |
| Bug khó nhất và cách xác định nguyên nhân               | ...                         |
| Test từng bắt được lỗi                                  | ...                         |
| Refactor tiêu biểu và cách kiểm tra hành vi             | ...                         |
| Phần cloud trực tiếp làm / phần do người khác phụ trách | ...                         |
| Ba chủ đề còn yếu cần luyện tiếp                        | ...                         |
