<script setup>
import { socialLinks } from '../../../content/profile'
</script>

<template>
  <section
    id="contact"
    class="section"
  >
    <div class="wrap contact">
      <div>
        <h2>Say hello</h2>
        <p class="lead">
          Have a question, a paper, or a good exhibition to recommend?
        </p>
        <a
          class="mail"
          href="mailto:jordanlei.work@gmail.com"
        >jordanlei.work@gmail.com</a>
      </div>
      <ul class="links">
        <li
          v-for="link in socialLinks"
          :key="link.href"
        >
          <a
            :href="link.href"
            target="_blank"
            rel="noopener noreferrer"
          >{{ link.label }} ↗</a>
        </li>
        <li>
          <a
            href="https://scholar.google.com/citations?user=GRnnNBYAAAAJ&hl=en"
            target="_blank"
            rel="noopener noreferrer"
          >Google Scholar ↗</a>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.contact { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: calc(var(--gutter) * 2); align-items: end; }
h2 { margin-bottom: 12px; }
.lead { color: var(--soft); }
.mail { font-family: var(--serif); font-size: clamp(26px, 3.4vw, 40px); letter-spacing: -.02em; color: var(--ink); text-decoration: underline; text-decoration-color: var(--line-2); text-underline-offset: 6px; text-decoration-thickness: 1px; overflow-wrap: anywhere; }
.mail:hover { text-decoration-color: var(--accent); color: var(--accent); }
.links { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; list-style: none; }
.links a { display: inline-flex; align-items: center; min-height: 44px; padding: 10px 16px; border: 1px solid var(--line-2); border-radius: 10px; color: var(--ink); font-size: var(--fs-ui); font-weight: 600; text-decoration: none; }
.links a:hover { border-color: var(--ink); }
@media (max-width: 820px) { .contact { grid-template-columns: 1fr; } }
</style>
