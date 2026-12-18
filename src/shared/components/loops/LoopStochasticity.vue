<script setup>
import { computed, ref } from 'vue'
import { useLoop } from './useLoop'

// The defense talk's tug of war (TugOfWar.vue, Part 1 takeaway): the same value gap, 22 vs 24,
// pulled with full effort when the world is predictable and with little effort when it isn't.
//   pull = softmax(β · effort · (right − left)), mapped to −1..1
// At full effort the knot plants at the better option; at low effort it sags toward "not sure".
// People don't stop caring which option is better; they become less sensitive to it.
const root = ref(null)
const step = useLoop(root, { steps: 2, durations: 2600, still: 1 })
const predictable = computed(() => step.value === 0)
const effort = computed(() => (predictable.value ? 1 : 0.05))

const W = 320
const MID = W / 2
const Y = 118
const LEFT = 22
const RIGHT = 24
const pull = computed(() => 2 / (1 + Math.exp(-2.2 * effort.value * (RIGHT - LEFT))) - 1)
const shift = computed(() => pull.value * 40)
const badgeScale = computed(() => 0.86 + 0.14 * effort.value)
</script>

<template>
  <svg
    ref="root"
    class="loop"
    :viewBox="`0 0 ${W} 240`"
    aria-hidden="true"
  >
    <g transform="translate(160 34)">
      <rect
        x="-104"
        y="-16"
        width="208"
        height="32"
        rx="16"
        class="toggle"
      />
      <rect
        :x="predictable ? -101 : 1"
        y="-13"
        width="100"
        height="26"
        rx="13"
        class="thumb"
      />
      <text
        x="-51"
        y="4.5"
        text-anchor="middle"
        :class="['tl', { on: predictable }]"
      >Predictable</text>
      <text
        x="51"
        y="4.5"
        text-anchor="middle"
        :class="['tl', { on: !predictable }]"
      >Unpredictable</text>
    </g>

    <line
      :x1="MID - 128"
      :y1="Y"
      :x2="MID + 128"
      :y2="Y"
      class="axis"
    />
    <line
      v-for="x in [MID - 128, MID, MID + 128]"
      :key="x"
      :x1="x"
      :y1="Y - (x === MID ? 10 : 7)"
      :x2="x"
      :y2="Y + (x === MID ? 10 : 7)"
      class="tickm"
    />
    <text
      :x="MID - 128"
      :y="Y + 52"
      text-anchor="middle"
      class="ax"
    >Left</text>
    <text
      :x="MID"
      :y="Y + 52"
      text-anchor="middle"
      class="ax"
    >Not sure</text>
    <text
      :x="MID + 128"
      :y="Y + 52"
      text-anchor="middle"
      class="ax"
    >Right</text>

    <g
      class="slide"
      :style="{ transform: `translateX(${shift}px)` }"
    >
      <g :class="['wob', { loose: !predictable }]">
        <line
          :x1="MID - 52"
          :y1="Y"
          :x2="MID + 52"
          :y2="Y"
          class="rope"
        />
        <circle
          :cx="MID"
          :cy="Y"
          r="6.5"
          class="knot"
        />
        <g
          class="badge"
          :style="{ transform: `translate(${MID - 74}px, ${Y}px) scale(${badgeScale})` }"
        >
          <rect
            x="-25"
            y="-16"
            width="50"
            height="32"
            rx="8"
            class="bl"
          />
          <text
            y="5.5"
            text-anchor="middle"
            class="bt"
          >{{ LEFT }}</text>
        </g>
        <g
          class="badge"
          :style="{ transform: `translate(${MID + 74}px, ${Y}px) scale(${badgeScale})` }"
        >
          <rect
            x="-25"
            y="-16"
            width="50"
            height="32"
            rx="8"
            class="br"
          />
          <text
            y="5.5"
            text-anchor="middle"
            class="bt"
          >{{ RIGHT }}</text>
        </g>
      </g>
    </g>
    <text
      :x="MID"
      y="214"
      text-anchor="middle"
      :class="['verdict', { on: Math.abs(pull) > 0.2 }]"
    >→ go right</text>
  </svg>
</template>

<style scoped>
.loop { font-family: var(--sans); }
.toggle { fill: rgba(255, 255, 255, .7); stroke: var(--i-line); }
.thumb { fill: rgba(124, 119, 255, .14); stroke: var(--i-glow); stroke-width: 1; transition: x .5s var(--ease); }
.tl { font-size: 13px; font-weight: 600; fill: var(--i-dim); transition: fill .3s; }
.tl.on { fill: var(--ink); }
.axis { stroke: var(--i-line); stroke-width: 1.5; stroke-linecap: round; }
.tickm { stroke: var(--i-dim); stroke-width: 1.5; }
.ax { font-size: 13px; font-weight: 600; letter-spacing: .04em; fill: var(--i-dim); }
.slide { transition: transform .75s cubic-bezier(.4, 0, .2, 1); }
.rope { stroke: var(--i-text); stroke-width: 2; stroke-linecap: round; stroke-dasharray: 2 4; }
.knot { fill: var(--i-bright); filter: drop-shadow(0 0 6px var(--i-glow)); }
.badge { transition: transform .75s cubic-bezier(.4, 0, .2, 1); }
.bl { fill: rgba(255, 255, 255, .8); stroke: var(--i-dim); }
.br { fill: rgba(124, 119, 255, .16); stroke: var(--i-glow); filter: drop-shadow(0 0 6px rgba(141, 137, 255, .6)); }
.bt { fill: var(--ink); font-size: 17px; font-weight: 700; }
.wob { animation: wob 2.4s ease-in-out infinite; --a: 2px; }
.wob.loose { --a: 9px; }
@keyframes wob { 0%, 100% { transform: translateX(calc(-1 * var(--a))); } 50% { transform: translateX(var(--a)); } }
.verdict { font-size: 15px; font-weight: 700; letter-spacing: .03em; fill: var(--i-glow); opacity: 0; transition: opacity .4s; }
.verdict.on { opacity: 1; }
@media (prefers-reduced-motion: reduce) { .wob { animation: none; } }
</style>
