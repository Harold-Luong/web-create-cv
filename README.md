# CV Studio

CV Studio là ứng dụng tạo CV trực tiếp trên trình duyệt bằng Vue 3. Người dùng có thể chọn mẫu, nhập nội dung, tùy chỉnh giao diện, xem trước trên khổ A4 và lưu CV thành PDF.

Ứng dụng hiện chạy hoàn toàn ở phía client, không yêu cầu tài khoản, backend hay cơ sở dữ liệu.

## Tính năng

### Chỉnh sửa nội dung

- Thông tin cá nhân: họ tên, vị trí ứng tuyển, email, điện thoại và địa chỉ.
- Ảnh đại diện trên các mẫu có hỗ trợ.
- Giới thiệu bản thân.
- Kinh nghiệm làm việc: mỗi nơi làm việc chứa nhiều dự án với tên, vai trò, liên kết và mô tả riêng. Dự án hiển thị ngay bên dưới nơi làm việc trên CV.
- Học vấn.
- Kỹ năng và chứng chỉ.
- Nhóm kỹ năng (ví dụ Languages, Backend, Cloud & Infrastructure) và điểm nổi bật kỹ thuật.
- Dự án cá nhân / độc lập; có thể chuyển dự án đã lưu vào một nơi làm việc trong mục Kinh nghiệm.
- Chỉnh sửa nhanh một số nội dung trực tiếp trên bản xem trước bằng `contenteditable`.

### Tùy chỉnh giao diện

- Màu chủ đạo và màu nền header.
- Font và cỡ chữ.
- Khoảng cách giữa các section.
- Bố cục một hoặc hai cột.
- Hiện hoặc ẩn tiêu đề section.
- Hiện, ẩn, căn lề và thay đổi thứ tự section.
- Kéo thả để thay đổi thứ tự các block trong header.
- Điều chỉnh chiều cao, margin và padding của header theo đơn vị `mm`.

Header luôn tự bám theo chiều rộng trang A4, vì vậy không có tùy chọn chỉnh chiều rộng riêng. Cột avatar và contact co theo nội dung; cột tên nhận phần không gian còn lại.

### Lưu và xuất CV

- Tự động lưu vào `localStorage` sau mỗi thay đổi.
- Khôi phục dữ liệu khi tải lại trang.
- Chế độ xem trước giúp ẩn hai bảng chỉnh sửa.
- Xuất CV bằng CSS Print trên đúng khổ A4.

### Ôn phỏng vấn

Mở tab **Ôn phỏng vấn** từ trang chủ, thư viện mẫu, CV ví dụ hoặc editor để truy cập `/interview`.

- **Lộ trình**: đọc trực tiếp [INTERVIEW_PREP.md](INTERVIEW_PREP.md), gồm 16 nhóm kiến thức và lịch ôn 14 ngày.
- **Trả lời mẫu**: đọc [INTERVIEW_ANSWERS.md](INTERVIEW_ANSWERS.md), với câu trả lời theo từng chủ đề, ví dụ SQL/code, hướng dẫn trình bày và kể kinh nghiệm.
- **Luyện trả lời**: chọn câu hỏi, ghi ý trả lời, mở đáp án và tự chấm mức 0–3. Ghi chú/điểm lưu riêng tại key `web-create-cv:interview-practice`; không thay đổi CV đang lưu.
- Tìm kiếm theo chủ đề/nội dung, hỗ trợ tiếng Việt không dấu; tải bản Markdown để ôn offline.
- URL giữ chế độ, chủ đề và câu hỏi qua query `mode`, `topic`, `question`, có thể lưu hoặc chia sẻ đường dẫn. Ghi chú cá nhân không nằm trong URL.

Hai file Markdown là nguồn nội dung của trang; cập nhật file rồi build để xuất bản nội dung mới. Trang đọc hỗ trợ heading, danh sách, checklist tĩnh, bảng, trích dẫn, link, code và sơ đồ luồng tuyến tính đang dùng trong tài liệu. HTML thô được escape; không có chức năng upload hoặc thực thi Markdown bên ngoài. Chế độ luyện lưu trên trình duyệt, chưa đồng bộ giữa thiết bị và không tự đánh giá câu trả lời bằng AI.

## Các mẫu CV

| Mẫu                | Bố cục                         | Đặc điểm                                                                       |
| ------------------ | ------------------------------ | ------------------------------------------------------------------------------ |
| Modern Blue        | Hai cột, sidebar trái          | Header màu toàn chiều rộng, phù hợp công nghệ và sản phẩm                      |
| Clean Minimal      | Dải thông tin ba cột phía trên | Header tối, Kỹ năng–Học vấn–Chứng chỉ nằm thành một dải, nội dung chính ở dưới |
| Elegant Violet     | Hai cột, sidebar phải          | Header bo góc, font serif, timeline và section mang phong cách thanh lịch      |
| FAANG Professional | Một cột                        | ATS-friendly, header trắng, nội dung cô đọng và không sử dụng ảnh đại diện     |

Mẫu FAANG cố định header nền trắng. Các điều khiển ảnh đại diện và màu nền header được ẩn khi sử dụng mẫu này.

Mẫu FAANG có bản CV ví dụ đầy đủ của **LUONG NGUYEN DUC TRONG — Software Engineer | Backend / Full-Stack** tại `/examples/faang`. Nhấn **Xem CV ví dụ** trên thẻ FAANG trong thư viện mẫu để xem thông tin cá nhân, Summary, 10 nhóm Technical Skills, 4 nơi làm việc cùng dự án và học vấn. Nội dung kỹ năng được gộp vào Technical Skills, gồm cả System Design; mục Engineering Highlights được để trống và ẩn trong bản ví dụ để tránh lặp lại. Bản xem này không thay đổi CV đang lưu. Nút **Chỉnh sửa bản ví dụ** tạo bản chỉnh sửa trong editor; nếu trình duyệt đã có CV, ứng dụng yêu cầu xác nhận trước khi thay thế. CV giữ đầy đủ nội dung và có thể in thành nhiều trang A4.

Dự án hiện tại **Ads Video Analysis — AWS / GCP** đứng đầu danh sách dự án dưới EVERISE VIETNAM với vai trò **Full-Stack Developer**, thời gian **Feb 2026 – Present**. Nội dung dựa trên GUIDE.md do người dùng cung cấp, tập trung vào đóng góp ở API tạo/tra cứu job, signed upload URL, đồng bộ kết quả GCS → Firestore, thư viện job-lib, giao diện Vue 3, kiểm thử Vitest/Firestore Emulator và cấu hình build/tài liệu scheduler. Summary được giữ ngắn gọn và Technical Skills bổ sung công nghệ liên quan. Mô tả không quy phần phát triển model inference hay kết quả triển khai production cho người dùng.

## Công nghệ

- Vue 3 và Composition API.
- Vite.
- Vue Router.
- Pinia.
- CSS scoped và CSS Print.
- Native HTML Drag and Drop.
- LocalStorage.

Dự án hiện không sử dụng backend, Tiptap, Vue Draggable Plus hoặc thư viện tạo PDF bên thứ ba.

## Yêu cầu môi trường

- Node.js `^22.18.0` hoặc `>=24.12.0`.
- npm đi kèm với Node.js.

## Cài đặt và chạy

```bash
npm install
npm run dev
```

Vite sẽ hiển thị địa chỉ chạy local, thường là:

```text
http://localhost:5173
```

Build production:

```bash
npm run build
npm run preview
```

## Deploy Firebase Hosting

Website: <https://cv-studio-6a539.web.app>. Firebase project và Hosting site: `cv-studio-6a539`.

Với Firebase CLI đã cài và đăng nhập bằng tài khoản có quyền deploy:

```bash
npm run build
firebase deploy --only hosting --project cv-studio-6a539
```

`firebase.json` triển khai thư mục `dist` và rewrite các route về `index.html`, bao gồm `/examples/faang` và `/editor/:id`. Lệnh trên chỉ cập nhật Hosting của CV Studio.

Trên PowerShell, dùng `npm.cmd` và `firebase.cmd` nếu execution policy chặn các script `.ps1`.

## Các lệnh npm

| Lệnh                         | Chức năng                                                                           |
| ---------------------------- | ----------------------------------------------------------------------------------- |
| `npm run dev`                | Chạy development server                                                             |
| `npm run build`              | Build ứng dụng production                                                           |
| `npm run preview`            | Xem thử bản production build                                                        |
| `npm run lint`               | Kiểm tra và tự sửa lỗi ESLint có thể sửa                                            |
| `npm run fm`                 | Format thư mục `src` bằng Prettier                                                  |
| `npm run test:cv-header`     | Kiểm tra migration và SSR rendering của header CV                                   |
| `npm run test:cv-experience` | Kiểm tra dự án trong kinh nghiệm, migration, lưu trữ và hiển thị trên bốn mẫu       |
| `npm run test:faang-example` | Kiểm tra nội dung CV ví dụ FAANG, bản xem và bản sao chỉnh sửa                      |
| `npm run test:interview`     | Kiểm tra tài liệu, hiển thị Markdown an toàn, route ôn tập và dữ liệu luyện trả lời |

## Routes

| Route             | Nội dung                                            |
| ----------------- | --------------------------------------------------- |
| `/`               | Trang giới thiệu                                    |
| `/templates`      | Thư viện mẫu CV                                     |
| `/examples/faang` | CV ví dụ đầy đủ của mẫu FAANG, có thể xem và in     |
| `/interview`      | Lộ trình ôn, trả lời mẫu và luyện phỏng vấn theo CV |
| `/editor/:id`     | Trang chỉnh sửa mẫu đã chọn                         |

Khi chọn mẫu, URL sử dụng ID tương ứng:

```text
/editor/modern
/editor/minimal
/editor/elegant
/editor/faang
```

## Cách sử dụng

1. Truy cập `/templates` và chọn một mẫu CV.
2. Nhập thông tin tại bảng **Nội dung CV** bên trái.
3. Tùy chỉnh màu sắc, font, header và section tại bảng **Giao diện** bên phải.
4. Nhấn trực tiếp vào nội dung hỗ trợ chỉnh sửa trên trang A4 nếu cần.
5. Dùng **Xem trước** để kiểm tra CV không có giao diện editor.
6. Nhấn **Tải PDF** và chọn **Save as PDF / Lưu dưới dạng PDF** trong hộp thoại in của trình duyệt.

## Xuất PDF

Nút **Tải PDF** gọi:

```js
window.print()
```

CSS in đặt trang thành A4 và ẩn toolbar, sidebar cùng các hướng dẫn của editor:

```css
@page {
  size: A4;
  margin: 0;
}
```

Để kết quả chính xác, nên chọn:

- Destination: **Save as PDF**.
- Paper size: **A4**.
- Margins: **None**.
- Scale: **100%**.
- Bật **Background graphics** nếu trình duyệt không tự in màu nền.

Ứng dụng mở hộp thoại in của trình duyệt, chưa tự tạo và tải xuống file PDF ở phía server.

Với CV FAANG dài, nội dung nơi làm việc và dự án được phép tiếp tục ở trang sau để tránh khoảng trắng lớn. Tiêu đề đi cùng phần nội dung tiếp theo và khoảng đệm trên/dưới được giữ ở mỗi trang in.

## Lưu trữ dữ liệu

CV được lưu dưới dạng JSON với key:

```text
web-create-cv:document
```

Store tự bổ sung các trường mới bằng hàm normalize để dữ liệu được tạo từ phiên bản cũ vẫn có thể sử dụng.

Dự án thuộc nơi làm việc được lưu trong `experience[].projects`. Dự án độc lập trong `projects` vẫn được giữ nguyên khi mở CV cũ; chọn **Chuyển vào nơi làm việc** tại dự án để gắn vào đúng công ty. Mục Dự án riêng không hiển thị trên CV khi không có dự án độc lập. Xóa nơi làm việc sẽ xóa cả các dự án bên trong.

Nhóm kỹ năng được lưu trong `skillGroups` và điểm nổi bật kỹ thuật trong `highlights`; CV cũ được bổ sung hai danh sách rỗng. Nội dung ví dụ nằm trong `src/data/faangExample.js` và được sao chép khi dùng làm CV chỉnh sửa.

Ảnh đại diện được chuyển thành Data URL và lưu cùng tài liệu. Do giới hạn dung lượng của LocalStorage, nên sử dụng ảnh đã được tối ưu kích thước.

## Cấu trúc dự án

```text
src/
├── assets/styles/main.css       CSS global, design token và CSS Print
├── components/
│   ├── cv/
│   │   ├── CvPreview.vue        Trang A4, header và bố cục theo template
│   │   └── CvSection.vue        Hiển thị từng loại section
│   ├── AppHeader.vue            Toolbar, preview, reset và xuất PDF
│   ├── AppLeftBar.vue           Form chỉnh sửa nội dung
│   ├── AppRightBar.vue          Theme, header, layout và thứ tự section
│   └── AppFooter.vue            Trạng thái lưu và hướng dẫn khổ giấy
├── layout/DefaultLayout.vue     Bố cục editor ba vùng
├── pages/
│   ├── HomePage.vue
│   ├── TemplatesPage.vue
│   └── EditorPage.vue
├── router/index.js
├── stores/cv.js                 Dữ liệu CV, migration và LocalStorage
├── App.vue
└── main.js
```

## Kiểm tra trước khi bàn giao

```bash
npm run build
npm run test:cv-header
npm run test:cv-experience
npm run test:faang-example
npm run test:interview
npx eslint src
```

## Giới hạn hiện tại

- Chưa có đăng nhập, backend hoặc database.
- Chỉ quản lý một tài liệu CV trong LocalStorage.
- Chưa có undo/redo.
- Chưa import CV từ Word hoặc PDF.
- Chưa chia sẻ CV bằng đường dẫn.
- Việc tạo PDF phụ thuộc vào hộp thoại in của trình duyệt.
- Chưa có editor rich text hoặc canvas kéo thả tự do.

## Hướng phát triển

- Quản lý nhiều CV.
- Backend và đồng bộ tài khoản.
- Rich-text editor cho mô tả dài.
- Undo/redo và lịch sử phiên bản.
- Xuất PDF tự động bằng trình duyệt headless.
- Import và phân tích CV có sẵn.
