import './Marquee.css'

const items = [
  'Restored Energy',
  'Reduced Overwhelm',
  'Lasting Health',
  'Better Sleep',
  'Balance & Resilience',
]

export default function Marquee() {
  const row = (hidden) => (
    <div className="marquee-track" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <span className="marquee-item" key={item}>
          {item} <i>✦</i>
        </span>
      ))}
    </div>
  )

  return (
    <div className="marquee" aria-label="Restored Energy, Reduced Overwhelm, Lasting Health, Better Sleep, Balance and Resilience">
      <div className="marquee-inner">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
