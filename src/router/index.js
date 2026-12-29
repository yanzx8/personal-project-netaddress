import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { ABOUT_META, HOME_META, NOT_FOUND_META, resolveRouteMeta } from '../seo.js'

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

const router = createRouter({
  history: createWebHistory('/'),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: HOME_META,
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
      meta: ABOUT_META,
    },
    {
      path: '/projects/:slug',
      name: 'project',
      component: () => import('../views/ProjectView.vue'),
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../views/NotFoundView.vue'),
      meta: NOT_FOUND_META,
    },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) {
      const behavior = prefersReducedMotion() ? 'auto' : 'smooth'
      // 等待目标元素出现（路由过渡或视图异步挂载），超时后回退到页面顶部
      return new Promise((resolve) => {
        const start = Date.now()
        const tryScroll = () => {
          const el = document.querySelector(to.hash)
          if (el) {
            // 预留粘性页头高度，避免锚点标题被遮挡
            const top = el.getBoundingClientRect().top + window.scrollY - 72
            resolve({ top: Math.max(0, top), behavior })
          } else if (Date.now() - start > 1000) {
            resolve({ top: 0 })
          } else {
            requestAnimationFrame(tryScroll)
          }
        }
        tryScroll()
      })
    }
    return { top: 0 }
  },
})

function setMeta(attr, key, content) {
  let meta = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!meta) {
    meta = document.createElement('meta')
    meta.setAttribute(attr, key)
    document.head.appendChild(meta)
  }
  meta.setAttribute('content', content)
}

router.afterEach((to) => {
  const { title, description } = resolveRouteMeta(to)
  document.title = title
  setMeta('name', 'description', description)
  setMeta('property', 'og:title', title)
  setMeta('property', 'og:description', description)
})

export default router
