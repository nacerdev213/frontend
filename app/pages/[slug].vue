<template>
    <div :data-theme="currentTheme" class="min-h-screen">
        <div v-if="pending" class="flex items-center justify-center min-h-screen">
            <div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
        </div>
        <div v-else-if="error || (!pending && !restaurantData)"
            class="flex flex-col items-center justify-center min-h-screen p-6 text-center">
            <h1 class="text-4xl font-bold text-gray-800 mb-4">404</h1>
            <p class="text-gray-600 mb-8">{{ $t('restaurant_not_found') }}</p>
            <NuxtLink to="/" class="px-6 py-3 bg-orange-600 text-white rounded-xl font-semibold">
                {{ $t('go_home') }}
            </NuxtLink>
        </div>
        <div v-else>
            <!-- Category Navigation (Only for digital) -->
            <CategoryNav v-if="menuType === 'digital'" :categories="menuData" :isVisible="showStickyNav"
                :settings="themeSettings" />

            <div v-if="restaurantData" :style="rootStyles">
                <ImageFlipbookTemplate v-if="menuType === 'image'" :images="imageData" :restaurant="restaurantData"
                    :settings="themeSettings" />

                <!-- Branding Footer -->
                <TheFooter v-if="menuType === 'image'" :settings="(restaurantData as any)?.settings" />

                <!-- Case 2: Digital Menu (Dynamic or Traditional) -->
                <component v-else :is="isDynamic ? 'DynamicThemeLoader' : themeComponent" :restaurant="restaurantData"
                    :menu="menuData" :settings="themeSettings" :t_attr="t_attr" @add-to-cart="addToCart">
                    <template #default="{ layoutClasses }">
                        <InteractiveItemsTemplate :menu="menuData" :settings="themeSettings"
                            :layoutClasses="layoutClasses" :t_attr="t_attr" @add-to-cart="addToCart" />
                    </template>
                </component>

                <!-- Branding Footer -->
                <TheFooter :settings="(restaurantData as any)?.settings" />
            </div>

            <!-- Modern Floating Action Buttons (draggable) -->
            <div @pointerdown="onActionsPointerDown" :style="actionsStyle"
                class="flex flex-col gap-4 z-[90] touch-none items-center">
                <!-- Language Switcher -->
                <div class="relative flex flex-col items-center lang-switcher-container">
                    <button @click="showLangMenu = !showLangMenu"
                        class="w-14 h-14 rounded-full bg-white text-slate-700 ring-1 ring-slate-200 shadow-lg flex items-center justify-center hover:bg-white/95 transition-all active:scale-90 group relative border border-slate-200 overflow-hidden">
                        <div class="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent"></div>
                        <img :src="getFlagUrl($i18n.locale)"
                            class="w-7 h-5 rounded-sm object-cover shadow-sm relative z-10" />
                        <span
                            class="absolute right-16 rtl:right-auto rtl:left-16 bg-black/80 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">{{
                                $t('languages.' + $i18n.locale) }}</span>
                    </button>

                    <!-- Language Popover -->
                    <Transition enter-active-class="transition duration-300 ease-out"
                        enter-from-class="transform scale-95 opacity-0 translate-y-4"
                        enter-to-class="transform scale-100 opacity-100 translate-y-0"
                        leave-active-class="transition duration-200 ease-in"
                        leave-from-class="transform scale-100 opacity-100 translate-y-0"
                        leave-to-class="transform scale-95 opacity-0 translate-y-2">
                        <div v-if="showLangMenu"
                            class="absolute bottom-full mb-4 bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border border-slate-100 p-2 flex flex-col gap-1 min-w-[140px] z-[100]">
                            <button v-for="loc in i18nLocales" :key="loc.code" @click="handleLangChange(loc.code)"
                                class="flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 group/lang"
                                :class="$i18n.locale === loc.code ? 'bg-[#05b0ac] text-white' : 'hover:bg-slate-50 text-slate-600'">
                                <img :src="getFlagUrl(loc.code)" class="w-6 h-4 rounded-sm object-cover" />
                                <span class="text-xs font-black uppercase tracking-wider">{{ $t('languages.' + loc.code)
                                    }}</span>
                            </button>
                        </div>
                    </Transition>
                </div>

                <!-- Share Button -->
                <button @click="shareMenu"
                    class="w-14 h-14 rounded-full bg-white text-[#05b0ac] ring-1 ring-slate-200 shadow-lg flex items-center justify-center hover:bg-white/95 transition-all active:scale-90 group relative overflow-hidden border border-slate-200">
                    <div class="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent"></div>
                    <svg class="w-6 h-6 relative z-10" viewBox="0 0 24 24" fill="none"
                        xmlns="http://www.w3.org/2000/svg">
                        <path d="M15 8.25L18.75 12L15 15.75" stroke="currentColor" stroke-width="2"
                            stroke-linecap="round" stroke-linejoin="round" />
                        <path d="M18.75 12H9.75" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                            stroke-linejoin="round" />
                        <path
                            d="M5.25 6.75V17.25C5.25 18.7688 6.48125 20 8 20H16C17.5188 20 18.75 18.7688 18.75 17.25V14.25"
                            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                    <!-- Tooltip -->
                    <!-- Tooltip (Position adjusted for RTL) -->
                    <span
                        class="absolute right-16 rtl:right-auto rtl:left-16 bg-black/80 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">{{
                        $t('share') }}</span>
                </button>

                <!-- Floating Cart Toggle (Only for basic-pro cards) -->
                <button v-if="cardMode === 'basic-pro'" @click="showCheckout = true"
                    class="group relative flex h-16 w-16 items-center justify-center rounded-full bg-[#05b0ac] text-white shadow-2xl transition-all duration-500 hover:scale-110 hover:bg-[#049692] active:scale-95">
                    <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                    <!-- Counter Badge -->
                    <span v-if="items.length > 0"
                        class="absolute -top-1 -right-1 bg-white text-[#05b0ac] text-xs font-black w-6 h-6 rounded-full flex items-center justify-center shadow-lg animate-bounce">
                        {{items.reduce((a, b) => a + b.quantity, 0)}}
                    </span>
                </button>

            </div>


            <Transition name="fade" v-if="cardMode === 'basic-pro'">
                <div v-if="showCheckout"
                    class="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-md p-0 sm:p-4 checkout-modal-root"
                    @click.self="showCheckout = false">
                    <div class="bg-[var(--color-card-bg)] rounded-t-[3rem] sm:rounded-[var(--border-radius)] w-full max-w-xl p-8 sm:p-12 shadow-[0_-20px_80px_rgba(0,0,0,0.15)] sm:shadow-2xl animate-in slide-in-from-bottom duration-500 relative"
                        :style="{ fontFamily: 'var(--font-body)' }"
                        :dir="$i18n.locale === 'ar' ? 'rtl' : 'ltr'">
                        <!-- Top Indicator (Mobile only) -->
                        <div
                            class="absolute top-4 left-1/2 -translate-x-1/2 w-12 h-1.5 bg-slate-100 rounded-full sm:hidden">
                        </div>

                        <div class="flex items-center justify-between mb-10">
                            <div>
                                <h2 class="text-3xl font-black tracking-tight mb-1" :style="{ fontFamily: 'var(--font-heading)', color: 'var(--color-primary)' }">{{ t('cart') }}</h2>
                                <p class="text-xs font-bold opacity-40 uppercase tracking-[0.2em]">{{ items.length
                                    }} {{
                                    $t('items') }}</p>
                            </div>
                            <button @click="showCheckout = false"
                                class="group p-4 bg-slate-50 hover:bg-slate-100 rounded-full transition-all duration-300">
                                <svg class="w-6 h-6 text-slate-400 group-hover:text-slate-600 group-hover:rotate-90 transition-all duration-500"
                                    fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5"
                                        d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <div class="max-h-[45vh] overflow-y-auto mb-10 pe-2 no-scrollbar">
                            <div v-for="item in items" :key="item.id"
                                class="flex items-center gap-4 py-8 border-b border-slate-50 last:border-0">
                                <!-- Item Image Thumbnail -->
                                <div
                                    class="w-16 h-16 shrink-0 rounded-2xl bg-slate-50 overflow-hidden border border-slate-100/50">
                                    <img v-if="item.image_path_sm || item.image_path"
                                        :src="item.image_path_sm || item.image_path"
                                        class="w-full h-full object-cover" />
                                    <div v-else
                                        class="w-full h-full flex items-center justify-center text-xl opacity-20">🍽️
                                    </div>
                                </div>

                                <div class="flex-1 min-w-0">
                                    <h4 class="font-black text-lg mb-1 leading-tight" :style="{ color: 'var(--color-primary)' }">{{
                                        t_attr(item.name) }}</h4>
                                    <p class="text-[11px] font-bold opacity-40 uppercase tracking-widest">
                                        {{ item.price }} {{ $t('common.currency') }} {{ $t('per_item') }}
                                    </p>
                                </div>
                                <div
                                    class="flex flex-col items-end sm:flex-row sm:items-center gap-3 sm:gap-4 shrink-0">
                                    <div class="text-end min-w-[75px] mb-1 sm:mb-0">
                                            {{ (parseFloat(item.price) * item.quantity).toFixed(2) }} {{ $t('common.currency') }}
                                    </div>
                                    <div
                                        class="flex items-center gap-2 bg-slate-50 p-1 rounded-2xl border border-slate-100/50 shadow-sm scale-90 sm:scale-100 origin-right">
                                        <button @click="removeFromCart(item.id)"
                                            class="w-8 h-8 flex items-center justify-center bg-white shadow-sm rounded-[0.7rem] transition-all hover:bg-red-50 hover:text-red-500 text-base font-black">-</button>
                                        <span class="text-xs font-black w-6 text-center text-slate-900">{{ item.quantity
                                            }}</span>
                                        <button @click="addToCart(item)"
                                            class="w-8 h-8 flex items-center justify-center bg-white shadow-sm rounded-[0.7rem] transition-all hover:bg-emerald-50 hover:text-emerald-500 text-base font-black">+</button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="pt-8 space-y-8">
                            <div class="flex items-end justify-between px-1">
                                <div class="space-y-1">
                                    <span class="block text-xs font-black opacity-30 uppercase tracking-[0.3em]">{{
                                        t('total')
                                        }}</span>
                                    <span v-if="tableNumber"
                                        class="inline-flex items-center gap-2 px-3 py-1 bg-slate-50 font-bold rounded-lg text-[10px] uppercase tracking-wider border border-slate-100 italic"
                                        :style="{ color: 'var(--color-accent)' }">
                                        <span
                                            class="w-1.5 h-1.5 rounded-full" :style="{ backgroundColor: 'var(--color-accent)', boxShadow: '0 0 8px var(--color-accent)' }"></span>
                                        {{ t('table') }} {{ tableNumber }}
                                    </span>
                                </div>
                                <span class="text-4xl font-black tracking-tighter drop-shadow-sm" :style="{ color: 'var(--color-accent)' }">{{
                                    total.toFixed(2) }} {{ $t('common.currency') }}</span>
                            </div>

                            <button @click="placeOrder" :disabled="submitting || items.length === 0"
                                class="w-full h-20 rounded-[2rem] font-black uppercase tracking-[0.3em] text-xs shadow-2xl transition-all duration-500 hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:grayscale flex items-center justify-center gap-4 group"
                                :style="{ backgroundColor: 'var(--color-accent)', color: 'var(--text-on-accent)', borderRadius: 'var(--border-radius)' }">
                                <span v-if="submitting"
                                    class="w-6 h-6 border-4 border-white/20 border-t-white rounded-full animate-spin"></span>
                                <span v-else class="flex items-center gap-4">
                                    {{ t('order_now') }}
                                    <svg :class="['w-5 h-5 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1', $i18n.locale === 'ar' ? 'rotate-180' : '']"
                                        fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3"
                                            d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </span>
                            </button>
                        </div>
                    </div>
                </div>
            </Transition>

            <!-- Item Preview Modal -->
            <ItemPreviewModal :item="selectedItem" :isOpen="showItemModal" :categoryName="selectedItemCategory"
                @close="showItemModal = false" @add-to-cart="addToCart" />
        </div>
    </div>
</template>


<script setup lang="ts">
import { ref, computed, watch, provide, onMounted, onUnmounted, reactive, defineAsyncComponent } from 'vue'; import { useSwal } from '#imports'
import ItemPreviewModal from '@/components/themes/ItemPreviewModal.vue'

definePageMeta({
    layout: 'restaurant'
})

const route = useRoute()
const config = useRuntimeConfig()
const { setTheme, applyStyleConfig } = useTheme()
const { items, total, addToCart, removeFromCart, clearCart, tableNumber, tableId, restaurantId } = useCart()

const { locale, locales: i18nLocales, t, setLocale } = useI18n(); const { success, error: swalError, alert: swalAlert } = useSwal()
const { t_attr, fixUrl } = useTranslate()

const showLangMenu = ref(false)
const getFlagUrl = (code: string) => {
    const flagMap: Record<string, string> = { 'ar': 'dz', 'en': 'gb', 'fr': 'fr' }
    return `https://flagcdn.com/w40/${(flagMap[code] || code).toLowerCase()}.png`
}
const handleLangChange = async (code: string) => {
    await setLocale(code)
    showLangMenu.value = false
}

const slug = route.params.slug as string
const isDemo = slug.startsWith('demo-')
const showCheckout = ref(false)
const submitting = ref(false)
const showStickyNav = ref(false)

// Item Preview State
const selectedItem = ref<any>(null)
const selectedItemCategory = ref('')
const showItemModal = ref(false)

const openItemPreview = (item: any, categoryName: string = '') => {
    selectedItem.value = item
    selectedItemCategory.value = categoryName
    showItemModal.value = true
}

provide('openItemPreview', openItemPreview)

// Dynamic Theme State
const themeSettings = ref<ThemeSettings>({ ...defaultSettings })

// Fetch data using useAsyncData
const { data: apiData, pending, error } = await useAsyncData(
    `restaurant-${slug}-${route.query.menu_id || 'active'}`,
    () => {
        let url = `${config.public.apiBase}/public/${slug}`
        const menuId = route.query.menu_id
        const cardId = route.query.card

        const params = new URLSearchParams()
        if (menuId) params.append('menu_id', menuId.toString())
        if (cardId) params.append('card', cardId.toString())

        const queryString = params.toString()
        if (queryString) {
            url += `?${queryString}`
        }
        return $fetch(url)
    },
    {
        lazy: true,
        server: true,
        watch: [() => route.query.menu_id, () => route.query.card]
    }
)

// Watch for initial hardware settings from API
watch(() => apiData.value, (newVal: any) => {
    if (newVal?.theme_settings) {
        themeSettings.value = { ...defaultSettings, ...newVal.theme_settings }
    }
}, { immediate: true })

// Handle scroll for sticky nav visibility
onMounted(() => {
    window.addEventListener('scroll', () => {
        showStickyNav.value = window.scrollY > 20 // Show much earlier
    })
})

// Map and Fix Data
const restaurantData = computed(() => {
    if (isDemo) {
        return { name: t('layout.demo_restaurant'), theme: { slug: slug.replace('demo-', '') }, categories: [] }
    }
    const data = apiData.value as any
    if (!data) return null

    // Helper to fix URLs recursively in an object using runtime config
    const deepFix = (obj: any) => {
        if (!obj || typeof obj !== 'object') return

        const apiBase = config.public.apiBase.replace(/\/api$/, '')
        const legacyUrls = ['localhost:8000', 'be.menuo.net', 'dzqr.test', 'menuo.test']

        for (const key in obj) {
            if (typeof obj[key] === 'string') {
                for (const url of legacyUrls) {
                    if (obj[key].includes(url)) {
                        obj[key] = obj[key].replace(new RegExp(`https?:\\/\\/${url.replace('.', '\\.')}`, 'g'), apiBase)
                        break
                    }
                }
            } else if (typeof obj[key] === 'object') {
                deepFix(obj[key])
            }
        }
    }

    // Clone to avoid mutating original state if needed, though Nuxt data is usually fine to mutate here
    const fixedData = JSON.parse(JSON.stringify(data))
    deepFix(fixedData)

    return fixedData
})

const menuData = computed(() => (restaurantData.value as any)?.categories || [])
const menuType = computed(() => (restaurantData.value as any)?.menu_type || 'digital')
const cardMode = computed(() => (restaurantData.value as any)?.card_mode || 'basic')
const imageData = computed(() => (restaurantData.value as any)?.images || [])
const currentTheme = computed(() => (restaurantData.value as any)?.theme?.slug || (restaurantData.value as any)?.active_menu?.theme?.slug || 'traditional')

// Keep core components as static imports (always needed)
import DynamicThemeLoader from '~/components/themes/DynamicThemeLoader.vue'
import InteractiveItemsTemplate from '~/components/themes/InteractiveItemsTemplate.vue'
import ImageFlipbookTemplate from '~/components/ImageFlipbookTemplate.vue'
import { defaultSettings, type ThemeSettings } from '~/composables/useDynamicTheme'

// Lazy-loaded theme components — only the active one is fetched
const ThemeTraditional = defineAsyncComponent({
    loader: () => import('~/components/themes/Traditional/MenuPage.vue'),
    loadingComponent: { template: '<div class="flex items-center justify-center min-h-[50vh]"><div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div></div>' }
})
const ThemeFastFood = defineAsyncComponent({
    loader: () => import('~/components/themes/FastFood/MenuPage.vue'),
    loadingComponent: { template: '<div class="flex items-center justify-center min-h-[50vh]"><div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div></div>' }
})
const ThemeCafeBakery = defineAsyncComponent({
    loader: () => import('~/components/themes/CafeBakery/MenuPage.vue'),
    loadingComponent: { template: '<div class="flex items-center justify-center min-h-[50vh]"><div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div></div>' }
})
const ThemeFineDining = defineAsyncComponent({
    loader: () => import('~/components/themes/FineDining/MenuPage.vue'),
    loadingComponent: { template: '<div class="flex items-center justify-center min-h-[50vh]"><div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div></div>' }
})
const ThemePizzeria = defineAsyncComponent({
    loader: () => import('~/components/themes/Pizzeria/MenuPage.vue'),
    loadingComponent: { template: '<div class="flex items-center justify-center min-h-[50vh]"><div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div></div>' }
})
const ThemeSeafoodSushi = defineAsyncComponent({
    loader: () => import('~/components/themes/SeafoodSushi/MenuPage.vue'),
    loadingComponent: { template: '<div class="flex items-center justify-center min-h-[50vh]"><div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div></div>' }
})

// Update theme on mount/change
watch(restaurantData, (val: any) => {
    if (val?.is_active === false) {
        navigateTo('/inactive', { replace: true })
        return
    }
    if (val?.id) restaurantId.value = val.id

    // Update active theme
    const theme = val?.theme?.slug || val?.active_menu?.theme?.slug || 'traditional'
    setTheme(theme)
}, { immediate: true })

// Detect table from URL or API response and lock if present
onMounted(() => {
    const tableNum = route.query.table || restaurantData.value?.table_number
    if (tableNum) {
        tableNumber.value = String(tableNum)
    }
})

// Provide cart to themes
provide('addToCart', addToCart)
provide('cardMode', cardMode)
provide('activeTheme', currentTheme)

// Share Menu URL
async function shareMenu() {
    const shareData = {
        title: restaurantData.value?.name || 'Menu',
        text: t('share'),
        url: window.location.href,
    }

    if (navigator.share) {
        try {
            await navigator.share(shareData)
            return
        } catch (error) {
            console.warn('Native share failed, falling back to clipboard:', error)
        }
    }

    try {
        await navigator.clipboard.writeText(window.location.href)
        success(t('share_link_copied'))
    } catch (error) {
        console.error('Clipboard copy failed', error)
        // final fallback prompt
        swalAlert({ title: t('paste_here_to_copy'), text: window.location.href, icon: 'info' })
    }
}

// Draggable floating actions state and handlers
const actionsState = reactive({
    dragging: false,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
    x: null as number | null,
    y: null as number | null,
})

const ACTIONS_KEY = 'floating_actions_pos'

const loadActionsPos = () => {
    try {
        const raw = localStorage.getItem(ACTIONS_KEY)
        if (raw) {
            const p = JSON.parse(raw)
            actionsState.x = typeof p.x === 'number' ? p.x : null
            actionsState.y = typeof p.y === 'number' ? p.y : null
        }
    } catch (e) { }
}

const saveActionsPos = () => {
    try {
        localStorage.setItem(ACTIONS_KEY, JSON.stringify({ x: actionsState.x, y: actionsState.y }))
    } catch (e) { }
}

let actionsMoveHandler: any = null
let actionsUpHandler: any = null

const onActionsPointerDown = (e: PointerEvent) => {
    if ((e as any).button && (e as any).button !== 0) return
    const el = e.currentTarget as HTMLElement
    // initialize to current position if not set
    if (actionsState.x === null || actionsState.y === null) {
        const r = el.getBoundingClientRect()
        actionsState.x = r.left
        actionsState.y = r.top
    }

    actionsState.startX = e.clientX
    actionsState.startY = e.clientY
    actionsState.originX = actionsState.x!
    actionsState.originY = actionsState.y!

    actionsMoveHandler = (ev: PointerEvent) => {
        const dx = ev.clientX - actionsState.startX
        const dy = ev.clientY - actionsState.startY
        if (!actionsState.dragging && Math.hypot(dx, dy) > 6) actionsState.dragging = true
        if (actionsState.dragging) {
            actionsState.x = Math.max(8, actionsState.originX + dx)
            actionsState.y = Math.max(8, actionsState.originY + dy)
            ev.preventDefault()
        }
    }

    actionsUpHandler = (ev: PointerEvent) => {
        if (actionsState.dragging) saveActionsPos()
        actionsState.dragging = false
        window.removeEventListener('pointermove', actionsMoveHandler)
        window.removeEventListener('pointerup', actionsUpHandler)
    }

    window.addEventListener('pointermove', actionsMoveHandler)
    window.addEventListener('pointerup', actionsUpHandler)
}

onMounted(() => {
    // load stored position in browser
    try { loadActionsPos() } catch (e) { }

    // Click outside to close language menu
    window.addEventListener('click', (e) => {
        if (showLangMenu.value && !(e.target as HTMLElement).closest('.lang-switcher-container')) {
            showLangMenu.value = false
        }
    })
})

onUnmounted(() => {
    try {
        if (actionsMoveHandler) window.removeEventListener('pointermove', actionsMoveHandler)
        if (actionsUpHandler) window.removeEventListener('pointerup', actionsUpHandler)
    } catch (e) { }
})

const actionsStyle = computed(() => {
    if (actionsState.x !== null && actionsState.y !== null) {
        return {
            position: 'fixed',
            left: `${actionsState.x}px`,
            top: `${actionsState.y}px`,
            zIndex: 90,
            touchAction: 'none'
        }
    }
    return {
        position: 'fixed',
        right: '24px',
        bottom: '24px',
        zIndex: 90,
        touchAction: 'none'
    }
})

const rootStyles = computed(() => {
    const s = themeSettings.value
    const primary = s.primary_color || '#ffffff'
    const accent = s.accent_color || '#05b0ac'

    return {
        '--color-primary': primary,
        '--color-accent': accent,
        '--color-secondary': s.secondary_color || '#f8fafc',
        '--color-card-bg': s.card_bg || '#ffffff',
        '--text-on-primary': getContrast(primary),
        '--text-on-accent': getContrast(accent),
        '--border-radius': (s.border_radius || 24) + 'px',
        '--font-heading': s.font_heading || "'Inter', sans-serif",
        '--font-body': s.font_body || "'Inter', sans-serif",
        '--header-align': s.header_align || 'left',
        '--item-columns': s.item_style === 'grid' ? 'repeat(auto-fill, minmax(280px, 1fr))' : '1fr',
    }
})

function getContrast(hex: string) {
    if (!hex || hex === 'transparent') return '#000000'
    const c = hex.substring(1)
    const rgb = parseInt(c, 16)
    const r = (rgb >> 16) & 0xff
    const g = (rgb >> 8) & 0xff
    const b = rgb & 0xff
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
    return luminance > 0.6 ? '#000000' : '#ffffff'
}

// Place Order
async function placeOrder() {
    if (items.value.length === 0) return
    submitting.value = true

    if (!navigator.geolocation) {
        swalError(t('geolocation_not_supported') || 'Geolocation is not supported by your browser.')
        submitting.value = false
        return
    }

    try {
        const position = await new Promise<GeolocationPosition>((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resolve, reject, {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0
            })
        })

        const coords = position.coords
        const mapLink = `https://www.google.com/maps?q=${coords.latitude},${coords.longitude}`

        // Build message
        let msg = `*New Order - ${t_attr(restaurantData.value?.name)}*\n\n`
        if (tableNumber.value) msg += `*Table:* ${tableNumber.value}\n`
        msg += `\n*Items:*\n`
        items.value.forEach(item => {
            msg += `- ${item.quantity}x ${t_attr(item.name)} (${(parseFloat(item.price) * item.quantity).toFixed(2)} ${t('common.currency')})\n`
        })
        msg += `\n*Total:* ${total.value.toFixed(2)} ${t('common.currency')}\n`
        msg += `\n*Customer Location:* ${mapLink}`

        const phone = restaurantData.value?.phone
        if (!phone) {
            swalError(t('admin.missing_phone') || 'Restaurant phone number is not set. Cannot send WhatsApp order.')
            return
        }

        // Clean phone number (remove +, spaces, etc)
        const cleanPhone = phone.replace(/\D/g, '')
        const encodedMsg = encodeURIComponent(msg)

        window.open(`https://wa.me/${cleanPhone}?text=${encodedMsg}`, '_blank')

        success(t('order_success_alert'))
        clearCart()
        showCheckout.value = false

    } catch (err: any) {
        console.error('Geolocation error:', err)
        let errMsg = t('geolocation_required') || 'You must allow location access to place an order.'
        if (err.code === 1) errMsg = t('geolocation_denied') || 'Location access denied. Please allow it in your browser settings.'
        if (err.code === 2) errMsg = t('geolocation_unavailable') || 'Location information is unavailable.'
        if (err.code === 3) errMsg = t('geolocation_timeout') || 'The request to get user location timed out.'

        swalError(errMsg)
    } finally {
        submitting.value = false
    }
}

// Dynamically resolve components
const themeComponent = computed(() => {
    const slug = currentTheme.value
    const components: Record<string, any> = {
        'traditional': ThemeTraditional,
        'fast-food': ThemeFastFood,
        'cafe-bakery': ThemeCafeBakery,
        'fine-dining': ThemeFineDining,
        'pizzeria': ThemePizzeria,
        'seafood-sushi': ThemeSeafoodSushi
    }
    return components[slug] || null // Return null if it's dynamic
})

const isDynamic = computed(() => currentTheme.value === 'dynamic')


// SEO
useHead({
    title: computed(() => `${t_attr(restaurantData.value?.name) || t('layout.loading_prefix')} — ${t('menu')}`),
    meta: [
        { name: 'description', content: computed(() => t_attr(restaurantData.value?.description) || '') },
    ],
})
</script>
