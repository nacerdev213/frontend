<template>
    <div :dir="dir" class="min-h-screen bg-surface">
        <!-- Language Switcher (Fixed Position) -->
        <div class="fixed top-3 inset-inline-end-4 z-[60] md:top-6 md:inset-inline-end-8">
            <LanguageSwitcher />
        </div>

        <!-- Main Content -->
        <main>
            <slot />
        </main>
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from '#imports'

const { locale, locales } = useI18n()

const dir = computed(() => {
    const currentLocale = (locales.value as any[]).find(l => l.code === locale.value)
    return currentLocale?.dir || 'ltr'
})
</script>
