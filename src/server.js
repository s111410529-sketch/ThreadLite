require('dotenv').config();
const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const postRoutes = require('./routes/posts');

const app = express();
const PORT = process.env.PORT || 3000;

// 中介層設定
app.use(cors());
app.use(express.json());

app.use(express.static('public'));

// 路由
app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);

// 健康檢查
app.get('/', (req, res) => {
  res.json({ status: 'OK', message: 'ThreadLite API is running' });
});

// 錯誤處理
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: '伺服器內部錯誤' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
