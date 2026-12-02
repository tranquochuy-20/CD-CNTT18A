const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

let requestCount = 0;

app.use((req, res, next) => {
    requestCount++;

    const time = new Date().toLocaleString('vi-VN');

    console.log('------------------------------');
    console.log('Thời gian:', time);
    console.log('Phương thức:', req.method);
    console.log('Đường dẫn:', req.url);
    console.log('Tổng yêu cầu:', requestCount);

    next();
});

app.get('/', (req, res) => {
    res.status(200).send(`
        <h1>TRẦN QUỐC HUY</h1>
        <h2>Bài thực hành 04 - Bt03</h2>
        <p>Ứng dụng NodeJS Middleware</p>

        <a href="/news">Trang tin tức</a><br><br>
        <a href="/admin">Trang quản trị</a><br><br>
        <a href="/stats">Thống kê</a>
    `);
});

app.get('/news', (req, res) => {
    res.status(200).send(`
        <h1>TRANG TIN TỨC</h1>
        <p>Chào mừng bạn đến với trang tin tức!</p>
        <p>Đây là nội dung tin tức mẫu.</p>
        <a href="/">Quay lại trang chủ</a>
    `);
});

app.get('/admin', (req, res) => {
    const accessCode = req.query.code;

    if (accessCode !== '123456') {
        return res.status(403).send(`
            <h1>403 - FORBIDDEN</h1>
            <p>Bạn không có quyền truy cập trang quản trị!</p>

            <form action="/admin" method="GET">
                <label>Nhập mã truy cập:</label><br><br>
                <input type="password" name="code"
                    placeholder="Nhập mã truy cập" required>
                <button type="submit">Đăng nhập</button>
            </form>

            <br><a href="/">Quay lại trang chủ</a>
        `);
    }

    res.status(200).send(`
        <h1>TRANG QUẢN TRỊ</h1>
        <p>Đăng nhập thành công!</p>
        <p>Chào mừng bạn đến trang Admin.</p>
        <a href="/">Quay lại trang chủ</a>
    `);
});

app.get('/stats', (req, res) => {
    res.status(200).send(`
        <h1>THỐNG KÊ SERVER</h1>
        <h2>Tổng số yêu cầu: ${requestCount}</h2>
        <p>Số lượng yêu cầu đã gửi đến máy chủ.</p>
        <a href="/">Quay lại trang chủ</a>
    `);
});

app.use((req, res) => {
    res.status(404).send(`
        <h1>404 - NOT FOUND</h1>
        <p>Đường dẫn bạn truy cập không tồn tại!</p>
        <a href="/">Quay lại trang chủ</a>
    `);
});

app.listen(PORT, () => {
    console.log(`Server đang chạy tại http://localhost:${PORT}`);
});