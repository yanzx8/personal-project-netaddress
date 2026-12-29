<script setup>
import { computed } from 'vue'

const props = defineProps({
  metric: { type: Object, required: true },
  index: { type: Number, required: true },
})

const num = computed(() => String(props.index).padStart(2, '0'))
</script>

<template>
  <div class="metric-tile">
    <span class="metric-index">{{ num }}</span>
    <p class="metric-value">
      <span class="metric-number">{{ metric.value }}</span>
      <span class="metric-unit">{{ metric.unit }}</span>
    </p>
    <p class="metric-label">{{ metric.label }}</p>
    <p v-if="metric.note" class="metric-note">{{ metric.note }}</p>
  </div>
</template>

<style scoped>
.metric-tile {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  min-width: 0;
  padding-top: var(--space-4);
  border-top: 1px solid var(--color-ink);
}

.metric-index {
  font-family: var(--font-mono);
  font-size: var(--fs-label);
  font-weight: 500;
  letter-spacing: 0.08em;
  color: var(--color-ink-2);
  font-variant-numeric: tabular-nums;
}

.metric-value {
  display: flex;
  align-items: baseline;
  gap: var(--space-1);
  flex-wrap: wrap;
}

.metric-number {
  font-family: var(--font-display);
  font-size: var(--fs-num);
  font-weight: 600;
  line-height: 1;
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}

.metric-unit {
  font-family: var(--font-mono);
  font-size: var(--fs-small);
  font-weight: 500;
  color: var(--color-ink-2);
}

.metric-label {
  font-family: var(--font-sans);
  font-size: var(--fs-body);
  font-weight: 700;
  line-height: 1.5;
  overflow-wrap: break-word;
}

.metric-note {
  font-size: var(--fs-small);
  line-height: 1.6;
  color: var(--color-ink-2);
  overflow-wrap: anywhere;
}
</style>
