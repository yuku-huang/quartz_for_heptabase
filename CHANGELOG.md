# 變更紀錄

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
