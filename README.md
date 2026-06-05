# 大信阳官网

一个现代化的企业展示网站，采用前后端分离架构。

## 📁 项目结构

```
TRAE/
├── frontend/          # 前端项目（React + Vite）
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── ...
│   └── package.json
├── backend/           # 后端项目（Node.js + Express + SQLite）
│   ├── src/
│   │   ├── server.js
│   │   └── scripts/
│   ├── database/      # SQLite 数据库文件
│   └── package.json
└── README.md
```

## 🚀 快速开始

### 前置要求

- Node.js 16+
- npm 或 yarn

### 1. 安装依赖

#### 后端

```bash
cd backend
npm install
```

#### 前端

```bash
cd frontend
npm install
```

### 2. 初始化数据库（仅首次）

```bash
cd backend
npm run db:init
```

### 3. 启动开发服务器

#### 后端（终端 1）

```bash
cd backend
npm run dev
```

后端服务将运行在 `http://localhost:3001`

#### 前端（终端 2）

```bash
cd frontend
npm run dev
```

前端服务将运行在 `http://localhost:5173`

## 📡 API 接口

### 基础路径

`http://localhost:3001/api`

### 接口列表

| 方法 | 路径 | 描述 |
|------|------|------|
| GET | `/health` | 健康检查 |
| GET | `/messages` | 获取所有留言 |
| POST | `/messages` | 提交新留言 |
| GET | `/messages/:id` | 获取单个留言详情 |

## 🛠 技术栈

### 前端
- React 18
- Vite
- TypeScript
- Tailwind CSS
- React Router

### 后端
- Node.js
- Express.js
- SQLite (better-sqlite3)
- CORS

## 📱 功能模块

- ✅ 首页展示
- ✅ 公司简介
- ✅ 产品/服务展示
- ✅ 企业优势
- ✅ 成功案例
- ✅ 新闻动态
- ✅ 联系我们（含留言功能）
- ✅ 响应式设计

## 🎯 下一步建议

- [ ] 管理后台（查看和管理留言）
- [ ] 用户认证系统
- [ ] 更多内容管理功能
- [ ] 搜索功能
- [ ] SEO 优化

## 📄 许可证

MIT
