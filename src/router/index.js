import { nextTick } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../features/home/HomePage.vue'

// Research and Art load on first visit, so the home page stays light.
const ArtPage = () => import('../features/art/ArtPage.vue')
const ResearchPage = () => import('../features/research/ResearchPage.vue')
const ResearchChapter = () => import('../features/research/ResearchChapter.vue')
import { researchAtlas } from '../content/researchAtlas'

const slugs = researchAtlas.chapters.map((c) => c.slug)

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomePage },
    { path: '/art', name: 'art', component: ArtPage },
    {
      path: '/research',
      name: 'research',
      component: ResearchPage,
      // Old links pointed at chapters by hash (/research#uncertainty); send them to the chapter's own page.
      beforeEnter: (to) => {
        const slug = to.hash.slice(1)
        if (slugs.includes(slug)) return { path: `/research/${slug}`, replace: true }
      },
    },
    { path: '/research/:slug', name: 'chapter', component: ResearchChapter, beforeEnter: (to) => slugs.includes(to.params.slug) || '/research' },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    // On /art a hash names a single work, which the gallery opens itself.
    if (to.hash && to.name === 'art' && !['#film', '#shop'].includes(to.hash)) return { top: 0 }
    // Film and Shop stop below the header, so their headings aren't hidden behind it.
    if (to.hash) return { el: to.hash, top: to.name === 'art' ? 60 : 0, behavior: 'smooth' }
    return { top: 0 }
  },
})

// Page changes run inside a View Transition where the browser has one, so a project card's visual
// grows into its chapter's opening visual. Reduced motion, or no support: a plain cut.
let finish = null
router.beforeResolve((to, from) => {
  if (!from.matched.length || to.path === from.path) return
  if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  return new Promise((resolve) => {
    document.startViewTransition(() => new Promise((done) => { finish = done; resolve() }))
  })
})
router.afterEach(async () => {
  if (!finish) return
  await nextTick()
  finish()
  finish = null
})

const titles = { home: 'Jordan Lei', research: 'Research · Jordan Lei', art: 'Art · Jordan Lei' }
router.afterEach((to) => {
  const chapter = researchAtlas.chapters.find((c) => c.slug === to.params.slug)
  document.title = chapter ? `${chapter.theme} · Jordan Lei` : titles[to.name] || 'Jordan Lei'
})

export default router
