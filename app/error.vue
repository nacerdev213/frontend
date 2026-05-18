<template>
    <div class="min-h-screen flex items-center justify-center bg-slate-50 p-6" :dir="$i18n.locale === 'ar' ? 'rtl' : 'ltr'">
        <div class="text-center max-w-md">
            <div class="w-24 h-24 rounded-[2rem] bg-slate-900 text-white flex items-center justify-center text-5xl mx-auto mb-8 shadow-2xl">
                {{ error?.statusCode === 404 ? '🔍' : '⚠️' }}
            </div>
            <h1 class="text-6xl font-black text-slate-900 mb-4 tracking-tight">
                {{ error?.statusCode || '500' }}
            </h1>
            <p class="text-slate-500 font-bold uppercase tracking-[0.2em] text-sm mb-8">
                {{ error?.statusCode === 404 ? $t('page_not_found') : $t('something_went_wrong') }}
            </p>
            <button @click="handleError"
                class="px-10 py-4 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-[0.15em] text-xs hover:bg-slate-800 transition-all shadow-xl">
                {{ $t('go_home') }}
            </button>
        </div>
    </div>
</template>

<script setup lang="ts">
const props = defineProps<{ error: any }>()
const { t } = useI18n()

useHead({
    title: `${t('error')} — DZQR`,
    meta: [{ name: 'robots', content: 'noindex' }],
})

function handleError() {
    clearError({ redirect: '/' })
}
</script>
