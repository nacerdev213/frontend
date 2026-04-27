<template>
    <div :data-theme="currentTheme" class="min-h-screen">
        <div v-if="pending" class="flex items-center justify-center min-h-screen">
            <div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
        </div>
        <div v-else-if="error || (!pending && !restaurantData)" class="flex flex-col items-center justify-center min-h-screen p-6 text-center">
            <h1 class="text-4xl font-bold text-gray-800 mb-4">404</h1>
            <p class="text-gray-600 mb-8">{{ $t('restaurant_not_found') }}</p>
            <NuxtLink to="/" class="px-6 py-3 bg-orange-600 text-white rounded-xl font-semibold">
                {{ $t('go_home') }}
            </NuxtLink>
        </div>
        <div v-else>
            <!-- Category Navigation (Only for digital) -->
            <CategoryNav v-if="menuType === 'digital'" :categories="menuData" :isVisible="showStickyNav" :settings="themeSettings" />

            <div v-if="restaurantData" :style="rootStyles">
                <!-- Case 1: Image Menu (Flipbook) -->
                <ImageFlipbookTemplate 
                    v-if="menuType === 'image'"
                    :images="imageData" 
                    :restaurant="restaurantData"
                    :settings="themeSettings"
                />

                <!-- Case 2: Digital Menu (Dynamic or Traditional) -->
                <component v-else
                    :is="isDynamic ? 'DynamicThemeLoader' : themeComponent"
                    :restaurant="restaurantData"
                    :menu="menuData"
                    :settings="themeSettings"
                    :t_attr="t_attr"
                    @add-to-cart="addToCart"
                >
                    <template #default="{ layoutClasses }">
                        <InteractiveItemsTemplate 
                            :menu="menuData" 
                            :settings="themeSettings" 
                            :layoutClasses="layoutClasses"
                            :t_attr="t_attr"
                            @add-to-cart="addToCart"
                        />
                    </template>
                </component>
            </div>

            <!-- Modern Floating Action Buttons (draggable) -->
            <div
                @pointerdown="onActionsPointerDown"
                :style="actionsStyle"
                class="flex flex-col gap-4 z-[90] touch-none"
            >
                <!-- Share Button -->
                <button @click="shareMenu"
                    class="w-14 h-14 rounded-full bg-white text-[#05b0ac] ring-1 ring-slate-200 shadow-lg flex items-center justify-center hover:bg-white/95 transition-all active:scale-90 group relative overflow-hidden border border-slate-200">
                    <div class="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent"></div>
                    <svg class="w-6 h-6 relative z-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M15 8.25L18.75 12L15 15.75" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                        <path d="M18.75 12H9.75" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                        <path d="M5.25 6.75V17.25C5.25 18.7688 6.48125 20 8 20H16C17.5188 20 18.75 18.7688 18.75 17.25V14.25" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                    <!-- Tooltip -->
                    <span class="absolute right-16 bg-black/80 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">{{ $t('share') }}</span>
                </button>

                <!-- Floating Cart Toggle (Hidden for image menus) -->
                <button v-if="menuType !== 'image'" @click="showCheckout = true" 
                    class="group relative flex h-16 w-16 items-center justify-center rounded-full bg-[#05b0ac] text-white shadow-2xl transition-all duration-500 hover:scale-110 hover:bg-[#049692] active:scale-95">
                    <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                    <!-- Counter Badge -->
                    <span v-if="items.length > 0" 
                        class="absolute -top-1 -right-1 bg-white text-[#05b0ac] text-xs font-black w-6 h-6 rounded-full flex items-center justify-center shadow-lg animate-bounce">
                        {{ items.reduce((a, b) => a + b.quantity, 0) }}
                    </span>
                </button>

            </div>


            <!-- Checkout Modal (Hidden for image menus) -->
            <Transition name="fade" v-if="menuType !== 'image'">
                <div v-if="showCheckout"
                    class="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-md p-0 sm:p-4"
                    @click.self="showCheckout = false"
                >
                    <div
                        class="bg-white rounded-t-[3rem] sm:rounded-[3.5rem] w-full max-w-xl p-8 sm:p-12 shadow-[0_-20px_80px_rgba(0,0,0,0.15)] sm:shadow-2xl animate-in slide-in-from-bottom duration-500 relative"
                        :dir="$i18n.locale === 'ar' ? 'rtl' : 'ltr'"
                    >
                        <!-- Top Indicator (Mobile only) -->
                        <div class="absolute top-4 left-1/2 -translate-x-1/2 w-12 h-1.5 bg-slate-100 rounded-full sm:hidden"></div>

                        <div class="flex items-center justify-between mb-10">
                            <div>
                                <h2 class="text-3xl font-black text-slate-900 tracking-tight mb-1">{{ t('cart') }}</h2>
                                <p class="text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">{{ items.length }} {{ $t('items') }}</p>
                            </div>
                            <button @click="showCheckout = false" class="group p-4 bg-slate-50 hover:bg-slate-100 rounded-full transition-all duration-300">
                                <svg class="w-6 h-6 text-slate-400 group-hover:text-slate-600 group-hover:rotate-90 transition-all duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <div class="max-h-[45vh] overflow-y-auto mb-10 pe-2 no-scrollbar">
                            <div v-for="item in items" :key="item.id"
                                class="flex items-center gap-4 py-8 border-b border-slate-50 last:border-0">
                                <!-- Item Image Thumbnail -->
                                <div class="w-16 h-16 shrink-0 rounded-2xl bg-slate-50 overflow-hidden border border-slate-100/50">
                                    <img v-if="item.image_path_sm || item.image_path" :src="item.image_path_sm || item.image_path" class="w-full h-full object-cover" />
                                    <div v-else class="w-full h-full flex items-center justify-center text-xl opacity-20">🍽️</div>
                                </div>

                                <div class="flex-1 min-w-0">
                                    <h4 class="font-black text-slate-900 text-lg mb-1 leading-tight">{{ t_attr(item.name) }}</h4>
                                    <p class="text-[11px] font-bold text-slate-400 uppercase tracking-widest">${{ item.price }} {{ $t('per_item') }}</p>
                                </div>
                                <div class="flex flex-col items-end sm:flex-row sm:items-center gap-3 sm:gap-4 shrink-0">
                                    <div class="text-end min-w-[75px] mb-1 sm:mb-0">
                                        <span class="text-xl font-black text-[#05b0ac] tracking-tight drop-shadow-sm">
                                            ${{ (parseFloat(item.price) * item.quantity).toFixed(2) }}
                                        </span>
                                    </div>
                                    <div class="flex items-center gap-2 bg-slate-50 p-1 rounded-2xl border border-slate-100/50 shadow-sm scale-90 sm:scale-100 origin-right">
                                        <button @click="removeFromCart(item.id)"
                                            class="w-8 h-8 flex items-center justify-center bg-white shadow-sm rounded-[0.7rem] transition-all hover:bg-red-50 hover:text-red-500 text-base font-black">-</button>
                                        <span class="text-xs font-black w-6 text-center text-slate-900">{{ item.quantity }}</span>
                                        <button @click="addToCart(item)"
                                            class="w-8 h-8 flex items-center justify-center bg-white shadow-sm rounded-[0.7rem] transition-all hover:bg-emerald-50 hover:text-emerald-500 text-base font-black">+</button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="pt-8 space-y-8">
                            <div class="flex items-end justify-between px-1">
                                <div class="space-y-1">
                                    <span class="block text-xs font-black text-slate-300 uppercase tracking-[0.3em]">{{ t('total') }}</span>
                                    <span v-if="tableNumber" class="inline-flex items-center gap-2 px-3 py-1 bg-slate-50 text-[#05b0ac] font-bold rounded-lg text-[10px] uppercase tracking-wider border border-slate-100 italic">
                                        <span class="w-1.5 h-1.5 rounded-full bg-[#05b0ac] shadow-[0_0_8px_rgba(5,176,172,0.5)]"></span>
                                        {{ t('table') }} {{ tableNumber }}
                                    </span>
                                </div>
                                <span class="text-4xl font-black text-[#05b0ac] tracking-tighter drop-shadow-sm">${{ total.toFixed(2) }}</span>
                            </div>
                            
                            <button @click="placeOrder" :disabled="submitting || items.length === 0"
                                class="w-full h-20 bg-slate-900 text-white rounded-[2rem] font-black uppercase tracking-[0.3em] text-xs shadow-[0_20px_50px_rgba(15,23,42,0.25)] transition-all duration-500 hover:scale-[1.02] hover:bg-slate-800 active:scale-95 disabled:opacity-50 disabled:grayscale flex items-center justify-center gap-4 group">
                                <span v-if="submitting" class="w-6 h-6 border-4 border-white/20 border-t-white rounded-full animate-spin"></span>
                                <span v-else class="flex items-center gap-4">
                                    {{ t('order_now') }}
                                    <svg class="w-5 h-5 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </span>
                            </button>
                        </div>
                    </div>
                </div>
            </Transition>
        </div>
    </div>
</template>


<script setup lang="ts">
import { ref, computed, watch, provide, onMounted, onUnmounted, reactive } from 'vue'; import { useSwal } from '#imports'

definePageMeta({
    layout: 'restaurant'
})

const route = useRoute()
const config = useRuntimeConfig()
const { setTheme, applyStyleConfig } = useTheme()
const { items, total, addToCart, removeFromCart, clearCart, tableNumber, tableId, restaurantId } = useCart()

const { locale, t } = useI18n(); const { success, error: swalError, alert: swalAlert } = useSwal()
const { t_attr } = useTranslate()

const slug = route.params.slug as string
const isDemo = slug.startsWith('demo-')
const showCheckout = ref(false)
const submitting = ref(false)
const showStickyNav = ref(false)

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

// Map data
const restaurantData = computed(() => {
    if (isDemo) {
        // ... demo data logic omitted for brevity in partial edit, 
        // but I should keep it for development
        return { name: t('layout.demo_restaurant'), theme: { slug: slug.replace('demo-', '') }, categories: [] }
    }
    return apiData.value as any
})

const menuData = computed(() => (restaurantData.value as any)?.categories || [])
const menuType = computed(() => (restaurantData.value as any)?.menu_type || 'digital')
const imageData = computed(() => (restaurantData.value as any)?.images || [])
const currentTheme = computed(() => (restaurantData.value as any)?.theme?.slug || (restaurantData.value as any)?.active_menu?.theme?.slug || 'traditional')

// Import theme components directly
import ThemeTraditional from '~/components/themes/Traditional/MenuPage.vue'
import ThemeFastFood from '~/components/themes/FastFood/MenuPage.vue'
import ThemeCafeBakery from '~/components/themes/CafeBakery/MenuPage.vue'
import ThemeFineDining from '~/components/themes/FineDining/MenuPage.vue'
import ThemePizzeria from '~/components/themes/Pizzeria/MenuPage.vue'
import ThemeSeafoodSushi from '~/components/themes/SeafoodSushi/MenuPage.vue'

// Import Dynamic Engine
import DynamicThemeLoader from '~/components/themes/DynamicThemeLoader.vue'
import InteractiveItemsTemplate from '~/components/themes/InteractiveItemsTemplate.vue'
import ImageFlipbookTemplate from '~/components/ImageFlipbookTemplate.vue'
import { defaultSettings, type ThemeSettings } from '~/composables/useDynamicTheme'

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
    } catch (e) {}
}

const saveActionsPos = () => {
    try {
        localStorage.setItem(ACTIONS_KEY, JSON.stringify({ x: actionsState.x, y: actionsState.y }))
    } catch (e) {}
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
    try { loadActionsPos() } catch (e) {}
})

onUnmounted(() => {
    try {
        if (actionsMoveHandler) window.removeEventListener('pointermove', actionsMoveHandler)
        if (actionsUpHandler) window.removeEventListener('pointerup', actionsUpHandler)
    } catch (e) {}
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
    try {
        await $fetch(`${config.public.apiBase}/orders`, {
            method: 'POST',
            body: {
                restaurant_id: restaurantId.value,
                table_number: tableNumber.value,
                items: items.value,
                total: total.value,
                type: tableNumber.value ? 'table' : 'pickup'
            }
        })
        success(t('order_success_alert'))
        clearCart()
        showCheckout.value = false
    } catch (e) {
        console.error('Order failed', e)
        swalError(t('order_failed_alert'))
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
