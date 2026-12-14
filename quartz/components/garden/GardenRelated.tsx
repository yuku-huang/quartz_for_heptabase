import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "../types"
import { resolveRelative } from "../../util/path"
import { gardenInfo, stages } from "../../garden/catalog"
import { byDateAndAlphabetical } from "../PageList"
import style from "./garden.scss"

/** 側欄（C 版）：同一個區域的其他任務紀錄 */
export default ((opts?: { limit?: number }) => {
  const limit = opts?.limit ?? 6
  const GardenRelated: QuartzComponent = ({
    fileData,
    allFiles,
    cfg,
    displayClass,
  }: QuartzComponentProps) => {
    const { theme } = gardenInfo(fileData.slug)
    if (!theme || theme.hidden || fileData.slug === "index") return null
    const same = allFiles
      .filter((f) => f.slug !== fileData.slug && gardenInfo(f.slug).theme?.key === theme.key)
      .sort(byDateAndAlphabetical(cfg))
      .slice(0, limit)
    if (same.length === 0) return null
    return (
      <div class={`garden-related ${displayClass ?? ""}`}>
        <h3 class="g-px">相關任務｜{theme.name}</h3>
        <ul>
          {same.map((f) => {
            const s = gardenInfo(f.slug).stage
            return (
              <li>
                <a class="internal" href={resolveRelative(fileData.slug!, f.slug!)}>
                  {f.frontmatter?.title}
                </a>
                {s && <span class={`g-stage g-${s}`}>{stages[s].label}</span>}
              </li>
            )
          })}
        </ul>
      </div>
    )
  }
  GardenRelated.css = style
  return GardenRelated
}) satisfies QuartzComponentConstructor
