<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { artSlug, artSrcset } from '../../content/art'

// Rows fill the full width at each work's true proportions (flex-grow = aspect ratio, so every image
// in a row shares one height). Captions sit under the images. Each work has its own address,
// /art#<slug>, which opens it in the viewer.
const props = defineProps({ images: { type: Array, required: true } })

const route = useRoute()
const allImages = computed(() => props.images.flat())
const viewerIndex = ref(null)
const track = ref(null)

const setHash = (hash) => history.replaceState(history.state, '', `${location.pathname}${hash}`)

const openAt = async (index) => {
  if (index < 0) return
  viewerIndex.value = index
  await nextTick()
  track.value.scrollLeft = index * track.value.clientWidth
  track.value.focus()
}
const openViewer = (item) => {
  openAt(allImages.value.findIndex((i) => i.file === item.file))
  setHash(`#${artSlug(item)}`)
}
const closeViewer = () => {
  viewerIndex.value = null
  setHash('')
}
const onTrackScroll = () => {
  const i = Math.round(track.value.scrollLeft / track.value.clientWidth)
  if (i !== viewerIndex.value && allImages.value[i]) { viewerIndex.value = i; setHash(`#${artSlug(allImages.value[i])}`) }
}
const step = (delta) => {
  const next = Math.min(allImages.value.length - 1, Math.max(0, viewerIndex.value + delta))
  track.value.scrollTo({ left: next * track.value.clientWidth, behavior: 'smooth' })
}
// While the viewer is open it owns the keys: Escape closes it (and doesn't also leave the page).
const onKey = (event) => {
  if (viewerIndex.value === null) return
  if (event.key === 'Escape') { event.preventDefault(); closeViewer() }
  if (event.key === 'ArrowRight') { event.preventDefault(); step(1) }
  if (event.key === 'ArrowLeft') { event.preventDefault(); step(-1) }
}

const openFromHash = () => {
  const slug = route.hash.slice(1)
  if (!slug) return
  openAt(allImages.value.findIndex((i) => artSlug(i) === slug))
}
onMounted(() => { openFromHash(); window.addEventListener('keydown', onKey) })
watch(() => route.hash, openFromHash)
watch(viewerIndex, (index) => document.documentElement.classList.toggle('sheet-open', index !== null))
onUnmounted(() => { document.documentElement.classList.remove('sheet-open'); window.removeEventListener('keydown', onKey) })
</script>

<template>
  <div class="gallery">
    <div
      v-for="(row, rowIndex) in images"
      :key="rowIndex"
      class="row"
    >
      <figure
        v-for="item in row"
        :id="artSlug(item)"
        :key="item.file"
        class="work"
        :style="{ '--r': (item.width / item.height).toFixed(4) }"
      >
        <button
          type="button"
          class="frame"
          :aria-label="`View ${item.caption}`"
          @click="openViewer(item)"
        >
          <img
            :src="item.file"
            :srcset="artSrcset(item.file)"
            sizes="(max-width: 760px) 92vw, 50vw"
            :alt="item.caption"
            loading="lazy"
          >
        </button>
        <figcaption>
          <span class="t">{{ item.caption }}</span>
          <span class="meta">{{ item.subcaption }}</span>
        </figcaption>
      </figure>
    </div>

    <Teleport to="body">
      <Transition name="viewer">
        <div
          v-if="viewerIndex !== null"
          class="viewer"
          role="dialog"
          aria-modal="true"
          :aria-label="allImages[viewerIndex]?.caption"
        >
          <div class="viewer-bar">
            <span>{{ viewerIndex + 1 }} of {{ allImages.length }}</span>
            <div class="viewer-actions">
              <button
                type="button"
                aria-label="Previous"
                :disabled="viewerIndex === 0"
                @click="step(-1)"
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Next"
                :disabled="viewerIndex === allImages.length - 1"
                @click="step(1)"
              >
                →
              </button>
              <button
                type="button"
                aria-label="Close"
                @click="closeViewer"
              >
                ✕
              </button>
            </div>
          </div>
          <div
            ref="track"
            class="viewer-track"
            tabindex="-1"
            @scroll.passive="onTrackScroll"
          >
            <figure
              v-for="item in allImages"
              :key="item.file"
              class="viewer-slide"
              @click.self="closeViewer"
            >
              <img
                :src="item.file"
                :alt="item.caption"
                loading="lazy"
              >
              <figcaption>
                <strong>{{ item.caption }}</strong>
                <span>{{ item.subcaption }}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.row { display: flex; gap: var(--gutter); margin-bottom: 40px; }
.work { flex: var(--r) 1 0; margin: 0; min-width: 0; scroll-margin-top: 120px; }
.frame { display: block; width: 100%; aspect-ratio: var(--r); padding: 0; overflow: hidden; border: 0; border-radius: 4px; background: var(--night-2); cursor: zoom-in; }
.frame img { width: 100%; height: 100%; object-fit: cover; transition: transform .5s var(--ease); }
.work:hover .frame img { transform: scale(1.015); }
figcaption { display: grid; gap: 2px; margin-top: 12px; }
.t { color: var(--night-ink); font-size: var(--fs-ui); font-weight: 600; }
figcaption .meta { color: var(--night-faint); }
/* A phone keeps the rows, just tighter: two works side by side (three for the triptych) at true proportions. */
@media (max-width: 760px) {
  .row { gap: 10px; margin-bottom: 24px; }
  figcaption { margin-top: 8px; }
  .t { font-size: 13px; line-height: 1.3; }
  figcaption .meta { font-size: 12px; line-height: 1.3; }
}

.viewer { position: fixed; inset: 0; z-index: 1200; display: flex; flex-direction: column; background: rgba(8, 9, 10, .97); }
.viewer-bar { display: flex; align-items: center; justify-content: space-between; padding: calc(env(safe-area-inset-top) + 10px) 16px 10px 20px; }
.viewer-bar span { color: var(--night-soft); font-family: var(--mono); font-size: var(--fs-meta); }
.viewer-actions { display: flex; gap: 8px; }
.viewer-actions button { display: grid; width: 44px; height: 44px; place-items: center; padding: 0; border: 0; border-radius: 50%; background: rgba(255, 255, 255, .1); color: #fff; font-size: 16px; cursor: pointer; }
.viewer-actions button:disabled { opacity: .3; cursor: default; }
.viewer-track { display: flex; flex: 1; min-height: 0; overflow-x: auto; overscroll-behavior: contain; scroll-snap-type: x mandatory; scrollbar-width: none; outline: none; }
.viewer-track::-webkit-scrollbar { display: none; }
.viewer-slide { display: flex; flex: 0 0 100%; flex-direction: column; align-items: center; justify-content: center; gap: 14px; margin: 0; padding: 0 16px calc(env(safe-area-inset-bottom) + 24px); scroll-snap-align: center; scroll-snap-stop: always; }
.viewer-slide img { max-width: 100%; max-height: calc(100% - 64px); object-fit: contain; }
.viewer-slide figcaption { justify-items: center; text-align: center; }
.viewer-slide strong { color: #fff; font-size: 16px; font-weight: 600; }
.viewer-slide span { color: var(--night-faint); font-family: var(--mono); font-size: var(--fs-meta); }
.viewer-enter-active, .viewer-leave-active { transition: opacity .25s ease; }
.viewer-enter-from, .viewer-leave-to { opacity: 0; }
@media (hover: none) { .viewer-actions button[aria-label='Previous'], .viewer-actions button[aria-label='Next'] { display: none; } }
</style>
