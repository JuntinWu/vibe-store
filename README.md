# 會員管理系統

一個完整的會員管理系統，提供管理員登入、會員 CRUD、搜尋與分頁功能。

## 技術棧

- **前端**: React.js + Vite + React Router + Axios
- **後端**: Node.js + Express + Prisma ORM
- **資料庫**: MySQL
- **身份驗證**: JWT

## 專案結構

```
.
├── backend/          # Express 後端
│   ├── src/
│   │   ├── controllers/    # 控制器
│   │   ├── routes/         # 路由
│   │   ├── middleware/     # 中間件
│   │   ├── utils/          # 工具函數
│   │   └── index.js        # 入口文件
│   ├── prisma/
│   │   ├── schema.prisma   # 資料庫模型
│   │   └── seed.js         # 初始資料
│   ├── Dockerfile
│   └── package.json
│
└── frontend/         # React 前端
    ├── src/
    │   ├── pages/          # 頁面組件
    │   ├── components/     # 通用組件
    │   ├── contexts/       # Context API
    │   ├── utils/          # 工具函數
    │   └── App.jsx         # 主應用
    └── package.json
```

## 快速開始

### 前置需求

- Node.js >= 20
- MySQL >= 8.0

### 1. 設定資料庫

建立 MySQL 資料庫：

```sql
CREATE DATABASE member_system CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 2. 後端設定

```bash
cd backend

# 安裝依賴
npm install

# 設定環境變數（複製並修改 .env）
# DATABASE_URL="mysql://root:password@localhost:3306/member_system"
# JWT_SECRET="your-secret-key"
# JWT_EXPIRES_IN="7d"
# PORT=3000

# 執行資料庫遷移
npx prisma migrate dev --name init

# 建立初始資料（管理員帳號 + 測試會員）
npx prisma db seed

# 啟動後端
npm run dev
```

預設管理員帳號：
- 帳號: `admin`
- 密碼: `admin123`

### 3. 前端設定

```bash
cd frontend

# 安裝依賴
npm install

# 設定環境變數（複製並修改 .env）
# VITE_API_URL=http://localhost:3000

# 啟動前端
npm run dev
```

前端預設運行在 `http://localhost:5173`

## API 端點

### 身份驗證
- `POST /api/auth/login` - 管理員登入

### 會員管理（需要 JWT 驗證）
- `GET /api/members` - 取得會員列表（支援分頁）
- `GET /api/members/search?q=keyword` - 搜尋會員
- `GET /api/members/:id` - 取得單一會員
- `POST /api/members` - 新增會員
- `PUT /api/members/:id` - 更新會員
- `DELETE /api/members/:id` - 刪除會員

## 資料庫模型

### Admin（管理員）
- id (主鍵)
- username (唯一)
- password (bcrypt 加密)
- createdAt
- updatedAt

### Member（會員）
- id (主鍵)
- name (姓名)
- phone (電話)
- email (唯一)
- birthday (生日，可選)
- notes (備註，可選)
- createdAt
- updatedAt

## Docker 部署

### 建置映像

```bash
cd backend
docker build -t member-system-backend .
```

### 執行容器

```bash
docker run -d \
  -p 3000:3000 \
  -e DATABASE_URL="mysql://user:password@host:3306/member_system" \
  -e JWT_SECRET="your-secret-key" \
  -e JWT_EXPIRES_IN="7d" \
  --name member-backend \
  member-system-backend
```

## Zeabur 部署

1. 將專案推送到 GitHub
2. 在 Zeabur 建立新專案
3. 連結 GitHub repository
4. 設定環境變數（DATABASE_URL, JWT_SECRET 等）
5. 部署後端服務
6. 部署前端服務（設定 VITE_API_URL 指向後端）

## 功能清單

### 管理員功能
- ✅ 登入/登出
- ✅ JWT Token 驗證

### 會員管理
- ✅ 會員列表（分頁）
- ✅ 搜尋會員（姓名、電話、Email、備註）
- ✅ 新增會員
- ✅ 編輯會員
- ✅ 刪除會員

## 開發指令

### 後端
```bash
npm run dev          # 開發模式（nodemon）
npm start            # 生產模式
npx prisma studio    # 開啟 Prisma Studio（資料庫 GUI）
npx prisma migrate dev  # 建立新的遷移
npx prisma db seed   # 執行 seed 腳本
```

### 前端
```bash
npm run dev          # 開發模式
npm run build        # 建置生產版本
npm run preview      # 預覽生產版本
```

## 安全性

- ✅ 密碼使用 bcrypt 加密（salt rounds: 10）
- ✅ JWT Token 驗證
- ✅ API 端點保護
- ✅ CORS 設定
- ✅ SQL Injection 防護（Prisma）
- ✅ XSS 防護（React）

## 授權

MIT License
