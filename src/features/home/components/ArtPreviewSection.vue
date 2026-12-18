<script setup>
import { artRows, artSlug, artSrcset } from '../../../content/art'
import FilmFeature from '../../../shared/components/FilmFeature.vue'

// Four works, each opening straight to itself on /art, and the film.
const picks = [artRows[1][0], artRows[0][1], artRows[2][0], artRows[6][1]]
</script>

<template>
  <section
    id="art-preview"
    class="section"
  >
    <div class="wrap">
      <div class="section-head">
        <h2>Art</h2>
        <router-link
          class="arrow-link"
          to="/art"
        >
          All art →
        </router-link>
      </div>
      <p class="section-sub">
        Selected work, 2022 to 2024: oil, acrylic, digital, pen and film.
      </p>
      <div class="works">
        <router-link
          v-for="work in picks"
          :key="work.file"
          class="work reveal"
          :to="`/art#${artSlug(work)}`"
        >
          <img
            :src="work.displayFile || work.file"
            :srcset="artSrcset(work.displayFile || work.file)"
            sizes="(max-width: 760px) 45vw, 280px"
            :alt="work.caption"
            loading="lazy"
          >
          <span class="t">{{ work.caption }}</span>
          <span class="meta">{{ work.subcaption }}</span>
        </router-link>
      </div>
      <div class="film-wrap reveal">
        <FilmFeature title-tag="h3" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.works { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: var(--gutter); margin-bottom: 40px; }
.work { display: block; color: var(--ink); text-decoration: none; }
.work:hover { text-decoration: none; }
.work img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border-radius: 4px; transition: transform .4s var(--ease); }
.work:hover img { transform: translateY(-3px); }
.t { display: block; margin-top: 12px; font-size: var(--fs-ui); font-weight: 600; }
@media (max-width: 860px) { .works { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
</style>
