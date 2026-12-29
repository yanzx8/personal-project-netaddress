<script setup>
import { computed, onBeforeUnmount, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import SiteHeader from '../components/SiteHeader.vue'
import ArchitectureDiagram from '../components/ArchitectureDiagram.vue'
import ProjectGallery from '../components/ProjectGallery.vue'
import MetricTile from '../components/MetricTile.vue'
import EChart from '../components/EChart.vue'
import Icon from '../components/Icon.vue'
import NotFoundView from './NotFoundView.vue'
import { site } from '../data/site.js'
import { getAdjacentProjects, getProjectBySlug } from '../data/projects.js'

const route = useRoute()
const router = useRouter()

const project = computed(() => getProjectBySlug(route.params.slug))
const adjacent = computed(() => getAdjacentProjects(route.params.slug))

// 按可见区块的显示顺序连续编号，隐藏区块不占号
const sectionNumbers = computed(() => {
  const p = project.value
  if (!p) return {}
  let n = 0
  const next = () => String(++n).padStart(2, '0')
  const numbers = {}
  if (p.gallery.length) numbers.gallery = next()
  numbers.background = next()
  numbers.architecture = next()
  if (p.metrics.length || p.charts.length) numbers.results = next()
  numbers.takeaways = next()
  return numbers
})

function onKeydown(event) {
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return
  const target = event.target
  if (
    target &&
    (target.tagName === 'INPUT' ||
      target.tagName === 'TEXTAREA' ||
      target.tagName === 'SELECT' ||
      target.isContentEditable)
  ) {
    return
  }
  if (!project.value) return
  const { prev, next } = adjacent.value
  if (event.key === 'ArrowLeft' && prev) {
    event.preventDefault()
    router.push(`/projects/${prev.slug}`)
  } else if (event.key === 'ArrowRight' && next) {
    event.preventDefault()
    router.push(`/projects/${next.slug}`)
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <NotFoundView v-if="!project" />
  <div v-else class="project-page">
    <SiteHeader :site="site" />
    <main id="main" tabindex="-1">
      <article>
        <header class="project-hero">
          <div class="container">
            <div class="hero-top">
              <span class="hero-index" aria-hidden="true">{{ project.index }}</span>
              <span v-if="project.sample" class="sample-badge">示例内容 · 待替换</span>
            </div>
            <div class="hero-grid">
              <div class="hero-intro">
                <h1 class="hero-title">{{ project.title }}</h1>
                <p class="hero-subtitle">{{ project.subtitle }}</p>
                <ul class="tags hero-tags">
                  <li v-for="tag in project.tags" :key="tag">{{ tag }}</li>
                </ul>
                <div v-if="project.links.demo || project.links.repo" class="hero-links">
                  <a
                    v-if="project.links.demo"
                    class="btn-outline"
                    :href="project.links.demo"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon name="arrow-up-right" :size="16" />
                    <span>在线演示</span>
                  </a>
                  <a
                    v-if="project.links.repo"
                    class="btn-outline"
                    :href="project.links.repo"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon name="arrow-up-right" :size="16" />
                    <span>仓库</span>
                  </a>
                </div>
              </div>
              <dl class="meta-table">
                <div class="meta-row">
                  <dt>角色</dt>
                  <dd>{{ project.role }}</dd>
                </div>
                <div class="meta-row">
                  <dt>时间</dt>
                  <dd>{{ project.duration }}</dd>
                </div>
                <div class="meta-row">
                  <dt>分类</dt>
                  <dd>{{ project.category }}</dd>
                </div>
                <div class="meta-row">
                  <dt>年份</dt>
                  <dd>{{ project.year }}</dd>
                </div>
              </dl>
            </div>
            <figure class="hero-cover">
              <img :src="project.cover.src" :alt="project.cover.alt" decoding="async" />
            </figure>
          </div>
        </header>

        <section
          v-if="project.gallery.length"
          class="section container"
          aria-labelledby="sec-gallery"
        >
          <div class="section-head" v-reveal>
            <span class="section-num">{{ sectionNumbers.gallery }}</span>
            <h2 id="sec-gallery" class="section-title">界面截图</h2>
          </div>
          <ProjectGallery :items="project.gallery" />
        </section>

        <section class="section container" aria-labelledby="sec-background">
          <div class="section-head" v-reveal>
            <span class="section-num">{{ sectionNumbers.background }}</span>
            <h2 id="sec-background" class="section-title">背景与思路</h2>
          </div>
          <div class="background-grid">
            <div class="background-text" v-reveal>
              <p v-for="(paragraph, i) in project.background" :key="i">{{ paragraph }}</p>
            </div>
            <ol class="approach-list">
              <li
                v-for="(item, i) in project.approach"
                :key="item.title"
                class="approach-item"
                v-reveal="i * 60"
              >
                <span class="approach-num">{{ String(i + 1).padStart(2, '0') }}</span>
                <div class="approach-body">
                  <h3 class="approach-title">{{ item.title }}</h3>
                  <p class="approach-text">{{ item.text }}</p>
                </div>
              </li>
            </ol>
          </div>
        </section>

        <section class="section container" aria-labelledby="sec-architecture">
          <div class="section-head" v-reveal>
            <span class="section-num">{{ sectionNumbers.architecture }}</span>
            <h2 id="sec-architecture" class="section-title">技术架构</h2>
          </div>
          <div v-reveal>
            <ArchitectureDiagram :spec="project.architecture" />
          </div>
        </section>

        <section
          v-if="project.metrics.length || project.charts.length"
          class="section container"
          aria-labelledby="sec-results"
        >
          <div class="section-head" v-reveal>
            <span class="section-num">{{ sectionNumbers.results }}</span>
            <h2 id="sec-results" class="section-title">量化成果</h2>
          </div>
          <div v-if="project.metrics.length" class="metrics-grid">
            <MetricTile
              v-for="(metric, i) in project.metrics"
              :key="metric.label + i"
              :metric="metric"
              :index="i + 1"
              v-reveal="i * 60"
            />
          </div>
          <div v-if="project.charts.length" class="charts">
            <div
              v-for="chart in project.charts"
              :id="chart.id"
              :key="chart.id"
              class="chart-block"
              v-reveal
            >
              <div class="chart-head">
                <h3 class="chart-title">{{ chart.title }}</h3>
                <p v-if="chart.note" class="chart-note">{{ chart.note }}</p>
              </div>
              <EChart :spec="chart" />
            </div>
          </div>
        </section>

        <section class="section container" aria-labelledby="sec-takeaways">
          <div class="section-head" v-reveal>
            <span class="section-num">{{ sectionNumbers.takeaways }}</span>
            <h2 id="sec-takeaways" class="section-title">复盘</h2>
          </div>
          <ol class="takeaways-list">
            <li
              v-for="(item, i) in project.takeaways"
              :key="i"
              class="takeaway-item"
              v-reveal="i * 60"
            >
              <span class="takeaway-num">{{ String(i + 1).padStart(2, '0') }}</span>
              <p class="takeaway-text">{{ item }}</p>
            </li>
          </ol>
        </section>

        <nav
          v-if="adjacent.prev && adjacent.next"
          class="container pager"
          aria-label="项目切换"
        >
          <RouterLink
            class="pager-link pager-prev"
            :to="`/projects/${adjacent.prev.slug}`"
            v-reveal
          >
            <span class="pager-label">
              <Icon name="arrow-left" :size="16" />
              <span>上一个</span>
            </span>
            <span class="pager-title">{{ adjacent.prev.title }}</span>
          </RouterLink>
          <RouterLink
            class="pager-link pager-next"
            :to="`/projects/${adjacent.next.slug}`"
            v-reveal
          >
            <span class="pager-label">
              <span>下一个</span>
              <Icon name="arrow-right" :size="16" />
            </span>
            <span class="pager-title">{{ adjacent.next.title }}</span>
          </RouterLink>
        </nav>
      </article>
    </main>
  </div>
</template>

<style scoped>
.project-hero {
  padding-top: clamp(32px, 5vw, 64px);
  padding-bottom: clamp(48px, 6vw, 80px);
  border-bottom: 1px solid var(--color-rule);
}

.hero-top {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-4);
}

.hero-index {
  display: inline-flex;
  align-items: center;
  padding: 0 var(--space-5);
  background: var(--color-paper-deep);
  border-bottom: 4px solid var(--color-accent);
  font-family: var(--font-display);
  font-size: var(--fs-index);
  font-weight: 600;
  line-height: 1.1;
  font-variant-numeric: tabular-nums;
}

.sample-badge {
  display: inline-block;
  padding: var(--space-1) var(--space-3);
  border: 1px solid var(--color-accent);
  font-family: var(--font-sans);
  font-size: var(--fs-small);
  font-weight: 500;
  line-height: 1.5;
  color: var(--color-accent-ink);
}

.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr);
  gap: clamp(32px, 5vw, 80px);
  align-items: start;
  margin-top: var(--space-6);
}

.hero-title {
  max-width: 9.5em;
  font-family: var(--font-sans);
  font-size: var(--fs-h1);
  font-weight: 900;
  line-height: 1.15;
  letter-spacing: -0.01em;
  text-wrap: balance;
  overflow-wrap: break-word;
}

.hero-subtitle {
  max-width: 38em;
  margin-top: var(--space-4);
  font-size: var(--fs-lead);
  line-height: 1.8;
  color: var(--color-ink-2);
  overflow-wrap: anywhere;
}

.hero-tags {
  margin-top: var(--space-5);
}

.hero-links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-top: var(--space-6);
}

.meta-table {
  border-top: 1px solid var(--color-ink);
}

.meta-row {
  display: grid;
  grid-template-columns: 4.5rem minmax(0, 1fr);
  gap: var(--space-3);
  padding-block: var(--space-3);
  border-bottom: 1px solid var(--color-rule);
}

.meta-row dt {
  font-family: var(--font-sans);
  font-size: var(--fs-small);
  font-weight: 500;
  line-height: 1.8;
  color: var(--color-ink-2);
}

.meta-row dd {
  font-size: var(--fs-small);
  line-height: 1.8;
  overflow-wrap: anywhere;
}

.hero-cover {
  margin-top: clamp(32px, 5vw, 64px);
}

.hero-cover img {
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border: 1px solid var(--color-rule);
  background: var(--color-paper-deep);
}

.section {
  padding-block: clamp(48px, 6vw, 88px);
}

.background-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr);
  gap: clamp(32px, 5vw, 80px);
  align-items: start;
}

.background-text p {
  max-width: 38em;
  font-size: var(--fs-body);
  line-height: 1.85;
  overflow-wrap: anywhere;
}

.background-text p + p {
  margin-top: var(--space-5);
}

.approach-item {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: var(--space-4);
  padding-block: var(--space-5);
  border-top: 1px solid var(--color-rule);
}

.approach-item:first-child {
  padding-top: 0;
  border-top: 0;
}

.approach-num {
  font-family: var(--font-mono);
  font-size: var(--fs-label);
  font-weight: 500;
  letter-spacing: 0.08em;
  line-height: 2;
  color: var(--color-accent-ink);
  font-variant-numeric: tabular-nums;
}

.approach-title {
  font-family: var(--font-sans);
  font-size: var(--fs-h3);
  font-weight: 700;
  line-height: 1.35;
  overflow-wrap: break-word;
}

.approach-text {
  margin-top: var(--space-2);
  font-size: var(--fs-body);
  line-height: 1.85;
  color: var(--color-ink-2);
  overflow-wrap: anywhere;
}

.metrics-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--space-6) var(--space-5);
}

.charts {
  display: grid;
  gap: var(--space-8);
  margin-top: var(--space-8);
}

.chart-block {
  min-width: 0;
}

.chart-head {
  margin-bottom: var(--space-4);
}

.chart-title {
  font-family: var(--font-sans);
  font-size: var(--fs-h3);
  font-weight: 700;
  line-height: 1.35;
  overflow-wrap: break-word;
}

.chart-note {
  margin-top: var(--space-1);
  font-size: var(--fs-small);
  line-height: 1.6;
  color: var(--color-ink-2);
  overflow-wrap: anywhere;
}

.takeaways-list {
  display: grid;
  gap: 0;
}

.takeaway-item {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: var(--space-4);
  padding-block: var(--space-5);
  border-top: 1px solid var(--color-rule);
}

.takeaway-item:first-child {
  padding-top: 0;
  border-top: 0;
}

.takeaway-num {
  font-family: var(--font-mono);
  font-size: var(--fs-label);
  font-weight: 500;
  letter-spacing: 0.08em;
  line-height: 2.4;
  color: var(--color-accent-ink);
  font-variant-numeric: tabular-nums;
}

.takeaway-text {
  max-width: 38em;
  font-size: var(--fs-lead);
  line-height: 1.8;
  overflow-wrap: anywhere;
}

.pager {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  border-top: 1px solid var(--color-ink);
  border-bottom: 1px solid var(--color-ink);
  margin-bottom: clamp(64px, 8vw, 112px);
}

.pager-link {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  min-width: 0;
  padding: var(--space-6) var(--space-4);
  color: var(--color-ink);
}

.pager-prev {
  align-items: flex-start;
  padding-left: 0;
}

.pager-next {
  align-items: flex-end;
  text-align: right;
  padding-right: 0;
  border-left: 1px solid var(--color-rule);
}

.pager-label {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  font-family: var(--font-sans);
  font-size: var(--fs-small);
  font-weight: 500;
  line-height: 1.5;
  color: var(--color-ink-2);
}

.pager-label :deep(.icon) {
  transition: transform var(--dur-fast) var(--ease-out);
}

.pager-prev:hover .pager-label :deep(.icon) {
  transform: translateX(-4px);
}

.pager-next:hover .pager-label :deep(.icon) {
  transform: translateX(4px);
}

.pager-title {
  font-family: var(--font-sans);
  font-size: var(--fs-h3);
  font-weight: 700;
  line-height: 1.35;
  overflow-wrap: break-word;
  transition: color var(--dur-fast) var(--ease-out);
}

.pager-link:hover .pager-title {
  color: var(--color-accent-ink);
}

@media (max-width: 767px) {
  .hero-grid,
  .background-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-7);
  }

  .pager {
    grid-template-columns: minmax(0, 1fr);
  }

  .pager-prev {
    padding-left: var(--space-4);
  }

  .pager-next {
    align-items: flex-start;
    text-align: left;
    padding-right: var(--space-4);
    border-left: 0;
    border-top: 1px solid var(--color-rule);
  }

  .pager-prev:hover .pager-label :deep(.icon) {
    transform: translateY(-4px);
  }

  .pager-next:hover .pager-label :deep(.icon) {
    transform: translateY(4px);
  }
}
</style>
