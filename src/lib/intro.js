// Tiny one-shot signal: the loader calls markIntroDone() as its curtain lifts,
// and the hero / navbar start their entrance timelines from onIntroDone().
let done = false
const subscribers = new Set()

export const isIntroDone = () => done

export function markIntroDone() {
  if (done) return
  done = true
  // Notify on a microtask: markIntroDone() is called from a GSAP timeline
  // callback, and GSAP runs callbacks inside the context that created the
  // timeline (the loader's). Tweens created by subscribers would otherwise be
  // recorded there and reverted when the loader unmounts.
  queueMicrotask(() => {
    subscribers.forEach((fn) => fn())
    subscribers.clear()
  })
}

export function onIntroDone(fn) {
  if (done) {
    fn()
    return () => {}
  }
  subscribers.add(fn)
  return () => subscribers.delete(fn)
}
