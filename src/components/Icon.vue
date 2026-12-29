<script setup>
import { computed } from 'vue'
import { FALLBACK_ICON, icons } from './icons/index.js'

const props = defineProps({
  name: { type: String, required: true },
  size: { type: Number, default: 20 },
})

const icon = computed(() => icons[props.name] || icons[FALLBACK_ICON])
</script>

<template>
  <svg
    class="icon"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    :fill="icon.filled ? 'currentColor' : 'none'"
    :stroke="icon.filled ? 'none' : 'currentColor'"
    stroke-width="1.5"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
    v-html="icon.body"
  />
</template>

<style scoped>
.icon {
  flex: none;
  display: inline-block;
  vertical-align: middle;
}
</style>
