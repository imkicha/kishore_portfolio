import { useState, useEffect, lazy, Suspense } from 'react'
import { LazyMotion, domAnimation, AnimatePresence } from 'framer-motion'
import { Routes, Route, useLocation } from 'react-router-dom'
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
const Pricing = lazy(() => import('./pages/Pricing.jsx'))
// Private billing tool (unlinked route, noindex). Session-only, no storage.
const Estimates = lazy(() => import('./pages/estimates/Estimates.jsx'))

const FallbackSpace = () => <div className="h-[60vh]" aria-hidden />

function Home() {
  return (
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
  )
}

// Reset scroll to top on route change (hash links on the home page are
// untouched — those are native anchors, not router navigations).
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Reveal as soon as the DOM is parsed + a short brand-moment — NOT on
    // window.load, which would wait for every image and font to finish.
    const minDelay = new Promise((r) => setTimeout(r, 400))
    const domReady =
      document.readyState !== 'loading'
        ? Promise.resolve()
        : new Promise((r) =>
            document.addEventListener('DOMContentLoaded', r, { once: true })
          )
    Promise.all([minDelay, domReady]).then(() => setLoading(false))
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
      <ScrollToTop />

      <div className="relative z-10">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/pricingK"
            element={
              <Suspense fallback={<FallbackSpace />}>
                <Pricing />
              </Suspense>
            }
          />
          <Route
            path="/estimates"
            element={
              <Suspense fallback={<FallbackSpace />}>
                <Estimates />
              </Suspense>
            }
          />
        </Routes>
        <Footer />
      </div>
    </LazyMotion>
  )
}
