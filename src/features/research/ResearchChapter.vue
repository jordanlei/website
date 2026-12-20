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

// The story splits around the interactive figure: everything up to the takeaway, then the figure,
// then the takeaway. A chapter without a figure (or without a takeaway) keeps one story.
const split = computed(() => {
  const steps = chapter.value.steps
  const t = chapter.value.dynamicFigure ? steps.findIndex((st) => st.label === 'Takeaway') : -1
  return t > 0 ? [steps.slice(0, t), steps.slice(t)] : [steps, []]
})
const storyBefore = computed(() => split.value[0])
const storyAfter = computed(() => split.value[1])
const extraBadges = computed(() => chapter.value.badges || [])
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
          <h1>{{ chapter.title }}</h1>
          <p class="summary">
            {{ chapter.summary }}
          </p>
          <div class="links">
            <a
              v-for="r in chapter.resources"
              :key="r.href"
              :class="['btn', /Nature/.test(r.label) ? 'btn-primary' : 'btn-quiet']"
              :href="r.href"
              target="_blank"
              rel="noopener noreferrer"
            >{{ r.label === 'Nature Communications' ? 'Nat. Comm. paper' : r.label }} ↗</a>
            <a
              v-for="b in extraBadges"
              :key="b.href"
              :class="['btn', 'btn-quiet', { featured: /TiCS/.test(b.label) }]"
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
        <h2
          v-if="chapter.question"
          class="question"
        >
          {{ chapter.question }}
        </h2>
        <ScrollStory
          :key="`${chapter.slug}-a`"
          :steps="storyBefore"
        />
      </section>

      <!-- The interactive figure sits right after the evidence it lets you explore, before the takeaway. -->
      <section
        v-if="chapter.dynamicFigure"
        class="explore"
      >
        <div class="wrap">
          <div class="figure-host">
            <StochasticityFigure v-if="chapter.dynamicFigure === 'stochasticity'" />
            <NeuralEncodingFigure v-else-if="chapter.dynamicFigure === 'monkey'" />
            <MetacontrolFigure v-else />
          </div>
        </div>
      </section>

      <section
        v-if="storyAfter.length"
        class="wrap story-wrap after"
      >
        <ScrollStory
          :key="`${chapter.slug}-b`"
          :steps="storyAfter"
        />
      </section>

      <!-- Press: one pull-quote from coverage of the paper, closing the chapter before "Next project". -->
      <section
        v-if="chapter.press"
        class="wrap press"
      >
        <a
          :href="chapter.press.href"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span class="meta">In the press · {{ chapter.press.outlet }} · {{ chapter.press.date }}</span>
          <blockquote>{{ chapter.press.quote }}</blockquote>
          <span class="source">From “{{ chapter.press.headline }},” {{ chapter.press.column }} ↗</span>
        </a>
      </section>

      <nav class="wrap next">
        <router-link :to="`/research/${next.slug}`">
          <span class="meta">Next project · {{ next.theme }}</span>
          <strong>{{ next.title }} →</strong>
        </router-link>
      </nav>
    </article>
  </Layout>
</template>

<style scoped>
.opener { display: grid; grid-template-columns: minmax(0, 6fr) minmax(0, 6fr); gap: calc(var(--gutter) * 2); align-items: center; padding-top: clamp(40px, 7vw, 88px); padding-bottom: clamp(40px, 6vw, 72px); }
h1 { margin: 12px 0 18px; font-family: var(--serif); font-size: var(--fs-claim); font-weight: 500; line-height: 1.04; letter-spacing: -.025em; }
.summary { max-width: 34em; color: var(--soft); font-size: 18px; }
.links .featured { border-color: transparent; background: var(--accent-wash); color: var(--accent); }
.links { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
.vis { aspect-ratio: 4 / 3; border-radius: 16px; background: var(--band); overflow: hidden; }
.story-wrap { padding-top: clamp(24px, 4vw, 48px); }
.question { max-width: 24em; font-size: clamp(24px, 2.6vw, 32px); }
.explore { padding: clamp(56px, 7vw, 96px) 0; background: var(--band); }
.explore .meta { margin: 0 0 16px; }
.story-wrap.after { padding-top: 0; }
.figure-host {
  --research-panel-bg: #fff;
  --research-panel-pad: clamp(16px, 2.5vw, 24px);
  --research-panel-title: 20px;
  --research-panel-note: 15px;
  --research-caption: 14px;
  --research-meta: 13.5px;
  --research-axis: 13px;
  --research-axis-title: 14px;
  --research-plot-label: 14px;
  --research-scatter-tick: 20px;
  --research-scatter-axis: 22px;
  --research-scatter-label: 20px;
}
.press { padding-top: clamp(48px, 6vw, 80px); }
.press a { display: block; max-width: 46em; padding-left: 20px; border-left: 3px solid var(--accent); color: var(--ink); text-decoration: none; }
.press blockquote { margin: 10px 0 12px; font-family: var(--serif); font-size: clamp(22px, 2.4vw, 30px); font-style: italic; line-height: 1.25; letter-spacing: -.015em; }
.press .source { color: var(--soft); font-size: var(--fs-ui); }
.press a:hover .source { color: var(--accent); }
.next { padding-top: clamp(48px, 6vw, 80px); padding-bottom: clamp(48px, 6vw, 80px); }
.next a { display: grid; gap: 6px; padding: 28px; border-radius: 16px; box-shadow: 0 0 0 1px var(--line); color: var(--ink); text-decoration: none; transition: box-shadow .2s; }
.next a:hover { box-shadow: 0 0 0 1px var(--ink); text-decoration: none; }
.next strong { font-family: var(--serif); font-size: clamp(22px, 2.4vw, 30px); font-weight: 500; line-height: 1.15; letter-spacing: -.015em; }
@media (max-width: 860px) { .opener { grid-template-columns: 1fr; } }
</style>
