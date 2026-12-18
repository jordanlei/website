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
          Hi, I'm Jordan. I'm a postdoctoral researcher in the <b>Wolpert and Stachenfeld Labs</b> at the
          <b>Zuckerman Institute at Columbia University</b>. I study <b>how the brain makes sense of a complex world</b>,
          with a special focus on <b>attention, planning, and action</b>.
        </p>
        <p>
          I'm passionate about <b>bridging biological and artificial intelligence</b>. Some questions I'm thinking about:
          how do people respond to uncertainty when planning? Do people think differently than machines when playing
          chess, and why? How might an agent learn what actions are available in a given situation? Answers to these
          questions will help us better understand ourselves and build more human-like intelligent systems.
        </p>
        <p>
          Outside work, you'll catch me sketching in the city (probably at the Met), running on the West Side Highway,
          making music with my keyboard or guitar, or snuggling up with a good book.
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
          sizes="(max-width: 760px) 90vw, 420px"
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
.plate { display: block; color: var(--ink); text-decoration: none; }
.plate img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border-radius: 4px; transition: transform .4s var(--ease); }
.plate:hover img { transform: scale(1.01); }
.plate .cap { display: block; margin-top: 12px; font-size: var(--fs-ui); font-weight: 600; }
.plate:hover { text-decoration: none; }
@media (max-width: 820px) { .about { grid-template-columns: 1fr; } .plate { max-width: 360px; } }
</style>
