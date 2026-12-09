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
            With 30 years bridging science and holistic health, I combine practical nutrition and
            mindset tools to help you restore energy and move beyond burnout.
          </p>
          <p className="about-tagline">Practical steps. Lasting change. Feel like yourself again.</p>
          <p className="about-signature">
            Sarah Mansell <span>Integrative Nutritional Therapist · Fatigue Specialist</span>
          </p>
        </div>
      </div>
    </section>
  )
}
