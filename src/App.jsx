import { useState, useEffect, lazy, Suspense } from 'react'
import { LazyMotion, domAnimation, AnimatePresence } from 'framer-motion'
import LoadingScreen from './components/LoadingScreen.jsx'
import CursorGlow from './components/CursorGlow.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './sections/Hero.jsx'
import Trust from './sections/Trust.jsx'
import BackgroundFX from './components/BackgroundFX.jsx'
import Footer from './components/Footer.jsx'

// Lazy-load below-the-fold sections to slim initial JS
const About = lazy(() => import('./sections/About.jsx'))
const Projects = lazy(() => import('./sections/Projects.jsx'))
const Skills = lazy(() => import('./sections/Skills.jsx'))
const Process = lazy(() => import('./sections/Process.jsx'))
const Testimonials = lazy(() => import('./sections/Testimonials.jsx'))
const Contact = lazy(() => import('./sections/Contact.jsx'))

const FallbackSpace = () => <div className="h-[60vh]" aria-hidden />

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Hide loader once the document is interactive AND minimum brand-moment elapses
    const minDelay = new Promise((r) => setTimeout(r, 650))
    const ready =
      document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise((r) => window.addEventListener('load', r, { once: true }))
    Promise.all([minDelay, ready]).then(() => setLoading(false))
  }, [])

  useEffect(() => {
    document.body.style.overflow = loading ? 'hidden' : ''
  }, [loading])

  return (
    <LazyMotion features={domAnimation} strict>
      <AnimatePresence mode="wait">
        {loading && <LoadingScreen key="loader" />}
      </AnimatePresence>

      <CursorGlow />
      <BackgroundFX />

      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <Trust />
          <Suspense fallback={<FallbackSpace />}>
            <About />
            <Projects />
            <Skills />
            <Process />
            <Testimonials />
            <Contact />
          </Suspense>
        </main>
        <Footer />
      </div>
    </LazyMotion>
  )
}
