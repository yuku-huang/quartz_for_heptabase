import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

/**
 * Quartz 4 Configuration
 *
 * See https://quartz.jzhao.xyz/configuration for more information.
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: "🪴羽空的卡片盒",
    pageTitleSuffix: " | 羽空",
    enableSPA: true,
    enablePopovers: true,
    analytics: {
      provider: "plausible",
    },
    locale: "zh-TW",
    baseUrl: process.env.GARDEN_BASE_URL || "yuku-huang.github.io/quartz_for_heptabase",
    ignorePatterns: ["private", "templates", ".obsidian"],
    defaultDateType: "modified",
    theme: {
      fontOrigin: "googleFonts",
      cdnCaching: true,
      // 品牌方向 C「人生 Online」：像素字只用在站名與短標籤（DotGothic16 的繁中字不全）
      typography: {
        title: "DotGothic16",
        header: "Noto Sans TC",
        body: "Noto Sans TC",
        code: "IBM Plex Mono",
      },
      colors: {
        lightMode: {
          light: "#2340c8",
          lightgray: "#3d58d6",
          gray: "#b9c4f6",
          darkgray: "#e8ecff",
          dark: "#ffffff",
          secondary: "#ffd84a",
          tertiary: "#ff8a7a",
          highlight: "rgba(255, 216, 74, 0.12)",
          textHighlight: "#ffd84a55",
        },
        darkMode: {
          light: "#0d1440",
          lightgray: "#26307a",
          gray: "#8f9ad6",
          darkgray: "#dfe4ff",
          dark: "#ffffff",
          secondary: "#ffd84a",
          tertiary: "#ff8a7a",
          highlight: "rgba(255, 216, 74, 0.10)",
          textHighlight: "#ffd84a44",
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "git", "filesystem"],
      }),
      Plugin.SyntaxHighlighting({
        theme: {
          light: "github-light",
          dark: "github-dark",
        },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: true }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest", openLinksInNewTab: true }),
      Plugin.Description(),
      Plugin.Latex({ renderEngine: "katex" }),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.Favicon(),
      Plugin.NotFoundPage(),
      // Comment out CustomOgImages to speed up build time
      ...(process.env.GARDEN_PREVIEW === "1" ? [] : [Plugin.CustomOgImages()]),
    ],
  },
}

export default config
