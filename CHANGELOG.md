# 變更紀錄

### [2026-12-14 09:40] - 改成品牌方向 C「人生 Online」、兩前端切換、嘴砲轉文章 skill 草稿、交接文件

* **修改檔案**：`quartz.config.ts`, `quartz/components/Head.tsx`, `quartz/garden/catalog.ts`, `quartz/components/garden/GardenHome.tsx`, `quartz/components/garden/GardenMeta.tsx`, `quartz/components/garden/GardenRelated.tsx`, `quartz/components/garden/garden.scss`, `quartz/static/go.html`（新）, `docs/garden/*`（新）, `docs/skills/talk-to-post/*`（新）, `START_HERE.md`（新）, `ARCHITECTURE.md`（新）, `AGENT_CONTEXT/*`（新）, `README.md`
* **變更細節**：
  * 全站改鈷藍像素風；首頁：玩家面板、主線關卡（第四章尚未開放）、最近的存檔、成就牆（自動解析〈我的無聊成就表〉）、公會（人生有限公司）、世界地圖。
  * 文章頁：「任務紀錄｜主題」「任務狀態」；側欄「相關任務」。成熟度改用羽空自己的標記（種子／編寫中／相對完整）。
  * 文章頁與首頁加「換到數字花園看這篇」；新增 `static/go.html?id=<卡片ID>` 讓數字花園連回來。
  * 嘴砲轉文章 skill 草稿（未接入、未驗收）與一張試做插圖。
  * 驗證：tsc、`build:preview`（71 篇）、`test:snapshot` 3/3、改動檔案 Prettier 皆通過；尚未實機視覺檢查。
* **下一步建議 (Next Steps)**：
  * 羽空確認後推送與部署；確認數字花園主機是否公開。
  * Codex 依 `docs/garden/codex-requests.md` 處理資料端與數字花園連結。

### [2026-12-13 23:40] - 思考花園品牌方向 B（羽空）打底

* **修改檔案**：`quartz.config.ts`, `quartz.layout.ts`, `quartz/components/index.ts`, `quartz/garden/catalog.ts`（新）, `quartz/components/garden/GardenHome.tsx`（新）, `quartz/components/garden/GardenMeta.tsx`（新）, `quartz/components/garden/GardenRelated.tsx`（新）, `quartz/components/garden/garden.scss`（新）, `README.md`
* **變更細節**：
  * 主題改為天空藍＋日落橘、標題 Noto Serif TC、內文 Noto Sans TC（亮暗兩色）。
  * 首頁新增天空引言帶（作者原文）、「最近的想法」、八個主題抽屜；About 正文保留在下方。
  * 文章頁標題下顯示成熟度（種子／長葉／成樹）與主題，側欄新增「同一個主題」。
  * 主題與成熟度集中在 `quartz/garden/catalog.ts`，以卡片 ID 前 8 碼對應，不改文章內容與網址。
  * 「想法在長」新舊觀點並排已寫好，預設關閉（`viewPairs.enabled = false`），等作者同意。
  * 驗證：`tsc --noEmit` 通過、`npm run build:preview` 71 篇成功、`npm run test:snapshot` 3/3 通過；改動檔案 Prettier 通過（庫內原有 82 檔格式警告未處理）。
* **下一步建議 (Next Steps)**：
  * 等作者在 A／B／C 三版中選定，再細修版面與手機排版。
  * 由維護端把成熟度與主題改成 Heptabase 標籤匯出，取代手動 catalog。

## 2026-12-13（台北時間）

- 更正 Quartz 轉換共用圖片相對路徑造成的錯誤。新增圖片路徑測試，預覽可指定替代連接埠。

- 提供獨立前端預覽，使用庫內樣本，略過社群分享圖生成，保留正式站建置流程與網址。
- 自架站顯式讀取同批公開快照，檢查缺頁、重複、文件格式與首頁。每次匯出到新的發布目錄，不在執行時改寫程式。
- 更新公開 API 版本判讀。自查通過四個 Node 測試、公開白板版本查詢和 71 篇 Markdown 樣本建置。正式啟用由自架端控管，設計與視覺驗收另案進行。
