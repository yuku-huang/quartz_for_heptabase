# START HERE（給接手的人：Muse、Codex）

這個 repo 是羽空的 Quartz 部落格「羽空的卡片盒」，內容來自 Heptabase 公開白板。
2026-12 在 `codex/yuku-garden-redesign` 分支做了「思考花園」改版，品牌方向 C「人生 Online」。

1. 先讀 `AGENT_CONTEXT/01_CURRENT_STATUS.md`（現在到哪）與 `AGENT_CONTEXT/04_RULES_AND_CONVENTIONS.md`（不能做的事）。
2. 跑起來：`npm ci`，再 `npm run preview`（Node 22 或 24）。
3. 要改主題、成熟度、主線、成就、公會：只改 `quartz/garden/catalog.ts`。
4. 要改長相：`quartz/components/garden/garden.scss` 與 `quartz.config.ts` 的 colors。
5. 待辦：`AGENT_CONTEXT/05_TODO_NEXT_STEPS.md`；需要資料端配合的事：`docs/garden/codex-requests.md`。

正式部署、推送 GitHub、改公開文章，都要羽空先說好。
