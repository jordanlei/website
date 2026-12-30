<script setup>
import { artSrcset } from '../../content/art'
import { shop } from '../../content/shop'

const groups = [
  { title: 'Prints', ...shop.prints, link: 'Buy on INPRNT' },
  { title: 'Originals', note: 'Oil on canvas board, 9 × 12 in', ...shop.originals, link: 'Buy on Saatchi Art', soon: 'Saatchi Art link coming soon' },
]
</script>

<template>
  <div
    v-for="group in groups"
    :key="group.title"
    class="group"
  >
    <div class="head">
      <h3>{{ group.title }}</h3>
      <span
        v-if="group.note"
        class="meta note"
      >{{ group.note }}</span>
      <a
        v-if="group.href"
        class="out"
        :href="group.href"
        target="_blank"
        rel="noopener noreferrer"
      >{{ group.link }} ↗</a>
      <span
        v-else
        class="meta soon"
      >{{ group.soon }}</span>
    </div>
    <div class="row">
      <component
        :is="group.href ? 'a' : 'div'"
        v-for="item in group.items"
        :key="item.caption"
        class="work"
        :style="{ '--r': item.ratio.toFixed(4) }"
        v-bind="group.href ? { href: group.href, target: '_blank', rel: 'noopener noreferrer' } : {}"
      >
        <span class="frame">
          <img
            :src="item.file"
            :srcset="artSrcset(item.file)"
            sizes="(max-width: 760px) 60vw, 50vw"
            :alt="item.caption"
            loading="lazy"
          >
        </span>
        <span class="t">{{ item.caption }}</span>
        <span class="meta">{{ item.detail }}</span>
      </component>
    </div>
  </div>
  <a
    class="out"
    :href="shop.instagram"
    target="_blank"
    rel="noopener noreferrer"
  >@drawinglei on Instagram ↗</a>
</template>

<style scoped>
.group { margin-bottom: 48px; }
.head { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 14px; margin-bottom: 16px; }
h3 { color: var(--night-ink); }
.meta { color: var(--night-soft); }
.out { display: inline-flex; align-items: center; min-height: 44px; color: #c8c5f6; font-size: var(--fs-ui); font-weight: 600; }
.head .out, .soon { margin-left: auto; }
/* The same rows as the gallery above: every picture in a row shares one height. */
.row { display: flex; gap: var(--gutter); }
.work { display: block; flex: var(--r) 1 0; min-width: 0; text-decoration: none; }
.frame { display: block; aspect-ratio: var(--r); overflow: hidden; border-radius: 4px; background: var(--night-2); }
.frame img { width: 100%; height: 100%; object-fit: cover; transition: transform .5s var(--ease); }
a.work:hover img { transform: scale(1.015); }
.t { display: block; margin-top: 12px; color: var(--night-ink); font-size: var(--fs-ui); font-weight: 600; }
.work .meta { display: block; }
@media (max-width: 760px) {
  .soon { width: 100%; margin-left: 0; }
  .row { gap: 10px; }
  .t { margin-top: 8px; font-size: 13px; line-height: 1.3; }
  .work .meta { font-size: 12px; line-height: 1.3; }
}
</style>
