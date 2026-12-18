<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

// Scrollytelling: the figure stays pinned while short steps scroll past, and each step brings up
// its own figure. Every step is plain text, readable without the figure; nothing hijacks the scroll.
const props = defineProps({
  steps: { type: Array, required: true }, // { label, title, text, quote, image, alt }
})

const active = ref(0)
const stepEls = ref([])
let observer

onMounted(() => {
  observer = new IntersectionObserver((entries) => {
    for (const entry of entries) if (entry.isIntersecting) active.value = Number(entry.target.dataset.i)
  }, { rootMargin: '-45% 0px -45% 0px' })
  stepEls.value.forEach((el) => observer.observe(el))
})
onUnmounted(() => observer?.disconnect())

const uniqueImages = [...new Set(props.steps.map((s) => s.image))]
const goTo = (i) => stepEls.value[i]?.scrollIntoView({ behavior: 'smooth', block: 'center' })
</script>

<template>
  <div class="story">
    <div class="steps">
      <div
        v-for="(step, i) in steps"
        :key="i"
        ref="stepEls"
        :data-i="i"
        :class="['step', { on: active === i }]"
      >
        <span
          v-if="step.label"
          class="meta"
        >{{ step.label }}</span>
        <blockquote v-if="step.quote">
          {{ step.quote }}
        </blockquote>
        <h3 v-else>
          {{ step.title }}
        </h3>
        <p>{{ step.text }}</p>
        <img
          class="inline-fig"
          :src="step.image"
          :alt="step.alt || ''"
          loading="lazy"
        >
      </div>
    </div>
    <div class="stage">
      <div class="pin">
        <div class="frame">
          <img
            v-for="src in uniqueImages"
            :key="src"
            :src="src"
            :class="{ on: steps[active].image === src }"
            :alt="steps[active].image === src ? steps[active].alt || '' : ''"
            loading="lazy"
          >
        </div>
        <div
          class="dots"
          role="tablist"
          aria-label="Story steps"
        >
          <button
            v-for="(step, i) in steps"
            :key="i"
            type="button"
            :class="{ on: active === i }"
            :aria-label="`Step ${i + 1}`"
            @click="goTo(i)"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.story { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: calc(var(--gutter) * 2); }
.steps { padding: 18vh 0 30vh; }
.step { min-height: 62vh; display: flex; flex-direction: column; justify-content: center; opacity: .3; transition: opacity .4s var(--ease); }
.step.on { opacity: 1; }
.step .meta { margin-bottom: 8px; }
.step h3 { margin-bottom: 10px; font-size: 24px; font-weight: 700; letter-spacing: -.015em; }
.step p { max-width: 30em; margin: 0; color: var(--soft); font-size: 17px; }
blockquote { margin: 0 0 14px; font-family: var(--serif); font-size: clamp(26px, 2.8vw, 34px); font-style: italic; line-height: 1.2; letter-spacing: -.015em; }
.inline-fig { display: none; }
.stage { position: relative; }
.pin { position: sticky; top: calc(var(--header-h) + 5vh); height: calc(90vh - var(--header-h)); display: flex; align-items: center; gap: 16px; }
.frame { position: relative; flex: 1; height: 100%; max-height: 620px; border-radius: var(--radius); background: #fff; box-shadow: 0 0 0 1px var(--line); overflow: hidden; }
.frame img { position: absolute; inset: 0; width: 100%; height: 100%; padding: clamp(16px, 2.5vw, 32px); object-fit: contain; opacity: 0; transform: scale(.985); transition: opacity .5s var(--ease), transform .6s var(--ease); }
.frame img.on { opacity: 1; transform: none; }
.dots { display: flex; flex-direction: column; gap: 10px; }
.dots button { width: 10px; height: 10px; padding: 0; border: 0; border-radius: 50%; background: var(--line-2); cursor: pointer; transition: background .2s, transform .2s; }
.dots button.on { background: var(--accent); transform: scale(1.2); }

/* Narrow screens: no pinning. Each step carries its own figure, in reading order. */
@media (max-width: 860px) {
  .story { grid-template-columns: 1fr; }
  .stage { display: none; }
  .steps { padding: 0; }
  .step { min-height: 0; padding: 28px 0; opacity: 1; }
  .inline-fig { display: block; width: 100%; margin-top: 18px; padding: 12px; border-radius: var(--radius); background: #fff; box-shadow: 0 0 0 1px var(--line); }
}
@media (prefers-reduced-motion: reduce) { .step { opacity: 1; } }
</style>
