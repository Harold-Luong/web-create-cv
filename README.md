# CV Studio

CV Studio là ứng dụng tạo CV trực tiếp trên trình duyệt bằng Vue 3. Người dùng có thể chọn mẫu, nhập nội dung, tùy chỉnh giao diện, xem trước trên khổ A4 và lưu CV thành PDF.

Ứng dụng hiện chạy hoàn toàn ở phía client, không yêu cầu tài khoản, backend hay cơ sở dữ liệu.

## Tính năng

### Chỉnh sửa nội dung

- Thông tin cá nhân: họ tên, vị trí ứng tuyển, email, điện thoại và địa chỉ.
- Ảnh đại diện trên các mẫu có hỗ trợ.
- Giới thiệu bản thân.
- Kinh nghiệm làm việc.
- Học vấn.
- Kỹ năng và chứng chỉ.
- Dự án cá nhân.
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

## Các mẫu CV

| Mẫu                | Bố cục                         | Đặc điểm                                                                       |
| ------------------ | ------------------------------ | ------------------------------------------------------------------------------ |
| Modern Blue        | Hai cột, sidebar trái          | Header màu toàn chiều rộng, phù hợp công nghệ và sản phẩm                      |
| Clean Minimal      | Dải thông tin ba cột phía trên | Header tối, Kỹ năng–Học vấn–Chứng chỉ nằm thành một dải, nội dung chính ở dưới |
| Elegant Violet     | Hai cột, sidebar phải          | Header bo góc, font serif, timeline và section mang phong cách thanh lịch      |
| FAANG Professional | Một cột                        | ATS-friendly, header trắng, nội dung cô đọng và không sử dụng ảnh đại diện     |

Mẫu FAANG cố định header nền trắng. Các điều khiển ảnh đại diện và màu nền header được ẩn khi sử dụng mẫu này.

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

## Các lệnh npm

| Lệnh                     | Chức năng                                         |
| ------------------------ | ------------------------------------------------- |
| `npm run dev`            | Chạy development server                           |
| `npm run build`          | Build ứng dụng production                         |
| `npm run preview`        | Xem thử bản production build                      |
| `npm run lint`           | Kiểm tra và tự sửa lỗi ESLint có thể sửa          |
| `npm run fm`             | Format thư mục `src` bằng Prettier                |
| `npm run test:cv-header` | Kiểm tra migration và SSR rendering của header CV |

## Routes

| Route         | Nội dung                    |
| ------------- | --------------------------- |
| `/`           | Trang giới thiệu            |
| `/templates`  | Thư viện mẫu CV             |
| `/editor/:id` | Trang chỉnh sửa mẫu đã chọn |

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

## Lưu trữ dữ liệu

CV được lưu dưới dạng JSON với key:

```text
web-create-cv:document
```

Store tự bổ sung các trường mới bằng hàm normalize để dữ liệu được tạo từ phiên bản cũ vẫn có thể sử dụng.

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
