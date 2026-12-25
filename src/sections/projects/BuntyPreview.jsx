import { ShoppingBag, RefreshCw, ShieldCheck } from 'lucide-react'
import './buntyPreview.css'

// Illustrative mock of the Bunty Toys storefront (the store's real category
// names) beside its single inventory ledger and the shop-PC Tally agent.
const categories = [
  { name: 'Vehicles & RC’s', tint: '#FFE1DE', accent: '#E0363F' },
  { name: 'Education & Puzzles', tint: '#EEE6FF', accent: '#7C4DFF' },
  { name: 'Dolls & Roly Poly', tint: '#FFE6EF', accent: '#E64C8A' },
  { name: 'Squishy & Fun', tint: '#FFF4CC', accent: '#E89A12' }
]

export default function BuntyPreview() {
  return (
    <div className="bunty-pv">
      <div className="bunty-pv__bar">
        <span className="bunty-pv__dots" aria-hidden>
          <i />
          <i />
          <i />
        </span>
        <span className="bunty-pv__url">bunty toys · storefront + admin</span>
        <span className="bunty-pv__chip">
          <ShieldCheck size={10} /> ledger
        </span>
      </div>

      <div className="bunty-pv__body">
        <div className="bunty-pv__shop">
          <div className="bunty-pv__label">Shop by category</div>
          <div className="bunty-pv__grid">
            {categories.map((c) => (
              <div key={c.name} className="bunty-pv__card" style={{ '--tint': c.tint, '--accent': c.accent }}>
                <span className="bunty-pv__swatch" />
                <span className="bunty-pv__name">{c.name}</span>
              </div>
            ))}
          </div>
          <div className="bunty-pv__cart">
            <ShoppingBag size={11} /> Checkout · Razorpay or COD
          </div>
        </div>

        <div className="bunty-pv__side">
          <div className="bunty-pv__panel">
            <div className="bunty-pv__label">Inventory ledger</div>
            <div className="bunty-pv__row">
              <span>On hand</span>
              <b>12</b>
            </div>
            <div className="bunty-pv__row">
              <span>Reserved</span>
              <b>2</b>
            </div>
            <div className="bunty-pv__row bunty-pv__row--total">
              <span>Available online</span>
              <b>10</b>
            </div>
          </div>
          <div className="bunty-pv__panel bunty-pv__jobs">
            <div className="bunty-pv__label">Sync jobs</div>
            <div className="bunty-pv__job">
              <i className="is-on" /> Stock snapshot
            </div>
            <div className="bunty-pv__job">
              <i className="is-on" /> Catalogue import
            </div>
            <div className="bunty-pv__job is-muted">
              <i /> Write-back · read-only
            </div>
          </div>
          <div className="bunty-pv__panel bunty-pv__agent">
            <RefreshCw size={11} className="bunty-pv__spin" />
            <div>
              <div className="bunty-pv__agent-title">Shop PC agent</div>
              <div className="bunty-pv__agent-sub">TallyPrime · outbound only</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
