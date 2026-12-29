<script setup>
import SiteHeader from '../components/SiteHeader.vue'
import Icon from '../components/Icon.vue'
import { site } from '../data/site.js'
</script>

<template>
  <div class="about-page">
    <SiteHeader :site="site" />
    <main id="main" tabindex="-1">
      <div class="container">
        <section id="about" class="about-intro" aria-labelledby="about-title">
          <div class="intro-aside" v-reveal>
            <h1 id="about-title" class="about-name">{{ site.name }}</h1>
            <dl class="facts">
              <div v-for="fact in site.facts" :key="fact.label" class="fact-row">
                <dt class="fact-label">{{ fact.label }}</dt>
                <dd class="fact-value">{{ fact.value }}</dd>
              </div>
            </dl>
          </div>
          <div class="intro-body" v-reveal="60">
            <p class="intro-lead">{{ site.tagline }}</p>
            <div class="bio">
              <p
                v-for="(paragraph, i) in site.bio"
                :key="i"
                :class="{ 'bio-lead': i === 0 }"
              >
                {{ paragraph }}
              </p>
            </div>
          </div>
        </section>

        <section id="skills" class="skills" aria-labelledby="skills-title">
          <div class="skills-head" v-reveal>
            <h2 id="skills-title" class="skills-title">技能</h2>
          </div>
          <div class="skill-ledger">
            <div
              v-for="(group, i) in site.skills"
              :key="group.group"
              class="skill-row"
              v-reveal="i * 60"
            >
              <div class="skill-group">
                <span class="skill-index">{{ String(i + 1).padStart(2, '0') }}</span>
                <h3 class="skill-group-name">{{ group.group }}</h3>
              </div>
              <ul class="skill-items">
                <li v-for="item in group.items" :key="item.name" class="skill-item">
                  <span class="skill-name">{{ item.name }}</span>
                  <span v-if="item.note" class="skill-note">{{ item.note }}</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <div class="about-cta" v-reveal>
          <RouterLink class="cta-link" :to="{ path: '/', hash: '#projects' }">
            <span>查看项目</span>
            <Icon name="arrow-right" :size="20" />
          </RouterLink>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
#about,
#skills {
  scroll-margin-top: 72px;
}

.about-intro {
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
  column-gap: clamp(32px, 5vw, 72px);
  align-items: start;
  padding-top: clamp(32px, 5vw, 64px);
  padding-bottom: clamp(40px, 5vw, 72px);
}

.intro-aside {
  min-width: 0;
}

.about-name {
  font-family: var(--font-sans);
  font-size: var(--fs-h2);
  font-weight: 900;
  line-height: 1.2;
  text-wrap: balance;
  overflow-wrap: break-word;
}

.facts {
  margin-top: var(--space-6);
  border-top: 1px solid var(--color-ink);
}

.fact-row {
  display: grid;
  grid-template-columns: 5rem minmax(0, 1fr);
  gap: var(--space-3);
  padding-block: var(--space-3);
  border-bottom: 1px solid var(--color-rule);
}

.fact-label {
  font-family: var(--font-sans);
  font-size: var(--fs-small);
  font-weight: 500;
  line-height: 1.8;
  color: var(--color-ink-2);
}

.fact-value {
  font-size: var(--fs-small);
  line-height: 1.8;
  overflow-wrap: anywhere;
}

.intro-body {
  min-width: 0;
}

.intro-lead {
  padding-bottom: var(--space-5);
  border-bottom: 1px solid var(--color-rule);
  font-family: var(--font-sans);
  font-size: var(--fs-lead);
  font-weight: 700;
  line-height: 1.7;
  overflow-wrap: break-word;
}

.bio {
  margin-top: var(--space-5);
}

.bio p {
  max-width: 38em;
  font-size: var(--fs-body);
  line-height: 1.85;
  overflow-wrap: anywhere;
}

.bio p + p {
  margin-top: var(--space-5);
}

.bio .bio-lead {
  font-size: var(--fs-lead);
  line-height: 1.85;
}

.skills {
  padding-bottom: clamp(48px, 6vw, 80px);
}

.skills-head {
  padding-top: var(--space-5);
  padding-bottom: var(--space-5);
  border-top: 1px solid var(--color-ink);
  border-bottom: 1px solid var(--color-rule);
}

.skills-title {
  font-family: var(--font-sans);
  font-size: var(--fs-h2);
  font-weight: 700;
  line-height: 1.2;
  text-wrap: balance;
  overflow-wrap: break-word;
}

.skill-row {
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 9fr);
  column-gap: clamp(24px, 4vw, 56px);
  padding-block: var(--space-5);
  border-bottom: 1px solid var(--color-rule);
}

.skill-group {
  display: flex;
  align-items: baseline;
  gap: var(--space-3);
  min-width: 0;
}

.skill-index {
  flex: none;
  font-family: var(--font-mono);
  font-size: var(--fs-label);
  font-weight: 500;
  letter-spacing: 0.08em;
  color: var(--color-accent-ink);
}

.skill-group-name {
  font-family: var(--font-sans);
  font-size: var(--fs-h3);
  font-weight: 700;
  line-height: 1.35;
  overflow-wrap: break-word;
}

.skill-items {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-4) var(--space-6);
  min-width: 0;
}

.skill-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding-bottom: var(--space-3);
  border-bottom: 1px solid var(--color-rule);
  min-width: 0;
}

.skill-name {
  font-size: var(--fs-body);
  font-weight: 500;
  line-height: 1.6;
  overflow-wrap: anywhere;
}

.skill-note {
  font-family: var(--font-sans);
  font-size: var(--fs-small);
  line-height: 1.5;
  color: var(--color-ink-2);
  overflow-wrap: break-word;
}

.about-cta {
  padding-bottom: clamp(56px, 7vw, 96px);
}

.cta-link {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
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

.cta-link:hover {
  color: var(--color-accent-ink);
  border-color: var(--color-accent);
}

.cta-link :deep(.icon) {
  transition: transform var(--dur-fast) var(--ease-out);
}

.cta-link:hover :deep(.icon) {
  transform: translateX(4px);
}

@media (max-width: 1023px) {
  .skill-items {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 767px) {
  .about-intro {
    grid-template-columns: minmax(0, 1fr);
    row-gap: var(--space-7);
  }

  .skill-row {
    grid-template-columns: minmax(0, 1fr);
    row-gap: var(--space-4);
  }

  .skill-items {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
