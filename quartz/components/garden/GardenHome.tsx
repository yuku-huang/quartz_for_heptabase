import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "../types"
import { FullSlug, resolveRelative } from "../../util/path"
import { gardenInfo, heroQuote, stages, themes, viewPairs } from "../../garden/catalog"
import { byDateAndAlphabetical } from "../PageList"
import { QuartzPluginData } from "../../plugins/vfile"
import style from "./garden.scss"

/** 首頁：天空引言帶、最近的想法、主題抽屜、（同意後）想法在長 */
export default (() => {
  const GardenHome: QuartzComponent = ({ fileData, allFiles, cfg }: QuartzComponentProps) => {
    if (fileData.slug !== "index") return null
    const here = fileData.slug as FullSlug
    const link = (f: QuartzPluginData) => resolveRelative(here, f.slug!)
    const findByPrefix = (p: string) =>
      allFiles.find((f) => (f.slug ?? "").split("/").pop()?.startsWith(p))
    const pages = allFiles
      .filter((f) => f.slug && f.slug !== "index" && !f.slug.startsWith("tags/"))
      .filter((f) => gardenInfo(f.slug).theme?.key !== "meta")
    const recent = [...pages].sort(byDateAndAlphabetical(cfg)).slice(0, 7)
    const quoteSrc = findByPrefix(heroQuote.sourcePrefix)
    const Stage = ({ f }: { f: QuartzPluginData }) => {
      const s = gardenInfo(f.slug).stage
      return s ? <span class={`g-stage g-${s}`}>{stages[s].label}</span> : null
    }
    const fmt = (f: QuartzPluginData) => {
      const d = f.dates?.modified ?? f.dates?.created
      return d ? `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}` : ""
    }

    return (
      <div class="garden-home">
        <section class="g-sky">
          <div class="g-sky-text">
            <p class="g-kicker">一座還在長的思考花園</p>
            <blockquote>
              {heroQuote.text}
              {quoteSrc && (
                <a class="internal g-src" href={link(quoteSrc)}>
                  〈{heroQuote.source}〉
                </a>
              )}
            </blockquote>
          </div>
          <svg class="g-feather" viewBox="0 0 460 360" aria-hidden="true">
            <ellipse cx="110" cy="80" rx="90" ry="26" fill="#fff" opacity=".35" />
            <ellipse cx="360" cy="300" rx="110" ry="30" fill="#fff" opacity=".3" />
            <g transform="rotate(-28 230 190)">
              <path
                d="M230 40 C300 90 312 200 236 330 C226 300 214 280 196 262 C160 210 170 110 230 40 Z"
                fill="#fff"
              />
              <path
                d="M232 52 C236 150 236 240 236 345"
                stroke="#3f86de"
                stroke-width="3"
                fill="none"
              />
              <path
                d="M236 120 L292 100 M236 160 L298 146 M236 200 L292 196 M234 140 L186 126 M234 180 L180 176 M234 220 L190 228"
                stroke="#bcd6f5"
                stroke-width="2"
              />
            </g>
            <circle cx="400" cy="150" r="5" fill="#ff7a59" />
          </svg>
        </section>

        <section class="g-block">
          <h2>最近的想法</h2>
          <p class="g-note">最近有動過的文章。種子、長葉、成樹是它現在長到哪裡，未完成是常態。</p>
          <ul class="g-list">
            {recent.map((f) => (
              <li>
                <span class="g-date">{fmt(f)}</span>
                <a class="internal" href={link(f)}>
                  {f.frontmatter?.title}
                </a>
                <Stage f={f} />
              </li>
            ))}
          </ul>
        </section>

        <section class="g-block">
          <h2>主題</h2>
          <p class="g-note">點開一個主題，看裡面所有的文章。</p>
          <div class="g-themes">
            {themes
              .filter((t) => !t.hidden)
              .map((t) => {
                const inTheme = pages
                  .filter((f) => gardenInfo(f.slug).theme?.key === t.key)
                  .sort(byDateAndAlphabetical(cfg))
                if (inTheme.length === 0) return null
                return (
                  <details class="g-theme">
                    <summary>
                      <span class="g-theme-name">{t.name}</span>
                      <span class="g-theme-meta">
                        {t.blurb}｜{inTheme.length} 篇
                      </span>
                    </summary>
                    <ul>
                      {inTheme.map((f) => (
                        <li>
                          <a class="internal" href={link(f)}>
                            {f.frontmatter?.title}
                          </a>
                          <Stage f={f} />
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
            <h2>想法在長</h2>
            <p class="g-note">舊文不改，把不同年份的我放在一起。</p>
            {viewPairs.pairs.map((p) => {
              const o = findByPrefix(p.old.from)
              const n = findByPrefix(p.now.from)
              return (
                <div class="g-pair">
                  <p class="g-pair-topic">{p.topic}</p>
                  <div class="g-pair-old">
                    <span class="g-yr">{p.old.year} 的我</span>「{p.old.text}」
                    {o && (
                      <a class="internal g-src" href={link(o)}>
                        〈{o.frontmatter?.title}〉
                      </a>
                    )}
                  </div>
                  <div class="g-pair-new">
                    <span class="g-yr">{p.now.year} 的我</span>「{p.now.text}」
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
        <h2 class="g-about-head">關於我</h2>
      </div>
    )
  }
  GardenHome.css = style
  return GardenHome
}) satisfies QuartzComponentConstructor
