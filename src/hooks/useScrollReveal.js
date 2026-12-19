import { gsap, ScrollTrigger, SplitText, useGSAP } from '../lib/gsap.js'

/**
 * Declarative scroll animations for a section. Mark elements in JSX and this
 * hook wires them up with ScrollTrigger, scoped to `scope` (a ref):
 *
 *   data-split          heading: lines slide up from behind a mask
 *   data-reveal         slide up (y: 80 → 0) + fade, batched & staggered
 *   data-stagger        container: its direct children slide up one by one
 *   data-clip           clip-path reveal (bottom → top); an inner
 *                       [data-clip-inner] scales down from 1.2 at the same time
 *   data-speed="0.15"   parallax (desktop only), positive = slower than scroll
 *
 * `setup({ q, desktop, distance })` runs inside the same gsap.matchMedia
 * context for section-specific timelines (pins, scrubs…), so everything is
 * reverted on unmount / breakpoint change by useGSAP. `setup` may return a
 * cleanup function for anything GSAP doesn't own (e.g. event listeners). Nothing runs when the
 * user prefers reduced motion: the content is simply shown as rendered.
 */
export function useScrollReveal(scope, setup, { dependencies = [] } = {}) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(
        {
          motion: '(prefers-reduced-motion: no-preference)',
          desktop: '(min-width: 900px)'
        },
        (ctx) => {
          const { motion, desktop } = ctx.conditions
          if (!motion) return
          const q = gsap.utils.selector(scope)
          const distance = desktop ? 80 : 40

          q('[data-split]').forEach((el) => {
            SplitText.create(el, {
              type: 'lines',
              mask: 'lines',
              linesClass: 'split-line',
              autoSplit: true,
              onSplit: (self) =>
                gsap.from(self.lines, {
                  yPercent: 115,
                  duration: desktop ? 1.25 : 1,
                  ease: 'expo.out',
                  stagger: 0.09,
                  scrollTrigger: { trigger: el, start: 'top 88%', once: true }
                })
            })
          })

          const reveals = q('[data-reveal]')
          if (reveals.length) {
            gsap.set(reveals, { y: distance, autoAlpha: 0 })
            ScrollTrigger.batch(reveals, {
              start: 'top 90%',
              once: true,
              onEnter: (batch) =>
                gsap.to(batch, {
                  y: 0,
                  autoAlpha: 1,
                  duration: desktop ? 1.2 : 0.9,
                  stagger: 0.1,
                  overwrite: true,
                  clearProps: 'transform,opacity,visibility'
                })
            })
          }

          q('[data-stagger]').forEach((group) => {
            gsap.from(group.children, {
              y: distance,
              autoAlpha: 0,
              duration: desktop ? 1.1 : 0.8,
              stagger: desktop ? 0.08 : 0.05,
              clearProps: 'transform,opacity,visibility',
              scrollTrigger: { trigger: group, start: 'top 88%', once: true }
            })
          })

          q('[data-clip]').forEach((el) => {
            const inner = el.querySelector('[data-clip-inner]')
            const tl = gsap.timeline({
              scrollTrigger: { trigger: el, start: 'top 85%', once: true }
            })
            tl.fromTo(
              el,
              { clipPath: 'inset(100% 0% 0% 0%)' },
              { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut', clearProps: 'clipPath' }
            )
            if (inner) {
              tl.fromTo(inner, { scale: 1.2 }, { scale: 1, duration: 1.6, ease: 'expo.out', clearProps: 'transform' }, 0.15)
            }
          })

          if (desktop) {
            q('[data-speed]').forEach((el) => {
              const speed = parseFloat(el.dataset.speed) || 0.1
              gsap.fromTo(
                el,
                { yPercent: speed * 100 },
                {
                  yPercent: -speed * 100,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: el.parentElement,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true
                  }
                }
              )
            })
          }

          // setup may return a cleanup function (event listeners etc.)
          return setup?.({ q, desktop, distance })
        }
      )
    },
    { scope, dependencies }
  )
}
