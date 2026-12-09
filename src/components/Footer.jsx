import logo from '../assets/logo.png'
import { InstagramIcon, LinkedInIcon, WhatsAppIcon } from './icons'
import './Footer.css'

const socials = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/sarah-mansell-0b0ba32a',
    className: 'soc-linkedin',
    Icon: LinkedInIcon,
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/burnoutresetguide',
    className: 'soc-instagram',
    Icon: InstagramIcon,
  },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/447897382338',
    className: 'soc-whatsapp',
    Icon: WhatsAppIcon,
  },
]

export default function Footer({ children }) {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      {children}
      <div className="container site-footer-content">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#top" className="footer-logo-row">
              <img src={logo} alt="Burnout to Brilliance logo" className="footer-logo" />
              <span>
                <span className="footer-name">Burnout to Brilliance</span>
                <span className="footer-by">By Sarah Mansell</span>
              </span>
            </a>
            <p>
              Personalised nutritional therapy and mindset coaching for long term fatigue and
              burnout, from Topsham, Devon, and online.
            </p>
            <div className="socials">
              {socials.map(({ label, href, className, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className={`social-icon ${className}`}
                  aria-label={label}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <h3>Explore</h3>
            <ul>
              <li>
                <a href="#about">About Sarah Mansell</a>
              </li>
              <li>
                <a href="#work">Work With Me</a>
              </li>
              <li>
                <a href="#packages">Packages &amp; Prices</a>
              </li>
              <li>
                <a href="#stories">Client Stories</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Get started</h3>
            <ul>
              <li>
                <a href="#book">Book a free 15 minute chat</a>
              </li>
              <li>
                <a href="https://www.burnouttobrilliance.co.uk/contact-1" target="_blank" rel="noreferrer">
                  Contact page
                </a>
              </li>
              <li>
                <a href="https://www.burnouttobrilliance.co.uk/services-store" target="_blank" rel="noreferrer">
                  Services store
                </a>
              </li>
              <li>
                <a href="https://www.burnouttobrilliance.co.uk/" target="_blank" rel="noreferrer">
                  burnouttobrilliance.co.uk
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {year} Burnout to Brilliance · Topsham, Devon, United Kingdom
          </p>
          <p>Exhaustion → Energy · Burnout → Brilliance</p>
        </div>
      </div>
    </footer>
  )
}
