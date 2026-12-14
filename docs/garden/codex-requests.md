# 給 Codex 的需求（思考花園改版，2026-12-14）

以下是 Quartz 這一側已經做好、但需要另一邊或資料端配合的事。每一條都可以單獨做。

## 1. 數字花園（/blog/post）連回 Quartz

Quartz 已經有轉址頁：`<Quartz 網址>/static/go.html?id=<Heptabase 卡片 ID>`。
它會讀 `static/contentIndex.json`，找到網址結尾是這個 ID 的頁面就轉過去；找不到就說「Quartz 這邊還沒有這張卡片」。

請在數字花園每張卡片的頁面加一個連結「換到 Quartz 看這篇」，指向上面的網址，`id` 用目前 `active-note-id`。

驗收：在數字花園開任一張已公開卡片，點連結會到 Quartz 同一篇；開一張不在 Quartz 的卡片，會看到提示而不是空白。

## 2. 確認 Quartz → 數字花園的網址格式

Quartz 文章頁標題下現在有「換到數字花園看這篇」，網址格式是：
`https://yuku-precision-tower-7910.tail3b8671.ts.net/blog/post?note-id=<About ID>&note-id=<卡片 ID>&active-note-id=<卡片 ID>`
這是照羽空給的範例網址猜的（About 卡在左、這篇在右）。請確認：

- 這個格式對嗎？只給一個 `note-id` 可以嗎？
- 這個主機對外是 Tailscale Funnel（公開）還是只有自己的 tailnet 看得到？如果只有自己看得到，公開站上的連結對訪客是壞的，請告訴 Muse，把 `GARDEN_ALT_BASE` 設成空字串關掉，或改成公開網址。

設定位置：`quartz/garden/catalog.ts` 的 `altFrontend`，或環境變數 `GARDEN_ALT_BASE`。

## 3. 成熟度與主題改由 Heptabase 匯出

現在成熟度（種子／編寫中／相對完整）和主題是手寫在 `quartz/garden/catalog.ts`，用卡片 ID 前 8 碼對應。
請在 `fetchHeptabase.mjs` 匯出時，把卡片的成熟度標記與主題寫進 frontmatter（例如 `stage: grow`、`theme: real`），`gardenInfo()` 先讀 frontmatter，讀不到再退回 catalog。

## 4. 樣本快照更新

`content/` 的樣本缺〈故事的起點：我是誰?〉(c95b2ecf)、〈第一章 生存智慧：我如何面對世界〉(733c5e19)、〈第三章 人生可能性〉(f3243ce9)、〈人生有限公司〉(3719bb27)、〈打嘴砲〉(01111ae8)。首頁主線關卡與公會會自動顯示它們，現在先顯示「這一章不在目前的存檔裡」。請重新抓一次樣本。

## 5. 公開白板分區變動時的轉址

文章網址是 `分區/卡片ID`。如果之後把卡片換分區，舊網址會 404。請在匯出時保留舊路徑的轉址（Quartz 有 `aliases` frontmatter 可用）。
