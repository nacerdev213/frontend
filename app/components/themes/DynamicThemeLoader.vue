<template>
  <div 
    class="dynamic-theme-root min-h-screen transition-colors duration-500" 
    :style="cssVariables"
    data-theme-engine="v1"
  >
    <div class="main-font-wrapper" :style="{ fontFamily: 'var(--font-main)' }">
      <slot :settings="activeSettings" :layoutClasses="layoutClasses" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useDynamicTheme, type ThemeSettings } from '~/composables/useDynamicTheme'

const props = defineProps<{
  settings: ThemeSettings | null | undefined
}>()

const { activeSettings, cssVariables, layoutClasses } = useDynamicTheme(props.settings)

// Provide settings to children if needed
provide('themeSettings', activeSettings)
</script>

<style>
.dynamic-theme-root {
  /* Default background or texture */
  background-color: #f8fafc;
}

/* Base styles using variables */
.dynamic-card {
  background: var(--card-bg);
  border-radius: var(--radius-base);
  box-shadow: var(--card-shadow);
  border: var(--card-border);
  transition: all 0.3s ease;
}

.dynamic-primary-text {
  color: var(--primary-color);
}

.dynamic-primary-bg {
  background-color: var(--primary-color);
}

.dynamic-image {
  border-radius: var(--image-radius);
  object-cover: center;
}
</style>
