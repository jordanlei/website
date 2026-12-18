<script setup>
import PlanningTree from '../../../shared/components/PlanningTree.vue'
</script>

<template>
  <section
    id="welcome"
    class="hero"
  >
    <div class="wrap hero-grid">
      <div class="copy">
        <a
          class="news"
          href="https://www.nature.com/articles/s41467-026-78023-9"
        >
          <b>New</b>
          <span>Planning in stochastic environments, in <i>Nature Communications</i></span>
          <span aria-hidden="true">→</span>
        </a>
        <h1>Jordan Lei</h1>
        <p class="say">
          I study how brains and machines think, plan, and act in a messy world.
        </p>
        <p class="who">
          Postdoctoral researcher, Wolpert and Stachenfeld Labs, Columbia University.
        </p>
        <div class="doors">
          <router-link
            class="btn btn-primary"
            to="/research"
          >
            Research
          </router-link>
          <router-link
            class="btn btn-quiet"
            to="/art"
          >
            Art
          </router-link>
        </div>
      </div>
      <div class="pic">
        <div class="figure">
          <PlanningTree class="tree" />
          <img
            src="/images/profile/portrait.webp"
            alt="Jordan Lei"
            width="800"
            height="711"
            fetchpriority="high"
          >
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero { overflow: hidden; }
.hero-grid { display: grid; grid-template-columns: minmax(0, 6fr) minmax(0, 6fr); gap: var(--gutter); align-items: center; min-height: min(720px, calc(100svh - var(--header-h))); }
.copy { padding: 48px 0; }
.news { display: inline-flex; align-items: center; gap: 10px; margin-bottom: 28px; padding: 6px 14px 6px 6px; border: 1px solid var(--line); border-radius: 999px; color: var(--ink); font-size: var(--fs-ui); text-decoration: none; transition: border-color .2s; }
.news:hover { border-color: var(--accent); text-decoration: none; }
.news b { padding: 3px 10px; border-radius: 999px; background: var(--accent-wash); color: var(--accent); font-size: var(--fs-meta); font-weight: 700; }
h1 { margin: 0 0 26px; font-family: var(--serif); font-size: var(--fs-name); font-weight: 500; line-height: .95; letter-spacing: -.035em; }
.say { max-width: 21em; margin: 0 0 14px; font-size: clamp(19px, 2vw, 23px); font-weight: 500; line-height: 1.42; letter-spacing: -.01em; }
.who { max-width: 34em; margin: 0 0 28px; color: var(--soft); font-size: 15px; }
.doors { display: flex; flex-wrap: wrap; gap: 10px; }
.pic { display: flex; align-items: flex-end; justify-content: flex-end; align-self: stretch; min-height: 560px; padding-top: 200px; }
.figure { position: relative; width: min(112%, 620px); margin-right: -48px; }
/* The tree sits behind the portrait with its root at the head (59% across, 16% down the cutout),
   so the search emerges from behind it. */
.tree { position: absolute; z-index: 0; bottom: 84%; left: calc(59% - 210px); width: 420px; height: 320px; transform: translateY(14%); }
.figure img { position: relative; z-index: 1; display: block; width: 100%; height: auto; filter: grayscale(1) contrast(1.02); }
@media (max-width: 760px) {
  .hero-grid { grid-template-columns: 1fr; min-height: 0; }
  .copy { padding: 36px 0 8px; }
  .news { margin-bottom: 22px; }
  .pic { min-height: 0; justify-content: center; padding-top: 170px; }
  .figure { width: min(92%, 360px); margin-right: 0; }
  .tree { left: calc(59% - 140px); width: 280px; height: 220px; }
}
</style>
