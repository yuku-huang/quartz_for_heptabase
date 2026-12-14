# 07 資料結構（quartz/garden/catalog.ts）

- `themes: Theme[]`：`{ key, name, blurb, hidden? }`，`meta` 隱藏。
- `entries`：卡片 ID 前 8 碼 → `{ theme, stage }`；`folderThemes` 依資料夾給預設主題。
- `stages`：`seed` 種子、`grow` 編寫中、`tree` 相對完整（羽空自己的標記）。
- `gardenInfo(slug) → { theme?, stage? }`
- `heroLine`：`{ text, sourcePrefix, fallbackPrefix }`
- `mainQuest[]`：`{ chapter, title, prefix?, fallbackPrefix?, locked? }`
- `guild`：`{ name, opened, prefixes[] }`
- `achievements`：`{ sourcePrefix, lockedMarker, hideOnHome[] }`；`parseAchievements(text) → { when, text, star, locked }[]`，格式「年份[年][-後綴] 內容」，開頭 ✨ 為 star。
- `viewPairs`：`{ enabled, pairs[{ topic, old{year,text,from}, now{year,text,from} }] }`
- `altFrontend`：`{ label, base, path, aboutId }`；`cardIdOf(slug)`、`altUrlOf(slug)`。
