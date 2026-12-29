<script setup>
import SiteFooter from './components/SiteFooter.vue'
import { site } from './data/site.js'
</script>

<template>
  <a class="skip-link" href="#main">跳到主要内容</a>
  <RouterView v-slot="{ Component, route }">
    <Transition name="route" mode="out-in">
      <component :is="Component" :key="route.fullPath" />
    </Transition>
  </RouterView>
  <SiteFooter :site="site" />
</template>
