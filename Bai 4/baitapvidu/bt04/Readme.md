# BÀI THỰC HÀNH 04 - BT04: TÍNH ĐIỂM SINH VIÊN

## 1. Thông tin sinh viên

- Họ và tên: Trần Quốc Huy
- Lớp: CD-CNTT18A
- Môn học: NodeJS
- Bài thực hành: Bt04
- Công nghệ: Node.js, Express, Handlebars, HTML, CSS

## 2. Giới thiệu chương trình

Xây dựng ứng dụng tính điểm trung bình và xếp loại học tập của sinh viên.

Các chức năng:
- Nhập họ tên sinh viên.
- Nhập điểm thường xuyên (20%).
- Nhập điểm giữa kỳ (30%).
- Nhập điểm cuối kỳ (50%).
- Tính điểm trung bình.
- Xếp loại học tập.
- Kiểm tra dữ liệu đầu vào.
- Sử dụng Middleware xử lý lỗi.
- Sử dụng phương thức POST để gửi dữ liệu.

## 3. Công thức tính điểm

ĐTB = Điểm thường xuyên × 20% + Điểm giữa kỳ × 30% + Điểm cuối kỳ × 50%.

### Quy tắc xếp loại

- Từ 8.0 trở lên: Giỏi.
- Từ 6.5 đến dưới 8.0: Khá.
- Từ 5.0 đến dưới 6.5: Trung bình.
- Dưới 5.0: Yếu.

## 4. Cấu trúc thư mục

```text
Bt04/
├── views/
│   ├── layouts/
│   │   └── main.handlebars
│   └── index.handlebars
├── public/
│   └── style.css
├── app.js
├── package.json
├── package-lock.json
└── README.md
```

## 5. Các lệnh thực hiện trên máy cá nhân

### Bước 1: Khởi tạo dự án

```bash
npm init -y
```

### Bước 2: Cài đặt thư viện

```bash
npm install express express-handlebars
```

### Bước 3: Khởi chạy chương trình

```bash
npm start
```

### Bước 4: Truy cập ứng dụng

http://localhost:3000

## 6. Kết quả chạy trên localhost

### Hình 1: Giao diện nhập thông tin sinh viên

![Giao diện nhập thông tin](images/hinh1.png)

### Hình 2: Nhập điểm và gửi biểu mẫu

![Nhập dữ liệu](images/hinh2.png)

### Hình 3: Kết quả tính điểm trung bình và xếp loại

![Kết quả tính điểm](images/hinh3.png)

### Hình 4: Kiểm tra dữ liệu đầu vào và thông báo lỗi

![Kiểm tra lỗi](images/hinh4.png)

## 7. Triển khai ứng dụng trên Free Hosting

Hosting sử dụng: Render.

Các bước thực hiện:

1. Đăng nhập Render bằng tài khoản GitHub.
2. Tạo Web Service mới.
3. Kết nối repository NodeJS.
4. Chọn thư mục gốc Bai04/Bt04.
5. Build Command: `npm install`.
6. Start Command: `npm start`.
7. Chọn gói Free nếu có.
8. Nhấn Deploy Web Service.
9. Kiểm tra ứng dụng sau khi triển khai thành công.

### Đường link ứng dụng

Dán link Render thực tế của bạn tại đây:

https://bt04.onrender.com

## 8. Kết luận

Đã hoàn thành ứng dụng tính điểm trung bình và xếp loại học tập bằng Node.js, Express và Handlebars.

Ứng dụng sử dụng phương thức POST để tiếp nhận dữ liệu, tính điểm theo trọng số, kiểm tra dữ liệu đầu vào và sử dụng Middleware để xử lý lỗi.

Đã thực hiện triển khai ứng dụng trên Render và cập nhật mã nguồn thông qua GitHub.
