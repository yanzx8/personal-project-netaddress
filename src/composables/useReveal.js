/** v-reveal 滚动显隐指令：进入视口（阈值 0.15）时添加 .is-visible，只触发一次；尊重 prefers-reduced-motion。 */
let observer = null

function getObserver() {
  if (observer) return observer
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      }
    },
    { threshold: 0.15 },
  )
  return observer
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export const vReveal = {
  mounted(el, binding) {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return
    if (prefersReducedMotion()) return
    document.documentElement.classList.add('reveal-ready')
    el.classList.add('reveal')
    const delay = Number(binding.value)
    if (Number.isFinite(delay) && delay > 0) {
      el.style.setProperty('--reveal-delay', String(delay))
    }
    getObserver().observe(el)
  },
  unmounted(el) {
    if (observer) observer.unobserve(el)
  },
}
