<script setup>
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { navigationItems } from '../../content/navigation'

// Two states. On home: the name and the nav, with Research and Art marked as places to go.
// Inside a chapter (Research, Art): a way home, where you are, and the chapter's own rail.
const props = defineProps({
  chapter: { type: String, default: '' },
  rail: { type: Array, default: () => [] },
  dark: Boolean,
})

const route = useRoute()
const isActive = (item) => (item.match ? item.match(route) : item.to === route.path)
const hasRail = computed(() => props.rail.length > 0)

// On a narrow screen the rail scrolls; keep the current item in view.
const railEl = ref(null)
const showCurrent = async () => {
  await nextTick()
  const on = railEl.value?.querySelector('.on')
  if (on) railEl.value.scrollTo({ left: on.offsetLeft - (railEl.value.clientWidth - on.offsetWidth) / 2, behavior: 'smooth' })
}
onMounted(showCurrent)
watch(() => route.fullPath, showCurrent)

// Phones tint the status bar from theme-color: match the page, light or dark.
const setThemeColor = () => {
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', props.dark ? '#111315' : '#fafaf9')
  // The root background shows in the status bar and overscroll areas: keep it dark on dark pages.
  document.documentElement.classList.toggle('night', props.dark)
}
onMounted(setThemeColor)
watch(() => props.dark, setThemeColor)
</script>

<template>
  <header :class="['site-header', { dark, chapter: !!chapter }]">
    <div
      class="notch"
      aria-hidden="true"
    />
    <div class="wrap bar">
      <template v-if="!chapter">
        <router-link
          class="name"
          to="/"
        >
          Jordan Lei
        </router-link>
        <nav
          class="nav"
          aria-label="Site"
        >
          <component
            :is="item.external ? 'a' : 'router-link'"
            v-for="item in navigationItems"
            :key="item.to"
            v-bind="item.external ? { href: item.to } : { to: item.to }"
            :class="{ dest: item.destination }"
          >
            {{ item.label }}<span
              v-if="item.destination"
              aria-hidden="true"
              class="go"
            >↗</span>
          </component>
        </nav>
      </template>
      <template v-else>
        <router-link
          class="home"
          to="/"
          aria-label="Back to Jordan Lei, home"
        >
          <span aria-hidden="true">←</span> Jordan Lei
        </router-link>
        <span class="here">{{ chapter }}</span>
        <kbd
          class="esc"
          title="Press Escape to go home"
        >esc</kbd>
        <nav
          v-if="hasRail"
          ref="railEl"
          class="rail"
          :aria-label="`${chapter} sections`"
        >
          <router-link
            v-for="item in rail"
            :key="item.to"
            :to="item.to"
            :class="{ on: isActive(item) }"
            :aria-current="isActive(item) ? 'page' : null"
          >
            {{ item.label }}
          </router-link>
        </nav>
      </template>
    </div>
  </header>
</template>

<style scoped>
.site-header { position: sticky; top: 0; z-index: 100; background: color-mix(in srgb, var(--bg) 88%, transparent); border-bottom: 1px solid var(--line); backdrop-filter: saturate(1.4) blur(14px); -webkit-backdrop-filter: saturate(1.4) blur(14px); padding-top: env(safe-area-inset-top); view-transition-name: site-header; }
.notch { display: none; }
.bar { display: flex; align-items: center; gap: 20px; height: var(--header-h); }
.name { margin-right: auto; color: var(--ink); font-family: var(--serif); font-size: 21px; font-weight: 500; letter-spacing: -.015em; text-decoration: none; white-space: nowrap; }
.nav { display: flex; align-items: center; gap: 4px; }
.nav a { padding: 8px 10px; border-radius: 8px; color: var(--soft); font-size: var(--fs-ui); font-weight: 550; text-decoration: none; white-space: nowrap; transition: background .2s, color .2s; }
.nav a:hover { color: var(--ink); background: var(--band); }
.nav a.dest { color: var(--ink); }
.nav .go { margin-left: 3px; color: var(--faint); font-weight: 500; }

.home { display: inline-flex; align-items: center; gap: 8px; margin-left: -10px; padding: 8px 12px 8px 10px; border-radius: 10px; color: var(--ink); font-size: var(--fs-ui); font-weight: 600; text-decoration: none; white-space: nowrap; }
.home:hover { background: var(--band); text-decoration: none; }
.here { font-size: 15px; font-weight: 700; white-space: nowrap; }
.esc { padding: 1px 6px; border: 1px solid var(--line); border-radius: 5px; color: var(--faint); font-family: var(--mono); font-size: 12px; }
.rail { position: relative; display: flex; gap: 2px; margin-left: auto; padding: 3px; overflow-x: auto; border-radius: 10px; background: var(--band); scrollbar-width: none; }
.rail::-webkit-scrollbar { display: none; }
.rail a { flex: none; padding: 7px 12px; border-radius: 8px; color: var(--soft); font-size: 13.5px; font-weight: 600; text-decoration: none; white-space: nowrap; transition: background .2s, color .2s; }
.rail a:hover { color: var(--ink); }
.rail a.on { color: var(--ink); background: var(--bg); box-shadow: 0 1px 3px rgba(0, 0, 0, .08); }

.dark { background: color-mix(in srgb, var(--night) 90%, transparent); border-color: var(--night-line); }
.dark .home, .dark .here { color: var(--night-ink); }
.dark .home:hover { background: var(--night-2); }
.dark .esc { border-color: #33383e; color: var(--night-faint); }
.dark .rail { background: var(--night-2); }
.dark .rail a { color: var(--night-soft); }
.dark .rail a.on { color: #fff; background: #2a2e33; box-shadow: none; }

/* Between a phone and a laptop, only the places to go fit beside the name. */
@media (max-width: 900px) { .nav a:not(.dest) { display: none; } }
@media (max-width: 760px) {
  /* On a phone the bar is solid, so the page never shows through it while scrolling. */
  .site-header { background: var(--bg); backdrop-filter: none; -webkit-backdrop-filter: none; }
  .site-header.dark { background: var(--night); }
  /* The page runs under the phone's status bar (viewport-fit=cover); this strip keeps that area solid.
     iOS 26 Safari reports a zero inset in a tab and instead tints the status bar from an opaque
     fixed bar touching the top edge; WebKit ignores bars 10px tall or less, so keep it above that.
     It sits over the header's own (same-colored) top padding, so it never shows. */
  .notch { display: block; position: fixed; top: 0; right: 0; left: 0; z-index: 101; height: max(env(safe-area-inset-top), 12px); background: var(--bg); pointer-events: none; }
  .dark .notch { background: var(--night); }
  /* Four places to go beside the name: the arrows give way so they all fit. */
  .nav { gap: 0; margin-right: -7px; }
  .nav a { padding: 12px 7px; }
  .nav .go { display: none; }
  .esc { display: none; }
  .chapter .here { display: none; }
  .bar { position: relative; z-index: 102; gap: 8px; }
}
@media (max-width: 380px) {
  .bar { gap: 4px; }
  .name { font-size: 18px; }
  .nav { margin-right: -4px; }
  .nav a { padding: 12px 4px; font-size: 13px; }
}
@media (hover: none) { .esc { display: none; } }
</style>
