<script setup>
defineProps({
  site: { type: Object, required: true },
})
</script>

<template>
  <section class="masthead" aria-labelledby="masthead-title">
    <div class="container masthead-inner">
      <div class="masthead-main">
        <h1 id="masthead-title" class="masthead-name">{{ site.name }}</h1>
        <p class="masthead-role">{{ site.title }}</p>
      </div>
      <dl class="masthead-block">
        <div class="masthead-row">
          <dt>卷期</dt>
          <dd>{{ site.issue.volume }}</dd>
        </div>
        <div class="masthead-row">
          <dt>年份</dt>
          <dd>{{ site.issue.year }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.masthead {
  border-bottom: 1px solid var(--color-ink);
}

.masthead-inner {
  display: grid;
  grid-template-columns: minmax(0, 8fr) minmax(0, 4fr);
  column-gap: clamp(32px, 5vw, 72px);
  align-items: end;
  padding-block: clamp(24px, 2.5vw, 32px);
}

.masthead-main {
  min-width: 0;
}

.masthead-name {
  font-family: var(--font-sans);
  font-size: clamp(2rem, 3.2vw, 2.75rem);
  font-weight: 900;
  line-height: 1.15;
  letter-spacing: -0.01em;
  text-wrap: balance;
  overflow-wrap: break-word;
}

.masthead-role {
  margin-top: var(--space-2);
  font-size: var(--fs-body);
  line-height: 1.6;
  color: var(--color-ink-2);
  overflow-wrap: break-word;
}

.masthead-block {
  margin: 0;
  border-top: 1px solid var(--color-ink);
}

.masthead-row {
  display: grid;
  grid-template-columns: 3.5rem minmax(0, 1fr);
  gap: var(--space-3);
  align-items: baseline;
  padding-block: var(--space-2);
  border-bottom: 1px solid var(--color-rule);
}

.masthead-row dt {
  font-family: var(--font-sans);
  font-size: var(--fs-small);
  font-weight: 500;
  line-height: 1.5;
  color: var(--color-ink-2);
}

.masthead-row dd {
  margin: 0;
  font-family: var(--font-mono);
  font-size: var(--fs-label);
  font-weight: 500;
  line-height: 1.5;
  letter-spacing: 0.08em;
  color: var(--color-ink);
}

@media (max-width: 767px) {
  .masthead-inner {
    grid-template-columns: minmax(0, 1fr);
    row-gap: var(--space-5);
  }
}
</style>
