import { useCallback, useEffect, useRef, useState } from 'react'
import { testimonials } from '../data/testimonials'
import { ChevronLeftIcon, ChevronRightIcon, StarIcon } from './icons'
import './Testimonials.css'

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const viewportRef = useRef(null)

  const goTo = useCallback((i) => {
    const nextIndex = ((i % testimonials.length) + testimonials.length) % testimonials.length
    const viewport = viewportRef.current
    if (!viewport) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    setIndex(nextIndex)
    viewport.scrollTo({
      left: viewport.clientWidth * nextIndex,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    })
  }, [])

  useEffect(() => {
    if (
      paused ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined
    }

    const timer = window.setInterval(() => {
      goTo(index + 1)
    }, 6000)
    return () => window.clearInterval(timer)
  }, [goTo, index, paused])

  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return undefined

    const syncPosition = () => {
      viewport.scrollTo({
        left: viewport.clientWidth * index,
        behavior: 'auto',
      })
    }

    window.addEventListener('resize', syncPosition)
    return () => window.removeEventListener('resize', syncPosition)
  }, [index])

  return (
    <section className="stories" id="stories">
      <div className="container">
        <div className="stories-head reveal">
          <p className="kicker">What people are saying</p>
          <h2 className="section-title">
            Real people. <em>Real change.</em>
          </h2>
        </div>

        <div
          className="carousel reveal"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
        >
          <button
            type="button"
            className="carousel-arrow"
            onClick={() => goTo(index - 1)}
            aria-label="Previous testimonial"
          >
            <ChevronLeftIcon />
          </button>

          <div
            className="testimonial-viewport"
            ref={viewportRef}
            role="region"
            aria-label="Client testimonials"
            tabIndex={0}
            onScroll={(event) => {
              const viewport = event.currentTarget
              if (!viewport.clientWidth) return
              const nextIndex = Math.max(
                0,
                Math.min(
                  Math.round(viewport.scrollLeft / viewport.clientWidth),
                  testimonials.length - 1,
                ),
              )
              setIndex(nextIndex)
            }}
          >
            <div className="testimonial-track">
              {testimonials.map((testimonial, i) => (
                <figure
                  className={`testimonial${i === index ? ' is-active' : ''}`}
                  key={testimonial.name}
                >
                  <div className="stars" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <StarIcon key={starIndex} />
                    ))}
                  </div>
                  <blockquote>“{testimonial.quote}”</blockquote>
                  <figcaption>
                    <span className="avatar" aria-hidden="true">
                      {testimonial.initials}
                    </span>
                    <span className="t-name">{testimonial.name}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="carousel-arrow"
            onClick={() => goTo(index + 1)}
            aria-label="Next testimonial"
          >
            <ChevronRightIcon />
          </button>
        </div>

        <div className="carousel-dots" role="tablist" aria-label="Choose testimonial">
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Testimonial from ${t.name}`}
              className={`dot ${i === index ? 'active' : ''}`}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
