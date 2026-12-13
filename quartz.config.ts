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
      typography: {
        header: "Noto Serif TC",
        body: "Noto Sans TC",
        code: "IBM Plex Mono",
      },
      colors: {
        lightMode: {
          light: "#ffffff",
          lightgray: "#dbe6f3",
          gray: "#6b7d93",
          darkgray: "#33465e",
          dark: "#14243a",
          secondary: "#1f5fae",
          tertiary: "#e8603f",
          highlight: "rgba(63, 134, 222, 0.10)",
          textHighlight: "#ffd9cc",
        },
        darkMode: {
          light: "#0f1a2a",
          lightgray: "#2a3a52",
          gray: "#8a9bb2",
          darkgray: "#d3deec",
          dark: "#eef3fa",
          secondary: "#8cbcf5",
          tertiary: "#ff9a7e",
          highlight: "rgba(140, 188, 245, 0.12)",
          textHighlight: "#b5482c88",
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
