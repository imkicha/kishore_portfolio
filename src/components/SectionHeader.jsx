import { m } from 'framer-motion'

export default function SectionHeader({ eyebrow, title, description, align = 'center' }) {
  const alignClasses =
    align === 'left' ? 'text-left items-start' : 'text-center items-center mx-auto'
  return (
    <m.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col gap-5 max-w-3xl ${alignClasses}`}
    >
      <span className="eyebrow">
        <span className="eyebrow-dot" />
        {eyebrow}
      </span>
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight text-white">
        {title}
      </h2>
      {description && (
        <p className="text-base md:text-lg text-white/60 leading-relaxed max-w-2xl">
          {description}
        </p>
      )}
    </m.div>
  )
}
