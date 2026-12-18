import { onMounted, onUnmounted, ref } from 'vue'

// Drives a looping animation one step at a time. It runs only while the figure is on screen, and
// under reduced motion it holds a single representative step instead of animating.
export function useLoop(el, { steps, durations, still = steps - 1 }) {
  const step = ref(0)
  let timer = null
  let io = null
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const tick = () => {
    step.value = (step.value + 1) % steps
    timer = setTimeout(tick, typeof durations === 'function' ? durations(step.value) : durations)
  }
  const start = () => { if (!timer) timer = setTimeout(tick, typeof durations === 'function' ? durations(step.value) : durations) }
  const stop = () => { clearTimeout(timer); timer = null }
  onMounted(() => {
    if (reduced) { step.value = still; return }
    io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()))
    if (el.value) io.observe(el.value)
  })
  onUnmounted(() => { stop(); io?.disconnect() })
  return step
}
