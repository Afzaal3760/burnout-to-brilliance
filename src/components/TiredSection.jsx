import { transformItems, benefits } from '../data/services'
import { ArrowIcon } from './icons'
import './TiredSection.css'

export default function TiredSection() {
  return (
    <section className="tired" id="tired">
      <div className="container">
        <div className="tired-grid">
          <div className="tired-copy reveal">
            <p className="kicker">Tired of being tired?</p>
            <h2 className="section-title">
              You’re running on empty, <em>and rest is never enough.</em>
            </h2>
            <p className="tired-summary-desktop">
              You’re exhausted. Stress has become your default setting, and somewhere along the
              way, you’ve lost yourself.
            </p>
            <p className="tired-summary-mobile">
              Practical steps can help you find your energy again.
            </p>
            <p>
              <strong>It doesn’t have to stay this way.</strong> As an integrative Nutritional
              Therapist specialising in fatigue, I combine evidence based nutrition with practical
              mindset tools to help you break free from burnout, restore your vitality, and build
              lasting good health.
            </p>
            <p className="tired-gold">
              Giving YOU the tools to transform your health from the inside out.
            </p>
          </div>

          <div className="transform-list">
            {transformItems.map((item, i) => (
              <div
                className="transform-card reveal"
                style={{ transitionDelay: `${i * 120}ms` }}
                key={item.from}
              >
                <span className="transform-from">{item.from}</span>
                <span className="transform-arrow" style={{ animationDelay: `${i * 0.35}s` }}>
                  <ArrowIcon />
                </span>
                <span className="transform-to">
                  <span className="transform-to-icon" aria-hidden="true">
                    ✦
                  </span>
                  {item.to}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="benefit-grid">
          {benefits.map((b, i) => (
            <article
              className="benefit-card reveal"
              style={{ transitionDelay: `${i * 120}ms` }}
              key={b.num}
            >
              <div className="benefit-media">
                <img src={b.image} alt={b.alt} loading="lazy" />
              </div>
              <div className="benefit-body">
                <span className="benefit-num">{b.num}</span>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
