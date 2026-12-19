// Shared access to the Lenis instance (created in <SmoothScroll />) so other
// components can scroll to anchors or pause scrolling (e.g. the mobile menu).
import { prefersReducedMotion } from './gsap.js'

let lenis = null

export const setLenis = (instance) => {
  lenis = instance
}
export const getLenis = () => lenis

export const HEADER_OFFSET = -72

/** Scroll to an element (or a pixel position) using Lenis when it is active. */
export function scrollToTarget(target, { offset = HEADER_OFFSET, immediate = false } = {}) {
  const isNumber = typeof target === 'number'
  if (lenis) {
    lenis.scrollTo(target, {
      offset: isNumber ? 0 : offset,
      immediate,
      duration: 1.4,
      easing: (t) => 1 - Math.pow(1 - t, 4)
    })
    return
  }
  const top = isNumber
    ? target
    : target.getBoundingClientRect().top + window.scrollY + offset
  window.scrollTo({
    top,
    behavior: immediate || prefersReducedMotion() ? 'auto' : 'smooth'
  })
}

export function lockScroll(locked) {
  if (lenis) locked ? lenis.stop() : lenis.start()
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}
