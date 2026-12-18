<script setup>
// A short silent loop for each research project, drawn from its task: an attention spotlight over a
// feature grid, a treasure tree with mystery chests, a Four-in-a-Row board, a search tree that halts.
const props = defineProps({ kind: { type: String, required: true } })


const attention = []
for (let i = 0; i < 8; i++) for (let j = 0; j < 6; j++) attention.push({ x: 32 + i * 32, y: 28 + j * 32, odd: (i + j) % 3 === 0 })

const treeEdges = []
let level = [[160, 40]]
for (let d = 1; d < 4; d++) {
  const next = []
  level.forEach(([x, y]) => {
    const dx = 80 / d
    for (const p of [[x - dx, y + 58], [x + dx, y + 58]]) { treeEdges.push(`M${x} ${y}L${p[0]} ${p[1]}`); next.push(p) }
  })
  level = next
}
const chests = level.map(([x, y], i) => ({ x, y, magic: i % 3 === 1, dur: 1.4 + i * 0.23, delay: i * 0.2 }))

const board = []
for (let c = 0; c < 9; c++) for (let r = 0; r < 4; r++) board.push({ x: 32 + c * 32, y: 56 + r * 36 })
// Four-in-a-Row has no gravity: a piece can go on any empty square, so pieces appear in place.
const drops = [[4, 1, 'var(--ink)'], [5, 2, 'var(--accent)'], [3, 2, 'var(--ink)'], [4, 2, 'var(--accent)'], [2, 3, 'var(--ink)'], [6, 1, 'var(--accent)'], [5, 1, 'var(--ink)'], [3, 0, 'var(--accent)']]
  .map(([c, r, fill], i) => ({ x: 32 + c * 32, y: 56 + r * 36, fill, delay: i * 0.7 }))

const searchEdges = []
const searchNodes = [[60, 120]]
const branch = (x, y, d) => {
  if (!d) return
  ;[-1, 0, 1].slice(0, d > 1 ? 3 : 2).forEach((k) => {
    const x2 = x + 56
    const y2 = y + k * 22 * d
    searchEdges.push(`M${x} ${y}L${x2} ${y2}`)
    searchNodes.push([x2, y2])
    if (k === 0 || d === 3) branch(x2, y2, d - 1)
  })
}
branch(60, 120, 3)
const searchPath = searchEdges.join('')
</script>

<template>
  <svg
    class="loop"
    viewBox="0 0 320 240"
    aria-hidden="true"
  >
    <template v-if="props.kind === 'attention'">
      <rect
        v-for="(c, i) in attention"
        :key="i"
        :x="c.x - 8"
        :y="c.y - 8"
        width="16"
        height="16"
        rx="3"
        :fill="c.odd ? '#f0b9b3' : '#d7dae0'"
      />
      <g class="spot">
        <circle
          cx="160"
          cy="112"
          r="46"
          class="fa"
          opacity=".16"
        />
        <circle
          cx="160"
          cy="112"
          r="46"
          fill="none"
          class="sa"
          stroke-width="2"
        />
      </g>
    </template>

    <template v-else-if="props.kind === 'stochasticity'">
      <path
        :d="treeEdges.join('')"
        stroke="#cfd3d9"
        stroke-width="2"
        fill="none"
      />
      <image
        v-for="(c, i) in chests"
        :key="i"
        class="blink"
        :href="c.magic ? '/images/research/treasure/closed_magic.png' : '/images/research/treasure/closed.png'"
        :x="c.x - 14"
        :y="c.y - 12"
        width="28"
        height="28"
        :style="{ animationDuration: `${c.dur}s`, animationDelay: `${c.delay}s` }"
      />
      <circle
        cx="160"
        cy="40"
        r="7"
        class="fa"
      />
    </template>

    <template v-else-if="props.kind === 'neural'">
      <rect
        x="12"
        y="34"
        width="296"
        height="152"
        rx="12"
        fill="#f9fafb"
        stroke="#e1e4e8"
      />
      <circle
        v-for="(h, i) in board"
        :key="`h${i}`"
        :cx="h.x"
        :cy="h.y"
        r="12"
        fill="#e6e8eb"
      />
      <circle
        v-for="(d, i) in drops"
        :key="`d${i}`"
        class="drop"
        :cx="d.x"
        :cy="d.y"
        r="12"
        :style="{ fill: d.fill, animationDelay: `${d.delay}s` }"
      />
    </template>

    <template v-else>
      <path
        class="grow sa"
        :d="searchPath"
        stroke-width="2"
        fill="none"
      />
      <circle
        v-for="(n, i) in searchNodes"
        :key="i"
        :cx="n[0]"
        :cy="n[1]"
        r="4"
        fill="#fff"
        class="sa"
        stroke-width="2"
      />
      <g class="pop">
        <rect
          x="228"
          y="40"
          width="64"
          height="28"
          rx="8"
          class="fi"
        />
        <text
          x="260"
          y="59"
          text-anchor="middle"
          font-weight="700"
          font-size="13"
          fill="#fff"
        >halt</text>
      </g>
    </template>
  </svg>
</template>

<style scoped>
.loop { display: block; width: 100%; height: 100%; font-family: var(--sans); }
.fa { fill: var(--accent); }
.sa { stroke: var(--accent); }
.fi { fill: var(--ink); }
.loop * { transform-box: fill-box; transform-origin: center; }
.spot { animation: spot 6s ease-in-out infinite; }
.blink { animation: blink 1.6s infinite; }
.drop { animation: place 8s infinite both; }
.grow { stroke-dasharray: 900; animation: grow 5s infinite; }
.pop { animation: pop 5s infinite; }
@keyframes spot { 0%, 100% { transform: translate(-60px, -30px); } 33% { transform: translate(50px, -10px); } 66% { transform: translate(-10px, 40px); } }
@keyframes blink { 0%, 100% { opacity: .3; } 50% { opacity: 1; } }
@keyframes place { 0% { transform: scale(.3); opacity: 0; } 6%, 100% { transform: none; opacity: 1; } }
@keyframes grow { 0%, 10% { stroke-dashoffset: 900; } 60%, 100% { stroke-dashoffset: 0; } }
@keyframes pop { 0%, 55% { opacity: 0; transform: scale(.4); } 70%, 100% { opacity: 1; transform: none; } }
</style>
