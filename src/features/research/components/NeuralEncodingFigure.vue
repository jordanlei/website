<script setup>
import { ref } from 'vue'
import NeuralScatter from './NeuralScatter.vue'

const regions = ['DMPFC', 'DLPFC', 'Caudate']
const activeRegion = ref('DMPFC')
</script>

<template>
  <figure class="neural-figure">
    <div class="panel">
      <header>
        <h3>Four-in-a-Row with simultaneous neural recording</h3>
      </header>
      <section class="recording">
        <video
          controls
          preload="metadata"
          playsinline
        >
          <source
            src="/videos/research/4IARwithneurons.mp4"
            type="video/mp4"
          >
          Your browser does not support embedded video.
        </video>
      </section>
    </div>
    <div class="panel">
      <div class="plot-head">
        <h3>Tree search explains more neural variance</h3>
        <span>Each dot is one neuron; points above the diagonal favor Tree Search.</span>
      </div>
      <div
        class="region-tabs"
        aria-label="Brain area"
      >
        <button
          v-for="region in regions"
          :key="region"
          :class="{ active: activeRegion === region }"
          type="button"
          @click="activeRegion = region"
        >
          {{ region }}
        </button>
      </div>
      <NeuralScatter
        :region="activeRegion"
        :animate="false"
      />
      <figcaption>Per-neuron firing-rate fits after the computer’s move.</figcaption>
    </div>
  </figure>
</template>

<style scoped>
.neural-figure {
  /* Two panels of equal standing: the recording and the model comparison, side by side when wide. */
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 0 clamp(24px, 3vw, 40px);
  align-items: start;
  margin: 0;
  padding: var(--research-panel-pad, 1.1rem);
  background: var(--research-panel-bg, #fff);
  box-shadow: var(--card-shadow-subtle);
  backdrop-filter: blur(6px);
}

header p,
.plot-head p {
  margin: 0 0 .25rem;
  color: var(--signal-magenta);
  font-family: var(--sans);
  font-size: var(--research-meta, .74rem);
  font-weight: 500;
  letter-spacing: 0;
  text-transform: none;
}

header h3 {
  margin: 0;
  font-family: var(--sans); font-weight: 650; letter-spacing: -.01em;
  font-size: var(--research-panel-title, 1.28rem);
  font-weight: 500;
  line-height: 1.16;
}

header span,
.plot-head span {
  display: block;
  margin-top: .5rem;
  color: var(--subtitle);
  font-size: var(--research-panel-note, .94rem);
  line-height: 1.45;
}

.plot-head {
  margin-top: 0;
}

.plot-head h3 {
  margin: 0;
  font-family: var(--sans); font-weight: 650; letter-spacing: -.01em;
  font-size: var(--research-panel-title, 1.28rem);
  font-weight: 500;
  line-height: 1.16;
}

.region-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: .35rem;
  margin: 1rem 0 .15rem;
}

button {
  padding: 7px 12px;
  border: 1px solid var(--rule);
  border-radius: 8px;
  background: #fff;
  color: var(--color);
  font-family: var(--sans);
  font-size: 13.5px;
  font-weight: 600;
  letter-spacing: 0;
  text-transform: none;
  cursor: pointer;
}

button.active {
  border-color: var(--signal-magenta);
  background: var(--signal-magenta);
  color: #fff;
}

figcaption {
  margin-top: .35rem;
  color: var(--subtitle);
  font-size: var(--research-caption, .86rem);
  line-height: 1.4;
}

.recording {
  margin-top: .65rem;
}

.recording video {
  display: block;
  width: 100%;
  margin-top: .45rem;
  background: var(--color);
}
@media (max-width: 960px) {
  .neural-figure { grid-template-columns: 1fr; }
  .plot-head { margin-top: 1.25rem; padding-top: 1rem; border-top: 1px solid var(--rule); }
}
</style>
