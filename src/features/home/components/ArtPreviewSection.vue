<script setup>
import { artRows, artSlug, artSrcset } from '../../../content/art'
import { featuredFilm as film } from '../../../content/film'

// Four works, each opening straight to itself on /art, and the film.
const picks = [artRows[1][0], artRows[0][1], artRows[2][0], artRows[6][1]]
const workCount = artRows.flat().length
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
          Visit the studio: {{ workCount }} works and a film →
        </router-link>
      </div>
      <p class="section-sub">
        I paint from life in oil, acrylic and pen, mostly around New York and on the road, plus a few neurons.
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
      <router-link
        class="film reveal"
        to="/art#film"
      >
        <img
          :src="film.still"
          :alt="film.stillAlt"
          loading="lazy"
        >
        <span class="film-copy">
          <span class="meta">Short film · {{ film.year }}</span>
          <strong>{{ film.title }}</strong>
          <span>{{ film.logline }}</span>
        </span>
      </router-link>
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
.film { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: var(--gutter); align-items: center; padding: 20px; border-radius: 16px; background: var(--night); color: var(--night-ink); text-decoration: none; }
.film:hover { text-decoration: none; }
.film img { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 8px; }
.film-copy { display: grid; gap: 6px; }
.film-copy .meta { color: var(--night-faint); }
.film-copy strong { color: #fff; font-family: var(--serif); font-size: clamp(28px, 3vw, 40px); font-weight: 500; line-height: 1.05; letter-spacing: -.02em; }
.film-copy span:last-child { color: var(--night-soft); }
@media (max-width: 860px) { .works { grid-template-columns: repeat(2, minmax(0, 1fr)); } .film { grid-template-columns: 1fr; } }
</style>
