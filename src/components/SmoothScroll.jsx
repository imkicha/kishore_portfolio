import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsap.js'
import { setLenis, getLenis, scrollToTarget } from '../lib/scroll.js'
import { isIntroDone, onIntroDone } from '../lib/intro.js'

// Routes that keep native scrolling (the estimates tool has its own scrollable
// panels and modals, where wheel-hijacking would get in the way).
const NATIVE_SCROLL_ROUTES = ['/estimates']

// A pinned section (desktop Process) should land exactly on its pin start,
// not a header-height above it. Unpinned targets keep the header offset.
const anchorOptions = (el) =>
  el?.parentElement?.classList.contains('pin-spacer') ? { offset: 0 } : undefined

/**
 * Lenis smooth scrolling, driven by GSAP's ticker so Lenis and ScrollTrigger
 * read the same frame. Also owns: in-page anchor navigation, scroll-to-top on
 * route change, deep links (/#work) after lazy sections mount, and
 * ScrollTrigger.refresh() whenever the page height changes.
 */
export default function SmoothScroll() {
  const { pathname } = useLocation()
  const enabled = !NATIVE_SCROLL_ROUTES.includes(pathname)

  // 1. Lenis lifecycle
  useEffect(() => {
    if (!enabled || prefersReducedMotion()) return

    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, anchors: false })
    setLenis(lenis)
    lenis.on('scroll', ScrollTrigger.update)
    const raf = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    let unsubscribe = () => {}
    if (!isIntroDone()) {
      lenis.stop()
      unsubscribe = onIntroDone(() => lenis.start())
    }

    return () => {
      unsubscribe()
      gsap.ticker.remove(raf)
      gsap.ticker.lagSmoothing(500, 33)
      lenis.destroy()
      setLenis(null)
    }
  }, [enabled])

  // 2. New route → start at the top (hash deep links are handled below)
  useEffect(() => {
    if (window.location.hash) return
    const lenis = getLenis()
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
    else window.scrollTo(0, 0)
  }, [pathname])

  // 3. Page height changes (lazy sections, fonts, images, QR panels…)
  useEffect(() => {
    let timer
    let lastHeight = 0
    const ro = new ResizeObserver(() => {
      clearTimeout(timer)
      timer = setTimeout(() => {
        const h = document.body.scrollHeight
        if (Math.abs(h - lastHeight) > 2) {
          lastHeight = h
          ScrollTrigger.refresh()
        }
      }, 150)
    })
    ro.observe(document.body)
    return () => {
      ro.disconnect()
      clearTimeout(timer)
    }
  }, [])

  // 4. Same-page anchor links ("/#about", "#work-occasia") go through Lenis
  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = e.target.closest?.('a[href*="#"]')
      if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return
      const url = new URL(a.href, window.location.href)
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) return
      const id = decodeURIComponent(url.hash.slice(1))
      const el = id === 'top' ? null : document.getElementById(id)
      if (id !== 'top' && !el) return
      e.preventDefault()
      scrollToTarget(el ?? 0, anchorOptions(el))
      window.history.replaceState(window.history.state, '', id === 'top' ? url.pathname : url.hash)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  // 5. Deep link on first load (e.g. arriving at /#work from /pricingK). The
  //    target may live in a lazy-loaded section, so wait for it to exist.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (!id || id === 'top') return
    let cancelled = false
    let timer
    const started = performance.now()
    const tryScroll = () => {
      if (cancelled) return
      const el = document.getElementById(id)
      if (el) {
        ScrollTrigger.refresh()
        scrollToTarget(el, anchorOptions(el))
      } else if (performance.now() - started < 5000) {
        timer = setTimeout(tryScroll, 100)
      }
    }
    const unsubscribe = onIntroDone(() => {
      timer = setTimeout(tryScroll, 250)
    })
    return () => {
      cancelled = true
      unsubscribe()
      clearTimeout(timer)
    }
  }, [])

  return null
}
