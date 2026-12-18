<script setup>
import { onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import SiteHeader from './SiteHeader.vue'

// Home uses the plain header. Research and Art are chapters: a header that says where you are,
// a way home that is always visible, and Escape to leave.
const props = defineProps({
  chapter: { type: String, default: '' },
  rail: { type: Array, default: () => [] },
  dark: Boolean,
})

const router = useRouter()
const onKey = (event) => {
  if (!props.chapter || event.key !== 'Escape' || event.defaultPrevented) return
  if (document.documentElement.classList.contains('sheet-open')) return
  if (event.target.closest?.('input, textarea, select, [contenteditable]')) return
  router.push('/')
}
onMounted(() => window.addEventListener('keydown', onKey))
onUnmounted(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <div :class="['page', { dark }]">
    <SiteHeader
      :chapter="chapter"
      :rail="rail"
      :dark="dark"
    />
    <main>
      <slot />
    </main>
    <footer class="foot">
      <div class="wrap foot-row">
        <router-link
          v-if="chapter"
          to="/"
          class="arrow-link"
        >
          ← Back to Jordan Lei
        </router-link>
        <span v-else>Jordan Lei</span>
        <span class="meta">jordanlei.work@gmail.com</span>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.page { min-height: 100vh; display: flex; flex-direction: column; background: var(--bg); }
main { flex: 1; }
.foot { padding: 32px 0 calc(40px + env(safe-area-inset-bottom)); border-top: 1px solid var(--line); color: var(--soft); font-size: var(--fs-ui); }
.foot-row { display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
.dark { background: var(--night); color: var(--night-ink); }
.dark .foot { border-color: var(--night-line); color: var(--night-soft); }
.dark .arrow-link { color: #c8c5f6; }
</style>
