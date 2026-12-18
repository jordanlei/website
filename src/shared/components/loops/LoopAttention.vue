<script setup>
import { computed, ref } from 'vue'
import digits from '../../../content/mnistDigits.json'
import { useLoop } from './useLoop'

// Inhibition of return on an MNIST composite (Salehi, Lei et al., Fig. 4b), lightly abstracted.
// The same composite is shown at every iteration. The model picks one digit, attends to it (the
// gated pixels light up) and classifies it, then moves on; digits it has already attended are
// inhibited, so it never returns to them. The attention map is drawn loosely, as a soft glow.
// Digits are real MNIST test images at 14 × 14.
const root = ref(null)
const COMPOSITES = [
  { ids: [0, 1, 2], order: [1, 0, 2], dy: [26, 2, 18] },
  { ids: [14, 8, 11], order: [2, 0, 1], dy: [6, 24, 10] },
  { ids: [7, 4, 18], order: [0, 2, 1], dy: [18, 4, 26] },
  { ids: [3, 13, 15], order: [1, 2, 0], dy: [4, 22, 8] },
]
const PER = 5 // show, attend ×3, hold
const step = useLoop(root, {
  steps: COMPOSITES.length * PER,
  durations: (s) => [900, 1250, 1250, 1250, 1700][s % PER],
  still: 3,
})
const comp = computed(() => COMPOSITES[Math.floor(step.value / PER)])
const k = computed(() => step.value % PER) // 0 show · 1–3 attending the k-th pick · 4 hold

const CELL = 5.6
const SIZE = 14 * CELL
const SLOT_X = [30, 121, 212]

function state(slot) {
  const pos = comp.value.order.indexOf(slot)
  if (k.value === 0) return 'idle'
  if (k.value <= 3 && pos === k.value - 1) return 'on'
  if (pos < Math.min(k.value, 3)) return 'done'
  return 'idle'
}
const pixels = (id) => {
  const out = []
  digits[id].px.split('').forEach((v, i) => { if (v !== '0') out.push({ i, x: (i % 14) * CELL, y: Math.floor(i / 14) * CELL, o: 0.35 + 0.65 * (+v / 3) }) })
  return out
}
const slots = computed(() => comp.value.ids.map((id, s) => ({ s, id, label: digits[id].label, px: pixels(id), x: SLOT_X[s], y: 28 + comp.value.dy[s] })))
const focus = computed(() => {
  const pick = k.value >= 1 && k.value <= 3 ? comp.value.order[k.value - 1] : 1
  const d = slots.value[pick]
  return { x: d.x + SIZE / 2, y: d.y + SIZE / 2, on: k.value >= 1 && k.value <= 3 }
})
const readout = computed(() => comp.value.order.map((s, j) => (k.value > j ? digits[comp.value.ids[s]].label : null)))
</script>

<template>
  <svg
    ref="root"
    class="loop"
    viewBox="0 0 320 240"
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="att-glow">
        <stop
          offset="0"
          style="stop-color: var(--i-glow); stop-opacity: .75"
        />
        <stop
          offset=".45"
          style="stop-color: var(--i-glow); stop-opacity: .28"
        />
        <stop
          offset="1"
          style="stop-color: var(--i-glow); stop-opacity: 0"
        />
      </radialGradient>
      <radialGradient id="att-ior">
        <stop
          offset="0"
          style="stop-color: var(--i-rose); stop-opacity: .22"
        />
        <stop
          offset="1"
          style="stop-color: var(--i-rose); stop-opacity: 0"
        />
      </radialGradient>
    </defs>

    <!-- Inhibited regions: a faint cool-down where attention has already been. -->
    <ellipse
      v-for="d in slots"
      :key="`ior-${d.id}`"
      :cx="d.x + SIZE / 2"
      :cy="d.y + SIZE / 2"
      rx="52"
      ry="56"
      fill="url(#att-ior)"
      :class="['ior', { on: state(d.s) === 'done' }]"
    />

    <!-- The attention map: a loose glow that drifts to the attended digit. -->
    <g
      class="spot"
      :style="{ transform: `translate(${focus.x}px, ${focus.y}px)`, opacity: focus.on ? 1 : 0 }"
    >
      <g class="breathe">
        <ellipse
          rx="66"
          ry="70"
          fill="url(#att-glow)"
        />
        <ellipse
          cx="10"
          cy="-8"
          rx="40"
          ry="46"
          fill="url(#att-glow)"
          opacity=".7"
        />
      </g>
    </g>

    <g
      v-for="d in slots"
      :key="`${d.id}`"
      :transform="`translate(${d.x} ${d.y})`"
      :class="['digit', state(d.s)]"
    >
      <circle
        v-for="p in d.px"
        :key="p.i"
        :cx="p.x + CELL / 2"
        :cy="p.y + CELL / 2"
        :r="CELL * 0.36"
        :opacity="p.o"
        class="px"
      />
    </g>

    <g transform="translate(160 202)">
      <g
        v-for="(v, j) in readout"
        :key="j"
        :transform="`translate(${(j - 1) * 46} 0)`"
      >
        <rect
          x="-17"
          y="-17"
          width="34"
          height="34"
          rx="9"
          :class="['chip', { filled: v !== null, now: k === j + 1 }]"
        />
        <text
          y="6.5"
          text-anchor="middle"
          :class="['lab', { now: k === j + 1 }]"
        >{{ v ?? '' }}</text>
      </g>
    </g>
  </svg>
</template>

<style scoped>
.loop { font-family: var(--sans); }
.px { fill: var(--i-dim); transition: fill .5s; }
.digit { transition: opacity .6s; }
.digit.on .px { fill: var(--i-bright); filter: drop-shadow(0 0 2px var(--i-glow)); }
.digit.done { opacity: .35; }
.spot { transition: transform .8s cubic-bezier(.45, 0, .2, 1), opacity .5s; }
.breathe { animation: breathe 2.6s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
@keyframes breathe { 0%, 100% { transform: scale(1) rotate(0deg); } 50% { transform: scale(1.08, .95) rotate(8deg); } }
.ior { opacity: 0; transition: opacity .8s; }
.ior.on { opacity: 1; }
.chip { fill: none; stroke: var(--i-line); stroke-dasharray: 3 3; transition: fill .3s, stroke .3s; }
.chip.filled { fill: rgba(255, 255, 255, .8); stroke: var(--i-line); stroke-dasharray: none; }
.chip.now { fill: rgba(124, 119, 255, .14); stroke: var(--i-glow); }
.lab { font-size: 17px; font-weight: 700; fill: var(--i-text); }
.lab.now { fill: var(--i-bright); }
@media (prefers-reduced-motion: reduce) { .breathe { animation: none; } }
</style>
