
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

const { engine } = require("express-handlebars");

app.engine("handlebars", engine({
    defaultLayout: "main"
}));

app.set("view engine", "handlebars");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
    res.render("index", {
        title: "Ứng dụng tính điểm sinh viên"
    });
});

app.post("/tinh-diem", (req, res, next) => {
    try {
        const { hoTen, diemTX, diemGK, diemCK } = req.body;

        if (!hoTen || !hoTen.trim()) {
            throw new Error("Vui lòng nhập họ tên!");
        }

        const tx = Number(diemTX);
        const gk = Number(diemGK);
        const ck = Number(diemCK);

        if (
            diemTX === "" || diemGK === "" || diemCK === "" ||
            !Number.isFinite(tx) ||
            !Number.isFinite(gk) ||
            !Number.isFinite(ck)
        ) {
            throw new Error("Điểm phải là số hợp lệ!");
        }

        if (
            tx < 0 || tx > 10 ||
            gk < 0 || gk > 10 ||
            ck < 0 || ck > 10
        ) {
            throw new Error("Điểm phải nằm trong khoảng từ 0 đến 10!");
        }

        const dtb = tx * 0.2 + gk * 0.3 + ck * 0.5;

        let xepLoai;

        if (dtb >= 8) {
            xepLoai = "Giỏi";
        } else if (dtb >= 6.5) {
            xepLoai = "Khá";
        } else if (dtb >= 5) {
            xepLoai = "Trung bình";
        } else {
            xepLoai = "Yếu";
        }

        res.render("index", {
            title: "Ứng dụng tính điểm sinh viên",
            result: {
                hoTen: hoTen.trim(),
                diemTX: tx,
                diemGK: gk,
                diemCK: ck,
                dtb: dtb.toFixed(2),
                xepLoai: xepLoai
            }
        });

    } catch (error) {
        next(error);
    }
});

app.use((err, req, res, next) => {
    console.error(err.message);

    res.status(400).render("index", {
        title: "Ứng dụng tính điểm sinh viên",
        error: err.message
    });
});

app.use((req, res) => {
    res.status(404).send("Không tìm thấy trang yêu cầu!");
});

app.listen(PORT, () => {
    console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
