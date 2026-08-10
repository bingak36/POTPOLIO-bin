import './Project.scss'
import { DEFAULT_PROJECTS } from '../../utill/Project'
import SectionHeading from '../sectionHeading/SectionHeading'
import { SECTION_HEADINGS } from '../../utill/Sections'

const getProjectHref = (link) => {
  const value = link?.trim()
  if (!value) return ''
  if (/^(https?:\/\/|mailto:|tel:|#)/i.test(value)) return value
  return `https://${value}`
}

export default function Project() {
  return (
    <section id="projects" className="section projects">
      <div className="container">
        <SectionHeading heading={SECTION_HEADINGS.projects} />
        <div className="projects-grid">
          {DEFAULT_PROJECTS.map((p) => {
            const href = getProjectHref(p.link)
            const CardTag = href ? 'a' : 'article'

            return (
              <CardTag
                key={p.id}
                className={`card project-card ${href ? 'project-card-link' : ''}`}
                href={href || undefined}
                target={href ? '_blank' : undefined}
                rel={href ? 'noopener noreferrer' : undefined}
                aria-label={href ? `${p.title} 프로젝트 열기` : undefined}
              >
                <div
                  className="project-thumb"
                  style={p.thumbnail ? undefined : { background: p.gradient }}
                >
                  {p.thumbnail && (
                    <img
                      className="project-thumb-img"
                      src={p.thumbnail}
                      alt={`${p.title} 프로젝트 화면`}
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                  <span className="project-thumb-label">{p.title}</span>
                </div>
                <div className="project-body">
                  <div className="project-body-head">
                    <span className="project-category">{p.category || '개인 프로젝트'}</span>
                    {href && <span className="project-open" aria-hidden="true">↗</span>}
                  </div>
                  <h3>{p.title}</h3>
                  <div className="project-actions">
                    {(p.actions || ['GitHub', 'Demo']).map((action) => (
                      <span key={action} className="project-action">{action}</span>
                    ))}
                  </div>
                  <p>{p.desc}</p>
                  {p.role && <p className="project-role">{p.role}</p>}
                  {p.highlights?.length > 0 && (
                    <ul className="project-highlights">
                      {p.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                  <div className="project-tags">
                    {(p.tags || []).map((t) => (
                      <span key={t} className="chip">{t}</span>
                    ))}
                  </div>
                </div>
              </CardTag>
            )
          })}
        </div>
      </div>
    </section>
  )
}
