import { Link } from 'react-router-dom'
import './SubProjects.scss'
import { DEFAULT_SUB_PROJECTS } from '../../utill/SubProjects'
import SectionHeading from '../sectionHeading/SectionHeading'
import { SECTION_HEADINGS } from '../../utill/Sections'

export default function SubProjects({ limit }) {
  const visible = limit ? DEFAULT_SUB_PROJECTS.slice(0, limit) : DEFAULT_SUB_PROJECTS
  const hasMore = limit ? DEFAULT_SUB_PROJECTS.length > limit : false

  return (
    <section className="section sub-projects">
      <div className="container">
        <SectionHeading as="h3" heading={SECTION_HEADINGS.subProjects} />
        <div className="sub-projects-grid">
          {visible.map((p) => {
            const Tag = p.repo ? 'a' : 'article'
            return (
              <Tag
                key={p.id}
                className={`card sub-project-item ${p.repo ? 'is-link' : ''}`}
                href={p.repo || undefined}
                target={p.repo ? '_blank' : undefined}
                rel={p.repo ? 'noopener noreferrer' : undefined}
                aria-label={p.repo ? `${p.title} 프로젝트 열기` : undefined}
              >
                <span className="sub-project-open" aria-hidden="true">↗</span>
                <div className="sub-project-head">
                  <span className="sub-project-icon">{p.icon}</span>
                  <h4>{p.title}</h4>
                </div>
                <p>{p.desc}</p>
                <div className="sub-project-tags">
                  {(p.tags || []).map((t) => (
                    <span key={t} className="chip">{t}</span>
                  ))}
                </div>
              </Tag>
            )
          })}
        </div>
        {hasMore && (
          <div className="sub-projects-more">
            <Link to="/projects" className="btn btn-primary sub-projects-more-btn">
              프로젝트 전체 보기
            </Link>
            <p className="sub-projects-more-hint">더 많은 프로젝트를 보시려면 눌러주세요</p>
          </div>
        )}
      </div>
    </section>
  )
}
