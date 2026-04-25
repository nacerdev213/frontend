<template>
    <div class="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6 text-center">
        <div class="w-16 h-16 bg-gray-200 text-gray-400 rounded-full flex items-center justify-center mb-6 text-2xl">
            🚫
        </div>
        <h1 class="text-2xl font-bold text-gray-800 mb-2">{{ $t('menu_unavailable') }}</h1>
        <p class="text-gray-600 mb-8 max-w-md">{{ $t('menu_unavailable_desc') }}</p>
        
        <NuxtLink to="/" class="px-6 py-3 bg-white border border-gray-300 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition-colors shadow-sm">
            {{ $t('go_home') }}
        </NuxtLink>
        
        <div class="mt-12 text-sm text-gray-400">
            {{ $t('powered_by') }} DZQR
        </div>
    </div>
</template>

<script setup lang="ts">
import { useHead, useI18n } from '#imports'

definePageMeta({
    layout: false
})

const { t } = useI18n()

useHead({
    title: computed(() => `${t('menu_unavailable')} — DZQR`)
})
</script>
