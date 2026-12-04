
const express = require("express");
const path = require("path");

const { engine } = require("express-handlebars");
const bookRoutes = require("./routes/bookRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.engine("handlebars", engine({
    defaultLayout: "main",
    layoutsDir: path.join(__dirname, "views/layouts")
}));

app.set("view engine", "handlebars");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));

app.use((req, res, next) => {
    const time = new Date().toLocaleString("vi-VN");

    console.log(
        `[${time}] ${req.method} ${req.url}`
    );

    next();
});

app.use("/books", bookRoutes);

app.get("/", (req, res) => {
    res.redirect("/books");
});

app.use((req, res, next) => {
    const error = new Error("Không tìm thấy trang yêu cầu!");
    error.status = 404;
    next(error);
});

app.use((err, req, res, next) => {
    console.error("LỖI:", err.message);

    res.status(err.status || 500).send(`
        <html lang="vi">
        <head>
            <meta charset="UTF-8">
            <title>Thông báo lỗi</title>
        </head>
        <body style="font-family:Arial;text-align:center;padding:50px">
            <h1>ĐÃ XẢY RA LỖI</h1>
            <p>${err.status || 500}: Không thể xử lý yêu cầu.</p>
            <a href="/books">Quay lại trang quản lý sách</a>
        </body>
        </html>
    `);
});

app.listen(PORT, () => {
    console.log("================================");
    console.log("ỨNG DỤNG QUẢN LÝ SÁCH");
    console.log(`Server: http://localhost:${PORT}`);
    console.log("================================");
});
