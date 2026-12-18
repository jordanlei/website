<script setup>
// A planning tree: it branches upward, and one path through it draws in, as if search settled
// on a plan. It echoes the treasure task, the search trees, and the Purkinje cell painting.
const props = defineProps({ depth: { type: Number, default: 6 }, seed: { type: Number, default: 7 } })

const W = 500
const H = 520
let s = props.seed
const rand = () => (s = (s * 9301 + 49297) % 233280) / 233280
const lines = []
const nodes = []
const hit = []
const grow = (x, y, d, ang, len, on) => {
  nodes.push({ x, y, on })
  if (!d) return
  const pick = rand() < 0.5 ? 0 : 1
  ;[-1, 1].forEach((sign, i) => {
    const a = ang + sign * (0.2 + rand() * 0.2)
    const x2 = x + Math.cos(a) * len
    const y2 = y + Math.sin(a) * len
    const onPath = on && i === pick
    ;(onPath ? hit : lines).push(`M${x.toFixed(1)} ${y.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`)
    grow(x2, y2, d - 1, a, len * 0.78, onPath)
  })
}
grow(W / 2, H - 10, props.depth, -Math.PI / 2, 105, true)
const branches = lines.join('')
const path = hit.join('')
const pathLength = props.depth * 140
</script>

<template>
  <svg
    class="planning-tree"
    :viewBox="`0 0 ${W} ${H}`"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
  >
    <path
      class="branch"
      :d="branches"
    />
    <path
      class="chosen"
      :d="path"
      :style="{ '--l': pathLength }"
    />
    <circle
      v-for="(n, i) in nodes"
      :key="i"
      :cx="n.x"
      :cy="n.y"
      :r="n.on ? 4.5 : 3"
      :class="{ on: n.on }"
    />
  </svg>
</template>

<style scoped>
.planning-tree { width: 100%; height: 100%; }
.branch { fill: none; stroke: #c9cdf0; stroke-width: 1.4; stroke-linecap: round; }
.chosen { fill: none; stroke: var(--accent); stroke-width: 2.2; stroke-linecap: round; stroke-dasharray: var(--l); stroke-dashoffset: var(--l); animation: draw 3.2s ease-in-out .4s infinite alternate; }
circle { fill: var(--bg); stroke: #c9cdf0; stroke-width: 1.4; }
circle.on { fill: var(--accent); stroke: var(--accent); }
@keyframes draw { to { stroke-dashoffset: 0; } }
@media (prefers-reduced-motion: reduce) { .chosen { stroke-dashoffset: 0; } }
</style>
