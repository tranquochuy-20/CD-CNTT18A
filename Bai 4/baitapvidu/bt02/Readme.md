# BÀI THỰC HÀNH 04 - BT02 NODEJS

## 1. Thông tin sinh viên

- Họ và tên: Huy Trần
- Lớp: CD-CNTT18A
- Trường: Cao đẳng Kỹ thuật Công nghệ Nha Trang
- Môn học: NodeJS
- Bài tập: Bt02 - Quản lý sản phẩm

## 2. Mô tả ứng dụng

Xây dựng ứng dụng quản lý sản phẩm sử dụng NodeJS và Express.

Các chức năng:
- Quản lý mảng dữ liệu gồm 10 sản phẩm.
- Hiển thị danh sách tại /products.
- Xem chi tiết tại /products/:id.
- Tìm kiếm theo tên tại /search?name=...
- Lọc sản phẩm theo giá tại /filter?maxPrice=...
- Xử lý sản phẩm không tồn tại.
- Xử lý lỗi đường dẫn 404.

## 3. Các lệnh thực hiện

Khởi tạo dự án:

```bash
npm init -y
```

Cài đặt thư viện:

```bash
npm install
```

Khởi động ứng dụng:

```bash
npm start
```

Địa chỉ localhost:

http://localhost:3000

## 4. Kiểm tra kết quả

| Chức năng | Đường dẫn |
|---|---|
| Trang chủ | / |
| Danh sách sản phẩm | /products |
| Chi tiết sản phẩm | /products/1 |
| Tìm kiếm | /search?name=iPhone |
| Lọc giá | /filter?maxPrice=1000000 |
| Kiểm tra lỗi | /products/100 |

## 5. Hình ảnh minh chứng

Thư mục images gồm:

1. Chạy server thành công.
2. Hiển thị danh sách sản phẩm.
3. Xem chi tiết sản phẩm.
4. Tìm kiếm sản phẩm.
5. Lọc sản phẩm theo giá.
6. Kiểm tra trường hợp không tìm thấy.

## 6. Triển khai Free Hosting

Sử dụng Render để triển khai ứng dụng.

Các bước:
1. Đưa source code lên GitHub.
2. Đăng nhập Render.
3. Tạo Web Service.
4. Kết nối repository GitHub.
5. Root Directory: Bai04/Bt02.
6. Build Command: npm install.
7. Start Command: npm start.
8. Chọn gói Free nếu có.
9. Nhấn Deploy.

Link ứng dụng Render:

https://bt02-nodejs.onrender.com

Sau khi triển khai thành công, thay dòng trên bằng đường link Render thực tế.

## 7. Kết luận

Hoàn thành ứng dụng quản lý sản phẩm bằng NodeJS và Express.

Đã xây dựng các chức năng hiển thị, tìm kiếm, lọc giá, xem chi tiết và xử lý lỗi.
