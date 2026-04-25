<template>
    <div class="min-h-screen flex items-center justify-center bg-gray-50">
        <div v-if="errorMsg" class="text-center p-8">
            <h1 class="text-4xl font-bold text-gray-800 mb-4">404</h1>
            <p class="text-gray-600 mb-6">{{ errorMsg }}</p>
            <NuxtLink to="/"
                class="px-6 py-3 bg-orange-600 text-white rounded-xl font-semibold hover:bg-orange-700 transition-colors">
                {{ $t('go_home') }}
            </NuxtLink>
        </div>
        <div v-else class="text-center">
            <div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500 mx-auto mb-4">
            </div>
            <p class="text-gray-500 text-sm">{{ $t('loading_menu') }}</p>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute, useRuntimeConfig, useI18n, useAsyncData, navigateTo } from '#imports'

const route = useRoute()
const config = useRuntimeConfig()
const { t } = useI18n()

const uuid = route.params.uuid as string
const errorMsg = ref('')

definePageMeta({
    layout: false
})

// Resolve QR UUID to restaurant slug via API
const { data, error, pending } = useAsyncData(`resolve-card-${uuid}`, () =>
    $fetch<any>(`${config.public.apiBase}/view/${uuid}`, {
        headers: { 'Accept': 'application/json' }
    }),
    { 
        server: true,
        immediate: true
    }
)

watch(data, (newVal) => {
    if (newVal) {
        handleRedirect(newVal)
    }
}, { immediate: true })

watch(error, (newErr) => {
    if (newErr) {
        if (newErr.statusCode === 404) {
            errorMsg.value = t('error_invalid_card_security') 
        } else {
            errorMsg.value = newErr.data?.message || t('error_fetching_data')
        }
    }
})

async function handleRedirect(res: any) {
    if (res.data?.restaurant_slug) {
        await navigateTo(`/${res.data.restaurant_slug}`, { replace: true })
    } else if (res.redirect_url) {
        try {
            const url = new URL(res.redirect_url)
            await navigateTo(url.pathname + url.search, { replace: true })
        } catch (e) {
            await navigateTo(res.redirect_url, { replace: true, external: true })
        }
    } else {
        errorMsg.value = t('error_invalid_card')
    }
}
</script>
