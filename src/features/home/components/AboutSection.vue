<script setup>
import { artSlug, artSrcset, featuredArt } from '../../../content/art'
</script>

<template>
  <section
    id="about"
    class="section"
  >
    <div class="wrap about">
      <div class="copy reveal">
        <h2>About</h2>
        <p>
          Hi, I'm Jordan! I study <b>how the brain makes sense of a complex world</b>, especially
          <b>attention, planning, and action</b>, and how to bridge biological and artificial intelligence.
        </p>
        <p>
          Lately I've been asking how people plan when they can't be sure what will happen, whether people play
          chess differently from machines, and how an agent learns which actions are open to it.
        </p>
        <p>
          Outside of work, you'll find me sketching at the Met, running along the West Side Highway, playing keyboard
          or guitar, or curled up with a good book.
        </p>
        <a
          class="btn btn-quiet"
          href="/files/cv.pdf"
          target="_blank"
          rel="noopener noreferrer"
        >View CV ↗</a>
      </div>
      <router-link
        class="plate reveal"
        :to="`/art#${artSlug(featuredArt)}`"
      >
        <img
          :src="featuredArt.displayFile || featuredArt.file"
          :srcset="artSrcset(featuredArt.displayFile || featuredArt.file)"
          sizes="320px"
          :alt="featuredArt.caption"
          loading="lazy"
        >
        <span class="cap">{{ featuredArt.caption }}</span>
        <span class="meta">{{ featuredArt.subcaption }}</span>
      </router-link>
    </div>
  </section>
</template>

<style scoped>
.about { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: calc(var(--gutter) * 2); align-items: start; }
h2 { margin-bottom: 20px; }
.copy { max-width: var(--prose); }
.copy p { color: var(--ink-2); }
.copy b { color: var(--ink); }
.copy .btn { margin-top: 8px; }
.plate { display: block; justify-self: end; width: 100%; max-width: 320px; color: var(--ink); text-decoration: none; }
.plate img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border-radius: 4px; transition: transform .4s var(--ease); }
.plate:hover img { transform: scale(1.01); }
.plate .cap { display: block; margin-top: 12px; font-size: var(--fs-ui); font-weight: 600; }
.plate:hover { text-decoration: none; }
/* The painting balances the text in two columns; stacked on a phone it has nothing to balance, so it goes. */
@media (max-width: 820px) { .about { grid-template-columns: 1fr; } .plate { display: none; } }
</style>
