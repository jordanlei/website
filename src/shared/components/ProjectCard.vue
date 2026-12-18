<script setup>
import ProjectLoop from './ProjectLoop.vue'

// One link per card: the whole card opens the project's chapter. The visual carries a
// view-transition name, so it grows into the chapter's opening visual.
defineProps({ chapter: { type: Object, required: true } })
const loopKind = { attention: 'attention', uncertainty: 'stochasticity', opponents: 'neural', metacontrol: 'metacontrol' }
</script>

<template>
  <router-link
    class="project-card reveal"
    :to="`/research/${chapter.slug}`"
  >
    <div
      class="vis"
      :style="{ viewTransitionName: `project-${chapter.slug}` }"
    >
      <ProjectLoop :kind="loopKind[chapter.slug]" />
    </div>
    <span class="meta">{{ chapter.theme }} · {{ chapter.meta }}</span>
    <strong>{{ chapter.claim }}</strong>
    <span class="go">Explore →</span>
  </router-link>
</template>

<style scoped>
.project-card { display: flex; flex-direction: column; color: var(--ink); text-decoration: none; }
.project-card:hover { text-decoration: none; }
.vis { aspect-ratio: 4 / 3; margin-bottom: 14px; overflow: hidden; border-radius: var(--radius); background: var(--band); transition: transform .35s var(--ease), box-shadow .35s var(--ease); }
.project-card:hover .vis { transform: translateY(-3px); box-shadow: 0 16px 30px -18px rgba(20, 24, 30, .35); }
.meta { margin-bottom: 6px; }
strong { font-size: 17px; font-weight: 650; line-height: 1.35; letter-spacing: -.01em; }
.go { margin-top: auto; padding-top: 10px; color: var(--accent); font-size: var(--fs-ui); font-weight: 600; }
.project-card:hover .go { text-decoration: underline; text-underline-offset: 3px; }
</style>
