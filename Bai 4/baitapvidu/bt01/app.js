
const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.static('public'));

function taoTrang(tieuDe, noiDung) {
    return `
    <!DOCTYPE html>
    <html lang="vi">
    <head>
        <meta charset="UTF-8">
        <title>${tieuDe}</title>
        <link rel="stylesheet" href="/style.css">
    </head>
    <body>
        <header>
            <h1>WEBSITE CÁ NHÂN</h1>
            <p>Họ tên: Huy Trần</p>
        </header>

        <nav>
            <a href="/">Trang chủ</a>
            <a href="/about">Giới thiệu</a>
            <a href="/skills">Kỹ năng</a>
            <a href="/hobbies">Sở thích</a>
            <a href="/contact">Liên hệ</a>
        </nav>

        <main>
            ${noiDung}
        </main>

        <footer>
            <p>Website NodeJS - Express</p>
        </footer>
    </body>
    </html>
    `;
}

// Trang chủ
app.get('/', (req, res) => {
    res.send(taoTrang('Trang chủ', `
        <h2>Xin chào!</h2>
        <p>Chào mừng đến với website cá nhân của tôi.</p>
        <p>Tôi đang học lập trình Node.js và Express.</p>
    `));
});

app.get('/about', (req, res) => {
    res.send(taoTrang('Giới thiệu', `
        <h2>Giới thiệu bản thân</h2>
        <p>Xin chào, tôi là Huy Trần.</p>
        <p>Tôi là sinh viên ngành Công nghệ thông tin.</p>
        <p>Tôi đang học lập trình Web và Node.js.</p>
    `));
});

app.get('/skills', (req, res) => {
    res.send(taoTrang('Kỹ năng', `
        <h2>Kỹ năng</h2>
        <ul>
            <li>HTML và CSS</li>
            <li>JavaScript</li>
            <li>Node.js</li>
            <li>Express</li>
        </ul>
    `));
});

app.get('/hobbies', (req, res) => {
    res.send(taoTrang('Sở thích', `
        <h2>Sở thích</h2>
        <ul>
            <li>Nghe nhạc</li>
            <li>Chơi game</li>
            <li>Học lập trình</li>
            <li>Xem phim</li>
        </ul>
    `));
});

app.get('/contact', (req, res) => {
    res.send(taoTrang('Liên hệ', `
        <h2>Liên hệ</h2>
        <p>Email: tranquocuuy12@gmail.com</p>
        <p>Địa chỉ: Nha Trang</p>
    `));
});

app.use((req, res) => {
    res.status(404).send(taoTrang('404', `
        <h2>404 - Không tìm thấy trang</h2>
        <p>Đường dẫn bạn truy cập không tồn tại.</p>
        <a href="/">Quay về trang chủ</a>
    `));
});

app.listen(PORT, () => {
    console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
