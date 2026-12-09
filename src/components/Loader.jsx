import { useEffect, useRef, useState } from 'react'
import logo from '../assets/logo.png'
import './Loader.css'

export default function Loader({ onDone }) {
  const [fading, setFading] = useState(false)
  const [gone, setGone] = useState(false)
  const doneRef = useRef(false)

  useEffect(() => {
    const finish = () => {
      if (!doneRef.current) {
        doneRef.current = true
        if (onDone) onDone()
      }
    }
    const t1 = setTimeout(() => setFading(true), 900)
    const t2 = setTimeout(() => {
      setGone(true)
      finish()
    }, 1500)
    // Hard fallback so the loader can never trap the page
    const t3 = setTimeout(() => {
      setFading(true)
      setGone(true)
      finish()
    }, 2600)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
    }
  }, [onDone])

  if (gone) return null

  return (
    <div className={`loader ${fading ? 'loader-fading' : ''}`} aria-hidden="true">
      <img src={logo} alt="" className="loader-logo" />
      <p className="loader-sub">Reclaim Your Energy</p>
      <div className="loader-bar">
        <span />
      </div>
    </div>
  )
}
