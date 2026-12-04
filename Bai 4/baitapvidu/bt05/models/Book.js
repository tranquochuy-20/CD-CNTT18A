
let books = [
    { id: 1, ma: "S001", ten: "Lập trình JavaScript", tacGia: "Nguyễn Văn A", theLoai: "Công nghệ", nam: 2023, soLuong: 10 },
    { id: 2, ma: "S002", ten: "Học NodeJS cơ bản", tacGia: "Trần Văn B", theLoai: "Công nghệ", nam: 2024, soLuong: 8 },
    { id: 3, ma: "S003", ten: "Đắc Nhân Tâm", tacGia: "Dale Carnegie", theLoai: "Kỹ năng", nam: 2020, soLuong: 15 },
    { id: 4, ma: "S004", ten: "Nhà Giả Kim", tacGia: "Paulo Coelho", theLoai: "Tiểu thuyết", nam: 2019, soLuong: 12 },
    { id: 5, ma: "S005", ten: "Tuổi Trẻ Đáng Giá Bao Nhiêu", tacGia: "Rosie Nguyễn", theLoai: "Kỹ năng", nam: 2021, soLuong: 9 },
    { id: 6, ma: "S006", ten: "Lập Trình Python", tacGia: "Nguyễn Văn C", theLoai: "Công nghệ", nam: 2022, soLuong: 7 },
    { id: 7, ma: "S007", ten: "Dế Mèn Phiêu Lưu Ký", tacGia: "Tô Hoài", theLoai: "Văn học", nam: 2020, soLuong: 20 },
    { id: 8, ma: "S008", ten: "Harry Potter", tacGia: "J.K. Rowling", theLoai: "Fantasy", nam: 2018, soLuong: 11 },
    { id: 9, ma: "S009", ten: "Clean Code", tacGia: "Robert C. Martin", theLoai: "Công nghệ", nam: 2021, soLuong: 6 },
    { id: 10, ma: "S010", ten: "Tôi Thấy Hoa Vàng Trên Cỏ Xanh", tacGia: "Nguyễn Nhật Ánh", theLoai: "Văn học", nam: 2019, soLuong: 14 }
];

class Book {
    static getAll() {
        return books;
    }

    static getById(id) {
        return books.find(book => book.id === Number(id));
    }

    static add(data) {
        const newId = books.length > 0
            ? Math.max(...books.map(book => book.id)) + 1
            : 1;

        const book = {
            id: newId,
            ...data
        };

        books.push(book);
        return book;
    }

    static update(id, data) {
        const index = books.findIndex(book => book.id === Number(id));

        if (index === -1) return false;

        books[index] = {
            ...books[index],
            ...data
        };

        return true;
    }

    static delete(id) {
        const index = books.findIndex(book => book.id === Number(id));

        if (index === -1) return false;

        books.splice(index, 1);
        return true;
    }

    static search(keyword) {
        const key = keyword.toLowerCase();

        return books.filter(book =>
            book.ma.toLowerCase().includes(key) ||
            book.ten.toLowerCase().includes(key) ||
            book.tacGia.toLowerCase().includes(key) ||
            book.theLoai.toLowerCase().includes(key)
        );
    }
}

module.exports = Book;
