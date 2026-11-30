import { IconArrowUpRight } from "@tabler/icons-react"
import { pockie as project, type Language } from "@/data/site"

export function Projects({ lang }: { lang: Language }) {
  const t = lang === "en"
    ? { kind: "In development", site: "Website" }
    : { kind: "开发中", site: "官网" }

  return <div className="project-list">
    <article id="project-pockie" className="project-card" aria-labelledby="pockie-title" data-reveal="">
      <p className="project-kind"><span className="live-dot" aria-hidden="true" />{t.kind}</p>
      <h3 id="pockie-title"><a href={project.site} target="_blank" rel="noreferrer">{project.name[lang]}</a></h3>
      <p className="project-summary">{project.summary[lang]}</p>
      <p className="project-links">
        <a href={project.site} target="_blank" rel="noreferrer">{t.site}<IconArrowUpRight aria-hidden="true" /></a>
      </p>
    </article>
  </div>
}
