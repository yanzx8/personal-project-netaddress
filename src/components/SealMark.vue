<script setup>
import { computed } from 'vue'

const props = defineProps({
  text: { type: String, required: true },
  size: { type: Number, default: 40 },
})

const style = computed(() => ({
  width: `${props.size}px`,
  height: `${props.size}px`,
  fontSize: `${Math.round(props.size * 0.52)}px`,
}))
</script>

<template>
  <span class="seal-mark" :style="style" aria-hidden="true">{{ text }}</span>
</template>

<style scoped>
.seal-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  background: var(--color-accent);
  color: var(--color-paper);
  font-family: var(--font-sans);
  font-weight: 900;
  line-height: 1;
  border-radius: 0;
  user-select: none;
}
</style>
