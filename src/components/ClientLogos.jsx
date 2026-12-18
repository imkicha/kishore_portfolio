// Scrolling "Clients" logo strip. To add a client, drop a small .webp into
// public/clients/ and add an entry below.
const clients = [
  { name: 'SmartXerox', src: '/clients/smartxerox-logo.webp', url: 'https://smartxerox.net' },
  { name: 'Elite Xerox', src: '/clients/elite-xerox-logo.webp', url: 'https://elitexerox.net' },
  { name: 'Amutham Dental Care', src: '/clients/amutham-dental-logo.webp', url: 'https://www.amuthamdentalcare.com/' },
  { name: 'Astra Dental Care', src: '/clients/astra-dental-logo.webp', url: 'https://astradentalcare.in' },
  { name: 'Yosai', src: '/clients/yosai-logo.webp', url: 'https://yosai.store', wide: true }
]

// Repeat the list so the strip is wide enough to loop smoothly even with
// only a few clients; the track is then doubled for the -50% marquee loop.
const MIN_ITEMS = 8
const row = Array.from(
  { length: Math.max(1, Math.ceil(MIN_ITEMS / clients.length)) },
  () => clients
).flat()

export default function ClientLogos() {
  return (
    <div className="mt-20">
      <div className="mb-6 text-center font-mono text-[10px] uppercase tracking-widest text-white/40">
        Trusted by clients
      </div>
      <div className="relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-32 z-10 bg-gradient-to-r from-bg to-transparent" />
        <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-32 z-10 bg-gradient-to-l from-bg to-transparent" />
        <div className="marquee-track gap-6 sm:gap-10 hover:[animation-play-state:paused]">
          {[...row, ...row].map((c, i) => (
            <a
              key={`${c.name}-${i}`}
              href={c.url}
              target="_blank"
              rel="noreferrer"
              aria-label={c.name}
              tabIndex={i < clients.length ? undefined : -1}
              aria-hidden={i < clients.length ? undefined : true}
              className="group flex shrink-0 items-center gap-3 rounded-2xl glass px-4 py-3 transition-colors hover:border-white/20"
            >
              <span className={`flex h-12 sm:h-14 ${c.wide ? 'w-20 sm:w-24' : 'w-12 sm:w-14'} items-center justify-center overflow-hidden rounded-xl bg-white p-1`}>
                <img
                  src={c.src}
                  alt=""
                  width="56"
                  height="56"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="whitespace-nowrap font-display text-base sm:text-lg font-semibold text-white/60 transition-colors group-hover:text-white">
                {c.name}
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
