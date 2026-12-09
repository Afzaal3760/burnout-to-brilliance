import { useEffect, useState } from 'react'
import logo from '../assets/logo.png'
import './Header.css'

const links = [
  { href: '#about', label: 'About', id: 'about' },
  { href: '#work', label: 'Work With Me', id: 'work' },
  { href: '#packages', label: 'Packages', id: 'packages' },
  { href: '#stories', label: 'Stories', id: 'stories' },
  { href: '#contact', label: 'Contact', id: 'contact' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      let current = ''
      for (const l of links) {
        const el = document.getElementById(l.id)
        if (el && el.getBoundingClientRect().top <= 140) current = l.id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container header-inner">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          <img src={logo} alt="Burnout to Brilliance logo" className="brand-logo" />
          <span className="brand-name">Burnout to Brilliance</span>
        </a>

        <nav className={`site-nav ${open ? 'open' : ''}`} aria-label="Main navigation">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={active === l.id ? 'active' : ''}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <span className="nav-divider" aria-hidden="true" />
          <a href="#book" className="btn btn-ghost nav-cta" onClick={() => setOpen(false)}>
            Book a free chat
          </a>
        </nav>

        <button
          className={`burger ${open ? 'open' : ''}`}
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
