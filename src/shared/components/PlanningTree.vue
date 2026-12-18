<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'

// A search tree that grows the way a best-first planner does: it repeatedly expands the most
// promising open node, then lights the best line it found, holds, and starts over with a new tree.
// The whole tree is laid out in advance inside the viewBox, so nothing is ever cropped.
const W = 360
const H = 300
const PAD = 16
const EXPANSIONS = 13
const MAX_DEPTH = 5

function build(seed) {
  let s = seed
  const rand = () => (s = (s * 9301 + 49297) % 233280) / 233280
  const nodes = [{ id: 0, parent: -1, depth: 0, value: 0, kids: [] }]
  const order = []
  for (let i = 0; i < EXPANSIONS; i++) {
    const open = nodes.filter((n) => !n.kids.length && n.depth < MAX_DEPTH)
    const pick = open.reduce((a, b) => (b.value - b.depth * 0.08 > a.value - a.depth * 0.08 ? b : a))
    const k = rand() < 0.45 ? 3 : 2
    for (let j = 0; j < k; j++) {
      const child = { id: nodes.length, parent: pick.id, depth: pick.depth + 1, value: pick.value + (rand() - 0.42) * 0.9, kids: [] }
      nodes.push(child)
      pick.kids.push(child.id)
    }
    order.push(pick.id)
  }
  // Tidy layout: leaves take consecutive slots left to right; parents center over their children.
  let slot = 0
  const place = (n) => {
    if (!n.kids.length) { n.slot = slot++; return n.slot }
    const xs = n.kids.map((id) => place(nodes[id]))
    n.slot = (xs[0] + xs[xs.length - 1]) / 2
    return n.slot
  }
  place(nodes[0])
  const depth = Math.max(...nodes.map((n) => n.depth))
  // The root stays at the horizontal centre (it grows from one point); branches spread to either side.
  const reach = Math.max(1e-6, ...nodes.map((n) => Math.abs(n.slot - nodes[0].slot)))
  const k = Math.min((W / 2 - PAD) / reach, 34)
  for (const n of nodes) {
    n.x = W / 2 + (n.slot - nodes[0].slot) * k
    n.y = H - PAD - (n.depth / depth) * (H - 2 * PAD)
  }
  // The best line: from the highest-value leaf back to the root.
  const leaves = nodes.filter((n) => !n.kids.length)
  const best = leaves.reduce((a, b) => (b.value > a.value ? b : a))
  const line = new Set()
  for (let n = best; n; n = n.parent >= 0 ? nodes[n.parent] : null) line.add(n.id)
  return { nodes, order, line }
}

const seed = ref(7)
const tree = computed(() => build(seed.value))
const expanded = ref(0) // how many expansions are visible
const phase = ref('grow') // grow → best → fade
let timer

const visible = computed(() => {
  const shown = new Set([0])
  tree.value.order.slice(0, expanded.value).forEach((id) => tree.value.nodes[id].kids.forEach((k) => shown.add(k)))
  return shown
})
const current = computed(() => (phase.value === 'grow' && expanded.value > 0 ? tree.value.order[expanded.value - 1] : -1))

function run() {
  if (phase.value === 'grow' && expanded.value < EXPANSIONS) { expanded.value++; timer = setTimeout(run, 420); return }
  if (phase.value === 'grow') { phase.value = 'best'; timer = setTimeout(run, 2600); return }
  if (phase.value === 'best') { phase.value = 'fade'; timer = setTimeout(run, 700); return }
  seed.value = (seed.value * 7 + 13) % 9973
  expanded.value = 0
  phase.value = 'grow'
  timer = setTimeout(run, 500)
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { expanded.value = EXPANSIONS; phase.value = 'best'; return }
  timer = setTimeout(run, 600)
})
onUnmounted(() => clearTimeout(timer))
</script>

<template>
  <svg
    class="planning-tree"
    :class="{ fading: phase === 'fade' }"
    :viewBox="`0 0 ${W} ${H}`"
    preserveAspectRatio="xMidYMid meet"
    aria-hidden="true"
  >
    <g :key="seed">
      <template
        v-for="n in tree.nodes"
        :key="`e${n.id}`"
      >
        <line
          v-if="n.parent >= 0 && visible.has(n.id)"
          :x1="tree.nodes[n.parent].x"
          :y1="tree.nodes[n.parent].y"
          :x2="n.x"
          :y2="n.y"
          :class="['edge', { best: phase !== 'grow' && tree.line.has(n.id) }]"
        />
      </template>
      <template
        v-for="n in tree.nodes"
        :key="`n${n.id}`"
      >
        <circle
          v-if="visible.has(n.id)"
          :cx="n.x"
          :cy="n.y"
          :r="n.id === 0 ? 6 : 4.5"
          :class="['node', { current: n.id === current, best: phase !== 'grow' && tree.line.has(n.id), open: !n.kids.length || !tree.order.slice(0, expanded).includes(n.id) }]"
        />
      </template>
    </g>
  </svg>
</template>

<style scoped>
.planning-tree { display: block; width: 100%; height: 100%; overflow: visible; transition: opacity .6s ease; }
.planning-tree.fading { opacity: 0; }
.edge { stroke: #c9cdf0; stroke-width: 1.6; stroke-linecap: round; animation: appear .35s ease both; transition: stroke .4s, stroke-width .4s; }
.edge.best { stroke: var(--accent); stroke-width: 2.6; }
.node { fill: var(--bg); stroke: #b8bdea; stroke-width: 1.6; animation: appear .35s ease both; transition: fill .3s, stroke .3s; }
.node.current { fill: var(--accent); stroke: var(--accent); }
.node.best { fill: var(--accent); stroke: var(--accent); }
@keyframes appear { from { opacity: 0; } }
</style>
