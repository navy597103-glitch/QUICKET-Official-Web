# QUICKET Official Web V1

這是一份可直接上傳 GitHub、部署到 Vercel 的 QUICKET 介紹網站初版。

## 目前定位

V1 採用「主站 + 外部 calculator 連結」策略：

- `/`：QUICKET 介紹首頁
- `calculator`：導入效益報告工具入口，先外連既有 calculator Vercel 網址
- `war-room`：戰情室／部署成果展示預告頁
- `technology`：技術原理頁
- `applications`：應用場景頁

> 注意：這一版尚未把 calculator 程式碼搬進主站，目的是避免破壞既有導入效益報告工具。等主站視覺與架構穩定後，再把 calculator 整合為正式 route。

## 本機啟動

```bash
npm install
npm run dev
```

## Vercel 部署

1. 建立新的 GitHub repo，例如：`quicket-official-web`
2. 上傳本專案全部檔案
3. 在 Vercel 建立新專案並選擇此 repo
4. Framework Preset 選擇 `Vite`
5. Build Command 使用：

```bash
npm run build
```

6. Output Directory 使用：

```bash
dist
```

## 設定 calculator 外部連結

部署前，請在 Vercel 的 Environment Variables 設定：

```bash
VITE_CALCULATOR_URL=https://你的-calculator-vercel-url
```

也可以在本機建立 `.env.local`：

```bash
VITE_CALCULATOR_URL=https://你的-calculator-vercel-url
```

若未設定，網站仍可執行，但「開啟試算工具」按鈕會停留在 `#`，並在 calculator 頁提示尚未設定。

## 後續整合建議

第一階段：
- 主站獨立部署
- calculator 使用外部連結
- war-room 先用 demo 數字與地圖 placeholder

第二階段：
- 將原 calculator repo 的核心元件搬入 `/src/components/SavingsDashboard.jsx`
- 將 calculator 頁改成真正內嵌工具
- 將 PDF 報告輸出流程留在 calculator 頁，不另設 `/report-sample`

第三階段：
- War Room 接入真實部署資料
- 加入地圖互動、篩選、hover tooltip 與累積效益曲線
- 建立正式中英文內容管理流程
