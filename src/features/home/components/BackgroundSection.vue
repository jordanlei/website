<script setup>
import { education } from '../../../content/education'
import { experience } from '../../../content/experience'

// The résumé, compressed: one line per role, the detail a click away, the full CV one link away.
const groups = [
  { label: 'Work', items: experience },
  { label: 'Education', items: education },
]
</script>

<template>
  <section
    id="background"
    class="section"
  >
    <div class="wrap">
      <div class="section-head">
        <h2>Background</h2>
        <a
          class="arrow-link"
          href="/files/cv.pdf"
          target="_blank"
          rel="noopener noreferrer"
        >Full CV ↗</a>
      </div>
      <div class="groups">
        <div
          v-for="group in groups"
          :key="group.label"
          class="group"
        >
          <h3>{{ group.label }}</h3>
          <ul class="roles">
            <li
              v-for="item in group.items"
              :key="item.title + item.period"
            >
              <details>
                <summary>
                  <img
                    :src="item.image"
                    :alt="item.alt"
                    width="32"
                    height="32"
                    loading="lazy"
                  >
                  <span class="what">
                    <b>{{ item.title }}</b>
                    <span>{{ item.organization }}</span>
                  </span>
                  <span class="meta when">{{ item.period }}</span>
                </summary>
                <div class="more">
                  <p
                    v-for="(detail, i) in item.details"
                    :key="i"
                  >
                    <a
                      v-if="typeof detail === 'object'"
                      :href="detail.href"
                    >{{ detail.text }}</a>
                    <template v-else>
                      {{ detail }}
                    </template>
                  </p>
                </div>
              </details>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section-head { margin-bottom: 28px; }
.groups { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: calc(var(--gutter) * 2); }
.group h3 { margin-bottom: 12px; color: var(--soft); font-size: var(--fs-ui); font-weight: 600; letter-spacing: 0; }
.roles { margin: 0; padding: 0; list-style: none; border-top: 1px solid var(--line); }
.roles li { border-bottom: 1px solid var(--line); }
summary { display: grid; grid-template-columns: 32px minmax(0, 1fr) auto; gap: 14px; align-items: center; padding: 14px 0; cursor: pointer; list-style: none; }
summary::-webkit-details-marker { display: none; }
summary img { width: 32px; height: 32px; object-fit: contain; border-radius: 8px; background: #fff; box-shadow: 0 0 0 1px var(--line); }
.what { display: grid; }
.what b { font-size: 15.5px; font-weight: 650; line-height: 1.35; }
.what span { color: var(--soft); font-size: 14.5px; line-height: 1.4; }
.when { text-align: right; white-space: nowrap; }
summary:hover b { color: var(--accent); }
details[open] summary b { color: var(--accent); }
.more { padding: 0 0 16px 46px; }
.more p { max-width: 60ch; margin: 0 0 8px; color: var(--soft); font-size: 15px; line-height: 1.55; }
@media (max-width: 860px) { .groups { grid-template-columns: 1fr; gap: 40px; } }
@media (max-width: 520px) { summary { grid-template-columns: 28px minmax(0, 1fr); } summary img { width: 28px; height: 28px; } .when { grid-column: 2; text-align: left; } .more { padding-left: 42px; } }
</style>
