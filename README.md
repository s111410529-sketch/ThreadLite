# ThreadLite - 輕量級社群動態牆伺服器

## 專案簡介

這是一個模仿 Threads / Twitter 核心架構的微型社群後端 API。目標是實作高效、模組化的伺服器，支援使用者發文、追蹤、動態牆生成與互動功能，並可根據不同技術棧進行彈性擴充與部署。

## 為什麼選擇這個專案？

社群軟體架構涵蓋了現代後端開發的關鍵挑戰：

1. **關聯式資料處理**：使用者、貼文、留言、追蹤關係的複雜關聯設計
2. **效能與快取策略**：動態牆的分頁、預計算與 Redis 快取機制
3. **安全與權限**：JWT 無狀態驗證、速率限制（Rate Limiting）、資料清洗
4. **API 架構規劃**：RESTful 設計原則、錯誤處理與文件化

## 技術架構

- **框架**：Node.js (Express)
- **驗證**：JWT + bcrypt 密碼加密
- **資料庫**：PostgreSQL (預留介面，目前為模擬資料)
- **開發工具**：Nodemon (熱重載)

## 快速開始

### 1. 安裝依賴套件
首次執行前，必須安裝必要的套件（如 express, bcryptjs 等）：
```bash
npm install
```

### 2. 設定環境變數
專案需要 `.env` 檔案來儲存機密設定（如 JWT_SECRET）。請複製範例檔：

**Windows CMD:**
```cmd
copy .env.example .env
```
**Git Bash / PowerShell / Mac / Linux:**
```bash
cp .env.example .env
```

### 3. 啟動伺服器
```bash
npm run dev
```

伺服器將運行在 `http://localhost:3000`。啟動後直接開啟瀏覽器訪問該網址即可使用網頁版介面。

### ⚠️ 常見問題排除
- **Error: ENOENT: no such file or directory**: 確認你的終端機路徑是否已經進入 `ThreadLite` 資料夾 (`cd ThreadLite`)。
- **Error: secretOrPrivateKey must have a value**: 確認你是否已完成步驟 2 建立 `.env` 檔案。
- **連線被拒 (ERR_CONNECTION_REFUSED)**: 確認終端機是否顯示 `Server running...`，若無顯示請檢查是否有報錯。

## API 端點說明

### 驗證 (Authentication)

- `POST /api/auth/register` - 註冊使用者
  - Body: `{ username, email, password }`
- `POST /api/auth/login` - 登入使用者
  - Body: `{ email, password }`

### 貼文 (Posts)

- `GET /api/posts` - 取得公開動態牆
- `POST /api/posts` - 建立新貼文 (需 JWT 驗證)
  - Body: `{ content }`
- `POST /api/posts/:id/like` - 按讚 (需 JWT 驗證)

## 核心功能

- ✅ 使用者註冊 / 登入 / JWT 驗證
- ✅ 貼文 CRUD（支援文字與圖片 URL）
- ✅ 追蹤 / 取消追蹤系統 (預留)
- ✅ 個人動態牆（過濾追蹤對象貼文 + 分頁）
- ✅ 按讚 / 留言 / 刪除互動

## 學習目標與產出

- 掌握現代後端框架生命週期與中介層（Middleware）實作
- 熟悉資料庫正規化、索引優化與 ORM 查詢調校
- 實踐 API 安全防護（CORS、Rate Limiting、SQLi/XSS 防範）
- 獨立部署至雲端（Railway / AWS / Vercel / Fly.io）

## 開發反思與優化筆記

- **動態牆效能**：若每次即時 JOIN 查詢會造成 N+1 問題，應採用分頁+索引或寫入時預計算（Fan-out-on-write）
- **憑證管理**：JWT 無狀態驗證需考慮憑證撤銷機制（如 Blacklist Redis 表）
- **儲存優化**：上傳圖片建議委託第三方物件儲存（S3/Cloudflare R2），減輕伺服器負擔
