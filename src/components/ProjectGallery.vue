<script setup>
defineProps({
  items: { type: Array, required: true },
})
</script>

<template>
  <div v-if="items.length" class="gallery">
    <figure v-for="(item, i) in items" :key="item.src" class="gallery-item">
      <img
        :src="item.src"
        :alt="item.alt"
        loading="lazy"
        decoding="async"
        :style="{ aspectRatio: item.ratio || '16/9' }"
      />
      <figcaption class="gallery-caption">
        <span class="gallery-num">{{ String(i + 1).padStart(2, '0') }}</span>
        <span>{{ item.caption }}</span>
      </figcaption>
    </figure>
  </div>
</template>

<style scoped>
.gallery {
  display: grid;
  gap: var(--space-7);
}

.gallery-item {
  min-width: 0;
}

.gallery-item img {
  width: 100%;
  height: auto;
  object-fit: cover;
  border: 1px solid var(--color-rule);
  background: var(--color-paper-deep);
}

.gallery-caption {
  display: flex;
  align-items: baseline;
  gap: var(--space-3);
  margin-top: var(--space-3);
  font-size: var(--fs-small);
  line-height: 1.6;
  color: var(--color-ink-2);
  overflow-wrap: anywhere;
}

.gallery-num {
  font-family: var(--font-mono);
  font-size: var(--fs-label);
  font-weight: 500;
  letter-spacing: 0.08em;
  color: var(--color-ink-2);
  font-variant-numeric: tabular-nums;
}
</style>
