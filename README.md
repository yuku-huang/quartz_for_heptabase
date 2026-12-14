# 羽空的卡片盒 · 前端程式原稿

從 `codex/garden-frontend` 建立自己的工作分支。這裡是自架網站的 Quartz 原始碼，包含現有中文文章樣本。視覺、版面與導覽由設計者自行規劃。用 Node.js 22 或 24、npm 10.9.2 以上。

```sh
npm ci
npm run preview
```

若 8080 或 3001 已有其他服務，請設定環境變數 `PREVIEW_PORT` 和 `PREVIEW_WS_PORT` 為可用的連接埠，再執行預覽。

開啟 http://localhost:8080/ 。只要產生靜態預覽可執行 `npm run build:preview`，成果位於 `public/`。不需 Heptabase 帳號、環境金鑰或正式主機。預覽使用庫內既有樣本，非線上最新快照，略過社群分享圖生成。不要用 `fetch-hepta` 或 `build-with-hepta` 來預覽，舊版直接匯入命令會重建 content 目錄。

| 要修改的部分 | 程式入口 |
| --- | --- |
| 頁面組合與元件 | [quartz.layout.ts](quartz.layout.ts)、[元件](quartz/components) |
| 樣式與主題 | [樣式](quartz/styles)、[設定](quartz.config.ts) 的 theme |
| 可公開的靜態素材 | [靜態檔案](quartz/static) |

保留既有文章網址、子路徑部署、內文關聯與圖片可讀性。桌機及手機各測一次。交付可編輯原始碼、改動檔名、預覽方法與未測項。只提交前端變更，實際推送以羽空授權為準。公開庫的分支也能公開讀取，私人草稿和原始對話請另外交回，勿提交。

## 思考花園層（2026-12 改版，品牌 C「人生 Online」）

接手先看 `START_HERE.md`、`ARCHITECTURE.md`、`AGENT_CONTEXT/`。品牌規則在 `docs/garden/brand-c.md`；其他前端連進來用 `static/go.html?id=<卡片ID>`。

| 要修改的部分 | 位置 |
| --- | --- |
| 主題分類、成熟度、首頁引言、新舊觀點並排 | [quartz/garden/catalog.ts](quartz/garden/catalog.ts) |
| 首頁、文章標記、同主題側欄 | [quartz/components/garden](quartz/components/garden) |
| 品牌色（鈷藍、檸檬黃、珊瑚紅） | [garden.scss](quartz/components/garden/garden.scss) 開頭與 [設定](quartz.config.ts) 的 theme |

新文章不在 catalog 也能正常顯示，只是沒有主題與成熟度。對應方式是卡片 ID 前 8 碼，不影響網址。

## 正式內容如何進來

營運端在每次建置前設定 `SELFHOST_SNAPSHOT` 為全新發布目錄，以 `node fetchHeptabase.mjs` 將同一批公開白板的 structure.json 與 snapshot.json 轉成該目錄下的 markdown/。這條路徑不會呼叫上游或清空庫內文章。首頁為 index，其他頁保留原有「分區／卡片識別碼」格式。用 `GARDEN_BASE_URL` 提供不含協定的網域與前綴。匯入檢查可執行 `npm run test:snapshot`。匯入、同步、正式網址和發布流程由維護端負責，前端開發無須修改。

---

# Quartz v4

> “[One] who works with the door open gets all kinds of interruptions, but [they] also occasionally gets clues as to what the world is and what might be important.” — Richard Hamming

Quartz is a set of tools that helps you publish your [digital garden](https://jzhao.xyz/posts/networked-thought) and notes as a website for free.

🔗 Read the documentation and get started: https://quartz.jzhao.xyz/

[Join the Discord Community](https://discord.gg/cRFFHYye7t)

## Sponsors

<p align="center">
  <a href="https://github.com/sponsors/jackyzha0">
    <img src="https://cdn.jsdelivr.net/gh/jackyzha0/jackyzha0/sponsorkit/sponsors.svg" />
  </a>
</p>
