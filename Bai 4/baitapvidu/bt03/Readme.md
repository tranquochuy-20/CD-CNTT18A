# BÀI THỰC HÀNH 04 - BT03 NODEJS MIDDLEWARE

## 1. Thông tin sinh viên

- Họ và tên: Trần Quốc Huy
- Lớp: CD-CNTT18A
- Môn học: NodeJS
- Bài thực hành: Bt03 - Middleware

## 2. Nội dung thực hiện

- Xây dựng trang chủ `/`.
- Xây dựng trang tin tức `/news`.
- Xây dựng trang quản trị `/admin`.
- Xây dựng trang thống kê `/stats`.
- Tạo Middleware ghi nhật ký thời gian, phương thức HTTP và đường dẫn.
- Tạo Middleware đếm số lượng yêu cầu.
- Kiểm soát truy cập trang Admin bằng mã giả lập `123456`.
- Xử lý HTTP 200, 403 và 404.

## 3. Các lệnh thực hiện

```bash
npm init -y
npm install express
npm start
```

## 4. Kết quả chạy trên máy cá nhân

Địa chỉ: http://localhost:3000

Các trang kiểm tra:

- Trang chủ: `/`
- Tin tức: `/news`
- Quản trị: `/admin`
- Quản trị thành công: `/admin?code=123456`
- Thống kê: `/stats`
- Kiểm tra 404: `/abc`

## 5. Hình ảnh minh chứng

Lưu ảnh trong thư mục `images`:

- 01-home.png
- 02-news.png
- 03-admin-403.png
- 04-admin-success.png
- 05-stats.png
- 06-404.png

## 6. Triển khai trên Render

- Hosting: Render
- Build Command: `npm install`
- Start Command: `npm start`
- Link ứng dụng: https://nodejs-bt03.onrender.com

## 7. Kết quả

Ứng dụng chạy thành công trên localhost và Render. Các Middleware hoạt động đúng yêu cầu, ghi nhận nhật ký truy cập, đếm số lượng yêu cầu và kiểm soát quyền truy cập trang quản trị.
