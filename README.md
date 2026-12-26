# D’Perfume 香水電商

六角學院切版直播班第六週作業。D’Perfume 是香水電商的示範網站，可以瀏覽商品、收藏、加入購物車，並走完示範結帳與會員流程。

[線上展示](https://hex-f2e-live-week6-perfume.piafyoyo06.workers.dev/) · [Adobe XD 設計稿](https://xd.adobe.com/view/dc5ebe5c-3e56-4981-a010-158b5ded0e72-890d/) · [課程素材](https://github.com/hexschool/webLayoutTraining1st/tree/master/perfume-week6) · [UI Kit](https://hex-f2e-live-week6-perfume.piafyoyo06.workers.dev/ui-kit/)

## 功能特色

- 換頁瀏覽全部商品，桌機可從上方品牌列篩選品牌。
- 從商品卡片或詳情頁收藏、加入購物車，成功後會出現提示彈窗。
- 在購物車修改數量或移除商品，小計會立即更新，重新整理後內容仍會保留。
- 填寫收件資料建立示範訂單，再到會員中心查看訂單並申請退／換貨。
- 註冊或登入示範會員、修改會員資料，並可在會員資料頁登出。
- 手機選單和提示彈窗可用 Esc 或點擊空白處關閉，頁面會停在原本的捲動位置。

## 使用技術

| 項目 | 使用 |
| --- | --- |
| 框架 | Astro 7，建置為靜態網頁 |
| 樣式 | Tailwind CSS 4 |
| 語言 | TypeScript 6 |
| 部署 | Cloudflare Workers Static Assets，以 Wrangler 4 部署 |
| 字型 | 以 Fontsource 自行提供 Inter 和 Noto Sans TC |
| 型別檢查 | `@astrojs/check`，檢查 `.astro` 與 `.ts` 檔 |

## 頁面與流程

| 路由 | 內容 |
| --- | --- |
| `/` | 首頁：主視覺、精選香氛、保養指南、人氣商品、瓶身回收和電子報 |
| `/products/` | 商品列表第一頁 |
| `/products/page/2/`、`/products/page/3/` | 商品列表其他分頁（設計稿外補做） |
| `/products/brand/chanel/` 等六個品牌 | 品牌篩選結果（設計稿外補做） |
| `/products/chanel-no5/` | 商品詳情。其他商品的詳情為設計稿外補做 |
| `/login/` | 登入 |
| `/register/`、`/forgot-password/` | 註冊與忘記密碼（設計稿外補做） |
| `/account/` | 會員資料與修改密碼。登出按鈕為設計稿外補做，登入後才會出現 |
| `/account/orders/`、`/account/returns/` | 訂單查詢與退／換貨申請（設計稿外補做） |
| `/cart/`、`/checkout/` | 購物車與結帳（設計稿外補做） |
| `/wishlist/` | 我的收藏（設計稿外補做） |
| `/blog/`、`/blog/bottle-recycling/` | 香氛誌與瓶身回收文章（設計稿外補做） |
| `/contact/`、`/training/` | 聯絡表單與課程登記（設計稿外補做） |
| `/ui-kit/` | 設計稿的字型、色彩、標誌與圖示 |
| `/ui-kit/mobile/` | 以 375px 寬預覽手機版（設計稿外補做） |
| 其他網址 | 404 頁（設計稿外補做） |

建議的試用順序：商品列表 → 商品詳情 → 購物車 → 結帳 → 訂單查詢 → 退／換貨申請。

## 本機開發

Node.js 版本記錄在 `.nvmrc`，可用的範圍請看 `package.json` 的 `engines`。

```sh
npm ci
npm run dev
```

| 指令 | 作用 |
| --- | --- |
| `npm ci` | 依 `package-lock.json` 安裝套件 |
| `npm run dev` | 啟動開發伺服器 |
| `npm run check` | 檢查型別 |
| `npm run build` | 建置到 `dist/` |
| `npm run verify` | 依序檢查型別和建置，GitHub Actions 也執行這個指令 |
| `npm run preview` | 在本機預覽建置結果，需先建置 |

## 專案結構

| 路徑 | 內容 |
| --- | --- |
| `src/pages/` | 各路由的頁面 |
| `src/layouts/` | 全站與會員中心的版型 |
| `src/components/` | 頁首、頁尾、商品卡片，以及多個頁面共用的內容 |
| `src/data/catalog.ts` | 品牌與商品的示範資料 |
| `src/scripts/` | 選單、彈窗、購物車、收藏與訂單的瀏覽器程式 |
| `src/styles/global.css` | 設計變數與共用樣式 |
| `public/images/` | 商品照片與標誌 |
| `public/_redirects` | 商品改名後，舊網址的轉址 |

## 設計與實作說明

### 設計變數

顏色、字級、間距和斷點集中在 `global.css` 的 `@theme`。內容最寬 1110px，桌機欄距 30px，手機左右邊距 15px，在 920px 切換為桌機版。字級沿用設計稿的 14、16、20、24、32、40px，行高為 1.5 倍。

Adobe XD 的行距只加在文字下方，CSS 則平分在上下。`leading-xd` 會補回差額，讓文字基線對齊設計稿，英文內容需標示 `lang="en"`。

選單或彈窗開啟時會鎖住頁面捲動，並補回捲軸的寬度。左右滿版的區塊需加上 `bleed`，才會延伸到捲軸原本的位置。

### 與設計稿的差異

- 設計稿的英文字型是 SF Pro Text，中文是蘋方。系統沒有這些字型時改用 Inter 和 Noto Sans TC，少數文字的換行位置會不同。
- 設計稿只有一種商品的詳情。其他商品沿用相同版型，主圖改為正方形，避免照片下方留白。
- 內容捲動進場、換頁、選單和彈窗有短暫動畫。系統設定減少動態效果時會停用。

### 示範資料的限制

- 沒有後端。購物車、收藏、會員資料、訂單、退／換貨申請和電子報信箱只存在目前的瀏覽器。
- 登入不會驗證帳號，密碼不會儲存。結帳不會收款，聯絡、課程登記和忘記密碼不會寄送或保存內容。
- 購物車一開始有三件商品。會員摘要的會員編碼、數量和紅利取自設計稿，不會隨操作改變。
- 商品列表第一頁沿用設計稿的示意名稱與價格，點進詳情才是各商品的示範資料。
- 課程素材沒有 Dior 和 Chloe 的商品照片，這兩個品牌以及 Chance 使用其他商品的照片示意。

### 套件版本

- TypeScript 停在 6。`@astrojs/check` 還不支援 TypeScript 7。
- Fontsource 停在 5。升級到 6 之前，需要重新比對文字寬度與換行。
- `package.json` 的 `overrides` 將 SVGO 使用的 `css-select` 與 `css-what` 換成已修復漏洞的版本。移除前請先確認 `npm audit` 沒有回報漏洞。

## 部署

GitHub Actions 會驗證推送到 `main` 的提交，以及以 `main` 為目標的 Pull Request。推送 `main` 後，Cloudflare Workers Builds 也會執行 `npm run verify` 並部署。需要手動部署時，先執行 `npm run build`，再執行 `npm run deploy`，這個指令需要登入 Cloudflare。
