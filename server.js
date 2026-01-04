const express = require('express');
const path = require('path');
const app = express();

// Thiết lập cổng cho server
const PORT = process.env.PORT || 3000;

// Cấu hình thư mục 'public' để chứa CSS, Hình ảnh, HTML
app.use(express.static(path.join(__dirname, 'public')));

// Route mặc định để chạy file index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Khởi động server
app.listen(PORT, () => {
    console.log(`Server đang chạy tại: http://localhost:${PORT}`);
});