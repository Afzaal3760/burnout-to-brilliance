import { useState } from 'react'
import { hours, interests } from '../data/services'
import { CheckIcon } from './icons'
import bgImage from '../assets/closing-cta.webp'
import tiredLoop from '../assets/tired-loop.mp4'
import tiredPoster from '../assets/tired-poster.jpg'
import './Booking.css'

const BOOKING_URL = 'https://www.burnouttobrilliance.co.uk/contact-1'

export default function Booking({ interest, onInterestChange }) {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [aims, setAims] = useState('')
  const [errors, setErrors] = useState({})
  const [copied, setCopied] = useState(false)
  const [copyFailed, setCopyFailed] = useState(false)

  const validate = () => {
    const next = {}
    if (!name.trim()) next.name = 'Please enter your name.'
    if (!email.trim()) next.email = 'Please enter your email address.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      next.email = 'Please enter a valid email address.'
    if (!aims.trim()) next.aims = 'Please tell Sarah a little about your aims.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const copyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      try {
        const ta = document.createElement('textarea')
        ta.value = text
        ta.style.position = 'fixed'
        ta.style.opacity = '0'
        document.body.appendChild(ta)
        ta.select()
        document.execCommand('copy')
        document.body.removeChild(ta)
        return true
      } catch {
        return false
      }
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setCopied(false)
    setCopyFailed(false)
    if (!validate()) return

    const enquiry = [
      'New enquiry, Burnout to Brilliance',
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Interested in: ${interest}`,
      `Aims: ${aims.trim()}`,
    ].join('\n')

    const ok = await copyText(enquiry)
    if (ok) setCopied(true)
    else setCopyFailed(true)
  }

  return (
    <section className="booking" id="book" style={{ '--booking-bg': `url(${bgImage})` }}>
      <video
        className="booking-bg-video"
        src={tiredLoop}
        poster={tiredPoster}
        muted
        loop
        playsInline
        autoPlay={!prefersReducedMotion}
        preload="metadata"
        aria-hidden="true"
        tabIndex={-1}
      />
      <div className="booking-overlay" />
      <div className="container booking-grid">
        <div className="booking-info reveal" id="contact">
          <p className="kicker">Ready to feel like yourself again?</p>
          <h2 className="section-title">Taking the first step is the hardest part.</h2>
          <p className="booking-lead">
            Book a free 15 minute chat and let’s talk about how to get your energy, balance and
            sense of self back. There’s no pressure and no commitment.
          </p>

          <div className="booking-details">
            <div>
              <h3>Opening hours</h3>
              <ul>
                {hours.map((h) => (
                  <li key={h.day}>
                    <span>{h.day}</span>
                    <span>{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Location</h3>
              <p>Topsham, Devon, UK</p>
              <h3>Email</h3>
              <p>
                <a href="mailto:hello@burnouttobrilliance.co.uk">
                  hello@burnouttobrilliance.co.uk
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="booking-form-wrap reveal">
          <form className="booking-form" onSubmit={handleSubmit} noValidate>
            <h3>Book a consultation</h3>
            <p className="form-intro">
              Tell Sarah a little about your aims, then send your enquiry through the booking
              page.
            </p>

            <label>
              <span>Your name</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Alex Morgan"
                aria-invalid={Boolean(errors.name)}
              />
              {errors.name && <em className="field-error">{errors.name}</em>}
            </label>

            <label>
              <span>Email</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.co.uk"
                aria-invalid={Boolean(errors.email)}
              />
              {errors.email && <em className="field-error">{errors.email}</em>}
            </label>

            <label>
              <span>I’m interested in</span>
              <select value={interest} onChange={(e) => onInterestChange(e.target.value)}>
                {interests.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </label>

            <label>
              <span>Your aims</span>
              <textarea
                value={aims}
                onChange={(e) => setAims(e.target.value)}
                placeholder="What would feeling like yourself again look like?"
                rows={4}
                aria-invalid={Boolean(errors.aims)}
              />
              {errors.aims && <em className="field-error">{errors.aims}</em>}
            </label>

            <button type="submit" className="btn btn-gold form-submit">
              Prepare my enquiry
            </button>

            {copied && (
              <p className="form-success" role="status">
                <CheckIcon /> Your enquiry is copied to your clipboard. Please paste it into the
                form on the booking page:{' '}
                <a href={BOOKING_URL} target="_blank" rel="noreferrer">
                  burnouttobrilliance.co.uk/contact-1
                </a>
              </p>
            )}
            {copyFailed && (
              <p className="form-success" role="status">
                Copy didn’t work in this browser. Please send your enquiry directly on the booking
                page:{' '}
                <a href={BOOKING_URL} target="_blank" rel="noreferrer">
                  burnouttobrilliance.co.uk/contact-1
                </a>
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
