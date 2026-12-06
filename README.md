# 暖意手作 Mellow Bakehouse — 網站部署與設定指南

## 檔案結構
- `index.html`：首頁
- `products.html`：精選蛋糕及價目（支援分類篩選）
- `about.html`：自我介紹、工作室資訊及常見問題
- `css/style.css`：全站共用樣式表
- `js/main.js`：手機選單、分類篩選、FAQ 及 GTM `whatsapp_click` 事件追蹤
- `images/`：網站蛋糕及工作室圖片
- `sitemap.xml` & `robots.txt`：搜尋引擎 SEO 設定
- `vercel.json`：Vercel 靜態部署快取與安全標頭

## 上線前 3 步設定

### 1. 替換真實 WhatsApp 號碼與自訂網址
使用編輯器（例如 VS Code）全局搜尋並替換以下兩組字元：
- 將 `8526542xxxx` 換成你的完整號碼（例如 `85265421234`），以及將顯示文字 `6542-xxxx` / `852-6542xxxx` 換成真實電話。
- 將 `https://yourdomain.com` 換成你在 Vercel 綁定的自訂網址（例如 `https://mellowbakehouse.hk`），涵蓋 `canonical`、OG 標籤、JSON-LD、`sitemap.xml` 及 `robots.txt`。

### 2. 接駁 Google Tag Manager (GTM) 與 GA4 `whatsapp_click` 事件
1. 在 `index.html`、`products.html`、`about.html` 的 `<head>` 及 `<body>` 開頭取消 GTM 程式碼的註解，並將 `GTM-XXXXXXX` 換成你的 GTM 容器 ID。
2. `js/main.js` 已預先設定點擊任何 `wa.me` 連結時自動推送以下資料到 `window.dataLayer`：
   - `event`: `'whatsapp_click'`
   - `button_location`: 按鈕位置（如 `header`、`hero_cta`、`products_grid`、`floating_button`、`footer`）
   - `cake_name`: 點擊的蛋糕名稱或查詢類型
   - `page_path`: 當前頁面路徑
3. 到 GTM 後台建立：
   - **觸發條件 (Trigger)**：類型選「自訂事件 (Custom Event)」，事件名稱填 `whatsapp_click`。
   - **代碼 (Tag)**：類型選「Google Analytics: GA4 事件」，事件名稱填 `whatsapp_click`，並可建立資料層變數讀取 `button_location` 與 `cake_name` 一併傳送至 GA4。

### 3. 上載至 Vercel 並綁定自訂網址
1. 將整個資料夾上載至 GitHub，或於終端機執行 `npx vercel --prod` 直接部署。
2. 進入 Vercel 專案的 **Settings → Domains**，輸入你的自訂網域並按指示於域名商設定 DNS（`A` 記錄或 `CNAME` 記錄）即可啟用 HTTPS。
