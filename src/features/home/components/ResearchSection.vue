<script setup>
import { researchAtlas } from '../../../content/researchAtlas'
import ProjectCard from '../../../shared/components/ProjectCard.vue'
</script>

<template>
  <section
    id="research"
    class="section"
  >
    <div class="wrap">
      <div class="section-head">
        <h2>Research</h2>
        <router-link
          class="arrow-link"
          to="/research"
        >
          All research →
        </router-link>
      </div>
      <p class="section-sub">
        Four projects, one thread: minds are selective about what they attend to and how much they think ahead.
      </p>
      <div class="cards">
        <ProjectCard
          v-for="chapter in researchAtlas.chapters"
          :key="chapter.slug"
          :chapter="chapter"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.section { border-top: 1px solid var(--line); }
.cards { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: var(--gutter); }
@media (max-width: 960px) { .cards { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 560px) { .cards { grid-template-columns: 1fr; gap: 36px; } }
</style>
