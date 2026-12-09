import { steps } from '../data/services'
import './WorkWithMe.css'

export default function WorkWithMe() {
  return (
    <section className="work" id="work">
      <div className="container">
        <div className="work-head reveal">
          <h2 className="section-title">
            Restore. <em>Rebalance.</em> Renew.
          </h2>
        </div>

        <div className="step-grid">
          {steps.map((s, i) => (
            <article
              className="step-card reveal"
              style={{ transitionDelay: `${i * 120}ms` }}
              key={s.title}
            >
              <div className="step-media">
                <img src={s.image} alt={s.alt} loading="lazy" />
              </div>
              <div className="step-body">
                <span className="step-label">{s.step}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
