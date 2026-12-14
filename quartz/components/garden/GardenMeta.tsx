import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "../types"
import { altFrontend, altUrlOf, gardenInfo, stages } from "../../garden/catalog"
import style from "./garden.scss"

/** 文章頁標題下（C 版）：任務紀錄所屬區域＋任務狀態 */
export default (() => {
  const GardenMeta: QuartzComponent = ({ fileData }: QuartzComponentProps) => {
    if (fileData.slug === "index") return null
    const { theme, stage } = gardenInfo(fileData.slug)
    const alt = altUrlOf(fileData.slug)
    if (!theme && !stage && !alt) return null
    return (
      <p class="garden-meta">
        {theme && !theme.hidden && <span class="g-px g-theme-chip">任務紀錄｜{theme.name}</span>}
        {stage && (
          <span class={`g-stage g-${stage}`} title="任務狀態：作者自己標的完成度">
            任務狀態：{stages[stage].label}
          </span>
        )}
        {alt && (
          <a class="external g-switch" href={alt} rel="noopener">
            {altFrontend.label} ↗
          </a>
        )}
      </p>
    )
  }
  GardenMeta.css = style
  return GardenMeta
}) satisfies QuartzComponentConstructor
