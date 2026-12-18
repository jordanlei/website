<script setup>
import Layout from '../../shared/components/Layout.vue'
import ProjectCard from '../../shared/components/ProjectCard.vue'
import { researchAtlas } from '../../content/researchAtlas'
import { researchRail } from './researchRail'

const materials = [
  { label: 'Attention, in Nature Communications', href: 'https://www.nature.com/articles/s41467-026-72146-9' },
  { label: 'Planning in stochastic environments, in Nature Communications', href: 'https://www.nature.com/articles/s41467-026-78023-9' },
  { label: 'Four-in-a-Row neural poster', href: '/files/NeuralPoster.pdf' },
  { label: 'PhD thesis', href: '/files/JordanLei_Thesis.pdf' },
  { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=GRnnNBYAAAAJ&hl=en' },
]
</script>

<template>
  <Layout
    chapter="Research"
    :rail="researchRail"
  >
    <header class="wrap intro">
      <h1>{{ researchAtlas.title }}</h1>
      <p class="frame">
        {{ researchAtlas.question }}
      </p>
    </header>
    <section class="wrap cards">
      <ProjectCard
        v-for="chapter in researchAtlas.chapters"
        :key="chapter.slug"
        :chapter="chapter"
      />
    </section>
    <section class="materials">
      <div class="wrap">
        <h2>Papers and materials</h2>
        <ul>
          <li
            v-for="m in materials"
            :key="m.href"
          >
            <a
              :href="m.href"
              target="_blank"
              rel="noopener noreferrer"
            >{{ m.label }} ↗</a>
          </li>
        </ul>
      </div>
    </section>
  </Layout>
</template>

<style scoped>
.intro { padding-top: clamp(48px, 8vw, 104px); padding-bottom: 48px; }
h1 { max-width: 18em; margin: 12px 0 20px; font-family: var(--serif); font-size: var(--fs-claim); font-weight: 500; line-height: 1.06; letter-spacing: -.025em; }
.frame { max-width: 40em; color: var(--soft); font-size: 18px; }
.cards { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 48px var(--gutter); align-items: start; padding-bottom: clamp(56px, 8vw, 104px); }
.materials { padding: clamp(48px, 6vw, 80px) 0; border-top: 1px solid var(--line); }
.materials h2 { margin-bottom: 20px; }
ul { margin: 0; padding: 0; list-style: none; border-top: 1px solid var(--line); }
li { border-bottom: 1px solid var(--line); }
li a { display: block; padding: 14px 0; color: var(--ink); font-weight: 600; }
li a:hover { color: var(--accent); }
@media (max-width: 960px) { .cards { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 560px) { .cards { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 28px 14px; } }
</style>
