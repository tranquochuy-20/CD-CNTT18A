# BÀI THỰC HÀNH 04 - BT05: QUẢN LÝ SÁCH THEO MVC

## 1. Thông tin sinh viên

- Họ và tên: Trần Quốc Huy
- Lớp: CD-CNTT18A
- Môn học: NodeJS
- Bài thực hành: Bt05
- Công nghệ: Node.js, Express, Handlebars, HTML, CSS

## 2. Giới thiệu ứng dụng

Xây dựng website quản lý sách sử dụng mô hình MVC.

Các chức năng:
- Xem danh sách sách.
- Xem chi tiết sách.
- Thêm sách mới.
- Sửa thông tin sách.
- Xóa sách.
- Tìm kiếm sách.
- Kiểm tra dữ liệu đầu vào.
- Middleware ghi nhật ký truy cập.
- Middleware xử lý lỗi.

## 3. Cấu trúc thư mục MVC

```text
Bt05/
├── models/
│   └── Book.js
├── views/
│   ├── layouts/
│   │   └── main.handlebars
│   └── books/
│       ├── index.handlebars
│       ├── detail.handlebars
│       └── form.handlebars
├── controllers/
│   └── bookController.js
├── routes/
│   └── bookRoutes.js
├── public/
│   └── style.css
├── app.js
├── package.json
├── package-lock.json
└── README.md
```

## 4. Các lệnh thực hiện

### Bước 1: Khởi tạo dự án

```bash
npm init -y
```

### Bước 2: Cài đặt thư viện

```bash
npm install express express-handlebars
```

### Bước 3: Khởi động chương trình

```bash
npm start
```

### Bước 4: Mở trình duyệt

http://localhost:3000

## 5. Kết quả chạy trên máy cá nhân (localhost)

### Hình 1: Giao diện danh sách 10 quyển sách

![Danh sách sách](images/hinh1.png)

### Hình 2: Giao diện xem chi tiết sách

![Chi tiết sách](images/hinh2.png)

### Hình 3: Giao diện thêm sách

![Thêm sách](images/hinh3.png)

### Hình 4: Giao diện sửa sách

![Sửa sách](images/hinh4.png)

### Hình 5: Chức năng xóa sách

![Xóa sách](images/hinh5.png)

### Hình 6: Chức năng tìm kiếm sách

![Tìm kiếm](images/hinh6.png)

### Hình 7: Middleware ghi nhật ký và kiểm tra lỗi

![Middleware](images/hinh7.png)

## 6. Kiểm thử ứng dụng

Ứng dụng được chia sẻ cho ít nhất 3 bạn học kiểm thử.

| Người kiểm thử | Chức năng | Phản hồi |
|---|---|---|
| Bạn 1 | Thêm sách | Bổ sung phản hồi thực tế |
| Bạn 2 | Tìm kiếm, sửa sách | Bổ sung phản hồi thực tế |
| Bạn 3 | Xóa sách, kiểm tra dữ liệu | Bổ sung phản hồi thực tế |

### Cải tiến sau kiểm thử

Ghi lại những nội dung đã cải tiến dựa trên phản hồi thực tế.

## 7. Triển khai ứng dụng trên Free Hosting

Hosting: Render.

Các bước triển khai:

1. Đăng nhập Render bằng GitHub.
2. Tạo Web Service.
3. Kết nối repository NodeJS.
4. Chọn thư mục gốc Bai04/Bt05.
5. Build Command: `npm install`.
6. Start Command: `npm start`.
7. Chọn gói Free nếu có.
8. Nhấn Deploy Web Service.
9. Kiểm tra ứng dụng sau khi triển khai.

### Đường link ứng dụng

Dán đường link Render thực tế tại đây:

 https://bt05-g84i.onrender.com

## 8. Kết luận

Đã xây dựng ứng dụng quản lý sách bằng Node.js và Express theo mô hình MVC.

Ứng dụng có đầy đủ chức năng xem danh sách, xem chi tiết, thêm, sửa, xóa và tìm kiếm sách.

Đã sử dụng Handlebars để xây dựng giao diện, Middleware để ghi nhật ký, xử lý lỗi và kiểm tra dữ liệu đầu vào.

Đã thực hiện kiểm thử ứng dụng và triển khai trên dịch vụ hosting miễn phí.
