import { useRef } from 'react'
import { Star } from 'lucide-react'
import { useScrollReveal } from '../hooks/useScrollReveal.js'
import './testimonials.css'

const testimonials = [
  {
    quote:
      "Kishore rebuilt our marketplace from the ground up. The codebase is cleaner, the team ships faster, and conversion is up 38%. Easily the best engineering partner we've worked with.",
    name: 'Aarav Mehta',
    role: 'Founder, Yosai Marketplace',
    avatar: 'AM'
  },
  {
    quote:
      'What stood out was how Kishore thinks like a product owner. He pushed back where it mattered and unblocked us where it counted. We shipped the attendance system 3 weeks ahead of plan.',
    name: 'Dr. Priya Sharma',
    role: 'Director, MedCare Nursing',
    avatar: 'PS'
  },
  {
    quote:
      'Calm, surgical execution. Weekly demos that actually moved the needle. The booking platform now powers 6 of our clinics and has not had a single P1 in production.',
    name: 'Rohan Iyer',
    role: 'COO, ClinicOS',
    avatar: 'RI'
  }
]

export default function Testimonials() {
  const root = useRef(null)
  useScrollReveal(root)

  return (
    <section id="testimonials" ref={root} className="k-section quotes">
      <div className="k-wrap">
        <div className="k-section-head">
          <span className="k-label">
            <span className="k-label__num">(06)</span>
            <span className="k-label__rule" />
            Testimonials
          </span>
          <h2 className="k-title" data-split>
            Quietly trusted by <em>founders shipping real things.</em>
          </h2>
        </div>

        <div className="quotes__grid" data-stagger>
          {testimonials.map((t) => (
            <figure key={t.name} className="quotes__card">
              <div className="quotes__stars" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={13} aria-hidden />
                ))}
              </div>
              <blockquote className="quotes__text">“{t.quote}”</blockquote>
              <figcaption className="quotes__who">
                <span className="quotes__avatar">{t.avatar}</span>
                <span>
                  <strong>{t.name}</strong>
                  <small>{t.role}</small>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
