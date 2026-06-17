import { useState, useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import './Header.scss'
import { NAV } from '../../utill/Header'

const THEME_KEY = 'portfolio-theme'
// Header.scss의 $bp-md(720px)와 동일 기준. 모바일 메뉴 표시/자동 닫기 경계.
const MOBILE_QUERY = '(max-width: 720px)'

function getInitialTheme() {
  const saved = localStorage.getItem(THEME_KEY)
  if (saved === 'dark' || saved === 'light') return saved
  return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem(THEME_KEY, theme)
  }, [theme])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const closeWithEscape = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }

    window.addEventListener('keydown', closeWithEscape)
    return () => window.removeEventListener('keydown', closeWithEscape)
  }, [])

  useEffect(() => {
    const media = window.matchMedia(MOBILE_QUERY)
    const closeDesktopMenu = (event) => {
      if (!event.matches) setOpen(false)
    }

    media.addEventListener('change', closeDesktopMenu)
    return () => media.removeEventListener('change', closeDesktopMenu)
  }, [])

  const toggleTheme = () => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
  }

  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <NavLink to="/" className="logo" onClick={() => setOpen(false)} end>
            <span className="logo-dot" />
            송.현빈
          </NavLink>

          <div className="header-right">
            <nav id="main-navigation" className={`nav ${open ? 'nav-open' : ''}`}>
              {NAV.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="header-tools">
              <button
                type="button"
                className="theme-toggle"
                aria-label={theme === 'dark' ? '라이트 모드로 변경' : '다크 모드로 변경'}
                onClick={toggleTheme}
              >
                <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
              </button>

              <button
                type="button"
                className={`hamburger ${open ? 'is-open' : ''}`}
                aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
                aria-controls="main-navigation"
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
              >
                <span aria-hidden="true" />
                <span aria-hidden="true" />
                <span aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>
      {open && <div className="nav-backdrop" onClick={() => setOpen(false)} />}
    </>
  )
}
