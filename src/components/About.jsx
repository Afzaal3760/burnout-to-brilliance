import aboutImg from '../assets/about-food.jpg'
import './About.css'

export default function About() {
  return (
    <section className="about" id="about">
      <div className="container about-grid">
        <div className="about-mobile-heading reveal">
          <p className="kicker">Meet your therapist</p>
          <h2 className="section-title">
            Hi, I’m <em>Sarah Mansell.</em>
          </h2>
        </div>
        <div className="about-media reveal">
          <img
            src={aboutImg}
            alt="A nourishing bowl of fresh fruit"
            loading="lazy"
          />
        </div>
        <div className="about-copy reveal">
          <p className="kicker">Meet your therapist</p>
          <h2 className="section-title">
            Hi, I’m <em>Sarah Mansell.</em>
          </h2>
          <p>
            With a 30 year background bridging science and holistic health, I combine evidence
            based nutrition with practical tools to help you break free from exhaustion for good.
          </p>
          <p>
            If stress, fatigue, or burnout have left you running on empty, I’m here to help you
            restore your energy, support your wellbeing, and build sustainable habits that
            seamlessly fit into your busy life.
          </p>
          <p className="about-tagline">Practical steps. Real transformation. Feel like yourself again…</p>
          <p className="about-signature">
            Sarah Mansell <span>Integrative Nutritional Therapist · Fatigue Specialist</span>
          </p>
        </div>
      </div>
    </section>
  )
}
