const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/auth');

// 模擬貼文資料庫
let posts = [
  { id: '1', userId: 'system', content: '歡迎使用 ThreadLite！', likes: 0, createdAt: new Date() },
];

// 取得公開動態牆
router.get('/', (req, res) => {
  res.json({ posts });
});

// 建立貼文 (需登入)
router.post('/', verifyToken, (req, res) => {
  const { content } = req.body;
  if (!content) return res.status(400).json({ error: '內容不可為空' });

  const newPost = {
    id: Date.now().toString(),
    userId: req.userId,
    content,
    likes: 0,
    createdAt: new Date(),
  };
  posts.unshift(newPost);
  res.status(201).json({ message: '發文成功', post: newPost });
});

// 按讚 (需登入)
router.post('/:id/like', verifyToken, (req, res) => {
  const post = posts.find(p => p.id === req.params.id);
  if (!post) return res.status(404).json({ error: '貼文不存在' });

  post.likes += 1;
  res.json({ message: '按讚成功', likes: post.likes });
});

module.exports = router;
