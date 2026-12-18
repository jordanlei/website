<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import Layout from '../../shared/components/Layout.vue'
import ProjectLoop from '../../shared/components/ProjectLoop.vue'
import ScrollStory from '../../shared/components/ScrollStory.vue'
import { researchAtlas } from '../../content/researchAtlas'
import { researchRail } from './researchRail'
import MetacontrolFigure from './components/MetacontrolFigure.vue'
import NeuralEncodingFigure from './components/NeuralEncodingFigure.vue'
import StochasticityFigure from './components/StochasticityFigure.vue'

const route = useRoute()
const chapters = researchAtlas.chapters
const index = computed(() => chapters.findIndex((c) => c.slug === route.params.slug))
const chapter = computed(() => chapters[index.value])
const next = computed(() => chapters[(index.value + 1) % chapters.length])
const loopKind = { attention: 'attention', uncertainty: 'stochasticity', opponents: 'neural', metacontrol: 'metacontrol' }

// The story: one step per takeaway, then the finding. Each step names the figure beside it.
const steps = computed(() => {
  const c = chapter.value
  return [
    ...c.takeaways.map((t, i) => ({ label: t.label, title: t.text, text: '', image: c.story[i], alt: i === 0 ? c.motif : c.artifactAlt })),
    { label: 'Finding', quote: c.finding, text: c.interpretation, image: c.story[c.takeaways.length], alt: c.artifactAlt },
  ]
})
const extraBadges = computed(() => (chapter.value.badges || []).filter((b) => !chapter.value.resources.some((r) => r.href === b.href)))
</script>

<template>
  <Layout
    chapter="Research"
    :rail="researchRail"
  >
    <article
      :key="chapter.slug"
      class="chapter-page"
    >
      <header class="wrap opener">
        <div>
          <p class="meta">
            {{ chapter.theme }} · {{ chapter.meta }}
          </p>
          <h1>{{ chapter.claim }}</h1>
          <p class="summary">
            {{ chapter.summary }}
          </p>
          <div class="links">
            <a
              v-for="r in chapter.resources"
              :key="r.href"
              class="btn btn-quiet"
              :href="r.href"
              target="_blank"
              rel="noopener noreferrer"
            >{{ r.label }} ↗</a>
            <a
              v-for="b in extraBadges"
              :key="b.href"
              class="btn btn-quiet"
              :href="b.href"
              target="_blank"
              rel="noopener noreferrer"
            >{{ b.label }} ↗</a>
          </div>
        </div>
        <div
          class="vis"
          :style="{ viewTransitionName: `project-${chapter.slug}` }"
        >
          <ProjectLoop :kind="loopKind[chapter.slug]" />
        </div>
      </header>

      <section class="wrap story-wrap">
        <h2 class="question">
          {{ chapter.prompt }}
        </h2>
        <ScrollStory :steps="steps" />
      </section>

      <section
        v-if="chapter.dynamicFigure"
        class="explore"
      >
        <div class="wrap">
          <h2>Explore it yourself</h2>
          <p class="section-sub">
            Now that you know what to look for, the live figure: switch conditions and watch the data respond.
          </p>
          <div class="figure-host">
            <StochasticityFigure v-if="chapter.dynamicFigure === 'stochasticity'" />
            <NeuralEncodingFigure v-else-if="chapter.dynamicFigure === 'monkey'" />
            <MetacontrolFigure v-else />
          </div>
        </div>
      </section>

      <nav class="wrap next">
        <router-link :to="`/research/${next.slug}`">
          <span class="meta">Next project · {{ next.theme }}</span>
          <strong>{{ next.claim }} →</strong>
        </router-link>
      </nav>
    </article>
  </Layout>
</template>

<style scoped>
.opener { display: grid; grid-template-columns: minmax(0, 6fr) minmax(0, 6fr); gap: calc(var(--gutter) * 2); align-items: center; padding-top: clamp(40px, 7vw, 88px); padding-bottom: clamp(40px, 6vw, 72px); }
h1 { margin: 12px 0 18px; font-family: var(--serif); font-size: var(--fs-claim); font-weight: 500; line-height: 1.04; letter-spacing: -.025em; }
.summary { max-width: 34em; color: var(--soft); font-size: 18px; }
.links { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
.vis { aspect-ratio: 4 / 3; border-radius: 16px; background: var(--band); overflow: hidden; }
.story-wrap { padding-top: clamp(24px, 4vw, 48px); }
.question { max-width: 24em; font-size: clamp(24px, 2.6vw, 32px); }
.explore { padding: clamp(56px, 7vw, 96px) 0; background: var(--band); }
.figure-host {
  --research-panel-bg: #fff;
  --research-panel-pad: clamp(16px, 2.5vw, 24px);
  --research-panel-title: 20px;
  --research-panel-note: 15px;
  --research-caption: 14px;
  --research-meta: 12.5px;
  --research-axis: 14px;
  --research-axis-title: 15px;
  --research-plot-label: 15px;
  --research-scatter-tick: 24px;
  --research-scatter-axis: 28px;
  --research-scatter-label: 21px;
}
.next { padding-top: clamp(48px, 6vw, 80px); padding-bottom: clamp(48px, 6vw, 80px); }
.next a { display: grid; gap: 6px; padding: 28px; border-radius: 16px; box-shadow: 0 0 0 1px var(--line); color: var(--ink); text-decoration: none; transition: box-shadow .2s; }
.next a:hover { box-shadow: 0 0 0 1px var(--ink); text-decoration: none; }
.next strong { font-family: var(--serif); font-size: clamp(22px, 2.4vw, 30px); font-weight: 500; line-height: 1.15; letter-spacing: -.015em; }
@media (max-width: 860px) { .opener { grid-template-columns: 1fr; } }
</style>
