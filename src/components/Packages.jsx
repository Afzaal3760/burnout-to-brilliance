import { useRef, useState } from 'react'
import { packages } from '../data/services'
import { ChevronLeftIcon, ChevronRightIcon } from './icons'
import './Packages.css'

export default function Packages({ onChoose }) {
  const [activePackage, setActivePackage] = useState(0)
  const packageGridRef = useRef(null)

  const choose = (pkg) => {
    if (onChoose) onChoose(pkg.interest)
    const el = document.getElementById('book')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToPackage = (index) => {
    const grid = packageGridRef.current
    if (!grid) return

    const nextIndex = Math.max(0, Math.min(index, packages.length - 1))
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    setActivePackage(nextIndex)
    grid.scrollTo({
      left: grid.clientWidth * nextIndex,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <section className="packages" id="packages">
      <div className="container">
        <div className="packages-head reveal">
          <p className="kicker">Coaching packages</p>
          <h2 className="section-title">
            Choose your path <em>back to brilliance</em>
          </h2>
          <p className="packages-intro">
            Two one to one programmes, personalised to you, whether you’re catching the early
            signs of burnout or ready to move beyond it for good.
          </p>
        </div>

        <div
          className="pkg-grid"
          ref={packageGridRef}
          role="region"
          aria-label="Coaching packages"
          tabIndex={0}
          onScroll={(event) => {
            const grid = event.currentTarget
            setActivePackage(Math.round(grid.scrollLeft / grid.clientWidth))
          }}
        >
          {packages.map((pkg, i) => (
            <article
              className={`pkg ${pkg.featured ? 'pkg-featured' : ''} reveal`}
              style={{ transitionDelay: `${i * 140}ms` }}
              key={pkg.id}
            >
              <span className="pkg-tag">{pkg.tag}</span>
              <h3>{pkg.title}</h3>
              <p className="pkg-blurb">{pkg.blurb}</p>
              <p className="pkg-price">
                {pkg.price} <span>{pkg.per}</span>
              </p>
              <ul className="pkg-list">
                {pkg.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <button
                type="button"
                className={`btn ${pkg.featured ? 'btn-forest' : 'btn-gold'} pkg-cta`}
                onClick={() => choose(pkg)}
              >
                {pkg.cta}
              </button>
            </article>
          ))}
        </div>

        <div className="pkg-slider-controls" aria-label="Package slides">
          <button
            type="button"
            className="pkg-slider-arrow"
            onClick={() => scrollToPackage(activePackage - 1)}
            disabled={activePackage === 0}
            aria-label="Previous package"
          >
            <ChevronLeftIcon />
          </button>
          <div className="pkg-slider-dots">
            {packages.map((pkg, i) => (
              <button
                type="button"
                key={pkg.id}
                className={`pkg-slider-dot${activePackage === i ? ' active' : ''}`}
                onClick={() => scrollToPackage(i)}
                aria-label={`Show package ${i + 1} of ${packages.length}`}
                aria-pressed={activePackage === i}
              />
            ))}
          </div>
          <button
            type="button"
            className="pkg-slider-arrow"
            onClick={() => scrollToPackage(activePackage + 1)}
            disabled={activePackage === packages.length - 1}
            aria-label="Next package"
          >
            <ChevronRightIcon />
          </button>
        </div>

        <p className="packages-note reveal">
          Not sure which fits? <a href="#book">Book a free 15 minute chat.</a> No pressure, no
          commitment.
        </p>
      </div>
    </section>
  )
}
