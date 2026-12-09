import { useEffect, useState } from 'react'
import heroImg from '../assets/hero-woman.jpg'
import './Hero.css'

const HERO_HEADING_START = 'Break the burnout cycle,'
const HERO_HEADING_MIDDLE = ' without adding more '
const HERO_HEADING_EMPHASIS = '\u2018to do\u2019.'
const HERO_HEADING_LENGTH =
  HERO_HEADING_START.length +
  HERO_HEADING_MIDDLE.length +
  HERO_HEADING_EMPHASIS.length

/* Soft sage leaf sprig used as decoration around the arch photo */
function LeafSprig({ className }) {
  return (
    <svg className={className} viewBox="0 0 120 220" fill="none" aria-hidden="true">
      <path d="M62 218 C58 160 66 110 60 8" stroke="#9db495" strokeWidth="2.5" strokeLinecap="round" />
      <ellipse cx="38" cy="182" rx="20" ry="7" fill="#b3c6ab" transform="rotate(-38 38 182)" />
      <ellipse cx="86" cy="166" rx="20" ry="7" fill="#a9bd9f" transform="rotate(35 86 166)" />
      <ellipse cx="36" cy="136" rx="22" ry="7.5" fill="#b3c6ab" transform="rotate(-42 36 136)" />
      <ellipse cx="88" cy="118" rx="22" ry="7.5" fill="#a7bda0" transform="rotate(38 88 118)" />
      <ellipse cx="34" cy="88" rx="21" ry="7" fill="#bccfae" transform="rotate(-40 34 88)" />
      <ellipse cx="86" cy="70" rx="20" ry="7" fill="#b3c6ab" transform="rotate(36 86 70)" />
      <ellipse cx="44" cy="42" rx="18" ry="6.5" fill="#bccfae" transform="rotate(-35 44 42)" />
      <ellipse cx="76" cy="26" rx="16" ry="6" fill="#b3c6ab" transform="rotate(30 76 26)" />
    </svg>
  )
}

/* Tiny two-leaf mark used in the divider above the gentle line */
function LeafMark() {
  return (
    <svg className="leaf-mark" viewBox="0 0 40 24" fill="none" aria-hidden="true">
      <path d="M20 22 C20 14 20 8 20 3" stroke="#9db495" strokeWidth="1.5" strokeLinecap="round" />
      <ellipse cx="12" cy="12" rx="9" ry="3.6" fill="#a9bd9f" transform="rotate(-38 12 12)" />
      <ellipse cx="28" cy="10" rx="9" ry="3.6" fill="#c9a24a" transform="rotate(35 28 10)" />
    </svg>
  )
}

/* Faint soft leaf shadow for the hero background */
function LeafShadow() {
  return (
    <svg viewBox="0 0 300 300" fill="none" aria-hidden="true">
      <ellipse cx="80" cy="90" rx="95" ry="26" fill="#7d9b72" transform="rotate(-35 80 90)" />
      <ellipse cx="160" cy="165" rx="105" ry="28" fill="#7d9b72" transform="rotate(-15 160 165)" />
      <ellipse cx="60" cy="215" rx="85" ry="24" fill="#7d9b72" transform="rotate(-55 60 215)" />
    </svg>
  )
}

export default function Hero() {
  const [visibleHeadingCharacters, setVisibleHeadingCharacters] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisibleHeadingCharacters(HERO_HEADING_LENGTH)
      return
    }

    let interval
    let currentCharacter = 0
    const startDelay = window.setTimeout(() => {
      interval = window.setInterval(() => {
        currentCharacter += 1
        setVisibleHeadingCharacters(currentCharacter)

        if (currentCharacter >= HERO_HEADING_LENGTH) {
          window.clearInterval(interval)
        }
      }, 38)
    }, 250)

    return () => {
      window.clearTimeout(startDelay)
      window.clearInterval(interval)
    }
  }, [])

  const headingStart = HERO_HEADING_START.slice(
    0,
    visibleHeadingCharacters,
  )
  const headingRemainderCharacters = Math.max(
    0,
    visibleHeadingCharacters - HERO_HEADING_START.length,
  )
  const headingRemainder = HERO_HEADING_MIDDLE.slice(
    0,
    headingRemainderCharacters,
  )
  const emphasis = HERO_HEADING_EMPHASIS.slice(
    0,
    Math.max(0, headingRemainderCharacters - HERO_HEADING_MIDDLE.length),
  )

  return (
    <section className="hero" id="top">
      <div className="hero-leaf-shadow hero-leaf-shadow--tl" aria-hidden="true">
        <LeafShadow />
      </div>
      <div className="hero-leaf-shadow hero-leaf-shadow--bl" aria-hidden="true">
        <LeafShadow />
      </div>

      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-eyebrow">
            <span>Restore</span>
            <i>•</i>
            <span>Rebalance</span>
            <i>•</i>
            <span>Renew</span>
            <span className="eyebrow-rule" aria-hidden="true" />
          </p>

          <h1 aria-label="Break the burnout cycle, without adding more ‘to do’.">
            <span className="hero-heading-sizer" aria-hidden="true">
              Break the burnout cycle,{' '}
              without adding more <em>&lsquo;to do&rsquo;</em>.
            </span>
            <span
              className={`hero-heading-typed${visibleHeadingCharacters < HERO_HEADING_LENGTH ? ' is-typing' : ''}`}
              aria-hidden="true"
            >
              {headingStart}
              {headingRemainder}
              {emphasis && <em>{emphasis}</em>}
            </span>
          </h1>

          <p className="hero-lead">
            Personalised nutritional therapy and mindset coaching to regain your energy.
          </p>

          <div className="hero-actions">
            <a href="#book" className="btn btn-gold">
              Book a free chat <span aria-hidden="true">→</span>
            </a>
            <a href="#packages" className="btn btn-ghost">
              Explore packages <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="hero-foot">
            <div className="hero-foot-mark">
              <span className="rule" aria-hidden="true" />
              <LeafMark />
              <span className="rule" aria-hidden="true" />
            </div>
          </div>
        </div>

        <div className="hero-media">
          <LeafSprig className="sprig sprig-left" />
          <LeafSprig className="sprig sprig-right" />
          <div className="arch-outline" aria-hidden="true" />
          <div className="arch-wrap">
            <div className="arch-image-wrap">
              <img
                src={heroImg}
                alt="Woman enjoying a cup of tea by a sunlit window"
                className="arch-img"
              />
            </div>
            <div className="quote-card">
              <p className="quote-copy quote-copy--desktop">
                A little more energy.
                <br />
                A lot more{' '}
                <span className="swoosh">
                  you.
                  <svg viewBox="0 0 74 9" fill="none" aria-hidden="true">
                    <path
                      d="M2 6 C 19 1, 49 1, 72 5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </p>
              <p className="quote-copy quote-copy--mobile">Energy that lasts past 3pm.</p>
            </div>
          </div>
          <svg
            className="hero-arc-bottom"
            viewBox="0 0 600 120"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M-10 118 C 140 96, 300 60, 610 8"
              stroke="rgba(185, 138, 47, 0.75)"
              strokeWidth="1.5"
              fill="none"
            />
          </svg>
        </div>
      </div>
    </section>
  )
}
