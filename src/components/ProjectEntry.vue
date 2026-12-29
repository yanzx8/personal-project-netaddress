<script setup>
import { computed } from 'vue'
import Icon from './Icon.vue'

const props = defineProps({
  project: { type: Object, required: true },
  position: { type: Number, required: true },
})

const href = computed(() => `/projects/${props.project.slug}`)
const topMetrics = computed(() => props.project.metrics.slice(0, 3))
const revealDelay = computed(() => Math.max(0, props.position - 1) * 60)
</script>

<template>
  <article class="entry" v-reveal="revealDelay">
    <RouterLink class="entry-cover" :to="href" :aria-label="`查看项目：${project.title}`">
      <span class="entry-frame">
        <img
          :src="project.cover.src"
          :alt="project.cover.alt"
          :loading="position === 1 ? 'eager' : 'lazy'"
          decoding="async"
        />
      </span>
    </RouterLink>

    <div class="entry-info">
      <p class="entry-meta">
        <span class="entry-no">{{ project.index }}</span>
        <span>{{ project.category }}</span>
        <span>{{ project.year }}</span>
      </p>
      <h2 class="entry-title">
        <RouterLink :to="href">{{ project.title }}</RouterLink>
      </h2>
      <p class="entry-summary">{{ project.summary }}</p>
      <ul class="tags entry-tags" aria-label="技术标签">
        <li v-for="tag in project.tags" :key="tag">{{ tag }}</li>
      </ul>
      <dl v-if="topMetrics.length" class="entry-metrics">
        <div v-for="metric in topMetrics" :key="metric.label" class="entry-metric">
          <dt class="entry-metric-label">{{ metric.label }}</dt>
          <dd class="entry-metric-value">
            {{ metric.value }}<span class="entry-metric-unit">{{ metric.unit }}</span>
          </dd>
        </div>
      </dl>
      <RouterLink class="entry-more" :to="href">
        <span>查看项目</span>
        <Icon name="arrow-right" :size="20" />
      </RouterLink>
    </div>
  </article>
</template>

<style scoped>
.entry {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  column-gap: clamp(32px, 5vw, 72px);
  align-items: start;
  padding-block: clamp(40px, 5vw, 64px);
}

.entry-cover {
  display: block;
  min-width: 0;
}

.entry-frame {
  display: block;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border: 1px solid var(--color-rule);
  background: var(--color-paper-deep);
}

.entry-frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

@media (prefers-reduced-motion: no-preference) {
  .entry-frame img {
    transition: transform var(--dur-reveal) var(--ease-reveal);
  }

  .entry-cover:hover .entry-frame img,
  .entry-cover:focus-visible .entry-frame img {
    transform: scale(1.02);
  }
}

.entry-info {
  min-width: 0;
}

.entry-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  row-gap: var(--space-1);
  font-family: var(--font-sans);
  font-size: var(--fs-small);
  font-weight: 500;
  line-height: 1.5;
  color: var(--color-ink-2);
}

.entry-meta span {
  display: inline-flex;
  align-items: center;
}

.entry-meta span + span::before {
  content: "";
  display: inline-block;
  width: 1px;
  height: 0.9em;
  margin: 0 var(--space-2);
  background: var(--color-rule);
}

.entry-meta .entry-no {
  font-family: var(--font-mono);
  font-size: var(--fs-label);
  font-weight: 500;
  letter-spacing: 0.08em;
  color: var(--color-accent-ink);
}

.entry-title {
  margin-top: var(--space-4);
  font-family: var(--font-sans);
  font-size: clamp(1.75rem, 2.4vw, 2.125rem);
  font-weight: 700;
  line-height: 1.3;
  text-wrap: balance;
  overflow-wrap: break-word;
}

.entry-title a {
  transition: color var(--dur-fast) var(--ease-out);
}

.entry-title a:hover {
  color: var(--color-accent-ink);
}

.entry-summary {
  max-width: 34em;
  margin-top: var(--space-3);
  font-size: var(--fs-lead);
  line-height: 1.8;
  color: var(--color-ink-2);
  overflow-wrap: anywhere;
}

.entry-tags {
  margin-top: var(--space-4);
}

.entry-metrics {
  display: flex;
  flex-wrap: wrap;
  margin-top: var(--space-5);
  border-top: 1px solid var(--color-ink);
  border-bottom: 1px solid var(--color-rule);
}

.entry-metric {
  flex: 1 1 0;
  display: flex;
  flex-direction: column-reverse;
  gap: var(--space-1);
  min-width: 78px;
  padding: var(--space-3) var(--space-3) var(--space-3) 0;
}

.entry-metric + .entry-metric {
  padding-left: var(--space-3);
  border-left: 1px solid var(--color-rule);
}

.entry-metric-value {
  font-family: var(--font-display);
  font-size: clamp(1.375rem, 2vw, 1.875rem);
  font-weight: 600;
  line-height: 1;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.entry-metric-unit {
  margin-left: 2px;
  font-family: var(--font-mono);
  font-size: var(--fs-label);
  font-weight: 500;
  color: var(--color-ink-2);
}

.entry-metric-label {
  font-family: var(--font-sans);
  font-size: var(--fs-small);
  line-height: 1.5;
  color: var(--color-ink-2);
  overflow-wrap: break-word;
}

.entry-more {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  margin-top: var(--space-5);
  padding-bottom: var(--space-1);
  border-bottom: 1px solid var(--color-rule);
  font-family: var(--font-sans);
  font-size: var(--fs-lead);
  font-weight: 500;
  line-height: 1.4;
  color: var(--color-ink);
  transition: color var(--dur-fast) var(--ease-out),
    border-color var(--dur-fast) var(--ease-out);
}

.entry-more:hover {
  color: var(--color-accent-ink);
  border-color: var(--color-accent);
}

.entry-more :deep(.icon) {
  transition: transform var(--dur-fast) var(--ease-out);
}

.entry-more:hover :deep(.icon) {
  transform: translateX(4px);
}

@media (max-width: 1023px) {
  .entry {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: clamp(24px, 3.5vw, 40px);
  }
}

@media (max-width: 767px) {
  .entry {
    grid-template-columns: minmax(0, 1fr);
    row-gap: var(--space-5);
  }

  .entry-metric {
    padding-right: var(--space-2);
  }

  .entry-metric + .entry-metric {
    padding-left: var(--space-2);
  }
}
</style>
