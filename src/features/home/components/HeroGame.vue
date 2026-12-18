<script setup>
// The hero portrait, drawn as a game of Four-in-a-Row. One move is played on my eye, then black and white
// alternate outward, faster and faster, until the pieces are my portrait. It holds, then the moves come off
// in reverse back to the single first move. Dark areas are black pieces sized by darkness; the rest are
// off-white pieces. With reduced motion the finished portrait is drawn once.
import { onBeforeUnmount, onMounted, ref } from 'vue'

const canvas = ref(null)
const W = 700, H = 690, HT = 610, C = 3.4, CX = W / 2, CY = H - HT / 2
const BUILD = 8, HOLD = 4, UNDO = 6, ONE = 1.6, T = BUILD + HOLD + UNDO + ONE

let raf = 0, stopped = false, visible = true, t0 = 0, tPaused = 0, cleanup = () => {}

const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
const lerp = (a, b, k) => a + (b - a) * k

function buildMoves(img) {
  const FW = Math.round(HT * img.width / img.height)
  const off = document.createElement('canvas')
  off.width = FW; off.height = HT
  const o = off.getContext('2d', { willReadFrequently: true })
  o.drawImage(img, 0, 0, FW, HT)
  const data = o.getImageData(0, 0, FW, HT).data
  const darkAt = (x, y) => {
    const xi = Math.round(x + FW / 2), yi = Math.round(y + HT / 2)
    if (xi < 0 || yi < 0 || xi >= FW || yi >= HT) return null
    const i = (yi * FW + xi) * 4
    if (data[i + 3] < 90) return null
    return clamp((0.92 - (data[i] + data[i + 1] + data[i + 2]) / 765) / 0.8, 0, 1)
  }
  const cols = Math.floor(FW / C), rows = Math.floor(HT / C), all = []
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const x = -FW / 2 + (c + 0.5) * C, y = -HT / 2 + (r + 0.5) * C, d = darkAt(x, y)
    if (d !== null) all.push({ x, y, d, k: d > 0.38 ? 'b' : 'w' })
  }
  // The first move goes on my left eye; every later move is placed outward from it.
  const head = all.filter((p) => p.y < -HT / 2 + 0.2 * HT)
  const hx = head.reduce((m, p) => m + p.x, 0) / head.length
  const eyeY = -HT / 2 + 0.16 * HT
  const first = all
    .filter((p) => p.k === 'b' && p.d > 0.6 && Math.abs(p.y - eyeY) < 14)
    .sort((p, q) => Math.abs(p.x - (hx - 0.048 * HT)) - Math.abs(q.x - (hx - 0.048 * HT)))[0] || all[0]
  let s = 3
  const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280
  for (const p of all) p.o = Math.hypot(p.x - first.x, (p.y - first.y) * 1.15) + (p === first ? -1e3 : rnd() * 22)
  all.sort((p, q) => p.o - q.o)
  // The opening plays like a game: black and white take turns, each the nearest free move of its colour.
  const seq = [], used = new Set()
  let ib = 0, iw = 0
  for (let i = 0; i < 90; i++) {
    const want = i % 2 ? 'w' : 'b'
    let j = want === 'b' ? ib : iw
    while (j < all.length && (all[j].k !== want || used.has(j))) j++
    if (j >= all.length) break
    used.add(j); seq.push(all[j])
    if (want === 'b') ib = j + 1; else iw = j + 1
  }
  for (let j = 0; j < all.length; j++) if (!used.has(j)) seq.push(all[j])
  let m = -1e9
  for (const p of seq) { m = Math.max(m, p.o); p.R = m }
  return { moves: seq, first }
}

function makeScene(g, { moves, first }) {
  const N = moves.length, K = 9, EK = Math.exp(K) - 1, s1 = 520 / (9 * C)
  const placedAt = (i) => Math.log(1 + i * EK / N) / K
  const countAt = (u) => Math.round(N * (Math.exp(K * u) - 1) / EK)
  return (time) => {
    g.clearRect(0, 0, W, H)
    const u = time < 0 ? BUILD + 1 : time % T
    let f
    if (u < BUILD) f = u / BUILD
    else if (u < BUILD + HOLD) f = 1
    else if (u < BUILD + HOLD + UNDO) f = 1 - (u - BUILD - HOLD) / UNDO
    else f = 0
    const n = Math.max(1, countAt(f)), last = moves[n - 1]
    // The camera keeps the newest moves in view: close on the first move, then the whole portrait.
    const R = Math.max(last.R, 0) + 2 * C
    const sc = clamp(250 / R, 1, s1), w = Math.log(sc) / Math.log(s1), keep = 1 - (1 - w) / sc
    const camx = first.x * keep, camy = first.y * keep, cr = C * sc
    const gm = clamp((sc - 3.5) / (s1 - 3.5), 0, 1), growing = u < BUILD
    for (let i = 0; i < n; i++) {
      const p = moves[i], sx = CX + (p.x - camx) * sc, sy = CY + (p.y - camy) * sc
      if (sx < -cr || sx > W + cr || sy < -cr || sy > H + cr) continue
      const age = growing ? (f - placedAt(i)) * BUILD : 1, pop = clamp(age / 0.18, 0, 1)
      const base = p.k === 'b' ? cr * 0.5 * (0.45 + 0.55 * clamp((p.d - 0.38) / 0.55, 0, 1)) : cr * (0.34 + 0.12 * clamp(p.d / 0.38, 0, 1))
      const rad = lerp(base, cr * 0.36, gm) * (0.4 + 0.6 * pop)
      if (rad < 0.25) continue
      g.globalAlpha = 0.4 + 0.6 * pop
      g.fillStyle = p.k === 'b' ? '#1d2024' : '#e2e0da'
      g.beginPath(); g.arc(sx, sy, rad, 0, 6.283); g.fill()
    }
    g.globalAlpha = 1
    // While moves are slow enough to follow, ring the newest one.
    if (sc > 2.2) {
      g.globalAlpha = clamp((sc - 2.2) / 3, 0, 1)
      g.strokeStyle = '#4a47a3'; g.lineWidth = 2.5
      g.beginPath(); g.arc(CX + (last.x - camx) * sc, CY + (last.y - camy) * sc, cr * 0.36 + 7, 0, 6.283); g.stroke()
      g.globalAlpha = 1
    }
  }
}

onMounted(() => {
  const cv = canvas.value
  const g = cv.getContext('2d')
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
  let scene = null
  const fit = () => {
    const dpr = window.devicePixelRatio || 1, cssW = cv.clientWidth || W
    cv.width = Math.round(cssW * dpr); cv.height = Math.round(cssW * H / W * dpr)
    g.setTransform(cv.width / W, 0, 0, cv.height / H, 0, 0)
    if (scene && (mq.matches || !raf)) scene(mq.matches ? -1 : tPaused)
  }
  const loop = (ts) => {
    raf = 0
    if (stopped || !visible || mq.matches) return
    if (!t0) t0 = ts - tPaused * 1000
    tPaused = (ts - t0) / 1000
    scene(tPaused)
    raf = requestAnimationFrame(loop)
  }
  const start = () => { if (!raf && scene && !mq.matches && visible && !stopped) { t0 = 0; raf = requestAnimationFrame(loop) } }
  const img = new Image()
  img.onload = () => {
    if (stopped) return
    scene = makeScene(g, buildMoves(img))
    fit()
    if (mq.matches) scene(-1); else start()
  }
  img.src = '/images/profile/portrait.webp'
  const ro = new ResizeObserver(fit); ro.observe(cv)
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start() })
  io.observe(cv)
  const onVis = () => { visible = !document.hidden; if (visible) start() }
  document.addEventListener('visibilitychange', onVis)
  const onMq = () => { if (mq.matches) { cancelAnimationFrame(raf); raf = 0; scene && scene(-1) } else start() }
  mq.addEventListener('change', onMq)
  cleanup = () => { ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', onVis); mq.removeEventListener('change', onMq) }
})

onBeforeUnmount(() => { stopped = true; cancelAnimationFrame(raf); cleanup() })
</script>

<template>
  <canvas
    ref="canvas"
    class="hero-game"
    role="img"
    aria-label="Portrait of Jordan Lei, drawn as Four-in-a-Row pieces played one move at a time"
  />
</template>

<style scoped>
.hero-game { display: block; width: 100%; aspect-ratio: 700 / 690; }
</style>
