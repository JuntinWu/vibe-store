# 會員系統網站開發規格書

## 專案概述

開發一個完整的會員管理系統，提供管理員登入後進行會員的新增、編輯、刪除、搜尋與列表功能。

## 技術棧

- **前端**：React.js (搭配 React Router、Axios)
- **後端**：Node.js + Express + Prisma ORM
- **資料庫**：MySQL
- **身份驗證**：JWT
- **部署平台**：Zeabur (Docker)

## 功能需求

### 管理員功能
- 管理員登入（JWT 驗證）
- 登入後可進行會員管理操作

### 會員管理功能
- **新增會員**：建立新的會員資料
- **編輯會員**：修改現有會員資料
- **刪除會員**：移除會員資料
- **搜尋會員**：根據條件搜尋會員
- **列表會員**：顯示所有會員（含分頁功能）

### 會員資料欄位
- 電話
- 姓名
- 生日
- 備註說明
- Email

## 開發步驟規劃

### 階段一：專案初始化與資料庫設計

#### 步驟 1：設計並建立專案架構
- 建立前端 React 專案（推薦使用 Vite）
- 建立後端 Express 專案
- 設定專案目錄結構

#### 步驟 2：設定資料庫與 Prisma ORM
- 安裝 Prisma CLI
- 初始化 Prisma
- 設定 MySQL 連線

#### 步驟 3：設計會員資料表模型
- 建立 Member 模型
- 欄位：id, phone, name, birthday, notes, email, createdAt, updatedAt
- 設定資料驗證規則

#### 步驟 4：設計管理員資料表模型與身份驗證機制
- 建立 Admin 模型
- 欄位：id, username, password (bcrypt 加密), createdAt, updatedAt
- 設定 JWT 策略

### 階段二：後端 API 開發

#### 步驟 5：實作後端 API - 管理員登入功能
- POST /auth/login
- 驗證帳號密碼
- 回傳 JWT token

#### 步驟 6：實作後端 API - 新增會員功能
- POST /members
- 需要 JWT 驗證
- 驗證必填欄位

#### 步驟 7：實作後端 API - 編輯會員功能
- PUT /members/:id
- 需要 JWT 驗證
- 驗證會員是否存在

#### 步驟 8：實作後端 API - 刪除會員功能
- DELETE /members/:id
- 需要 JWT 驗證
- 軟刪除或硬刪除

#### 步驟 9：實作後端 API - 搜尋會員功能
- GET /members/search?q=keyword
- 需要 JWT 驗證
- 支援多欄位模糊搜尋

#### 步驟 10：實作後端 API - 列表會員功能
- GET /members?page=1&limit=10
- 需要 JWT 驗證
- 支援分頁、排序

### 階段三：前端開發

#### 步驟 11：建立前端 React 專案架構與路由設定
- 初始化 React 專案（Vite）
- 安裝 React Router
- 設定路由：/login, /members, /members/new, /members/edit/:id
- 設定 Axios 攔截器（加入 JWT token）

#### 步驟 12：實作前端 - 管理員登入頁面
- 登入表單（帳號、密碼）
- 表單驗證
- 儲存 JWT token 到 localStorage
- 登入成功後導向會員管理頁面

#### 步驟 13：實作前端 - 會員管理主頁面
- 會員列表展示（表格形式）
- 搜尋功能（即時搜尋或按鈕搜尋）
- 分頁控制
- 新增、編輯、刪除按鈕

#### 步驟 14：實作前端 - 新增/編輯會員表單頁面
- 會員資料表單（電話、姓名、生日、備註、email）
- 表單驗證（必填欄位、格式驗證）
- 提交後返回列表頁面

### 階段四：測試與資料準備

#### 步驟 15：設定環境變數檔案
- 建立 .env 檔案
- 設定參數：
  - DATABASE_URL (MySQL 連線字串)
  - JWT_SECRET
  - JWT_EXPIRES_IN
  - API_URL (前端用)
  - PORT

#### 步驟 16：進行功能測試 - 後端 API 測試
- 使用 Postman 或 Thunder Client
- 測試所有 API 端點
- 驗證錯誤處理
- 驗證 JWT 驗證機制

#### 步驟 17：進行功能測試 - 前端整合測試
- 測試登入流程
- 測試會員 CRUD 操作
- 測試搜尋與分頁
- 測試錯誤處理與使用者體驗

#### 步驟 18：建立資料庫初始資料 - 管理員帳號
- 執行 Prisma seed 腳本
- 建立至少一組管理員帳號
- 密碼需經過 bcrypt 加密

#### 步驟 19：建立資料庫測試資料 - 會員資料
- 建立 5-10 筆測試會員資料
- 確保資料多樣性（方便測試搜尋、分頁）

### 階段五：部署準備

#### 步驟 20：撰寫後端 Dockerfile
- 區分建置期與運行期
- 建置期參數寫入 ENV
- Multi-stage build 優化映像大小
- 設定 EXPOSE port
- 設定啟動命令

#### 步驟 21：建置正式環境版本並修正錯誤
- 執行 `npm run build`（前後端）
- 測試 production 模式
- 修正建置錯誤
- 確認環境變數正確載入

#### 步驟 22：準備 Zeabur 部署設定
- 準備 Dockerfile（後端）
- 設定 Zeabur 環境變數
- 設定資料庫連線
- 部署前端靜態檔案
- 驗證部署成功

## 資料庫設計

### Admin 資料表
```prisma
model Admin {
  id        Int      @id @default(autoincrement())
  username  String   @unique
  password  String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

### Member 資料表
```prisma
model Member {
  id        Int      @id @default(autoincrement())
  phone     String
  name      String
  birthday  DateTime?
  notes     String?  @db.Text
  email     String   @unique
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

## API 端點規格

### 身份驗證
- `POST /auth/login` - 管理員登入

### 會員管理
- `GET /members` - 取得會員列表（支援分頁）
- `GET /members/search` - 搜尋會員
- `GET /members/:id` - 取得單一會員
- `POST /members` - 新增會員
- `PUT /members/:id` - 更新會員
- `DELETE /members/:id` - 刪除會員

## 前端路由規劃

- `/login` - 登入頁面
- `/members` - 會員列表頁面
- `/members/new` - 新增會員頁面
- `/members/edit/:id` - 編輯會員頁面

## 建議使用的套件

### React 前端
- `react-router-dom` - 路由管理
- `axios` - HTTP 請求
- `react-hook-form` - 表單處理
- `yup` - 表單驗證
- `antd` / `@mui/material` - UI 框架（可選）
- `tailwindcss` - CSS 框架（可選）
- `date-fns` - 日期處理

### Express 後端
- `express` - Web 框架
- `jsonwebtoken` - JWT 驗證
- `bcrypt` - 密碼加密
- `cors` - CORS 設定
- `dotenv` - 環境變數管理
- `express-validator` - 資料驗證
- `@prisma/client` - Prisma ORM
- `prisma` - Prisma CLI (dev dependency)

## 環境變數範例

### 後端 .env
```env
DATABASE_URL="mysql://user:password@localhost:3306/member_system"
JWT_SECRET="your-secret-key-here"
JWT_EXPIRES_IN="7d"
PORT=3000
NODE_ENV="development"
```

### 前端 .env
```env
VITE_API_URL="http://localhost:3000"
```

## 安全性考量

- 密碼使用 bcrypt 加密（salt rounds >= 10）
- JWT token 設定合理過期時間
- API 端點進行 JWT 驗證
- 輸入資料進行驗證與清理
- CORS 設定限制來源
- SQL injection 防護（Prisma 已內建）
- XSS 防護（React 已內建）

## 測試重點

- 未登入無法訪問受保護的 API
- JWT token 過期處理
- 表單驗證正確性
- 搜尋功能正確性
- 分頁功能正確性
- CRUD 操作正確性
- 錯誤訊息顯示友善

## 部署檢查清單

- [ ] 環境變數正確設定
- [ ] 資料庫遷移成功
- [ ] 管理員帳號已建立
- [ ] 前端 build 成功
- [ ] 後端 build 成功
- [ ] Dockerfile 測試通過
- [ ] 正式環境測試通過
- [ ] HTTPS 憑證設定（如需要）
- [ ] 備份機制建立（如需要）

---

**文件版本**: 1.0.0
**最後更新**: 2025-11-15
