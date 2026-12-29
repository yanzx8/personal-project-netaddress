<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import SealMark from './SealMark.vue'
import Icon from './Icon.vue'
import { getProjectBySlug } from '../data/projects.js'

const props = defineProps({
  site: { type: Object, required: true },
})

const route = useRoute()
const open = ref(false)
const initial = computed(() => Array.from(props.site.name || '')[0] || '·')

const activeKey = computed(() => {
  if (route.hash === '#contact') return 'contact'
  if (route.name === 'about') return route.hash === '#skills' ? 'skills' : 'about'
  if (route.name === 'home') return 'projects'
  if (route.name === 'project') return getProjectBySlug(route.params.slug) ? 'projects' : null
  return null
})

const navItems = computed(() => {
  const onHome = route.name === 'home'
  return [
    {
      key: 'projects',
      label: '项目',
      to: onHome ? { hash: '#projects' } : { path: '/', hash: '#projects' },
      current: 'location',
    },
    { key: 'about', label: '关于', to: { path: '/about', hash: '#about' }, current: 'page' },
    { key: 'skills', label: '技能', to: { path: '/about', hash: '#skills' }, current: 'page' },
    { key: 'contact', label: '联系', to: { hash: '#contact' }, current: 'location' },
  ]
})

watch(
  () => route.fullPath,
  () => {
    open.value = false
  },
)
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <RouterLink class="brand" to="/" aria-label="返回首页">
        <SealMark :text="initial" :size="40" />
      </RouterLink>

      <nav id="site-nav" class="header-nav" :class="{ 'is-open': open }" aria-label="主导航">
        <RouterLink
          v-for="item in navItems"
          :key="item.key"
          class="nav-link"
          :class="{ 'is-active': activeKey === item.key }"
          :to="item.to"
          :aria-current="activeKey === item.key ? item.current : undefined"
          @click="open = false"
        >
          {{ item.label }}
        </RouterLink>
      </nav>

      <button
        class="menu-toggle"
        type="button"
        :aria-expanded="open"
        aria-controls="site-nav"
        :aria-label="open ? '关闭菜单' : '打开菜单'"
        @click="open = !open"
      >
        <Icon :name="open ? 'close' : 'menu'" :size="20" />
      </button>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: var(--z-header);
  background: var(--color-paper);
  border-bottom: 1px solid var(--color-rule);
}

.header-inner {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-5);
  min-height: 64px;
  padding-block: var(--space-2);
}

.brand {
  display: inline-flex;
  align-items: center;
}

.header-nav {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  z-index: var(--z-menu);
  display: flex;
  flex-direction: column;
  padding: var(--space-3) var(--layout-pad) var(--space-5);
  background: var(--color-paper);
  border-bottom: 1px solid var(--color-rule);
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transform: translateY(-4px);
  transition: opacity var(--dur-preview) var(--ease-out),
    transform var(--dur-preview) var(--ease-out),
    visibility 0s linear var(--dur-preview);
}

.header-nav.is-open {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
  transform: translateY(0);
  transition: opacity var(--dur-preview) var(--ease-out),
    transform var(--dur-preview) var(--ease-out);
}

.nav-link {
  position: relative;
  padding-block: var(--space-3);
  font-family: var(--font-sans);
  font-size: 1.0625rem;
  font-weight: 500;
  letter-spacing: 0.02em;
  color: var(--color-ink);
  border-bottom: 1px solid var(--color-rule);
  transition: color var(--dur-fast) var(--ease-out);
}

.nav-link.is-active {
  color: var(--color-accent-ink);
  font-weight: 700;
}

.nav-link.is-active::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -1px;
  width: 100%;
  height: 2px;
  background: var(--color-accent);
}

.menu-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: 1px solid var(--color-rule);
  color: var(--color-ink);
  transition: background-color var(--dur-fast) var(--ease-out);
}

.menu-toggle:hover {
  background: var(--color-paper-deep);
}

@media (min-width: 768px) {
  .header-nav {
    position: static;
    flex-direction: row;
    align-items: center;
    gap: var(--space-6);
    padding: 0;
    background: transparent;
    border-bottom: 0;
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
    transform: none;
    transition: none;
  }

  .nav-link {
    padding-block: var(--space-2);
    border-bottom: 0;
  }

  .nav-link.is-active::after {
    left: 0;
    right: 0;
    bottom: 0;
    width: auto;
  }

  .nav-link:hover {
    color: var(--color-accent-ink);
  }

  .menu-toggle {
    display: none;
  }
}
</style>
