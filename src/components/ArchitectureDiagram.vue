<script setup>
defineProps({
  spec: { type: Object, required: true },
})
</script>

<template>
  <figure class="arch">
    <div class="arch-layers">
      <template v-for="(layer, i) in spec.layers" :key="i">
        <div class="arch-layer">
          <div class="arch-label">{{ layer.label }}</div>
          <ul class="arch-nodes">
            <li
              v-for="(node, j) in layer.nodes"
              :key="j"
              class="arch-node"
              :class="{ 'is-emphasis': node.emphasis }"
            >
              <span class="arch-node-title">{{ node.title }}</span>
              <span v-if="node.note" class="arch-node-note">{{ node.note }}</span>
            </li>
          </ul>
        </div>
        <svg
          v-if="i < spec.layers.length - 1"
          class="arch-arrow"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M12 4v15M6 13l6 6 6-6" />
        </svg>
      </template>
    </div>
    <figcaption class="arch-caption">{{ spec.caption }}</figcaption>
  </figure>
</template>

<style scoped>
.arch {
  margin: 0;
}

.arch-layers {
  display: flex;
  flex-direction: column;
}

.arch-layer {
  display: grid;
  grid-template-columns: 7rem minmax(0, 1fr);
  gap: var(--space-4);
  align-items: start;
}

.arch-label {
  padding-top: var(--space-4);
  font-family: var(--font-sans);
  font-size: var(--fs-small);
  font-weight: 500;
  line-height: 1.5;
  color: var(--color-ink-2);
  overflow-wrap: break-word;
}

.arch-nodes {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(0, 1fr);
  gap: var(--space-3);
  min-width: 0;
}

.arch-node {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  min-width: 0;
  padding: var(--space-4);
  border: 1px solid var(--color-rule);
  background: var(--color-paper);
  overflow-wrap: anywhere;
}

.arch-node-title {
  font-family: var(--font-sans);
  font-size: 1rem;
  font-weight: 700;
  line-height: 1.4;
}

.arch-node-note {
  font-family: var(--font-sans);
  font-size: var(--fs-small);
  line-height: 1.5;
  color: var(--color-ink-2);
}

.arch-node.is-emphasis {
  border-color: var(--color-accent);
  background: color-mix(in srgb, var(--color-accent) 8%, var(--color-paper));
}

.arch-node.is-emphasis .arch-node-title {
  color: var(--color-accent-ink);
}

.arch-arrow {
  margin: var(--space-3) auto;
  color: var(--color-ink-2);
}

.arch-caption {
  margin-top: var(--space-5);
  font-size: var(--fs-small);
  line-height: 1.6;
  color: var(--color-ink-2);
  overflow-wrap: anywhere;
}

@media (max-width: 767px) {
  .arch-layer {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-3);
  }

  .arch-label {
    padding-top: 0;
  }

  .arch-nodes {
    grid-auto-flow: row;
    grid-auto-columns: auto;
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
