/**
 * 思考花園目錄（Garden catalog）
 *
 * 這份檔案是網站「主題」與「成熟度」的唯一來源，不改動任何文章內容或網址。
 * - 用卡片 ID（= 網址最後一段，也是 heptabase_id）的前 8 碼對應。
 * - 新卡片沒列在這裡也能正常顯示，只是不會出現主題與成熟度標記。
 * - 之後若改由 Heptabase 標籤匯出，請保留同樣的資料形狀（見 AGENT_CONTEXT/07_DATA_SCHEMA.md）。
 *
 * 成熟度沿用作者自己的記號：🌲 相對完整、🪴 編寫中、🌱 種子（只有一兩句或空白）。
 */

export type Stage = "seed" | "grow" | "tree"

export interface Theme {
  key: string
  name: string
  blurb: string
  /** 只列在網站內部、不出現在首頁主題區（站務、非作者所寫） */
  hidden?: boolean
}

export const stages: Record<Stage, { label: string; mark: string }> = {
  seed: { label: "種子", mark: "🌱" },
  grow: { label: "長葉", mark: "🪴" },
  tree: { label: "成樹", mark: "🌲" },
}

export const themes: Theme[] = [
  { key: "who", name: "我是誰", blurb: "起點、喜好、無聊成就表" },
  { key: "child", name: "像個小孩一樣活著", blurb: "系列章節、生存智慧與原則" },
  { key: "real", name: "回到真實世界", blurb: "經歷比知識重要" },
  { key: "write", name: "寫作與學習", blurb: "思考花園、資訊、打嘴砲" },
  { key: "books", name: "讀書心得", blurb: "讀完一本書之後留下的東西" },
  { key: "life", name: "生活與旅程", blurb: "旅程清單、日本三大執著、小趣味" },
  { key: "works", name: "作品", blurb: "手作、繪畫與臨摹" },
  { key: "company", name: "人生公司", blurb: "讓 AI 運營，我當 CEO" },
  { key: "meta", name: "站務", blurb: "版本紀錄、工具與索引", hidden: true },
]

type Entry = [prefix: string, theme: string, stage: Stage]

// 依 2026-12-13 盤點（/mnt/project-files/yuku-blog/01-文章盤點.md）
const entries: Entry[] = [
  // 我是誰
  ["dc4564f8", "who", "tree"], // 故事從這裡開始
  ["d92f64c4", "who", "tree"], // 我的喜好
  ["75bf2bb0", "who", "tree"], // 我的無聊成就表
  ["e91f1954", "who", "grow"], // 拼命累積起來的東西…
  ["a3c774a0", "who", "seed"], // 超級大 I 人
  // 像個小孩一樣活著
  ["c95b2ecf", "child", "tree"], // 第零章
  ["733c5e19", "child", "tree"], // 第一章
  ["fa6a8f84", "child", "grow"], // 【草稿】第一章
  ["01bba1fe", "child", "tree"], // 第二章
  ["f3243ce9", "child", "grow"], // 第三章
  ["fcc0ec32", "child", "grow"], // 我的原則、價值觀、信念
  ["99eb42d2", "child", "tree"], // 免於…的自由
  ["52893e76", "child", "tree"], // 相信自己有能力…
  ["67a1949e", "child", "tree"], // 勇敢去做…
  ["a436e2d1", "child", "seed"], // 勇氣
  ["5fdf2486", "child", "tree"], // 世界上沒有絕對的對錯
  ["353fbd9c", "child", "tree"], // 讓人事物維持他們的樣子
  ["be663ba9", "child", "tree"], // 不要盲目相信權威
  // 回到真實世界
  ["9cfd5bf0", "real", "grow"], // 弄假直到成真
  ["d1b44533", "real", "tree"], // 人生的幸福來自活在真實世界
  ["75daeecd", "real", "grow"], // 你的知識不需要管理…
  ["b076f005", "real", "tree"], // 真正的活在當下
  ["fea772cd", "real", "tree"], // 生活中測試知識…
  ["604ade17", "real", "seed"], // 獲得"完整"的體驗
  ["b5a18255", "real", "seed"], // 看清"真實"的世界
  // 寫作與學習
  ["271f01f0", "write", "tree"], // 我對此站的期望
  ["df2f3778", "write", "tree"], // 資訊洪流
  ["895bf0d9", "write", "tree"], // 寫作讓我們能與自我對話
  ["17d89859", "write", "tree"], // 演算法的陷阱
  ["01111ae8", "write", "grow"], // 打嘴砲
  ["137d64a2", "write", "grow"], // 閱讀與存量
  ["a2e0049e", "write", "tree"], // 我所關注的主題
  ["344a90c8", "write", "grow"], // 我這一生因為什麼在拼博
  ["fa8cb3c9", "write", "grow"], // 個人方面
  ["4ec26fa6", "write", "tree"], // 撰寫此站的需要解決的難點
  ["86141ca8", "write", "tree"], // 卡片盒筆記法教學
  // 讀書心得
  ["16f0bfac", "books", "tree"], // 拆掉思維裡的牆
  ["a325e9c1", "books", "grow"], // 被討厭的勇氣
  ["3c8980c5", "books", "seed"], // 古典（外部摘錄）
  // 生活與旅程
  ["c4cc9869", "life", "grow"], // 我無聊又有趣的旅程
  ["c5ab118e", "life", "seed"], // 中投行
  ["a66cdf8f", "life", "seed"], // 雲嘉行
  ["83d0cdaa", "life", "seed"], // 馬拉松
  ["908d6fef", "life", "seed"], // 競賽經歷
  ["21a6fe2a", "life", "seed"], // 解暈日記
  ["8b2e5585", "life", "seed"], // 日本餃子
  ["3890c0d0", "life", "seed"], // 中華炒飯
  ["12d741f3", "life", "seed"], // 日式咖哩
  ["6288c184", "life", "seed"], // 日本必吃零食
  ["57b0bb92", "life", "seed"], // 實用好物推薦
  ["a397a569", "life", "seed"], // 桌子no藏品
  ["e819417e", "life", "seed"], // 傳說最高的紀錄
  ["8ae26066", "life", "seed"], // 國中電學口訣
  ["c7384c40", "life", "seed"], // 國中摩擦起電口訣
  // 人生公司
  ["3719bb27", "company", "grow"], // 我開設了我的人生有限公司
  // 站務
  ["75b7d7e0", "meta", "tree"], // 部落格
  ["359f4dc8", "meta", "grow"], // VUR版本更新紀錄
  ["457189b3", "meta", "tree"], // 部落格工具
  ["eacbd97c", "meta", "grow"], // 研究部落格格式
  ["ca82336a", "meta", "tree"], // 使用方法
  ["3307f8a7", "meta", "tree"], // 三種實際情況的閱讀法
  ["d0748928", "meta", "seed"], // Untitled
  ["bac237a3", "meta", "seed"], // Threads（外部摘錄）
]

/** 分區資料夾整批對應（作品集、繪畫） */
const folderThemes: Record<string, string> = { 作品集: "works", 繪畫: "works", "about-me": "who" }

const byPrefix = new Map(entries.map(([p, t, s]) => [p, { theme: t, stage: s }]))

export interface GardenInfo {
  theme?: Theme
  stage?: Stage
}

export function gardenInfo(slug: string | undefined): GardenInfo {
  if (!slug) return {}
  const parts = slug.split("/")
  const id = parts[parts.length - 1] ?? ""
  const hit = byPrefix.get(id.slice(0, 8))
  const themeKey = hit?.theme ?? (parts.length > 1 ? folderThemes[parts[0]] : undefined)
  return { theme: themes.find((t) => t.key === themeKey), stage: hit?.stage }
}

/** 首頁引言：作者原文，出處〈我對此站的期望〉 */
export const heroQuote = {
  text: "我真正希望的，是讓這個部落格成為我的思考，跟著想法流動，讓我可以看見思考在變化，也讓我們得以認識自己。",
  source: "我對此站的期望",
  sourcePrefix: "271f01f0",
}

/**
 * 「想法在長」：同主題的新舊原文並排。作者尚未同意公開前保持 enabled: false。
 */
export const viewPairs = {
  enabled: false,
  pairs: [
    {
      topic: "舒適圈",
      old: {
        year: "2024",
        text: "持續不間斷的 一腳跨出舒適圈 : 三分鐘熱度、三分鐘收穫",
        from: "fcc0ec32",
      },
      now: { year: "2026", text: "我一直以來，都很排斥”跳脫舒適圈”這個詞", from: "f3243ce9" },
    },
    {
      topic: "痛苦",
      old: { year: "2024", text: "沒有痛苦就沒有成長", from: "fcc0ec32" },
      now: {
        year: "2026",
        text: "我告訴自己：痛苦是值得的，有痛苦才有收穫。只要我撐過去，一切都會變成養分。這些想法很有力量，但他讓我把自己遺失了。",
        from: "c95b2ecf",
      },
    },
    {
      topic: "知識管理",
      old: {
        year: "2024",
        text: "結合 AI 打造自動化整理與提示的第二大腦，讓人們可以專注於知識的交流",
        from: "344a90c8",
      },
      now: { year: "2026", text: "你的知識不需要管理，你的經歷才要", from: "75daeecd" },
    },
  ],
}
