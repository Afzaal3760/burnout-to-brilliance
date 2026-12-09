import { useCallback, useState } from 'react'
import Loader from './components/Loader'
import Header from './components/Header'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import TiredSection from './components/TiredSection'
import About from './components/About'
import WorkWithMe from './components/WorkWithMe'
import Packages from './components/Packages'
import Testimonials from './components/Testimonials'
import Booking from './components/Booking'
import Footer from './components/Footer'
import { useReveal } from './hooks/useReveal'

export default function App() {
  const [loading, setLoading] = useState(true)
  const [interest, setInterest] = useState('Free 15 minute chat')
  useReveal()

  const handleLoaderDone = useCallback(() => setLoading(false), [])

  return (
    <>
      {loading && <Loader onDone={handleLoaderDone} />}
      <Header />
      <main>
        <Hero />
        <Marquee />
        <TiredSection />
        <About />
        <WorkWithMe />
        <Packages onChoose={setInterest} />
        <Testimonials />
      </main>
      <Footer>
        <Booking interest={interest} onInterestChange={setInterest} />
      </Footer>
    </>
  )
}
