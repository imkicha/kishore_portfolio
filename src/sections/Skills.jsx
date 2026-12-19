import { useRef } from 'react'
import { gsap } from '../lib/gsap.js'
import { useScrollReveal } from '../hooks/useScrollReveal.js'
import './skills.css'

const groups = [
  {
    id: 'frontend',
    label: 'Frontend',
    description: 'Pixel-perfect, accessible interfaces with motion.',
    skills: ['React.js', 'JavaScript', 'TypeScript', 'Next.js', 'HTML & CSS', 'Tailwind CSS', 'Framer Motion', 'GSAP', 'Redux / Zustand']
  },
  {
    id: 'backend',
    label: 'Backend',
    description: 'Performant APIs, clean architecture, scalable services.',
    skills: ['Node.js', 'Express.js', 'Python', 'Django', 'REST APIs', 'NestJS', 'GraphQL', 'WebSockets']
  },
  {
    id: 'database',
    label: 'Database',
    description: 'SQL & NoSQL design, indexing, and migrations.',
    skills: ['MongoDB', 'PostgreSQL', 'Prisma', 'MySQL', 'Redis', 'Firebase']
  },
  {
    id: 'cloud',
    label: 'Cloud & DevOps',
    description: 'Modern deploys, CI/CD, observability.',
    skills: ['Cloud deployment', 'AWS', 'Vercel', 'Docker', 'GitHub Actions', 'Git', 'Cloudflare', 'Linux', 'nginx', 'PM2']
  },
  {
    id: 'integrations',
    label: 'Integrations',
    description: 'Payments, logistics, auth — wired to ship.',
    skills: ['Stripe', 'Razorpay', 'Shiprocket', 'Twilio', 'Auth0 / Clerk', 'OpenAI APIs', 'Shopify API', 'WooCommerce', 'WhatsApp Cloud API']
  }
]

const ribbon = ['React.js', 'Node.js', 'Python', 'Django', 'MongoDB', 'PostgreSQL', 'Prisma', 'REST APIs', 'Git', 'Cloud']

export default function Skills() {
  const root = useRef(null)

  useScrollReveal(root, ({ q, desktop }) => {
    gsap.fromTo(
      q('.skills-ribbon__track'),
      { xPercent: 0 },
      {
        xPercent: -33.333,
        ease: 'none',
        scrollTrigger: {
          trigger: q('.skills-ribbon')[0],
          start: 'top bottom',
          end: 'bottom top',
          scrub: desktop ? 0.8 : true
        }
      }
    )
    // Rule under each group draws across as it enters
    q('.skills__rule').forEach((rule) => {
      gsap.fromTo(
        rule,
        { scaleX: 0 },
        { scaleX: 1, duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: rule, start: 'top 92%', once: true } }
      )
    })
  })

  return (
    <section id="skills" ref={root} className="k-section skills">
      <div className="k-wrap">
        <div className="k-section-head">
          <span className="k-label">
            <span className="k-label__num">(03)</span>
            <span className="k-label__rule" />
            Toolbox
          </span>
          <div className="skills__intro">
            <h2 className="k-title" data-split>
              A full-stack arsenal, <em>battle-tested in production.</em>
            </h2>
            <p className="k-lead" data-reveal>
              Every product I ship is built with this stack — from the first commit to the cloud
              deploy.
            </p>
          </div>
        </div>

        <div className="skills__list">
          {groups.map((g, i) => (
            <div key={g.id} className="skills__group">
              <span className="skills__rule" aria-hidden />
              <div className="skills__head" data-reveal>
                <span className="skills__num">0{i + 1}</span>
                <h3 className="skills__label">{g.label}</h3>
                <p className="skills__desc">{g.description}</p>
              </div>
              <ul className="skills__chips" data-stagger>
                {g.skills.map((s) => (
                  <li key={s} className="skills__chip">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="skills-ribbon" aria-hidden>
        <div className="skills-ribbon__track">
          {[0, 1, 2].flatMap((k) =>
            ribbon.map((t) => (
              <span key={`${k}-${t}`} className="skills-ribbon__item">
                {t}
                <span className="skills-ribbon__sep">/</span>
              </span>
            ))
          )}
        </div>
      </div>
    </section>
  )
}
