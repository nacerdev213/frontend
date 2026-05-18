<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
import { computed, onErrorCaptured } from 'vue'
import { useHead, useI18n, showError } from '#imports'

import '~/assets/css/themes/traditional.css'
import '~/assets/css/themes/fast-food.css'
import '~/assets/css/themes/cafe-bakery.css'
import '~/assets/css/themes/fine-dining.css'
import '~/assets/css/themes/pizzeria.css'
import '~/assets/css/themes/seafood-sushi.css'

const { locale, locales } = useI18n()

onErrorCaptured((err) => {
  showError({ statusCode: 500, message: err.message })
  return false
})

// Reactive head management for lang and dir
const head = useHead({
  htmlAttrs: {
    lang: locale,
    dir: computed(() => (locales.value.find(l => l.code === locale.value) as any)?.dir || 'ltr')
  }
})
</script>
