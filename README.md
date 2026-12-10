# D’Perfume 香水電商

六角學院切版直播班第六週作業。依 Adobe XD 製作桌機和手機版香水電商，使用 Astro、Tailwind CSS 和 TypeScript。

[線上展示](https://hex-f2e-live-week6-perfume.piafyoyo06.workers.dev/) · [Adobe XD 設計稿](https://xd.adobe.com/view/dc5ebe5c-3e56-4981-a010-158b5ded0e72-890d/) · [課程素材](https://github.com/hexschool/webLayoutTraining1st/tree/master/perfume-week6) · [UI Kit](https://hex-f2e-live-week6-perfume.piafyoyo06.workers.dev/ui-kit/)

## 本機開發

使用 `.nvmrc` 指定的 Node.js 24。Astro 7 需要 Node.js 22.23.4 以上。

```sh
npm ci
npm run dev
```

`npm run verify` 執行 Astro 型別檢查與正式建置，產出 `dist/`。`npm run preview` 可預覽建置結果。

## 頁面與流程

商品分頁、品牌篩選、其他商品詳情、購物車、收藏、結帳、註冊、忘記密碼、訂單查詢、退／換貨、部落格、聯絡和課程登記沿用同一套版型與元件。商品列表第一頁保留 XD 的示意卡片文字與價格，個別商品詳情及購物車採用對應的示範商品資料。

購物、會員與表單功能為靜態網站的瀏覽器示範。購物車初始帶有三件商品。收藏、示範訂單和表單資料保存在目前瀏覽器，登入與密碼操作只示範流程，不會驗證帳號、儲存密碼、收款或寄送郵件。

## 設計系統

- Adobe XD 的 17 張畫板涵蓋一張 UI Kits、五種頁面的桌面與手機版、兩種手機選單，以及四種加入購物車與收藏成功提示。樣式指南位於 `/ui-kit/`，提供桌面首頁和 375 px 手機版的預覽入口。
- 共用 Tailwind tokens 集中在 `src/styles/global.css` 的 `@theme`。色票包含品牌棕 `#916000`、圖示棕 `#916019`、金色 `#AC8A46`、灰色 `#8D8D8D` 與淺灰 `#E0E0E0`。版面以 1,110 px 內容寬、30 px 桌面欄距和 15 px 手機邊距為基準。
- 字級與行高以 XD 的 14、16、20、24、32、40 px 字級和對應的 1.5 行高為基準。系統若提供 SF Pro Text 與蘋方繁中會優先使用，其餘環境以本機打包的 Roboto 和 Noto Sans TC 為替代字型。
- 商品與首頁內容進入視窗時淡入。互動過場支援 `prefers-reduced-motion`，反白、捲軸與表單焦點沿用品牌色。
- 圖示採用[Material Icons](https://fonts.google.com/icons)。

## 部署

GitHub Actions 會驗證推送到 `main` 的提交，以及以 `main` 為目標的 Pull Request。 Cloudflare Workers Static Assets 提供 `dist/` 的頁面、圖片與字型。Workers Builds 使用 GitHub repo 根目錄和 `main` 分支，建置指令為 `npm run verify`，部署指令為 `npm run deploy`。
