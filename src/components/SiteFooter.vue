<script setup>
import { computed } from 'vue'
import Icon from './Icon.vue'

const props = defineProps({
  site: { type: Object, required: true },
})

const lead = computed(
  () => props.site.contacts.find((contact) => contact.href.startsWith('mailto:')) || props.site.contacts[0],
)
const otherContacts = computed(() =>
  props.site.contacts.filter((contact) => contact.href !== lead.value.href),
)
</script>

<template>
  <footer id="contact" class="site-footer">
    <div class="container footer-inner">
      <div class="footer-main">
        <div class="contact-lead-wrap">
          <p class="label footer-eyebrow">CONTACT — 联系</p>
          <a class="contact-lead" :href="lead.href">{{ lead.value }}</a>
        </div>
        <div class="footer-aside">
          <ul v-if="otherContacts.length" class="contact-list">
            <li v-for="contact in otherContacts" :key="contact.label + contact.href">
              <a
                class="contact-item"
                :href="contact.href"
                :target="contact.href.startsWith('https://') ? '_blank' : undefined"
                :rel="contact.href.startsWith('https://') ? 'noopener noreferrer' : undefined"
              >
                <Icon :name="contact.icon" :size="20" />
                <span class="contact-label">{{ contact.label }}</span>
                <span class="contact-value">{{ contact.value }}</span>
              </a>
            </li>
          </ul>
          <a
            v-if="site.resume.available"
            class="btn-outline btn-on-dark resume-link"
            :href="site.resume.href"
            download
          >
            <Icon name="download" :size="16" />
            <span>{{ site.resume.label }}</span>
          </a>
        </div>
      </div>
      <div class="colophon">
        <p>Copyright {{ site.issue.year }} {{ site.name }}. 保留所有权利。</p>
        <p>用 Vue 3、Vite 与 ECharts 手工搭建，字体自托管。</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  background: var(--color-ink);
  color: var(--color-paper);
  padding-block: clamp(64px, 8vw, 112px) var(--space-6);
  scroll-margin-top: 64px;
}

.site-footer :focus-visible {
  outline-color: var(--color-accent-on-dark);
}

.footer-main {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
  gap: var(--space-8);
  align-items: start;
  padding-bottom: clamp(48px, 6vw, 80px);
  border-bottom: 1px solid var(--color-rule-on-dark);
}

.footer-eyebrow {
  color: var(--color-muted-on-dark);
  margin-bottom: var(--space-5);
}

.contact-lead {
  display: inline-block;
  font-family: var(--font-display);
  font-size: clamp(1.75rem, 4.5vw, 3.5rem);
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.01em;
  color: var(--color-paper);
  overflow-wrap: anywhere;
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 8px;
  text-decoration-color: var(--color-rule-on-dark);
  transition: color var(--dur-fast) var(--ease-out),
    text-decoration-color var(--dur-fast) var(--ease-out);
}

.contact-lead:hover {
  color: var(--color-accent-on-dark);
  text-decoration-color: var(--color-accent-on-dark);
}

.contact-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.contact-item {
  display: grid;
  grid-template-columns: 20px minmax(0, auto) minmax(0, 1fr);
  align-items: center;
  column-gap: var(--space-3);
  padding-block: var(--space-2);
  color: var(--color-paper);
  transition: color var(--dur-fast) var(--ease-out);
}

.contact-item:hover {
  color: var(--color-accent-on-dark);
}

.contact-label {
  font-family: var(--font-sans);
  font-size: var(--fs-small);
  font-weight: 500;
  line-height: 1.5;
  color: var(--color-muted-on-dark);
}

.contact-value {
  font-size: var(--fs-small);
  overflow-wrap: anywhere;
}

.resume-link {
  margin-top: var(--space-6);
}

.colophon {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--space-2) var(--space-6);
  padding-top: var(--space-5);
  font-family: var(--font-mono);
  font-size: var(--fs-label);
  line-height: 1.6;
  letter-spacing: 0.04em;
  color: var(--color-muted-on-dark);
}

@media (max-width: 767px) {
  .footer-main {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-7);
  }

  .contact-item {
    grid-template-columns: 20px minmax(0, 1fr);
    row-gap: 2px;
  }

  .contact-value {
    grid-column: 2;
  }
}
</style>
