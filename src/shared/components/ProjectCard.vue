<script setup>
import ProjectLoop from './ProjectLoop.vue'

// The card's visual and title open the project's chapter; the paper, spotlight or poster links sit
// below as their own links, so they can be reached straight from the front page. The visual carries
// a view-transition name, so it grows into the chapter's opening visual.
defineProps({ chapter: { type: Object, required: true } })
// Published work is highlighted: the paper by its journal, and the TiCS spotlight.
const short = (label) => (label === 'Nature Communications' ? 'Nat. Comm. paper' : label)
const featured = (label) => /Nature|TiCS/.test(label)
const links = (c) => [...(c.resources || []), ...(c.badges || [])].filter((x) => x.href)
const loopKind = { attention: 'attention', uncertainty: 'stochasticity', opponents: 'neural', metacontrol: 'metacontrol' }
</script>

<template>
  <article class="project-card reveal">
    <router-link
      class="main"
      :to="`/research/${chapter.slug}`"
    >
      <div
        class="vis"
        :style="{ viewTransitionName: `project-${chapter.slug}` }"
      >
        <ProjectLoop :kind="loopKind[chapter.slug]" />
      </div>
      <span class="meta">{{ chapter.theme }} · {{ chapter.cardMeta }}</span>
      <strong>{{ chapter.title }}</strong>
    </router-link>
    <div class="links">
      <a
        v-for="r in links(chapter)"
        :key="r.href"
        :class="{ featured: featured(r.label) }"
        :href="r.href"
        target="_blank"
        rel="noopener noreferrer"
      >{{ short(r.label) }} ↗</a>
    </div>
    <router-link
      class="go"
      :to="`/research/${chapter.slug}`"
    >
      Explore →
    </router-link>
  </article>
</template>

<style scoped>
/* Every card flows the same way with the same gaps: picture, label, title, links, Explore.
   Nothing is pushed to the bottom, so a short card simply ends sooner instead of leaving a hole. */
.project-card { display: flex; flex-direction: column; }
.main { display: flex; flex-direction: column; color: var(--ink); text-decoration: none; }
.main:hover { text-decoration: none; }
.vis { aspect-ratio: 4 / 3; margin-bottom: 16px; overflow: hidden; border-radius: var(--radius); background: var(--band); transition: transform .35s var(--ease), box-shadow .35s var(--ease); }
.main:hover .vis { transform: translateY(-3px); box-shadow: 0 16px 30px -18px rgba(20, 24, 30, .35); }
.meta { margin-bottom: 6px; }
strong { font-size: 17px; font-weight: 650; line-height: 1.35; letter-spacing: -.01em; }
.links { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 12px; }
.links:empty { display: none; }
.links a { padding: 4px 9px; border: 1px solid var(--line); border-radius: 999px; color: var(--ink); font-size: 12.5px; font-weight: 600; white-space: nowrap; text-decoration: none; transition: border-color .2s, color .2s; }
.links a:hover { border-color: var(--accent); color: var(--accent); }
.links a.featured { border-color: transparent; background: var(--accent-wash); color: var(--accent); }
.links a.featured:hover { border-color: var(--accent); }
.go { align-self: flex-start; margin-top: 12px; color: var(--accent); font-size: var(--fs-ui); font-weight: 600; text-decoration: none; }
.go:hover { text-decoration: underline; text-underline-offset: 3px; }
/* Two cards across on a phone: everything a step smaller. */
@media (max-width: 560px) {
  .vis { margin-bottom: 10px; border-radius: 10px; }
  .meta { margin-bottom: 4px; font-size: 12px; }
  strong { font-size: 14.5px; line-height: 1.3; }
  .links { gap: 5px; margin-top: 9px; }
  .links a { padding: 3px 7px; font-size: 11.5px; }
  .go { margin-top: 9px; font-size: 13px; }
}
</style>
