<script setup>
import SiteHeader from '../components/SiteHeader.vue'
import Icon from '../components/Icon.vue'
import { site } from '../data/site.js'
</script>

<template>
  <div class="not-found">
    <SiteHeader :site="site" />
    <main id="main" class="container not-found-main" tabindex="-1">
      <span class="not-found-code" aria-hidden="true">404</span>
      <p class="label not-found-label">ERROR — 404</p>
      <h1 class="not-found-title">页面未找到</h1>
      <p class="not-found-text">页面不存在或项目已下线。</p>
      <RouterLink class="btn-outline not-found-link" to="/">
        <Icon name="arrow-left" :size="16" />
        <span>返回首页</span>
      </RouterLink>
    </main>
  </div>
</template>

<style scoped>
.not-found-main {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding-top: clamp(64px, 10vw, 144px);
  padding-bottom: clamp(96px, 12vw, 192px);
}

.not-found-code {
  display: inline-block;
  margin-bottom: var(--space-5);
  padding: 0 var(--space-5);
  background: var(--color-paper-deep);
  font-family: var(--font-display);
  font-size: var(--fs-index);
  font-weight: 600;
  line-height: 1.15;
  font-variant-numeric: tabular-nums;
  color: var(--color-ink);
}

.not-found-label {
  margin-bottom: var(--space-4);
}

.not-found-title {
  font-family: var(--font-sans);
  font-size: var(--fs-h1);
  font-weight: 900;
  line-height: 1.15;
  letter-spacing: -0.01em;
  text-wrap: balance;
  overflow-wrap: break-word;
}

.not-found-text {
  max-width: 38em;
  margin-top: var(--space-5);
  font-size: var(--fs-lead);
  line-height: 1.8;
  color: var(--color-ink-2);
}

.not-found-link {
  margin-top: var(--space-7);
}
</style>
