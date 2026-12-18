<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { artRows, mobileArtRows } from '../../content/art'
import FilmFeature from '../../shared/components/FilmFeature.vue'
import Gallery from '../../shared/components/Gallery.vue'
import Layout from '../../shared/components/Layout.vue'

const workCount = artRows.flat().length
// One gallery at a time (a phone gets one work per row), so a /art#<work> link opens a single viewer.
const narrow = ref(false)
let mq
const sync = () => { narrow.value = mq.matches }
onMounted(() => { mq = window.matchMedia('(max-width: 760px)'); sync(); mq.addEventListener('change', sync) })
onUnmounted(() => mq?.removeEventListener('change', sync))
// /art is a gallery with the lights down: its own header, its own dark ground.
const rail = [
  { to: '/art', label: 'Paintings', match: (r) => r.path === '/art' && r.hash !== '#film' },
  { to: '/art#film', label: 'Film', match: (r) => r.hash === '#film' },
]
</script>

<template>
  <Layout
    chapter="Art"
    :rail="rail"
    dark
  >
    <div class="art">
      <header class="wrap intro">
        <h1>Studio</h1>
        <p>
          Oil, acrylic, pen and digital, 2022 to 2024. Mostly painted from life in New York and on the road,
          plus a few neurons. {{ workCount }} works and one short film.
        </p>
      </header>
      <section
        id="works"
        class="wrap"
        aria-label="Drawing and painting"
      >
        <Gallery :images="narrow ? mobileArtRows : artRows" />
      </section>
      <section
        id="film"
        class="wrap film"
        aria-labelledby="film-heading"
      >
        <h2 id="film-heading">
          Film
        </h2>
        <FilmFeature />
      </section>
    </div>
  </Layout>
</template>

<style scoped>
.art { color: var(--night-ink); }
.intro { padding-top: clamp(48px, 7vw, 96px); padding-bottom: 40px; }
h1 { margin: 0 0 14px; color: #fff; font-family: var(--serif); font-size: clamp(44px, 6vw, 72px); font-weight: 500; line-height: 1; letter-spacing: -.03em; }
.intro p { max-width: 36em; color: var(--night-soft); font-size: 18px; }
.film { padding-top: 40px; padding-bottom: clamp(56px, 8vw, 104px); scroll-margin-top: 80px; }
.film h2 { margin-bottom: 20px; color: #fff; }
</style>
