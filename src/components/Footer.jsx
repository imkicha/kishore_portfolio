import { Github, Linkedin, Twitter, Mail } from 'lucide-react'

const socials = [
  { icon: Github, href: 'https://github.com/', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com/', label: 'LinkedIn' },
  { icon: Twitter, href: 'https://twitter.com/', label: 'Twitter' },
  { icon: Mail, href: 'mailto:hello@kishore.dev', label: 'Email' }
]

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 px-6 md:px-10 lg:px-16 py-14">
      <div className="container-x flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-secondary">
              <span className="font-display text-sm font-bold text-white">K</span>
            </span>
            <div className="leading-tight">
              <div className="text-base font-semibold text-white">Kishore</div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-white/50">
                Full-stack developer · India
              </div>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm text-white/60">
            Independent developer crafting premium digital products. Available
            for select engagements in 2026.
          </p>
        </div>

        <div className="flex flex-col items-start gap-6 md:items-end">
          <div className="flex items-center gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex h-10 w-10 items-center justify-center rounded-full glass glass-hover"
              >
                <s.icon
                  size={16}
                  className="text-white/60 group-hover:text-white"
                />
              </a>
            ))}
          </div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-white/40">
            © {new Date().getFullYear()} Kishore — Crafted with care
          </div>
        </div>
      </div>
    </footer>
  )
}
