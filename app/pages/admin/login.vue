<template>
    <div :dir="locale === 'ar' ? 'rtl' : 'ltr'"
        class="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center p-4 overflow-hidden">

        <!-- Language Switcher -->
        <div class="fixed top-6 right-6 lg:right-auto lg:left-6 z-50">
            <LanguageSwitcher />
        </div>

        <div class="w-full max-w-md relative z-10">
            <div class="text-center mb-8">
                <h1
                    class="text-3xl font-bold bg-gradient-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent">
                    DZQR
                </h1>
                <p class="text-gray-400 text-sm mt-2">{{ $t('login_subtitle') }}</p>
            </div>

            <div class="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8">
                <div v-if="error"
                    class="mb-6 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl px-4 py-3 text-sm">
                    {{ error }}
                </div>

                <div class="space-y-5">
                    <div>
                        <label class="text-sm font-medium text-gray-300 mb-1.5 block">{{ $t('email') }}</label>
                        <input v-model="form.email" type="email"
                            class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm focus:border-orange-500 focus:outline-none transition-colors"
                            :placeholder="$t('email')" />
                    </div>
                    <div>
                        <label class="text-sm font-medium text-gray-300 mb-1.5 block">{{ $t('password') }}</label>
                        <input v-model="form.password" type="password"
                            class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm focus:border-orange-500 focus:outline-none transition-colors"
                            :placeholder="$t('password')" @keyup.enter="handleLogin" />
                    </div>

                    <button @click="handleLogin" :disabled="loading"
                        class="w-full bg-gradient-to-r from-orange-500 to-pink-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg hover:shadow-orange-500/30 transition-all duration-300 disabled:opacity-50 mt-2">
                        {{ loading ? $t('signing_in') : $t('login') }}
                    </button>
                </div>

                <!-- <div v-if="!route.query.card" class="mt-6 text-center">
                    <span class="text-gray-400 text-sm">{{ $t('dont_have_account') }} </span>
                    <NuxtLink :to="{ path: '/admin/register', query: $route.query }"
                        class="text-orange-400 hover:text-orange-300 text-sm font-medium transition-colors">
                        {{ $t('create_one') }}
                    </NuxtLink>
                </div> -->

                <!-- Highlighted Create Account for Card Activation -->
                <div v-if="route.query.card" class="mt-8 border-t border-white/10 pt-6">
                    <p class="text-center text-gray-400 text-sm mb-4">{{ $t('dont_have_account') }}</p>
                    <NuxtLink :to="{ path: '/admin/register', query: $route.query }"
                        class="block w-full text-center bg-white text-gray-900 py-3.5 rounded-xl font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg">
                        {{ $t('create_one') }}
                    </NuxtLink>
                </div>
            </div>

        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useAuth, useHead, navigateTo, useRoute, useI18n, useCookie } from '#imports'

definePageMeta({
    layout: false,
    middleware: ['guest']
})
const { login } = useAuth()
const route = useRoute()
const { t, locale } = useI18n()

useHead({ title: `${t('auth.login')} — DZQR` })

const loading = ref(false)
const error = ref('')
const form = ref({ email: '', password: '' })
const cardUuid = ref('')

onMounted(() => {
    if (route.query.card) {
        cardUuid.value = route.query.card as string
    }
})

async function handleLogin() {
    if (!form.value.email || !form.value.password) {
        error.value = t('fill_all_fields')
        return
    }
    loading.value = true
    error.value = ''
    try {
        await login(form.value.email, form.value.password, cardUuid.value) // Pass card UUID

        // Handle redirection
        const intended = useCookie('auth_intended', { path: '/' })
        if (intended.value) {
            const dest = intended.value
            intended.value = null // Clear cookie
            navigateTo(dest)
        } else if (cardUuid.value) {
            navigateTo({ path: '/activate/' + cardUuid.value })
        } else {
            navigateTo('/admin')
        }
    } catch (e: any) {
        error.value = e?.data?.message || t('invalid_credentials')
    } finally {
        loading.value = false
    }
}
</script>
