import { useEffect, useRef, useState } from 'react'
import { m, AnimatePresence, useInView } from 'framer-motion'
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react'
import SectionHeader from '../components/SectionHeader.jsx'

const testimonials = [
  {
    quote:
      "Kishore rebuilt our marketplace from the ground up. The codebase is cleaner, the team ships faster, and conversion is up 38%. Easily the best engineering partner we've worked with.",
    name: 'Aarav Mehta',
    role: 'Founder, Yosai Marketplace',
    avatar: 'AM',
    accent: 'from-primary to-secondary'
  },
  {
    quote:
      "What stood out was how Kishore thinks like a product owner. He pushed back where it mattered and unblocked us where it counted. We shipped the attendance system 3 weeks ahead of plan.",
    name: 'Dr. Priya Sharma',
    role: 'Director, MedCare Nursing',
    avatar: 'PS',
    accent: 'from-secondary to-accent'
  },
  {
    quote:
      "Calm, surgical execution. Weekly demos that actually moved the needle. The booking platform now powers 6 of our clinics and has not had a single P1 in production.",
    name: 'Rohan Iyer',
    role: 'COO, ClinicOS',
    avatar: 'RI',
    accent: 'from-accent to-primary'
  }
]

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { margin: '-20% 0px' })

  useEffect(() => {
    if (!inView) return
    const t = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 7000)
    return () => clearInterval(t)
  }, [inView])

  const t = testimonials[index]

  return (
    <section id="testimonials" ref={ref} className="section-pad relative cv-auto">
      <div className="container-x flex flex-col gap-16">
        <SectionHeader
          eyebrow="Testimonials"
          title={
            <>
              Quietly trusted by
              <br />
              <span className="gradient-text">founders shipping real things.</span>
            </>
          }
        />

        <div className="relative mx-auto w-full max-w-4xl">
          <div className="relative overflow-hidden rounded-3xl glass p-6 sm:p-8 md:p-14 min-h-[300px] sm:min-h-[340px]">
            {/* Decorative quote */}
            <Quote
              className="absolute -top-2 left-6 md:left-12 text-white/[0.04]"
              size={140}
              strokeWidth={1}
            />

            <AnimatePresence mode="wait">
              <m.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex flex-col gap-6 sm:gap-8"
              >
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} className="fill-accent text-accent" />
                  ))}
                </div>

                <p className="font-display text-2xl md:text-3xl leading-snug text-white">
                  "{t.quote}"
                </p>

                <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                  <div
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br ${t.accent} p-[1px]`}
                  >
                    <div className="flex h-full w-full items-center justify-center rounded-full bg-bg font-display text-sm font-bold text-white">
                      {t.avatar}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{t.name}</div>
                    <div className="text-xs text-white/50">{t.role}</div>
                  </div>
                </div>
              </m.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  aria-label={`Show testimonial ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    i === index ? 'w-8 bg-white' : 'w-2 bg-white/20'
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() =>
                  setIndex((i) => (i - 1 + testimonials.length) % testimonials.length)
                }
                aria-label="Previous"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full glass glass-hover"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={() => setIndex((i) => (i + 1) % testimonials.length)}
                aria-label="Next"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full glass glass-hover"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
