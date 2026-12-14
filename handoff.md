# 交接檔

## ⏯️ 目前做到哪
- 專案已完整移至 `G:\我的雲端硬碟\2027 Antigravity\英文單字考試`
- 完成全專案深度 Bug 健檢與全面最佳化：
  - **題庫與安全修復**：修正 `data.js` Unit 08 `isolated` 例句 `base`、`高2` `pass on`、移除 `subjects.js` 數學重複題；全站補齊 `esc()` HTML 跳脫（同時解決數學不等式 `<x<5` 被吃字問題）；修正科目題同題幹碰撞 key。
  - **雲端同步防護**：修正清空本機或刪除單筆成績可能覆蓋整班雲端資料或導致已刪紀錄復活的嚴重 Bug（改為合併上傳＋刪除墓碑）。
  - **主測驗升級（`index.html` / `app.js`）**：暫時移除國中會考首頁區塊並停載 340KB `subjects.js`（資料完整保留，日後可一鍵恢復）；修正混合題型重複單字問題；新增「📖 單字本／搜尋／連續聽發音」、「⭐ 星號收藏／🎯 弱點特訓」、語速切換（慢速/正常）、作答音效開關、鍵盤快捷鍵、科目即時詳解與成績統計儀表板。
  - **遊戲模式升級（`game.html` / `game.js` / `game-modes.js`）**：修復閃電配對同義中文碰撞、拼字大師提示重複字塊、延伸單元 KK/例句回退；新增「📝 例句挑戰（四選一免打字）」、🏆 8 種成就徽章（每個獎勵 💰+50）、🔔 靜音切換、存檔匯出匯入，並與主測驗雙向打通錯題與星號弱點本。
  - **PWA 離線支援**：新增 `manifest.json`、`icon.svg` 與 Network-first Service Worker `sw.js`（資源升至 `?v=4`）。

## 🚦 目前狀態
- 已驗證：`node --check` 通過所有 6 個 JS 檔（`data.js` / `subjects.js` / `app.js` / `game.js` / `game-modes.js` / `sw.js`），`manifest.json` 合法，瀏覽器實測桌機與手機寬度全流程 0 console error。
- Git：已 commit 並 push 至 `origin/main`（部署於 https://ialyanny.github.io/english-vocab-quiz/）。

## ➡️ 下一步
1. 於 iPad / 瀏覽器開啟 https://ialyanny.github.io/english-vocab-quiz/ 確認 `?v=4` 新版與 PWA 離線快取生效。
2. 日後要恢復「國中會考」只需取消 `index.html` 中國中會考區塊與 `subjects.js` 的註解，並將 `app.js` 的 `JH_UNITS` 改回五科陣列即可。

## 🕐 最後更新
- 時間：2026-12-14
- 更新者：Antigravity @ CORNI
- Git push：✅ 已推送至 `origin/main`
