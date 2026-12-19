import './clientLogos.css'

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
    <div className="clients" data-reveal>
      <div className="clients__head">
        <span className="k-label">
          <span className="k-label__rule" /> Trusted by clients
        </span>
      </div>
      <div className="clients__viewport">
        <div className="marquee-track clients__track">
          {[...row, ...row].map((c, i) => (
            <a
              key={`${c.name}-${i}`}
              href={c.url}
              target="_blank"
              rel="noreferrer"
              aria-label={c.name}
              tabIndex={i < clients.length ? undefined : -1}
              aria-hidden={i < clients.length ? undefined : true}
              className="clients__item"
            >
              <span className={`clients__logo${c.wide ? ' clients__logo--wide' : ''}`}>
                <img src={c.src} alt="" width="56" height="56" loading="lazy" decoding="async" />
              </span>
              <span className="clients__name">{c.name}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
