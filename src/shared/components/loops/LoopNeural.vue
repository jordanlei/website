<script setup>
import { computed, ref } from 'vue'
import frames from '../../../content/treesearchFrames.json'
import { useLoop } from './useLoop'

// The defense talk's tree search (monkey/TreeSearch.vue, frames from public/treesearch/frames.json).
// Each node is a 4 × 9 Four-in-a-Row board (pieces go on any empty square; no gravity) with its
// value. Frame by frame the search adds candidate moves and replies; values back up to the root,
// and the preferred line (accent) can change. The tree stays shallow, as in the fitted model.
const root = ref(null)
const step = useLoop(root, { steps: frames.length, durations: (s) => (s === frames.length - 1 ? 2600 : 1300) })

const COLS = 9
const ROWS = 4
const CELL = 7
const BW = COLS * CELL
const BH = ROWS * CELL
const COLW = 80
const ROWH = 68

// Lay out a frame: depth → x; leaves get consecutive rows, parents sit at their children's middle.
// Nodes are keyed by their move path, so a node keeps its place (and eases) from frame to frame.
const layout = computed(() => {
  const nodes = []
  const edges = []
  let leaf = 0
  const walk = (n, depth, key) => {
    const kids = n.children || []
    const childPos = kids.map((c) => walk(c, depth + 1, `${key}-${c.move}`))
    const y = kids.length ? (childPos[0] + childPos[childPos.length - 1]) / 2 : leaf++ * ROWH
    const node = { key, depth, y, n }
    nodes.push(node)
    kids.forEach((c, i) => edges.push({ key: `${key}>${c.move}`, from: node, toKey: `${key}-${c.move}`, toY: childPos[i], toDepth: depth + 1, pv: c.pv && n.pv }))
    return y
  }
  walk(frames[step.value], 0, 'r')
  // A camera fits the current tree to the box: one board starts large, and the view pulls back
  // as the search adds depth and breadth.
  const maxDepth = Math.max(...nodes.map((n) => n.depth))
  const w = maxDepth * COLW + BW
  const h = (leaf - 1) * ROWH + BH + 24
  const s = Math.min(1.9, (320 - 24) / w, (240 - 24) / h)
  return { nodes, edges, camera: `translate(160px, 120px) scale(${s}) translate(${-w / 2}px, ${-h / 2}px)` }
})
const x = (d) => d * COLW
const cells = Array.from({ length: COLS * ROWS }, (_, i) => i)
const fmt = (v) => (v > 0 ? `+${v.toFixed(1)}` : v.toFixed(1).replace('-', '−'))
</script>

<template>
  <svg
    ref="root"
    class="loop"
    viewBox="0 0 320 240"
    aria-hidden="true"
  >
    <g
      class="camera"
      :style="{ transform: layout.camera }"
    >
      <path
        v-for="e in layout.edges"
        :key="e.key"
        :d="`M${x(e.from.depth) + BW} ${e.from.y + BH / 2} C ${x(e.from.depth) + BW + 10} ${e.from.y + BH / 2}, ${x(e.toDepth) - 10} ${e.toY + BH / 2}, ${x(e.toDepth)} ${e.toY + BH / 2}`"
        :class="['edge', { pv: e.pv }]"
      />
      <g
        v-for="node in layout.nodes"
        :key="node.key"
        class="node"
        :style="{ transform: `translate(${x(node.depth)}px, ${node.y}px)` }"
      >
        <rect
          :width="BW"
          :height="BH"
          rx="3"
          class="board"
        />
        <circle
          v-for="c in cells"
          :key="c"
          :cx="(c % COLS) * CELL + CELL / 2"
          :cy="Math.floor(c / COLS) * CELL + CELL / 2"
          r="2.6"
          :class="node.n.self.includes(c) ? 'self' : node.n.opponent.includes(c) ? 'opp' : 'empty'"
        />
        <rect
          :x="BW / 2 - 18"
          :y="BH + 4"
          width="36"
          height="17"
          rx="8.5"
          :class="['chip', { pv: node.n.pv }]"
        />
        <text
          :x="BW / 2"
          :y="BH + 16.5"
          text-anchor="middle"
          :class="['val', { pv: node.n.pv }]"
        >{{ fmt(node.n.value) }}</text>
      </g>
    </g>
  </svg>
</template>

<style scoped>
.loop { font-family: var(--sans); }
.camera { transition: transform .7s var(--ease); }
.node { transition: transform .6s var(--ease); animation: fade .45s ease both; }
@keyframes fade { from { opacity: 0; } }
.board { fill: rgba(255, 255, 255, .8); stroke: var(--i-line); }
.empty { fill: rgba(24, 26, 48, .09); }
.self { fill: var(--i-glow); filter: drop-shadow(0 0 2px var(--i-glow)); }
.opp { fill: rgba(24, 26, 48, .72); }
.edge { fill: none; stroke: var(--i-line); stroke-width: 1.4; transition: stroke .3s; }
.edge.pv { stroke: var(--i-glow); stroke-width: 1.8; stroke-dasharray: 5 6; animation: flow 1s linear infinite; filter: drop-shadow(0 0 3px var(--i-glow)); }
@keyframes flow { to { stroke-dashoffset: -22; } }
.chip { fill: rgba(255, 255, 255, .8); }
.chip.pv { fill: rgba(124, 119, 255, .16); }
.val { font-size: 11.5px; font-weight: 700; fill: var(--i-text); }
.val.pv { fill: var(--i-bright); }
@media (prefers-reduced-motion: reduce) { .edge.pv { animation: none; } }
</style>
