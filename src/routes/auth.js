const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// 模擬資料庫 (實際應使用 SQL 查詢)
const users = [];

// 註冊
router.post('/register', async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ error: '欄位不可為空' });
  }

  // 模擬檢查使用者是否存在
  const exists = users.find(u => u.email === email);
  if (exists) return res.status(400).json({ error: 'Email 已註冊' });

  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = { id: Date.now().toString(), username, email, password: hashedPassword };
  users.push(newUser);

  res.status(201).json({ message: '註冊成功', user: { id: newUser.id, username, email } });
});

// 登入
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  const user = users.find(u => u.email === email);
  if (!user) return res.status(401).json({ error: '帳號或密碼錯誤' });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(401).json({ error: '帳號或密碼錯誤' });

  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });
  res.json({ message: '登入成功', token, user: { id: user.id, username: user.username } });
});

module.exports = router;
