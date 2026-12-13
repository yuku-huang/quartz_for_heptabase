import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "../types"
import { gardenInfo, stages } from "../../garden/catalog"
import style from "./garden.scss"

/** 文章頁標題下：成熟度與主題 */
export default (() => {
  const GardenMeta: QuartzComponent = ({ fileData }: QuartzComponentProps) => {
    if (fileData.slug === "index") return null
    const { theme, stage } = gardenInfo(fileData.slug)
    if (!theme && !stage) return null
    return (
      <p class="garden-meta">
        {stage && (
          <span class={`g-stage g-${stage}`} title={`成熟度：${stages[stage].label}`}>
            {stages[stage].label}
          </span>
        )}
        {theme && !theme.hidden && <span class="g-theme-chip">{theme.name}</span>}
      </p>
    )
  }
  GardenMeta.css = style
  return GardenMeta
}) satisfies QuartzComponentConstructor
