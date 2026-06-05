const Database = require('better-sqlite3');
const path = require('path');

// 创建数据库连接
const dbPath = path.join(__dirname, '../../database/data.db');
const db = new Database(dbPath);

console.log('🚀 开始初始化数据库...');

// 创建留言表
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

console.log('✅ 留言表创建成功！');

// 插入一些示例数据
const insertStmt = db.prepare(`
  INSERT INTO messages (name, email, phone, subject, message)
  VALUES (?, ?, ?, ?, ?)
`);

// 示例留言
const sampleMessages = [
  {
    name: '张三',
    email: 'zhangsan@example.com',
    phone: '13800138001',
    subject: '产品咨询',
    message: '您好！我想咨询一下关于微信公众号代运营的服务。'
  },
  {
    name: '李四',
    email: 'lisi@example.com',
    phone: '13800138002',
    subject: '活动合作',
    message: '我们公司想做一场线下活动，想了解一下你们的活动策划执行服务。'
  }
];

sampleMessages.forEach(msg => {
  insertStmt.run(msg.name, msg.email, msg.phone, msg.subject, msg.message);
  console.log(`✅ 已插入留言：${msg.name}`);
});

console.log('🎉 数据库初始化完成！');
db.close();
