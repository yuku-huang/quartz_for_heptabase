import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"

// ── Custom Explorer: about 系列最上、其他最下、其餘 zh-TW 排序 ─────────────
const customExplorer = Component.Explorer({
  sortFn: (a, b) => {
    const na = String(a.displayName || "").toLowerCase()
    const nb = String(b.displayName || "").toLowerCase()
    const aAbout = na.includes("about")
    const bAbout = nb.includes("about")
    const aLast = na === "其他"
    const bLast = nb === "其他"
    if (aAbout && !bAbout) return -1
    if (!aAbout && bAbout) return 1
    if (aLast && !bLast) return 1
    if (!aLast && bLast) return -1
    if (a.isFolder && !b.isFolder) return -1
    if (!a.isFolder && b.isFolder) return 1
    return na.localeCompare(nb, "zh-TW", { numeric: true, sensitivity: "base" })
  },
})

// components shared across all pages
export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [],
  afterBody: [],
  footer: Component.Footer({
    links: {
      "Heptabase 白板":
        "https://app.heptabase.com/p/whiteboard/946f23a3-75ef-48e3-8e7b-35c2376f2559",
      Quartz: "https://github.com/jackyzha0/quartz",
    },
  }),
}

// components for pages that display a single page (e.g. a single note)
export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    Component.ConditionalRender({
      component: Component.Breadcrumbs(),
      condition: (page) => page.fileData.slug !== "index",
    }),
    // 首頁：天空引言帶、最近的想法、主題（只在 index 顯示）
    Component.GardenHome(),
    Component.ConditionalRender({
      component: Component.ArticleTitle(),
      condition: (page) => page.fileData.slug !== "index",
    }),
    Component.ConditionalRender({
      component: Component.ContentMeta(),
      condition: (page) => page.fileData.slug !== "index",
    }),
    // 成熟度與主題（資料來源 quartz/garden/catalog.ts）
    Component.GardenMeta(),
  ],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        {
          Component: Component.Search(),
          grow: true,
        },
        { Component: Component.Darkmode() },
        { Component: Component.ReaderMode() },
      ],
    }),
    customExplorer,
    // 閱讀模式下顯示的目錄（平時隱藏）
    Component.TableOfContents(),
  ],
  right: [
    // 目錄在關係圖譜上方
    Component.DesktopOnly(Component.TableOfContents()),
    Component.GardenRelated(),
    Component.Backlinks(),
    Component.Graph(),
  ],
}

// components for pages that display lists of pages  (e.g. tags or folders)
export const defaultListPageLayout: PageLayout = {
  beforeBody: [Component.Breadcrumbs(), Component.ArticleTitle(), Component.ContentMeta()],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        {
          Component: Component.Search(),
          grow: true,
        },
        { Component: Component.Darkmode() },
      ],
    }),
    customExplorer,
  ],
  right: [],
}
