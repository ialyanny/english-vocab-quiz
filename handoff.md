# 交接檔

## ⏯️ 目前做到哪
- 讀取 `C:\Users\corni\Downloads\英文單字` 36 張照片，新增：
  - **12月空中英語教室**：`DEC1`（Dec. 1–17，51 字 / 51 句 + KK）、`DEC2`（Dec. 17–31，51 字 / 51 句 + KK）
  - **Level 4 課本 Unit 15 / 16 / 17**：主詞各 46 字 / 46 句 + KK，延伸字 `15-ext`（61 字）、`16-ext`（63 字）、`17-ext`（57 字）+ KK
- 修復 `index.html` / `app.js` Bug 並升級介面：新增「🃏 先背單字（閃卡）」預習模式、快捷範圍列、姓名自動記住、答錯暫停與發音、「記住了，下一題」按鈕、選擇題去重與科目進度條修正
- 徹底改版遊戲模式「單字大冒險」（`game.html` / `game.js` / `game-modes.js`）：全面解鎖自由選單元＋4 種模式（⚡ 閃電配對、⚔️ 無挫敗勇者對決、🃏 閃卡暖身、✍️ 拼字大師）、🐾 寵物養成進化、🎯 每日 15 字目標與寶箱、🏪 商店保底機制

## 🚦 目前狀態
- 已驗證：`node --check` 通過（`data.js` / `app.js` / `game.js` / `game-modes.js`），資料完整性檢查通過（總計 2025 字、1435 句），瀏覽器實測 `index.html` 與 `game.html` 全流程 0 console error
- Git：已 commit 並 push 至 `origin/main`（部署於 https://ialyanny.github.io/english-vocab-quiz/）

## ➡️ 下一步
1. 於 iPad / 瀏覽器開啟線上版 https://ialyanny.github.io/english-vocab-quiz/ 確認新版生效（已加 `?v=3` 防快取）
2. 如有需要可重建 `images.js`（目前維持不顯示舊圖片以避免誤導）

## ⚠️ 注意事項
- `index.html` 與 `game.html` 均已加上 `?v=3` 防 iPad Safari 快取
- 遊戲存檔仍沿用 `localStorage` `wordhero_<名字>`，向後相容舊存檔的金幣、等級、星星與裝備

## 🕐 最後更新
- 時間：2026-11-29
- 更新者：Antigravity @ CORNI
- Git push：✅ 已推送至 `origin/main`
