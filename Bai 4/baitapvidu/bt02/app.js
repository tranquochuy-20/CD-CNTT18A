
const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

// DANH SÁCH 10 SẢN PHẨM
const products = [
  { id: 1, name: 'iPhone 15', price: 18000000, category: 'Điện thoại', icon: '📱' },
  { id: 2, name: 'Samsung Galaxy S24', price: 20000000, category: 'Điện thoại', icon: '📱' },
  { id: 3, name: 'MacBook Air M2', price: 25000000, category: 'Laptop', icon: '💻' },
  { id: 4, name: 'Dell Inspiron', price: 15000000, category: 'Laptop', icon: '💻' },
  { id: 5, name: 'Tai nghe Bluetooth', price: 500000, category: 'Phụ kiện', icon: '🎧' },
  { id: 6, name: 'Chuột Logitech', price: 300000, category: 'Phụ kiện', icon: '🖱️' },
  { id: 7, name: 'Bàn phím cơ', price: 900000, category: 'Phụ kiện', icon: '⌨️' },
  { id: 8, name: 'iPad Air', price: 14000000, category: 'Máy tính bảng', icon: '📲' },
  { id: 9, name: 'Apple Watch', price: 8000000, category: 'Đồng hồ', icon: '⌚' },
  { id: 10, name: 'Loa Bluetooth', price: 1200000, category: 'Phụ kiện', icon: '🔊' }
];

function formatPrice(price) {
  return price.toLocaleString('vi-VN') + ' VNĐ';
}

// GIAO DIỆN CHUNG
function layout(title, content) {
  return `
  <!DOCTYPE html>
  <html lang="vi">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title}</title>
    <style>
      * { box-sizing: border-box; }
      body {
        margin: 0;
        font-family: Arial, sans-serif;
        background: #f1f5f9;
        color: #1e293b;
      }
      header {
        background: #2563eb;
        color: white;
        padding: 25px 15px;
        text-align: center;
      }
      nav {
        background: #1e40af;
        padding: 15px;
        text-align: center;
      }
      nav a {
        color: white;
        text-decoration: none;
        margin: 0 15px;
        font-weight: bold;
      }
      nav a:hover { color: #facc15; }
      .container {
        max-width: 1100px;
        margin: 30px auto;
        padding: 15px;
      }
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        gap: 20px;
      }
      .card {
        background: white;
        padding: 22px;
        border-radius: 12px;
        box-shadow: 0 3px 10px #00000012;
        text-align: center;
      }
      .icon { font-size: 48px; }
      .price {
        color: #dc2626;
        font-size: 19px;
        font-weight: bold;
      }
      .btn {
        display: inline-block;
        background: #2563eb;
        color: white;
        padding: 11px 18px;
        text-decoration: none;
        border-radius: 7px;
        margin-top: 10px;
      }
      .btn:hover { background: #1d4ed8; }
      .search-box {
        background: white;
        padding: 20px;
        border-radius: 10px;
        margin-bottom: 25px;
      }
      input {
        padding: 12px;
        border: 1px solid #cbd5e1;
        border-radius: 6px;
        width: 65%;
        max-width: 350px;
      }
      button {
        padding: 12px 20px;
        background: #2563eb;
        color: white;
        border: none;
        border-radius: 6px;
        cursor: pointer;
      }
      .detail {
        background: white;
        max-width: 550px;
        margin: auto;
        padding: 35px;
        border-radius: 12px;
        text-align: center;
      }
      footer {
        background: #1e293b;
        color: white;
        text-align: center;
        padding: 20px;
        margin-top: 50px;
      }
      @media(max-width: 600px) {
        nav a { display: inline-block; margin: 7px; }
        input { width: 100%; margin-bottom: 10px; }
      }
    </style>
  </head>
  <body>
    <header>
      <h1>🛒 QUẢN LÝ SẢN PHẨM</h1>
      <p>Họ tên: Huy Trần | Lớp: CD-CNTT18A</p>
    </header>
    <nav>
      <a href="/">Trang chủ</a>
      <a href="/products">Sản phẩm</a>
      <a href="/search?name=iPhone">Tìm kiếm</a>
      <a href="/filter?maxPrice=1000000">Lọc giá</a>
    </nav>
    <div class="container">
      ${content}
    </div>
    <footer>
      <p>NodeJS - Bài thực hành 04 - Bt02</p>
      <p>© 2026 - Huy Trần</p>
    </footer>
  </body>
  </html>`;
}

function showProducts(list) {
  return `
    <div class="grid">
      ${list.map(p => `
        <div class="card">
          <div class="icon">${p.icon}</div>
          <h3>${p.name}</h3>
          <p>Mã sản phẩm: SP${String(p.id).padStart(3, '0')}</p>
          <p>Danh mục: ${p.category}</p>
          <p class="price">${formatPrice(p.price)}</p>
          <a class="btn" href="/products/${p.id}">Xem chi tiết</a>
        </div>
      `).join('')}
    </div>`;
}

// TRANG CHỦ
app.get('/', (req, res) => {
  res.send(layout('Trang chủ', `
    <div class="detail">
      <h2>Chào mừng đến với cửa hàng</h2>
      <p>Ứng dụng quản lý sản phẩm sử dụng NodeJS và Express.</p>
      <p>Hiện có ${products.length} sản phẩm trong hệ thống.</p>
      <a class="btn" href="/products">Xem tất cả sản phẩm</a>
    </div>
  `));
});

app.get('/products', (req, res) => {
  res.send(layout('Danh sách sản phẩm', `
    <h2>📦 DANH SÁCH SẢN PHẨM</h2>
    ${showProducts(products)}
  `));
});

app.get('/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).send(layout('Không tìm thấy', `
      <div class="detail">
        <h2>❌ Không tìm thấy sản phẩm!</h2>
        <a class="btn" href="/products">Quay lại</a>
      </div>
    `));
  }

  res.send(layout('Chi tiết sản phẩm', `
    <div class="detail">
      <div class="icon">${product.icon}</div>
      <h2>${product.name}</h2>
      <p>Mã sản phẩm: SP${String(product.id).padStart(3, '0')}</p>
      <p>Danh mục: ${product.category}</p>
      <p class="price">${formatPrice(product.price)}</p>
      <a class="btn" href="/products">Quay lại danh sách</a>
    </div>
  `));
});

app.get('/search', (req, res) => {
  const name = req.query.name;

  if (!name || !name.trim()) {
    return res.status(400).send(layout('Tìm kiếm', `
      <h2>Vui lòng nhập tên sản phẩm!</h2>
      <a class="btn" href="/products">Quay lại</a>
    `));
  }

  const result = products.filter(p =>
    p.name.toLowerCase().includes(name.trim().toLowerCase())
  );

  if (result.length === 0) {
    return res.status(404).send(layout('Không tìm thấy', `
      <h2>Không tìm thấy sản phẩm: ${name}</h2>
      <a class="btn" href="/products">Quay lại</a>
    `));
  }

  res.send(layout('Kết quả tìm kiếm', `
    <h2>🔍 KẾT QUẢ TÌM KIẾM: ${name}</h2>
    ${showProducts(result)}
  `));
});

app.get('/filter', (req, res) => {
  const value = req.query.maxPrice;
  const maxPrice = Number(value);

  if (
    value === undefined ||
    value.trim() === '' ||
    !Number.isFinite(maxPrice) ||
    maxPrice < 0
  ) {
    return res.status(400).send(layout('Lọc giá', `
      <h2>Vui lòng nhập mức giá hợp lệ!</h2>
      <a class="btn" href="/products">Quay lại</a>
    `));
  }

  const result = products.filter(p => p.price <= maxPrice);

  if (result.length === 0) {
    return res.status(404).send(layout('Không tìm thấy', `
      <h2>Không có sản phẩm phù hợp với giá ${formatPrice(maxPrice)}</h2>
      <a class="btn" href="/products">Quay lại</a>
    `));
  }

  res.send(layout('Lọc sản phẩm', `
    <h2>💰 SẢN PHẨM GIÁ TỐI ĐA ${formatPrice(maxPrice)}</h2>
    ${showProducts(result)}
  `));
});

// LỖI 404
app.use((req, res) => {
  res.status(404).send(layout('Lỗi 404', `
    <div class="detail">
      <h1>404</h1>
      <h2>Không tìm thấy trang bạn yêu cầu!</h2>
      <a class="btn" href="/">Về trang chủ</a>
    </div>
  `));
});

app.listen(PORT, () => {
  console.log('================================');
  console.log('ỨNG DỤNG QUẢN LÝ SẢN PHẨM');
  console.log(`Server: http://localhost:${PORT}`);
  console.log('================================');
});
