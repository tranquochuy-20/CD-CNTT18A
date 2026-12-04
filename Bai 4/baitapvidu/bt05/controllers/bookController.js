
const Book = require("../models/Book");

exports.index = (req, res) => {
    const books = Book.getAll();

    res.render("books/index", {
        title: "Quản lý sách",
        books,
        keyword: ""
    });
};

exports.detail = (req, res, next) => {
    const book = Book.getById(req.params.id);

    if (!book) {
        const error = new Error("Không tìm thấy sách!");
        error.status = 404;
        return next(error);
    }

    res.render("books/detail", {
        title: "Chi tiết sách",
        book
    });
};

exports.createForm = (req, res) => {
    res.render("books/form", {
        title: "Thêm sách",
        heading: "THÊM SÁCH MỚI",
        action: "/books/add",
        book: {},
        isEdit: false
    });
};

function validateBook(data) {
    const { ma, ten, tacGia, theLoai, nam, soLuong } = data;

    if (!ma || !ma.trim() || !ten || !ten.trim() ||
        !tacGia || !tacGia.trim() || !theLoai || !theLoai.trim()) {
        return "Vui lòng nhập đầy đủ thông tin sách!";
    }

    const year = Number(nam);
    const quantity = Number(soLuong);

    if (!Number.isInteger(year) || year < 1 || year > new Date().getFullYear()) {
        return "Năm xuất bản không hợp lệ!";
    }

    if (!Number.isInteger(quantity) || quantity < 0) {
        return "Số lượng phải là số nguyên không âm!";
    }

    return null;
}

exports.add = (req, res, next) => {
    const errorMessage = validateBook(req.body);

    if (errorMessage) {
        return res.status(400).render("books/form", {
            title: "Thêm sách",
            heading: "THÊM SÁCH MỚI",
            action: "/books/add",
            book: req.body,
            isEdit: false,
            error: errorMessage
        });
    }

    const ma = req.body.ma.trim();

    if (Book.getAll().some(book =>
        book.ma.toLowerCase() === ma.toLowerCase()
    )) {
        return res.status(400).render("books/form", {
            title: "Thêm sách",
            heading: "THÊM SÁCH MỚI",
            action: "/books/add",
            book: req.body,
            isEdit: false,
            error: "Mã sách đã tồn tại!"
        });
    }

    Book.add({
        ma,
        ten: req.body.ten.trim(),
        tacGia: req.body.tacGia.trim(),
        theLoai: req.body.theLoai.trim(),
        nam: Number(req.body.nam),
        soLuong: Number(req.body.soLuong)
    });

    res.redirect("/books");
};

exports.editForm = (req, res, next) => {
    const book = Book.getById(req.params.id);

    if (!book) {
        const error = new Error("Không tìm thấy sách!");
        error.status = 404;
        return next(error);
    }

    res.render("books/form", {
        title: "Sửa sách",
        heading: "CẬP NHẬT SÁCH",
        action: `/books/${book.id}/edit`,
        book,
        isEdit: true
    });
};

exports.update = (req, res, next) => {
    const book = Book.getById(req.params.id);

    if (!book) {
        const error = new Error("Không tìm thấy sách!");
        error.status = 404;
        return next(error);
    }

    const errorMessage = validateBook(req.body);

    if (errorMessage) {
        return res.status(400).render("books/form", {
            title: "Sửa sách",
            heading: "CẬP NHẬT SÁCH",
            action: `/books/${book.id}/edit`,
            book: { ...req.body, id: book.id },
            isEdit: true,
            error: errorMessage
        });
    }

    const ma = req.body.ma.trim();

    if (Book.getAll().some(item =>
        item.id !== book.id &&
        item.ma.toLowerCase() === ma.toLowerCase()
    )) {
        return res.status(400).render("books/form", {
            title: "Sửa sách",
            heading: "CẬP NHẬT SÁCH",
            action: `/books/${book.id}/edit`,
            book: { ...req.body, id: book.id },
            isEdit: true,
            error: "Mã sách đã tồn tại!"
        });
    }

    Book.update(book.id, {
        ma,
        ten: req.body.ten.trim(),
        tacGia: req.body.tacGia.trim(),
        theLoai: req.body.theLoai.trim(),
        nam: Number(req.body.nam),
        soLuong: Number(req.body.soLuong)
    });

    res.redirect("/books");
};

exports.remove = (req, res, next) => {
    const success = Book.delete(req.params.id);

    if (!success) {
        const error = new Error("Không tìm thấy sách cần xóa!");
        error.status = 404;
        return next(error);
    }

    res.redirect("/books");
};

exports.search = (req, res) => {
    const keyword = (req.query.q || "").trim();

    const books = keyword
        ? Book.search(keyword)
        : Book.getAll();

    res.render("books/index", {
        title: "Tìm kiếm sách",
        books,
        keyword
    });
};
