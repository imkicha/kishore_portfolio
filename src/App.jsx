import { useState, useEffect, lazy, Suspense } from 'react'
import { LazyMotion, domAnimation } from 'framer-motion'
import { Routes, Route, useLocation } from 'react-router-dom'
import Loader from './components/Loader.jsx'
import Welcome from './components/Welcome.jsx'
import SmoothScroll from './components/SmoothScroll.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './sections/Hero.jsx'
import Trust from './sections/Trust.jsx'
import Footer from './components/Footer.jsx'

// Lazy-load below-the-fold sections to slim initial JS. <SmoothScroll />
// refreshes ScrollTrigger when they mount and change the page height.
const About = lazy(() => import('./sections/About.jsx'))
const Projects = lazy(() => import('./sections/Projects.jsx'))
const Skills = lazy(() => import('./sections/Skills.jsx'))
const Experience = lazy(() => import('./sections/Experience.jsx'))
const Process = lazy(() => import('./sections/Process.jsx'))
const Testimonials = lazy(() => import('./sections/Testimonials.jsx'))
const Contact = lazy(() => import('./sections/Contact.jsx'))
const Pricing = lazy(() => import('./pages/Pricing.jsx'))
// Private billing tool (unlinked route, noindex). Session-only, no storage.
const Estimates = lazy(() => import('./pages/estimates/Estimates.jsx'))

const FallbackSpace = () => <div style={{ height: '100vh' }} aria-hidden />

function Home() {
  return (
    <main>
      <Hero />
      <Trust />
      <Suspense fallback={<FallbackSpace />}>
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Process />
        <Testimonials />
        <Contact />
      </Suspense>
    </main>
  )
}

export default function App() {
  const [loading, setLoading] = useState(true)
  // The interactive welcome screen greets visitors on the home page. Deep links
  // (/#work) and other routes keep the short loader so they land straight away.
  const { pathname } = useLocation()
  const [intro] = useState(() => (pathname === '/' && !window.location.hash ? 'welcome' : 'loader'))

  useEffect(() => {
    document.body.style.overflow = loading ? 'hidden' : ''
  }, [loading])

  return (
    // framer-motion stays for the project preview mocks, the pricing page and
    // the estimates tool; the portfolio's own motion is GSAP.
    <LazyMotion features={domAnimation} strict>
      {loading &&
        (intro === 'welcome' ? (
          <Welcome onDone={() => setLoading(false)} />
        ) : (
          <Loader onDone={() => setLoading(false)} />
        ))}
      <SmoothScroll />
      <div className="k-grain" aria-hidden />

      {/* inert while the intro covers the page, so focus stays on the intro */}
      <div className="relative z-10" inert={loading ? '' : undefined}>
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
