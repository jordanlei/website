<script setup>
import LoopAttention from './loops/LoopAttention.vue'
import LoopMetacontrol from './loops/LoopMetacontrol.vue'
import LoopNeural from './loops/LoopNeural.vue'
import LoopStochasticity from './loops/LoopStochasticity.vue'

// One silent loop per project, each adapted from an approved source: the attention paper's
// inhibition-of-return figure, and the defense talk's tug of war, tree search and metacontrol loop.
// All four share one light instrument panel: a faint dot grid, fine lines, and soft glows.
defineProps({ kind: { type: String, required: true } })
const loops = { attention: LoopAttention, stochasticity: LoopStochasticity, neural: LoopNeural, metacontrol: LoopMetacontrol }
</script>

<template>
  <div class="instrument">
    <component :is="loops[kind]" />
  </div>
</template>

<style>
.instrument {
  --i-line: rgba(24, 26, 48, .13);
  --i-dim: rgba(24, 26, 48, .3);
  --i-text: rgba(24, 26, 48, .6);
  --i-bright: var(--accent);
  --i-glow: #7c77ff;
  --i-rose: #ec5f86;
  --i-violet: #a964f0;
  width: 100%;
  height: 100%;
  background:
    radial-gradient(ellipse 80% 70% at 50% 40%, rgba(124, 119, 255, .09), transparent 70%),
    radial-gradient(rgba(24, 26, 48, .07) 1px, transparent 1.4px) 0 0 / 14px 14px,
    var(--band);
  color: var(--i-text);
}
.instrument .loop { display: block; width: 100%; height: 100%; }
</style>
