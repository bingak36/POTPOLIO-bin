import { Link } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import './Hero.scss'
import { HERO } from '../../utill/Hero'

const Hero3D = lazy(() => import('./Hero3D'))

export default function Hero() {
  return (
    <section id="top" className="hero">
      <Suspense fallback={null}>
        <Hero3D />
      </Suspense>
      <div className="container hero-inner">
        <div className="hero-system-line" aria-label="포트폴리오 시스템 상태">
          <span>SYS / PORTFOLIO / 2026</span>
          <span className="hero-system-status"><i aria-hidden="true" />SYSTEM ONLINE</span>
        </div>

        <div className="hero-layout">
          <div className="hero-copy">
            <span className="hero-index">00 / INTRODUCTION</span>
            <h1 className="hero-name">
              {HERO.name}<span className="cursor">{HERO.cursor}</span>
            </h1>
            <p className="hero-role">{HERO.role}</p>
            <p className="hero-desc">
              {HERO.desc.map((line, i) => (
                <span key={i}>
                  {line}
                  {i < HERO.desc.length - 1 && <br />}
                </span>
              ))}
            </p>
            <div className="hero-cta">
              {HERO.cta.map((c) => (
                <Link key={c.to} to={c.to} className={`btn btn-${c.variant}`}>
                  {c.label}
                </Link>
              ))}
            </div>
          </div>

          <aside className="hero-console" aria-label="개발자 프로필 요약">
            <div className="hero-console-head">
              <span>PROFILE.NODE</span>
              <span>READY</span>
            </div>
            <dl className="hero-console-grid">
              <div><dt>FOCUS</dt><dd>Product Experience</dd></div>
              <div><dt>RANGE</dt><dd>Frontend → Backend</dd></div>
              <div><dt>CORE</dt><dd>React · Spring Boot</dd></div>
              <div><dt>METHOD</dt><dd>Team + Personal Build</dd></div>
            </dl>
            <div className="hero-console-foot">
              <span>SELECTED_WORK</span>
              <strong>FEATURED SET</strong>
            </div>
          </aside>
        </div>

        <div className="hero-scroll-cue" aria-hidden="true">
          <span>SCROLL TO INSPECT</span>
          <span>↓</span>
        </div>
      </div>
    </section>
  )
}
