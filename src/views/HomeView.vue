<script setup>
import SiteHeader from '../components/SiteHeader.vue'
import SiteMasthead from '../components/SiteMasthead.vue'
import ProjectEntry from '../components/ProjectEntry.vue'
import { site } from '../data/site.js'
import { projects } from '../data/projects.js'
</script>

<template>
  <div class="home">
    <SiteHeader :site="site" />
    <main id="main" tabindex="-1">
      <SiteMasthead :site="site" />
      <section id="projects" class="works container" aria-label="作品">
        <ProjectEntry
          v-for="(project, i) in projects"
          :key="project.slug"
          :project="project"
          :position="i + 1"
        />
      </section>
    </main>
  </div>
</template>

<style scoped>
.works {
  padding-bottom: clamp(24px, 3vw, 40px);
}

.works :deep(.entry + .entry) {
  border-top: 1px solid var(--color-rule);
}
</style>
