// The site's feel: calm, smooth responses. Content eases in as it scrolls into view; everything else
// is CSS (src/styles/feel.css). Skipped entirely for people who ask for reduced motion.
const REVEAL = '.section-heading-row, .portal-card, .record, .about-copy, .about-plate, .research-intro, .art-card, .contact-layout, .gallery-item'

function reveal() {
  const seen = new WeakSet()
  const io = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target) }
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 })
  const scan = () => {
    document.querySelectorAll(REVEAL).forEach(el => {
      if (seen.has(el)) return
      seen.add(el)
      const siblings = [...(el.parentElement?.children ?? [])].filter(s => s.matches(REVEAL))
      el.style.setProperty('--reveal-delay', `${Math.min(siblings.indexOf(el), 4) * 60}ms`)
      el.classList.add('feel-reveal')
      io.observe(el)
    })
  }
  scan()
  new MutationObserver(scan).observe(document.getElementById('app') ?? document.body, { childList: true, subtree: true })
}

export function installFeel() {
  if (typeof window === 'undefined') return
  document.documentElement.classList.add('feel')
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  if (!CSS.supports?.('animation-timeline: view()')) reveal()
}
