<template>
    <div
        class="relative inline-block text-left"
        v-click-outside="() => show = false"
        @pointerdown="onPointerDown"
        :style="draggableStyle"
    >
        <button @click="show = !show"
            class="flex items-center gap-2 px-3 py-2 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-lg hover:bg-white/20 hover:border-white/30 transition-all duration-300 group">
            <div class="w-6 h-4 overflow-hidden rounded-sm flex-shrink-0 shadow-sm border border-white/10">
                <img :src="getFlagUrl(locale)" :alt="locale" class="w-full h-full object-cover" />
            </div>
            <svg class="w-3 h-3 text-white/40 group-hover:text-white/70 transition-transform duration-500" :class="{ 'rotate-180': show }"
                fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M19 9l-7 7-7-7" />
            </svg>
        </button>

        <Transition 
            enter-active-class="transition duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
            enter-from-class="transform scale-95 opacity-0 -translate-y-4"
            enter-to-class="transform scale-100 opacity-100 translate-y-0"
            leave-active-class="transition duration-200 ease-in"
            leave-from-class="transform scale-100 opacity-100 translate-y-0"
            leave-to-class="transform scale-95 opacity-0 -translate-y-2">
            <div v-if="show"
                class="absolute mt-3 min-w-[12rem] w-max rounded-2xl bg-[#0a0a0f]/90 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10 z-[100] overflow-hidden p-1.5 space-y-1"
                :class="locale === 'ar' ? 'right-0 origin-top-right text-right' : 'left-0 origin-top-left text-left'">
                <button v-for="loc in localeList" :key="loc.code" @click="handleLocaleChange(loc.code)"
                    class="flex w-full items-center justify-between px-3 py-3 rounded-xl transition-all duration-300 group/item"
                    :class="locale === loc.code ? 'bg-white text-black font-black' : 'text-white/60 hover:bg-white/5 hover:text-white'"
                    :dir="loc.code === 'ar' ? 'rtl' : 'ltr'">
                    <div class="flex items-center gap-3" :class="{ 'flex-row-reverse': loc.code === 'ar' }">
                        <div class="w-6 h-4 overflow-hidden rounded-sm shadow-sm flex-shrink-0">
                            <img :src="getFlagUrl(loc.code)" :alt="loc.name" class="w-full h-full object-cover" />
                        </div>
                        <span class="text-xs font-bold tracking-wider">
                            {{ loc.name }}
                        </span>
                    </div>
                    <div v-if="locale === loc.code" class="w-1.5 h-1.5 rounded-full bg-black animate-pulse flex-shrink-0"></div>
                </button>
            </div>
        </Transition>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, reactive, toRefs } from 'vue'
import { useI18n } from '#imports'

const { locale, locales, t, setLocale } = useI18n()
const show = ref(false)

const getFlagUrl = (code: string) => {
    const flagMap: Record<string, string> = {
        'ar': 'dz',
        'en': 'gb',
        'fr': 'fr'
    }
    const countryCode = flagMap[code] || code
    return `https://flagcdn.com/w40/${countryCode.toLowerCase()}.png`
}

const localeList = computed(() => {
    return (locales.value as any[]).map((loc: any) => {
        const code = loc.code || loc
        return {
            code,
            name: t(`languages.${code}`),
        }
    })
})

const handleLocaleChange = async (code: string) => {
    await setLocale(code)
    show.value = false
}
// ...existing code...


const vClickOutside = {
    mounted(el: any, binding: any) {
        el.clickOutsideEvent = (event: any) => {
            if (!(el === event.target || el.contains(event.target))) {
                binding.value(event)
            }
        }
        document.body.addEventListener('click', el.clickOutsideEvent)
    },
    unmounted(el: any) {
        document.body.removeEventListener('click', el.clickOutsideEvent)
    }
}
// Drag logic (inside script setup)
const state = reactive({
    dragging: false,
    startX: 0,
    startY: 0,
    originX: 16,
    originY: 16,
    x: 16,
    y: 16,
})

const isRtl = computed(() => locale.value === 'ar')

const key = 'lang_switcher_pos'

const load = () => {
    try {
        const raw = localStorage.getItem(key)
        if (raw) {
            const p = JSON.parse(raw)
            state.x = p.x ?? state.x
            state.y = p.y ?? state.y
        }
    } catch (e) {
        // ignore
    }
}

const save = () => {
    try {
        localStorage.setItem(key, JSON.stringify({ x: state.x, y: state.y }))
    } catch (e) {}
}

let moveHandler: any = null
let upHandler: any = null

const onPointerDown = (e: PointerEvent) => {
    if ((e as any).button && (e as any).button !== 0) return
    state.startX = e.clientX
    state.startY = e.clientY
    state.originX = state.x
    state.originY = state.y

    moveHandler = (ev: PointerEvent) => {
        const dx = ev.clientX - state.startX
        const dy = ev.clientY - state.startY
        if (!state.dragging && Math.hypot(dx, dy) > 6) state.dragging = true
        if (state.dragging) {
            // In RTL, moving mouse right (positive dx) means distance from right DECREASES.
            // So we subtract dx in RTL.
            const adjustmentX = isRtl.value ? -dx : dx
            state.x = Math.max(8, state.originX + adjustmentX)
            state.y = Math.max(8, state.originY + dy)
            ev.preventDefault()
        }
    }

    upHandler = (ev: PointerEvent) => {
        if (state.dragging) save()
        state.dragging = false
        window.removeEventListener('pointermove', moveHandler)
        window.removeEventListener('pointerup', upHandler)
    }

    window.addEventListener('pointermove', moveHandler)
    window.addEventListener('pointerup', upHandler)
}

onMounted(load)
onUnmounted(() => {
    try {
        window.removeEventListener('pointermove', moveHandler)
        window.removeEventListener('pointerup', upHandler)
    } catch (e) {}
})

const draggableStyle = computed(() => {
    const style: any = {
        position: 'fixed',
        top: `${state.y}px`,
        zIndex: 1100,
        touchAction: 'none',
    }
    
    if (isRtl.value) {
        style.right = `${state.x}px`
    } else {
        style.left = `${state.x}px`
    }
    
    return style
})

</script>
