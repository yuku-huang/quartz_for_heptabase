import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "../types"
import { FullSlug, resolveRelative } from "../../util/path"
import {
  achievements,
  altFrontend,
  altUrlOf,
  gardenInfo,
  guild,
  heroLine,
  mainQuest,
  parseAchievements,
  stages,
  themes,
  viewPairs,
} from "../../garden/catalog"
import { byDateAndAlphabetical } from "../PageList"
import { QuartzPluginData } from "../../plugins/vfile"
import style from "./garden.scss"

/**
 * 首頁（品牌方向 C：人生 Online）
 * 玩家面板 → 主線關卡 → 最近的存檔 → 成就牆 → 公會 → 世界地圖 →（同意後）版本更新紀錄 → 關於我
 */
export default (() => {
  const GardenHome: QuartzComponent = ({ fileData, allFiles, cfg }: QuartzComponentProps) => {
    if (fileData.slug !== "index") return null
    const here = fileData.slug as FullSlug
    const link = (f: QuartzPluginData) => resolveRelative(here, f.slug!)
    const findByPrefix = (p?: string) =>
      p ? allFiles.find((f) => (f.slug ?? "").split("/").pop()?.startsWith(p)) : undefined
    const pages = allFiles
      .filter((f) => f.slug && f.slug !== "index" && !f.slug.startsWith("tags/"))
      .filter((f) => gardenInfo(f.slug).theme?.key !== "meta")
    const recent = [...pages].sort(byDateAndAlphabetical(cfg)).slice(0, 6)
    const heroSrc = findByPrefix(heroLine.sourcePrefix) ?? findByPrefix(heroLine.fallbackPrefix)
    const achSrc = findByPrefix(achievements.sourcePrefix)
    const achs = parseAchievements(achSrc?.text)
    const unlocked = achs.filter((a) => !a.locked)
    const quests = mainQuest.map((q) => ({
      ...q,
      file: q.locked ? undefined : (findByPrefix(q.prefix) ?? findByPrefix(q.fallbackPrefix)),
    }))
    const openChapters = quests.filter((q) => !q.locked).length
    const progress = Math.round((openChapters / quests.length) * 100)
    const lastOpen = quests.filter((q) => !q.locked).pop()
    const guildCards = guild.prefixes
      .map((p) => findByPrefix(p))
      .filter(Boolean) as QuartzPluginData[]

    const Status = ({ f }: { f: QuartzPluginData }) => {
      const s = gardenInfo(f.slug).stage
      return s ? <span class={`g-stage g-${s}`}>{stages[s].label}</span> : null
    }
    const fmt = (f: QuartzPluginData) => {
      const d = f.dates?.modified ?? f.dates?.created
      return d ? `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}` : ""
    }

    return (
      <div class="garden-home">
        <section class="g-hero">
          <div class="g-hero-text">
            <h1 class="g-px g-title">人生 Online</h1>
            <p class="g-sub">
              「{heroLine.text}」
              {heroSrc && (
                <a class="internal g-src" href={link(heroSrc)}>
                  〈{heroSrc.frontmatter?.title}〉
                </a>
              )}
            </p>
            <div class="g-panel g-stats">
              <div>
                <b>玩家</b>羽空
              </div>
              <div>
                <b>主線</b>像個小孩一樣活著
              </div>
              <div>
                <b>支線</b>
                {guild.name}
              </div>
              <div>
                <b>已解鎖成就</b>
                {unlocked.length} 個
              </div>
              <div class="g-wide">
                <b>
                  主線進度：{lastOpen?.chapter ?? "第零章"}
                  {quests.some((q) => q.locked) && "，下一章還沒開放"}
                </b>
                <div class="g-hp" role="img" aria-label={`主線進度 ${progress}%`}>
                  <i style={`width:${progress}%`} />
                </div>
              </div>
            </div>
          </div>
          <svg
            class="g-sprite"
            viewBox="0 0 32 28"
            shape-rendering="crispEdges"
            role="img"
            aria-label="像素風的小人站在草地上，旁邊有寶箱"
          >
            <rect x="0" y="22" width="32" height="6" fill="#14205e" />
            <g fill="#ffd84a">
              <rect x="9" y="5" width="8" height="2" />
              <rect x="8" y="7" width="10" height="5" />
            </g>
            <g fill="#fff">
              <rect x="9" y="8" width="8" height="4" />
              <rect x="8" y="12" width="10" height="6" />
              <rect x="9" y="18" width="3" height="4" />
              <rect x="14" y="18" width="3" height="4" />
            </g>
            <g fill="#14205e">
              <rect x="10" y="9" width="2" height="2" />
              <rect x="14" y="9" width="2" height="2" />
              <rect x="11" y="15" width="4" height="1" />
            </g>
            <rect x="18" y="13" width="1" height="6" fill="#ff6b5b" />
            <rect x="22" y="16" width="8" height="6" fill="#ff6b5b" />
            <rect x="22" y="15" width="8" height="2" fill="#d1402f" />
            <rect x="25" y="18" width="2" height="2" fill="#ffd84a" />
            <rect x="24" y="4" width="2" height="2" fill="#fff" />
            <rect x="4" y="2" width="1" height="1" fill="#fff" />
            <rect x="28" y="9" width="1" height="1" fill="#ffd84a" />
          </svg>
        </section>

        <section class="g-block">
          <h2 class="g-px">主線關卡</h2>
          <p class="g-note">系列《像個小孩一樣活著》。</p>
          <div class="g-levels">
            {quests.map((q) =>
              q.file ? (
                <a class="internal g-lv" href={link(q.file)}>
                  <span class="g-px g-k">{q.chapter}</span>
                  <span class="g-lv-title">{q.title}</span>
                  <Status f={q.file} />
                </a>
              ) : (
                <div class="g-lv g-lock">
                  <span class="g-px g-k">{q.chapter}</span>
                  <span class="g-lv-title">{q.title}</span>
                  <span class="g-lock-note">
                    {q.locked ? "尚未開放" : "這一章不在目前的存檔裡"}
                  </span>
                </div>
              ),
            )}
          </div>
        </section>

        <section class="g-block">
          <h2 class="g-px">最近的存檔</h2>
          <p class="g-note">
            最近有動過的文章。種子、編寫中、相對完整是它現在的狀態，未完成是常態。
          </p>
          <ul class="g-list">
            {recent.map((f) => (
              <li>
                <span class="g-date">{fmt(f)}</span>
                <a class="internal" href={link(f)}>
                  {f.frontmatter?.title}
                </a>
                <Status f={f} />
              </li>
            ))}
          </ul>
        </section>

        {achs.length > 0 && (
          <section class="g-block">
            <h2 class="g-px">成就牆</h2>
            <p class="g-note">
              來自
              {achSrc && (
                <a class="internal" href={link(achSrc)}>
                  〈{achSrc.frontmatter?.title}〉
                </a>
              )}
              ，灰色是還沒發生的「May happen」。
            </p>
            <div class="g-achs">
              {achs.map((a) => (
                <div class={`g-ach${a.locked ? " g-lock" : ""}${a.star ? " g-star" : ""}`}>
                  <b>{a.when}</b>
                  {a.text}
                </div>
              ))}
            </div>
          </section>
        )}

        {guildCards.length > 0 && (
          <section class="g-block g-guild">
            <h2 class="g-px">公會：{guild.name}</h2>
            <p class="g-note">{guild.opened} 開張。</p>
            <div class="g-loot">
              {guildCards.map((f) => (
                <a class="internal" href={link(f)}>
                  {f.frontmatter?.title}
                  <Status f={f} />
                </a>
              ))}
            </div>
          </section>
        )}

        <section class="g-block">
          <h2 class="g-px">世界地圖</h2>
          <p class="g-note">每個區域是一個主題，數字是文章數。點開看裡面的任務。</p>
          <div class="g-world">
            {themes
              .filter((t) => !t.hidden)
              .map((t) => {
                const inTheme = pages
                  .filter((f) => gardenInfo(f.slug).theme?.key === t.key)
                  .sort(byDateAndAlphabetical(cfg))
                if (inTheme.length === 0) return null
                return (
                  <details class="g-region">
                    <summary>
                      <span class="g-px g-region-name">{t.name}</span>
                      <span class="g-region-meta">
                        {t.blurb}｜{inTheme.length} 篇
                      </span>
                    </summary>
                    <ul>
                      {inTheme.map((f) => (
                        <li>
                          <a class="internal" href={link(f)}>
                            {f.frontmatter?.title}
                          </a>
                          <Status f={f} />
                        </li>
                      ))}
                    </ul>
                  </details>
                )
              })}
          </div>
        </section>

        {viewPairs.enabled && (
          <section class="g-block">
            <h2 class="g-px">版本更新紀錄</h2>
            <p class="g-note">舊版說法保留，原文一字不改。</p>
            {viewPairs.pairs.map((p) => {
              const o = findByPrefix(p.old.from)
              const n = findByPrefix(p.now.from)
              return (
                <div class="g-pair">
                  <p class="g-px g-pair-topic">{p.topic}</p>
                  <div class="g-pair-old">
                    <span class="g-yr">{p.old.year} 版</span>「{p.old.text}」
                    {o && (
                      <a class="internal g-src" href={link(o)}>
                        〈{o.frontmatter?.title}〉
                      </a>
                    )}
                  </div>
                  <div class="g-pair-new">
                    <span class="g-yr">{p.now.year} 版</span>「{p.now.text}」
                    {n && (
                      <a class="internal g-src" href={link(n)}>
                        〈{n.frontmatter?.title}〉
                      </a>
                    )}
                  </div>
                </div>
              )
            })}
          </section>
        )}
        <h2 class="g-px g-about-head">關於我</h2>
        {altUrlOf("index") && (
          <p class="g-note">
            <a class="external g-switch" href={altUrlOf("index")} rel="noopener">
              {altFrontend.label.replace("這篇", "這一頁")} ↗
            </a>
          </p>
        )}
      </div>
    )
  }
  GardenHome.css = style
  return GardenHome
}) satisfies QuartzComponentConstructor
