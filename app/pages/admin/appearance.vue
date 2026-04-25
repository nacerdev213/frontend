<template>
    <div>
        <!-- Restaurant Selector -->
        <div v-if="restaurants.length > 1" class="mb-8">
            <div class="bg-white rounded-[2rem] border border-slate-100 p-6 shadow-sm flex items-center gap-4">
                <div class="w-12 h-12 rounded-2xl bg-[#05b0ac]/10 flex items-center justify-center text-xl">🏪</div>
                <div class="flex-1">
                    <p class="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] mb-1">{{
                        $t('admin.select_restaurant') }}</p>
                    <select v-model="selectedRestaurantId" @change="onRestaurantChange"
                        class="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-2.5 text-sm font-bold outline-none focus:border-[#05b0ac] transition-colors">
                        <option v-for="r in restaurants" :key="r.id" :value="r.id">{{ t_attr(r.name) || r.name }}
                        </option>
                    </select>
                </div>
            </div>
        </div>

        <h2 class="text-2xl font-bold text-gray-800 mb-8">{{ $t('admin.appearance_title') }}</h2>

        <div v-if="loading" class="flex justify-center p-12">
            <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
        </div>
        <div v-else class="grid grid-cols-1 xl:grid-cols-3 gap-8">
            <!-- Left: Theme Selector -->
            <div class="xl:col-span-2 space-y-8">
                <div
                    class="bg-white rounded-[3rem] border border-slate-100 p-10 shadow-sm relative overflow-hidden group/themes">
                    <!-- Decorative Accent -->
                    <div
                        class="absolute -left-20 -top-20 w-64 h-64 bg-[#05b0ac]/5 rounded-full blur-3xl group-hover/themes:bg-[#05b0ac]/10 transition-colors duration-500">
                    </div>

                    <h3
                        class="relative text-2xl font-black text-slate-900 tracking-tight mb-10 flex items-center gap-4">
                        {{ $t('admin.choose_theme') }}
                        <div class="h-px flex-1 bg-slate-100"></div>
                    </h3>

                    <div class="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <button v-for="theme in availableThemes" :key="theme.slug" @click="selectTheme(theme.slug)"
                            :class="[
                                'relative rounded-[2.5rem] overflow-hidden border transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl group text-left h-full flex flex-col',
                                selectedTheme === theme.slug
                                    ? 'border-[#05b0ac] shadow-2xl shadow-[#05b0ac]/10 bg-[#05b0ac]/5'
                                    : 'border-slate-100 bg-white hover:border-slate-200'
                            ]">
                            <!-- Theme Preview Card Body -->
                            <div class="h-40 relative overflow-hidden group/img">
                                <div class="absolute inset-0 transition-transform duration-700 group-hover/img:scale-110"
                                    :style="{ background: theme.gradient || '#f3f4f6' }"></div>

                                <!-- Decorative UI snippet in preview -->
                                <div class="absolute inset-0 p-4 opacity-40">
                                    <div class="w-full h-2 bg-white/20 rounded-full mb-2"></div>
                                    <div class="w-2/3 h-2 bg-white/20 rounded-full mb-6"></div>
                                    <div class="grid grid-cols-2 gap-2">
                                        <div class="h-10 bg-white/10 rounded-xl"></div>
                                        <div class="h-10 bg-white/10 rounded-xl"></div>
                                    </div>
                                </div>

                                <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
                                    <span
                                        class="text-5xl transition-all duration-500 group-hover:scale-125 group-hover:rotate-6 drop-shadow-2xl">{{
                                        theme.emoji }}</span>
                                </div>



                                <!-- Checkmark for selected -->
                                <div v-if="selectedTheme === theme.slug"
                                    class="absolute top-4 left-4 w-8 h-8 bg-[#05b0ac] rounded-full flex items-center justify-center shadow-lg border-2 border-white scale-110 animate-in zoom-in duration-300">
                                    <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor"
                                        viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3"
                                            d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>

                                <!-- Badge for currently saved theme -->
                                <div v-if="savedTheme === theme.slug && selectedTheme !== theme.slug"
                                    class="absolute top-4 left-4 px-2.5 py-1 bg-emerald-500/80 backdrop-blur-sm text-white text-[8px] font-black uppercase tracking-wider rounded-full border border-white/20">
                                    {{ $t('admin.active_theme') }}
                                </div>
                            </div>

                            <div class="p-6 relative">
                                <div
                                    class="font-black text-slate-900 group-hover:text-[#05b0ac] transition-colors mb-1">
                                    {{ theme.name }}</div>
                                <div class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{{
                                    theme.style }}</div>
                            </div>
                        </button>
                    </div>

                    <div class="mt-12 pt-8 border-t border-slate-100 flex flex-col md:flex-row items-center gap-6">
                        <button @click="saveAppearance" :disabled="saving"
                            class="w-full md:w-auto px-10 py-4 bg-slate-900 text-white rounded-[1.5rem] font-black uppercase text-xs tracking-[0.2em] hover:bg-slate-800 transition-all duration-300 disabled:opacity-30 shadow-xl shadow-slate-200 flex items-center justify-center gap-3 group/btn">
                            <span v-if="saving"
                                class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                            <svg v-else class="w-5 h-5 transition-transform duration-300 group-hover/btn:rotate-12"
                                fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5"
                                    d="M5 13l4 4L19 7" />
                            </svg>
                            {{ saving ? $t('admin.saving') : $t('admin.save_changes') }}
                        </button>
                        <p v-if="message"
                            :class="['text-[10px] font-black uppercase tracking-widest', message.type === 'success' ? 'text-emerald-500' : 'text-rose-500']">
                            {{ message.text }}
                        </p>
                    </div>
                </div>
            </div>
        </div>

        <!-- Right: Live Preview -->
        <div class="xl:col-span-1">
            <div class="sticky top-12">
                <div class="relative group/preview mb-6">
                    <div
                        class="absolute -inset-4 bg-slate-200/20 rounded-[4rem] blur-2xl group-hover/preview:bg-[#05b0ac]/10 transition-colors duration-500">
                    </div>
                    <h3 class="relative text-2xl font-black text-slate-900 tracking-tight flex items-center gap-4">
                        {{ $t('admin.live_preview') }}
                        <div class="h-px flex-1 bg-slate-100"></div>
                    </h3>
                </div>

                <div
                    class="bg-white rounded-[3.5rem] p-4 shadow-2xl shadow-slate-200 border border-slate-100 relative overflow-hidden group/device">
                    <!-- Camera Notch Mockup -->
                    <div
                        class="absolute top-8 left-1/2 -translate-x-1/2 w-24 h-6 bg-slate-50 rounded-full z-20 border border-slate-100 flex items-center justify-center">
                        <div class="w-1.5 h-1.5 rounded-full bg-slate-200"></div>
                    </div>

                    <div class="rounded-[2.8rem] overflow-hidden bg-slate-50 relative border-4 border-slate-50"
                        style="height: 600px" :data-theme="selectedTheme" ref="previewFrame">
                        <div class="h-full overflow-y-auto preview-container scrollbar-hide" :style="previewStyles">
                            <!-- Preview Header -->
                            <div class="pt-16 pb-10 px-6 text-center" :style="{ background: previewBg }">
                                <div
                                    class="w-20 h-20 rounded-[2.5rem] mx-auto mb-4 flex items-center justify-center text-4xl shadow-2xl overflow-hidden bg-white/20 backdrop-blur-xl border border-white/30 transition-transform duration-500 group-hover/device:scale-110">
                                    <img v-if="currentRestaurant?.logo" :src="currentRestaurant.logo"
                                        class="w-full h-full object-cover" />
                                    <span v-else>🍽️</span>
                                </div>
                                <h4 class="text-2xl font-black mb-1"
                                    :style="{ color: previewTextColor, fontFamily: previewFontHeading }">
                                    {{ t_attr(currentRestaurant?.name) || 'My Restaurant' }}
                                </h4>
                                <div class="w-8 h-1 bg-white/30 mx-auto rounded-full mb-2"></div>
                                <p class="text-sm font-medium opacity-70 leading-relaxed px-4"
                                    :style="{ color: previewTextColor, fontFamily: previewFontBody }">
                                    {{ t_attr(currentRestaurant?.description) ?
                                        (t_attr(currentRestaurant.description).substring(0, 60) + '...') :
                                    'A wonderful dining experience with fresh ingredients.' }}
                                </p>
                            </div>

                            <!-- Preview Menu Items -->
                            <div class="p-6 space-y-4" :style="{ background: previewSurfaceBg }">
                                <div class="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-black/5 text-[10px] font-black uppercase tracking-[0.2em] mb-2"
                                    :style="{ color: previewPrimaryColor, fontFamily: previewFontHeading }">
                                    {{ $t('admin.menu_preview') }}
                                </div>
                                <div v-for="item in previewItems" :key="item.name"
                                    class="rounded-[2rem] p-4 flex items-center gap-4 shadow-sm border transition-transform duration-300 hover:scale-[1.02]"
                                    :style="{ background: previewCardBg, borderColor: `${previewPrimaryColor}10` }">
                                    <div
                                        class="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-2xl shadow-inner">
                                        {{ item.emoji }}
                                    </div>
                                    <div class="flex-1 min-w-0">
                                        <div class="font-black text-sm"
                                            :style="{ color: previewTextColor, fontFamily: previewFontBody }">{{
                                                item.name }}</div>
                                        <div class="text-[10px] font-bold opacity-40 uppercase tracking-tighter"
                                            :style="{ color: previewTextColor }">{{
                                                item.desc }}</div>
                                    </div>
                                    <div class="font-black text-base"
                                        :style="{ color: previewPrimaryColor, fontFamily: previewFontHeading }">{{
                                            item.price }}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'



definePageMeta({
    layout: 'admin',
    middleware: ['auth']
})
const api = useApi()
const { restaurant, restaurants, fetchUser } = useAuth()
const { setTheme, resetCustomStyles, fontPairs, themeDefaults } = useTheme()
const { t } = useI18n()
const { t_attr } = useTranslate()

useHead({ title: `${t('admin.appearance_title')} — DZQR` })

const loading = ref(true)
const saving = ref(false)
const message = ref<{ text: string; type: 'success' | 'error' } | null>(null)
const selectedTheme = ref('traditional')
const savedTheme = ref('traditional')
const selectedRestaurantId = ref<number | null>(null)

// Current restaurant (either the one in the selector, or the active one)
const currentRestaurant = computed(() => {
    if (selectedRestaurantId.value && restaurants.value.length > 1) {
        return restaurants.value.find(r => r.id === selectedRestaurantId.value) || restaurant.value
    }
    return restaurant.value
})
const availableThemes = [
    { name: 'Traditional', slug: 'traditional', emoji: '🍷', style: 'Classic & Warm', gradient: 'linear-gradient(135deg, #2c3e50, #bdc3c7)' },
    { name: 'Fast Food', slug: 'fast-food', emoji: '🍔', style: 'Vibrant & Quick', gradient: 'linear-gradient(135deg, #ff4757, #ffa502)' },
    { name: 'Cafe & Bakery', slug: 'cafe-bakery', emoji: '☕', style: 'Cozy & Sweet', gradient: 'linear-gradient(135deg, #deb887, #8b4513)' },
    { name: 'Fine Dining', slug: 'fine-dining', emoji: '✨', style: 'Elegant & Premium', gradient: 'linear-gradient(135deg, #1a1a2e, #C9A84C)' },
    { name: 'Pizzeria', slug: 'pizzeria', emoji: '🍕', style: 'Woodfired & Hot', gradient: 'linear-gradient(135deg, #ff6b6b, #c0392b)' },
    { name: 'Seafood & Sushi', slug: 'seafood-sushi', emoji: '🍣', style: 'Fresh & Ocean', gradient: 'linear-gradient(135deg, #0f0f1a, #0ea5e9)' },
]

const previewItems = [
    { name: 'Caesar Salad', emoji: '🥗', desc: 'Fresh romaine, parmesan', price: '$12' },
    { name: 'Bruschetta', emoji: '🍅', desc: 'Toasted bread, tomatoes', price: '$9' },
    { name: 'Soup du Jour', emoji: '🥣', desc: 'Chef\'s daily special', price: '$8' },
]

onMounted(async () => {
    try {
        const route = useRoute()
        const queryId = route.query.restaurantId

        if (queryId) {
            selectedRestaurantId.value = Number(queryId)
            // Update the global active restaurant context
            const activeId = useCookie('active_restaurant_id', { maxAge: 60 * 60 * 24 * 30, path: '/' })
            activeId.value = String(queryId)

            await onRestaurantChange()
        } else {
            selectedRestaurantId.value = (restaurant.value as any)?.id || null
            const res = await api.get('/restaurant')
            if (res.theme) {
                selectedTheme.value = res.theme.slug
                savedTheme.value = res.theme.slug
            }
        }
    } catch (e) {
        console.error('Failed to fetch appearance settings', e)
    } finally {
        loading.value = false
    }
})

async function onRestaurantChange() {
    loading.value = true
    try {
        const res = await api.get('/restaurant', {
            headers: { 'X-Restaurant-ID': String(selectedRestaurantId.value) }
        }) as any
        if (res.theme) {
            selectedTheme.value = res.theme.slug
            savedTheme.value = res.theme.slug
        } else {
            selectedTheme.value = 'traditional'
            savedTheme.value = 'traditional'
        }
    } catch (e) {
        console.error('Failed to fetch restaurant', e)
    } finally {
        loading.value = false
    }
}

// Computed preview styles
const previewBg = computed(() => {
    const defaults = themeDefaults[selectedTheme.value]
    if (!defaults) return `linear-gradient(135deg, #000000, #ffffff40)`
    return `linear-gradient(135deg, ${defaults?.secondary || '#000000'}, ${defaults?.primary || '#ffffff'}40)`
})

const previewSurfaceBg = computed(() => themeDefaults[selectedTheme.value]?.surfaceAlt || '#f8f6f0')
const previewCardBg = computed(() => themeDefaults[selectedTheme.value]?.card || '#ffffff')
const previewTextColor = computed(() => themeDefaults[selectedTheme.value]?.text || '#1a1a2e')
const previewPrimaryColor = computed(() => themeDefaults[selectedTheme.value]?.primary || '#000000')

const previewFontHeading = computed(() => {
    return fontPairs[selectedTheme.value]?.heading || "'Inter', sans-serif"
})

const previewFontBody = computed(() => {
    return fontPairs[selectedTheme.value]?.body || "'Inter', sans-serif"
})

const previewStyles = computed(() => {
    const defaults = themeDefaults[selectedTheme.value]
    if (!defaults) return {}
    return {
        '--color-primary': defaults.primary,
        '--color-secondary': defaults.secondary,
        '--color-accent': defaults.accent,
    }
})

function selectTheme(slug: string) {
    selectedTheme.value = slug
    setTheme(slug)
    resetCustomStyles()
}

async function saveAppearance() {
    saving.value = true
    message.value = null
    try {
        const headers: Record<string, string> = {}
        if (selectedRestaurantId.value) {
            headers['X-Restaurant-ID'] = String(selectedRestaurantId.value)
        }
        await api.put('/restaurant/appearance', {
            theme_slug: selectedTheme.value,
        }, { headers })
        savedTheme.value = selectedTheme.value
        await fetchUser()
        message.value = { text: t('admin.appearance_saved'), type: 'success' }
    } catch (e) {
        console.error('Failed to save appearance:', e)
        message.value = { text: t('admin.appearance_failed'), type: 'error' }
    } finally {
        saving.value = false
    }
}
</script>
