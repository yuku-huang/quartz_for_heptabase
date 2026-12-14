# 架構

```
Heptabase 公開白板 946f23a3
  └─ fetchHeptabase.mjs 匯出 → content/<分區>/<卡片ID>.md（index.md = About）
       └─ Quartz v4.5.2 建置（quartz.config.ts、quartz.layout.ts）→ public/
            └─ 思考花園層（2026-12）
                 quartz/garden/catalog.ts        資料：主題、成熟度、主線、成就、公會、另一前端網址
                 quartz/components/garden/
                   GardenHome.tsx                首頁（只在 slug = index 顯示）
                   GardenMeta.tsx                文章頁：任務紀錄｜主題、任務狀態、換到數字花園
                   GardenRelated.tsx             側欄：相關任務
                   garden.scss                   C 版樣式
                 quartz/components/Head.tsx      多載入 DotGothic16
                 quartz/static/go.html           其他前端連進來的轉址頁 ?id=<卡片ID>
```

## 資料流重點

- 網址＝`分區/卡片ID`，卡片換分區網址就變。
- `catalog.ts` 用卡片 ID 前 8 碼對應，資料端還沒提供 frontmatter 前的過渡做法。
- 成就牆在建置時讀卡片 75bf2bb0 的純文字（`file.data.text`），一行一個成就，`May happen` 之後是未解鎖；含「諮商」的行不顯示在首頁。
- 卡片不在快照裡時，首頁顯示標題但不加連結，不會壞。

## 兩個前端

- Quartz（本 repo，比較像 blog）與數字花園（`/blog/post`，白板脈絡導向）讀同一批卡片。
- Quartz → 數字花園：`altUrlOf(slug)` 產生網址，設定在 `altFrontend` 或 `GARDEN_ALT_BASE`。
- 數字花園 → Quartz：`static/go.html?id=<卡片ID>`，需要對方加連結（見 `docs/garden/codex-requests.md`）。

## 建置與檢查

`npx tsc --noEmit`、`npm run build:preview`、`npm run test:snapshot`、`npx prettier --check <改過的檔>`。
