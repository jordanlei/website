<script setup>
import { computed, ref } from 'vue'
import { useLoop } from './useLoop'

// The defense talk's metacontrol loop (diagrams/PlanLoop.vue). The planner grows the search tree
// one node per round (a, b, aa, ab, then ba); after each, the metacontroller emits "continue"
// (loop back, grow one more node) or, at the end, "halt" (act). Then it resets.
const root = ref(null)
const order = ['a', 'b', 'aa', 'ab']
const seq = [...order.flatMap((n) => [{ type: 'plan', node: n }, { type: 'continue' }]), { type: 'plan', node: 'ba' }, { type: 'act' }, { type: 'reset' }]
const step = useLoop(root, { steps: seq.length, durations: 900, still: seq.length - 2 })
const stage = computed(() => seq[step.value])
const grown = computed(() => seq.slice(0, step.value + 1).filter((s) => s.type === 'plan').map((s) => s.node))
const shown = (k) => stage.value.type !== 'reset' && (k === 'root' || grown.value.includes(k))

const O = [44, 122]
const pos = { root: [0, 0], a: [42, -38], b: [42, 38], aa: [84, -58], ab: [84, -18], ba: [84, 18], bb: [84, 58] }
const parent = { a: 'root', b: 'root', aa: 'a', ab: 'a', ba: 'b', bb: 'b' }
const p = (k) => [O[0] + pos[k][0], O[1] + pos[k][1]]
</script>

<template>
  <svg
    ref="root"
    class="loop"
    viewBox="0 0 320 240"
    aria-hidden="true"
  >
    <rect
      x="16"
      y="44"
      width="138"
      height="156"
      rx="12"
      :class="['box', { lit: stage.type === 'plan' }]"
    />
    <text
      x="85"
      y="36"
      text-anchor="middle"
      class="lab"
    >Planner</text>
    <template
      v-for="k in Object.keys(parent)"
      :key="k"
    >
      <line
        v-if="shown(k)"
        :x1="p(parent[k])[0]"
        :y1="p(parent[k])[1]"
        :x2="p(k)[0]"
        :y2="p(k)[1]"
        class="tedge"
      />
    </template>
    <template
      v-for="k in Object.keys(pos)"
      :key="`n${k}`"
    >
      <circle
        v-if="shown(k)"
        :cx="p(k)[0]"
        :cy="p(k)[1]"
        r="7"
        :class="['tnode', { fresh: stage.type === 'plan' && stage.node === k }]"
      />
    </template>

    <rect
      x="184"
      y="88"
      width="120"
      height="68"
      rx="12"
      :class="['box', 'meta', { lit: stage.type === 'continue' || stage.type === 'act' }]"
    />
    <text
      x="244"
      y="126"
      text-anchor="middle"
      class="mlab"
    >Metacontrol</text>
    <line
      x1="154"
      y1="122"
      x2="184"
      y2="122"
      class="wire"
    />
    <path
      d="M244 156 V 214 H 85 V 200"
      :class="['cont', { on: stage.type === 'continue' }]"
    />
    <text
      x="164"
      y="230"
      text-anchor="middle"
      :class="['cl', { on: stage.type === 'continue' }]"
    >continue</text>
    <path
      d="M244 88 V 58 H 300"
      :class="['halt', { on: stage.type === 'act' }]"
    />
    <text
      x="276"
      y="50"
      text-anchor="middle"
      :class="['hl', { on: stage.type === 'act' }]"
    >halt, act</text>
  </svg>
</template>

<style scoped>
.loop { font-family: var(--sans); }
.box { fill: rgba(255, 255, 255, .75); stroke: var(--i-line); stroke-width: 1.2; transition: stroke .3s, filter .3s; }
.box.lit { stroke: var(--i-glow); filter: drop-shadow(0 0 6px rgba(141, 137, 255, .55)); }
.box.meta.lit { stroke: var(--i-violet); filter: drop-shadow(0 0 6px rgba(192, 140, 255, .55)); }
.lab { font-size: 13px; font-weight: 600; letter-spacing: .04em; fill: var(--i-text); }
.mlab { font-size: 14px; font-weight: 700; fill: var(--ink); }
.tedge { stroke: var(--i-glow); stroke-width: 1.6; opacity: .8; }
.tnode { fill: #fff; stroke: var(--i-glow); stroke-width: 1.6; transition: fill .3s; }
.tnode.fresh { fill: var(--i-bright); filter: drop-shadow(0 0 5px var(--i-glow)); }
.wire { stroke: var(--i-line); stroke-width: 1.2; }
.cont, .halt { fill: none; stroke: var(--i-line); stroke-width: 1.6; transition: stroke .25s; }
/* An active route carries a travelling pulse. */
.cont.on, .halt.on { stroke-dasharray: 6 8; animation: flow .8s linear infinite; }
.cont.on { stroke: var(--i-violet); filter: drop-shadow(0 0 4px var(--i-violet)); }
.halt.on { stroke: var(--i-rose); filter: drop-shadow(0 0 4px var(--i-rose)); }
@keyframes flow { to { stroke-dashoffset: -28; } }
.cl, .hl { font-size: 12.5px; font-weight: 700; letter-spacing: .04em; fill: var(--i-dim); transition: fill .25s; }
.cl.on { fill: var(--i-violet); }
.hl.on { fill: var(--i-rose); }
@media (prefers-reduced-motion: reduce) { .cont.on, .halt.on { animation: none; } }
</style>
