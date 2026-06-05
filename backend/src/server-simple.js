const http = require('http');

// 内存存储留言
let messages = [
  {
    id: 1,
    name: '张三',
    email: 'zhangsan@example.com',
    phone: '13800138001',
    subject: '产品咨询',
    message: '您好！我想咨询一下关于微信公众号代运营的服务。',
    status: 'pending',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 2,
    name: '李四',
    email: 'lisi@example.com',
    phone: '13800138002',
    subject: '活动合作',
    message: '我们公司想做一场线下活动，想了解一下你们的活动策划执行服务。',
    status: 'pending',
    created_at: new Date(Date.now() - 3600000).toISOString(),
    updated_at: new Date(Date.now() - 3600000).toISOString(),
  },
];

let nextId = 3;

const PORT = 3001;

// 设置 CORS 头
const setCorsHeaders = (res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
};

// 解析请求体
const parseRequestBody = (req) => {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => body += chunk.toString());
    req.on('end', () => {
      try {
        resolve(JSON.parse(body));
      } catch (e) {
        reject(e);
      }
    });
  });
};

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  
  setCorsHeaders(res);

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  if (url.pathname === '/api/health' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok', message: '大信阳后端运行正常！' }));
    return;
  }

  if (url.pathname === '/api/messages' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: true, data: [...messages] }));
    return;
  }

  if (url.pathname === '/api/messages' && req.method === 'POST') {
    try {
      const body = await parseRequestBody(req);
      const { name, email, phone, subject, message } = body;

      if (!name || !email || !phone || !subject || !message) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, error: '所有字段都是必填项' }));
        return;
      }

      const newMessage = {
        id: nextId++,
        name,
        email,
        phone,
        subject,
        message,
        status: 'pending',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      messages.unshift(newMessage); // 添加到开头

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        success: true,
        message: '留言提交成功！',
        data: { id: newMessage.id }
      }));
    } catch (error) {
      console.error('处理请求错误:', error);
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: '服务器错误' }));
    }
    return;
  }

  const messageMatch = url.pathname.match(/^\/api\/messages\/(\d+)$/);
  if (messageMatch && req.method === 'GET') {
    const id = parseInt(messageMatch[1]);
    const message = messages.find(m => m.id === id);
    
    if (!message) {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: '留言不存在' }));
      return;
    }

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: true, data: message }));
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ success: false, error: '接口不存在' }));
});

server.listen(PORT, () => {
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
