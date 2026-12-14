# 英文單字考試 — 專案藍圖

## 專案目標
為小朋友製作 iPad 可考的英文單字網站：從課本圖片擷取藍色字體單字，支援發音、多題型、提醒、手寫填空、成績與錯題複習，部署於 GitHub Pages。

- 網址：https://ialyanny.github.io/english-vocab-quiz/
- Repo：ialyanny/english-vocab-quiz (public, main 分支)
- 單字來源：`G:\我的雲端硬碟\英文單字\Unti07`~`Unti10` (44 張 JPG) + 7月空英 103字（人工清單） + 龍騰高中英文 B1/B2 454字
- 高中開學考各科**教材版本**（出題內容需以此為準）：
  - 國文、數學、歷史：龍騰版
  - 地理、化學、生物、公民與社會：南一版
  - 物理：泰宇版
  - ※ `subjects.js` 已依南科實中 114 學年度高二開學考範圍表對齊（每科 60+ 題，共 308 題）：
    - 國文：龍騰版第一～二冊（65）
    - 數學：龍騰版第一、二冊（70，數A：數與式/指數/對數/多項式/直線與圓/數列/數據分析/排列組合/機率/三角比）
    - 自然：物理(泰宇力學一全冊)、化學(南一物質與能量全冊)、生物(南一細胞與遺傳全冊)、地科(南一全冊)（67）
    - 社會：歷史(龍騰一二冊)、地理(南一一二冊)、公民(南一)（64）
    - 英文：龍騰版高中英文第一、二冊（42，字彙/文法/閱讀）
    - 每題帶 `topic` 標籤（如「物理·運動學」「歷史·台灣史」）供整理；歷史已含世界史、公民已含人權/政府

## 技術栈
- 前端：純 HTML/CSS/JS (無框架)，Web Speech API 發音
- 資料：`data.js` (WORDS_BY_UNIT / SENTENCES_BY_UNIT / KK_BY_UNIT)、`images.js` (WORD_IMAGES)
- 部署：GitHub Pages

## 路線圖
- [x] 第七回藍色字體 64字/48句 完成並上線
- [x] 成績紀錄可點入看錯題、喇叭複習、再考錯題
- [x] 衍生字只保留藍色字體（剔除 13 個黑色字）
- [x] 範圍選擇（第七/八/九/十/全部，可複選）
- [x] app.js fIdx→entry 遷移，支援依範圍出題
- [x] Unit 08 45字/45句（人工提供，inpresstion→impression）
- [x] 聽音選字改為聽音寫字（手寫輸入）
- [x] Unit 09 46字/46句（人工輸入藍字 + Groq 翻譯例句，已寫入 data.js:119）
- [x] Unit 10 45字/45句（人工輸入藍字 + Groq 翻譯例句，已寫入 data.js:167）
- [x] 聽音寫字可重複聽發音（app.js:265 顯示喇叭 + 點再聽）
- [x] 中→英填空取消配圖（app.js:242 依 q.type==='zh2en' 隱藏 WORD_IMAGES）
- [x] 題型可複選（app.js:37 selectedModes + index.html:264 可複選，混合為全選）
- [x] 成績畫面 null 修正（index.html:347 補 id、app.js:530 防禦，修 Cannot set properties of null）
- [x] 英翻中選項純中文（app.js:273 correct=zh）、全面移除圖片（app.js:295 一律隱藏）
- [x] 網頁上方截斷修正（index.html:11 body 改 flex-start + 100dvh + safe-area）
- [x] 成績紀錄雲端自動同步 + 匯出匯入（app.js:575 NPOINT + index.html 成績紀錄區）
- [x] 7月空英 103字/103句 + KK 音標（JUL, data.js:214/320/626, 英翻中題目顯示 KK via getKK）
- [x] 成績紀錄可單筆刪除（app.js deleteRecord + renderRecords 刪除按鈕）
- [x] 同姓名錯題加權（app.js getWrongWordsByName + weightedPick，錯題出現頻率 ×3）
- [x] 題數自訂 15/20/25/30/全部（index.html count-options 五選一）
- [x] 龍騰高中 B1 294字/294句 + B2 160字/160句（data.js WORDS_BY_UNIT/SENTENCES_BY_UNIT，範圍可與國中並選）
- [x] 高中範圍選擇區（龍騰 B1 / B2 / 高中全部），與國中區互不干擾
- [x] 高二開學考新增科目（國文/數學/自然/社會/英文）測驗引擎：單選/多選/填空/計算四種題型，開學考分類下可展開分科勾選（subjects.js + app.js startSubjectQuiz/renderSubjectQuestion）；英文為龍騰一、二冊字彙/文法/閱讀題（42）
- [x] 國中會考題庫新增：國/英/數/社會/自然 各120題（subjects.js 新增「會考國文」等五組 key；依歷屆 7 年趨勢、國中全冊、全選擇題，選項已隨機化）；首頁新增「國中會考」分類區（app.js JH_UNITS / ALL_UNITS / 標籤 / 題數 + index.html JH 區塊）
- [x] 國中會考每科擴充至 200 題（依歷屆常考趨勢新增 400 題：bank_*_add.txt 各 80 → 併入 bank_*.txt 與 subjects.js，總題數 2806，六書/文意/閱讀/克漏字/文法/生涯史地/理化生物地科圖表判讀）
- [x] 高2英文小考 36字/36句（獨立分類 G5，0710/JUL/G5 三選一，字彙含衍生字 employer/employee/employment 等，後加 7 個慣用語 pass on/cheer up/turn down 等，data.js + app.js + index.html）
- [x] 首頁範圍精簡：移除空英(JUL)、高二開學考(HSEXAM)、高2小考(G5)按鈕，僅留 Unit 07-10 + 國中會考，總題數 1384（資料保留在 data.js/subjects.js 未刪，恢復只需加回按鈕）
- [x] 首頁兩大分區：「📘 高中英文單字小考」（藍底）與「📝 國中會考」（綠底）卡片式區隔，#range-options 容器不變故 JS 免改
- [x] LV4 Unit 05 32字/32句 + 延伸57字（主詞 32 為主，延伸以 20-30% 穿插，`05`/`05-ext` 雙單元，Groq 生成例句，data.js/app.js/index.html）
- [x] LV4 Unit 06 46字/46句 + 延伸74字（主詞 46 為主，延伸以 20-30% 穿插，`06`/`06-ext` 雙單元，Groq 生成例句，data.js/app.js/index.html）
- [x] LV4 Unit 11 46字/46句 + 延伸53字（主詞 46 為主，延伸以 20-30% 穿插，`11`/`11-ext` 雙單元，Groq 生成例句，data.js/app.js/index.html）
- [x] 9月空中英語 SEP 100字/100句 + KK 音標（人工提供 50+50 字含 KK/詞性，Groq 生成例句，data.js/app.js/index.html）
- [x] 健檢修復：`getActiveUnits` 去重（「全部」曾使會考題重複）、英文＋科目混合出題（`buildEnglishPicks`/`buildSubjectPicks`，`全部`真為 1832 題）、按鈕計數全動態計算、刪死碼（toggleCategory/poolSize/isSubjectUnit）
- [x] 11月空中英語 NOV1/NOV2 各47字/47句 + KK 音標（兩階段，人工提供含 KK/詞性，Groq 生成例句）
- [x] LV4 Unit 12 38字/38句 + 延伸66字（主詞 38 為主，延伸以 20-30% 穿插，`12`/`12-ext` 雙單元，Groq 生成例句，data.js/app.js/index.html）
- [x] LV4 Unit 13 32字/32句 + 延伸81字（主詞 32 為主，延伸以 20-30% 穿插，`13`/`13-ext` 雙單元，Groq 生成例句，data.js/app.js/index.html）
- [x] LV4 Unit 14 30字/30句 + 延伸62字（主詞 30 為主，延伸以 20-30% 穿插，`14`/`14-ext` 雙單元，Groq 生成例句，data.js/app.js/index.html）
- [x] 遊戲化 MVP「單字勇者」（`game.html` + `game.js`，共用 data.js）：地圖改「教材分頁 → 小範圍」：`game.js` 的 `BOOKS` 設定每本教材的小範圍（空中英語 11月第1頁/第2頁 + 整月總複習魔王；Level 4 每個 Unit + 延伸選玩），可用 from/to 切分同一份資料；國中會考暫不列入。每 8 字一關 + 魔王關（拼字/句子填空）、答錯怪物回隊伍重考、❤️/🛡️/📜/🍀/⚔️ 屬性、18 件裝備四稀有度、寶箱商店、星星/等級/連續天數，存檔 localStorage `wordhero_<名字>`（尚未雲端同步）
- [x] 遊戲豐富化：關卡輪流 ⚔️戰鬥/🃏翻牌配對/🧩字母拼圖/🔨打地鼠/🫧泡泡射擊（`game-modes.js`，`KINDS` 依關卡序號輪替），戰鬥中每打倒 3 隻三選一技能（10 種，只在該關有效）；有發音的題目提示不給首字母（app.js `maskHint`、game 拼字/拼圖露出約 1/3 中間字母）；game.html 的 script 加 `?v=` 版本號防 iPad 快取
- [x] 12月空中英語教室 `DEC1`（51字/51句+KK）/ `DEC2`（51字/51句+KK）＋ Level 4 Unit 15/16/17（主詞各46字/46句+KK，延伸 `15-ext`/`16-ext`/`17-ext` 各 61/63/57 字+KK）全部新增完成（`data.js` 總計 2025 字、1435 句）
- [x] 主測驗網站修復與升級（`index.html` + `app.js`）：修 `toggleAll`/`toggleSubUnit` 狀態同步、科目題進度條、多選防連點、`buildChoices` 去重、空白送出防呆、答錯不閃退並顯示「記住了，下一題」與發音、`getWrongWordsByName` 過濾科目、`#zh-hint` 樣式重置、姓名自動記憶；新增「🃏 先背單字（閃卡）」模式與首頁快捷範圍列
- [x] 遊戲模式大改版「單字大冒險」（`game.html` + `game.js` + `game-modes.js`）：全面解鎖自由選單元＋五種自選玩法（⚡ 閃電配對明牌連連看含同義中文防撞、📝 例句挑戰四選一、⚔️ 無挫敗有感攻擊勇者對決、🃏 閃卡暖身、✍️ 拼字大師）；新增🐾 單字寵物養成進化、🎯 每日 15 字目標與寶箱、🏆 8 種成就徽章、🏪 商店保底機制、🔔 音效開關與存檔匯出匯入（完全相容 `wordhero_<名字>` 舊存檔，並與主測驗站雙向打通錯題與星號收藏）
- [x] 深度健檢與最佳化（2026-12-14）：修復雲端同步合併與刪除墓碑（防清空本機覆蓋雲端與刪除復活）、全站 XSS／數學不等式 HTML 跳脫、混合四種題型不重複單字分配、科目題唯一 key 防同題幹碰撞、科目題即時顯示詳解、修正 Unit 08 `isolated` 例句與 `高2` `pass on` 對應及 `subjects.js` 數學重複題；新增「📖 單字本／搜尋／連續聽發音」、「⭐ 星號弱點本／🎯 弱點特訓」、語速與音效切換、外接鍵盤快捷鍵、成績學生篩選與統計儀表板；暫時隱藏國中會考首頁區塊並停載 340KB `subjects.js`（資料保留於 `subjects.js`）；新增 PWA 離線支援（`manifest.json` + `sw.js` + `icon.svg`）與 `?v=4` 防快取
- [ ] 重建 WORD_IMAGES 配圖（目前仍對應舊清單）

## 資料夾結構
```
英文單字考試/
├── index.html  # 頁面與範圍/題型選擇
├── app.js      # 全部邏輯（出題、發音、提醒半分、成績、複習、科目測驗引擎）
├── data.js     # WORDS_BY_UNIT / SENTENCES_BY_UNIT + WORDS/SENTENCES 相容
├── subjects.js # SUBJECT_QUESTIONS：高二開學考五科題庫 + 國中會考五科題庫（各200題）
├── images.js   # WORD_IMAGES
└── qrcode.png
```

## 開發注意
- `data.js` 按回分組，選範圍時用 getFilteredWords()/getFilteredSentences()
- 考題物件為 {type, entry}（entry 為 [en,zh] 或 {s,blank,base,zh}），複習用 {type, snap}
- 提醒用過答對得 0.5 分，en2zh 不顯示提醒
- 聽音寫字顯示喇叭可重播，中→英填空隱藏圖片，題型支援複選（selectedModes）
- 首頁目前顯示 Unit 05–17 + 11/12月空英（國中會考、`JUL`、`SEP`、`高2`、`B1`/`B2`、開學考資料皆保留於 `data.js`/`subjects.js` 未刪；恢復國中會考只需把 `app.js` 的 `JH_UNITS` 改回五科陣列並取消 `index.html` 的國中會考區塊與 `subjects.js` 註解）
- Unit 05/06/11–17 採雙單元：`05`/`06`/`11`–`17` 主詞 + `05-ext`/`06-ext`/`11-ext`–`17-ext` 延伸，考試以 4:1 加權穿插延伸（`app.js:EXT_UNITS` + `weightedPick`）
- 空中英語單元：`JUL`（7月）、`SEP`（9月 100字/100句 + KK 音標）—兩者資料保留但首頁無按鈕；`NOV1`/`NOV2`（11月兩階段各47字/47句 + KK 音標）與 `DEC1`/`DEC2`（12月兩階段各51字/51句 + KK 音標）首頁獨立按鈕
- Groq Vision 免費版 200K TPD，每張圖 ~1.9K tokens（600px壓縮），Unit 09/10 已改人工輸入繞過額度；Groq 文字模型（openai/gpt-oss-20b/120b）用於翻譯與例句生成
