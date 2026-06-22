import { Fragment } from 'react'
import { m } from 'framer-motion'
import { Calendar, Bell } from 'lucide-react'

export default function BookingPreview() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const slots = ['09:00', '10:30', '12:00', '14:00', '15:30', '17:00']
  const filled = {
    'Mon-09:00': true,
    'Mon-14:00': true,
    'Tue-10:30': true,
    'Wed-12:00': true,
    'Wed-15:30': 'selected',
    'Thu-09:00': true,
    'Thu-17:00': true,
    'Fri-14:00': true
  }

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#181222] to-[#0a0a0a] border border-white/[0.06]">
      {/* Window chrome */}
      <div className="flex items-center justify-between border-b border-white/5 px-3 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-500/60" />
        </div>
        <span className="font-mono text-[10px] text-white/40">book.clinicos.app</span>
        <Calendar size={12} className="text-primary-400" />
      </div>

      <div className="p-4 h-[calc(100%-32px)] flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[10px] font-mono uppercase text-white/40">Doctor</div>
            <div className="text-xs text-white">Dr. Anjali Verma</div>
          </div>
          <div className="text-right">
            <div className="text-[10px] font-mono uppercase text-white/40">Week</div>
            <div className="text-xs text-white">Jun 15 – 20</div>
          </div>
        </div>

        {/* Slot grid */}
        <div className="rounded-xl bg-white/[0.03] border border-white/[0.05] p-2.5 flex-1 overflow-hidden">
          <div className="grid grid-cols-7 gap-1.5 text-center">
            <div />
            {days.map((d) => (
              <div key={d} className="font-mono text-[9px] uppercase text-white/40">
                {d}
              </div>
            ))}
            {slots.map((slot) => (
              <Fragment key={slot}>
                <div className="font-mono text-[9px] uppercase text-white/40 text-right pr-1 self-center">
                  {slot}
                </div>
                {days.map((d, di) => {
                  const key = `${d}-${slot}`
                  const state = filled[key]
                  return (
                    <m.button
                      key={key}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.05 * di + 0.1 }}
                      className={`aspect-square rounded-md border text-[7px] transition-colors ${
                        state === 'selected'
                          ? 'bg-gradient-to-br from-primary to-secondary border-transparent text-white'
                          : state
                          ? 'bg-white/[0.06] border-white/[0.08] text-white/40'
                          : 'bg-white/[0.02] border-white/[0.04] text-white/60'
                      }`}
                    >
                      {state === 'selected' ? '✓' : ''}
                    </m.button>
                  )
                })}
              </Fragment>
            ))}
          </div>
        </div>

        {/* Notification */}
        <m.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1, duration: 0.6 }}
          className="rounded-xl bg-gradient-to-br from-primary/15 to-secondary/10 border border-primary/30 p-2.5 flex items-center gap-2.5"
        >
          <div className="relative">
            <Bell size={14} className="text-primary-400" />
            <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-accent animate-pulse" />
          </div>
          <div className="flex-1">
            <div className="text-[10px] font-medium text-white">Confirmation sent</div>
            <div className="text-[9px] font-mono text-white/50">
              SMS + Email · synced to Google Calendar
            </div>
          </div>
        </m.div>
      </div>
    </div>
  )
}
