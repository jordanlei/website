<script setup>
// One résumé list (Experience or Education): one line per entry, the detail a click away.
// The most recent entry starts open. The heading sits in its own column so the list has room.
defineProps({
  id: { type: String, required: true },
  title: { type: String, required: true },
  items: { type: Array, required: true },
  cv: { type: Boolean, default: false },
})
</script>

<template>
  <section
    :id="id"
    class="section"
  >
    <div class="wrap split">
      <div class="side">
        <h2>{{ title }}</h2>
        <a
          v-if="cv"
          class="arrow-link"
          href="/files/cv.pdf"
          target="_blank"
          rel="noopener noreferrer"
        >Full CV ↗</a>
      </div>
      <div class="group">
        <ul class="roles">
          <li
            v-for="(item, i) in items"
            :key="item.title + item.period"
          >
            <details :open="i === 0">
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
                  v-for="(detail, j) in item.details"
                  :key="j"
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
  </section>
</template>

<style scoped>
.split { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 8fr); gap: var(--gutter); align-items: start; }
.side { display: grid; justify-items: start; gap: 14px; position: sticky; top: calc(var(--header-h) + 24px); }
.side h2 { margin: 0; }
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
@media (max-width: 860px) { .split { grid-template-columns: 1fr; gap: 20px; } .side { position: static; } }
@media (max-width: 520px) { summary { grid-template-columns: 28px minmax(0, 1fr); } summary img { width: 28px; height: 28px; } .when { grid-column: 2; text-align: left; } .more { padding-left: 42px; } }
</style>
