const express = require('express');
const cors = require('cors');
const Database = require('better-sqlite3');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// 中间件
app.use(cors());
app.use(express.json());

// 数据库连接
const dbPath = path.join(__dirname, '../database/data.db');
const db = new Database(dbPath);

// 确保表存在（防止表不存在的错误）
db.exec(`
  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    status TEXT DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

console.log('✅ 数据库连接成功！');

// API 路由
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: '大信阳后端运行正常！' });
});

// 获取所有留言
app.get('/api/messages', (req, res) => {
  try {
    const stmt = db.prepare('SELECT * FROM messages ORDER BY created_at DESC');
    const messages = stmt.all();
    res.json({ success: true, data: messages });
  } catch (error) {
    console.error('查询留言失败:', error);
    res.status(500).json({ success: false, error: '查询失败' });
  }
});

// 提交新留言
app.post('/api/messages', (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    // 简单验证
    if (!name || !email || !phone || !subject || !message) {
      return res.status(400).json({
        success: false,
        error: '所有字段都是必填项'
      });
    }

    const stmt = db.prepare(`
      INSERT INTO messages (name, email, phone, subject, message)
      VALUES (?, ?, ?, ?, ?)
    `);

    const result = stmt.run(name, email, phone, subject, message);

    res.json({
      success: true,
      message: '留言提交成功！',
      data: { id: result.lastInsertRowid }
    });
  } catch (error) {
    console.error('提交留言失败:', error);
    res.status(500).json({ success: false, error: '提交失败' });
  }
});

// 获取单个留言详情
app.get('/api/messages/:id', (req, res) => {
  try {
    const { id } = req.params;
    const stmt = db.prepare('SELECT * FROM messages WHERE id = ?');
    const message = stmt.get(id);

    if (!message) {
      return res.status(404).json({ success: false, error: '留言不存在' });
    }

    res.json({ success: true, data: message });
  } catch (error) {
    console.error('查询留言详情失败:', error);
    res.status(500).json({ success: false, error: '查询失败' });
  }
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`
  🎉 大信阳后端服务器已启动！
  📍 访问地址：http://localhost:${PORT}
  🔗 API 文档：
     - GET /api/health - 健康检查
     - GET /api/messages - 获取所有留言
     - POST /api/messages - 提交新留言
     - GET /api/messages/:id - 获取留言详情
  `);
});
