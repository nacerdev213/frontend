<template>
  <nav
    v-if="settings?.sticky_nav !== false"
    class="fixed top-0 z-50 w-full transition-all duration-500 transform"
    :class="[
      isVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none',
      isScrolled ? 'bg-white/90 backdrop-blur-2xl shadow-xl' : 'bg-transparent'
    ]"
    :style="navStyles"
  >
    <div class="max-w-4xl mx-auto px-4 py-3">
      <div ref="scrollContainer" class="flex items-center gap-2 overflow-x-auto no-scrollbar scroll-smooth pe-20 md:pe-0">
        <button v-for="category in categories" :key="category.id" 
          @click="scrollToCategory(category)"
          :ref="(el) => setTabRef(el, category.id)"
          class="flex-shrink-0 px-5 py-2.5 rounded-2xl text-[10px] uppercase font-black tracking-widest transition-all duration-300 whitespace-nowrap border relative overflow-hidden group" 
          :class="[
            activeCategory === category.id
              ? (settings?.nav_style === 'underline' ? 'border-b-2 border-x-0 border-t-0 rounded-none' : 'scale-105 shadow-lg shadow-black/5')
              : 'text-slate-500 border-slate-200/50 bg-white/50 hover:bg-white hover:text-slate-900 shadow-sm'
          ]"
          :style="getTabStyle(category.id)">
          <span class="relative z-10" :style="{ fontFamily: 'var(--font-heading)' }">{{ t_attr(category.name) }}</span>
        </button>
        <!-- Horizontal Scroll Spacer for Language Switcher -->
        <div class="flex-shrink-0 w-16 md:hidden h-2"></div>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch, nextTick } from 'vue'
import { useI18n, useTranslate } from '#imports'

const props = defineProps<{
  categories: any[]
  isVisible: boolean
  settings?: any
}>()

const { t_attr } = useTranslate()
const { locale } = useI18n()
const activeCategory = ref<number | string>('')
const isScrolled = ref(false)
const scrollContainer = ref<HTMLElement | null>(null)
const tabs = ref<Map<string | number, HTMLElement>>(new Map())

const setTabRef = (el: any, id: string | number) => {
  if (el) tabs.value.set(id, el)
}

const scrollToCategory = (category: any) => {
  activeCategory.value = category.id
  const id = `category-${category.id}`
  const element = document.getElementById(id)
  
  if (element) {
    // Standard offset for a sticky nav header (approx 80px)
    const yOffset = -90 
    const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset
    window.scrollTo({ top: y, behavior: 'smooth' })
  }
}

const navStyles = computed(() => {
    if (!props.isVisible || !isScrolled.value) return {}
    return {
        borderBottom: `1px solid ${props.settings?.accent_color || '#05b0ac'}20`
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

const getTabStyle = (categoryId: string | number) => {
    if (activeCategory.value !== categoryId) return {}
    const primary = props.settings?.primary_color || '#ffffff'
    const accent = props.settings?.accent_color || '#05b0ac'
    const style = props.settings?.nav_style || 'pills'
    
    const bgColor = primary === '#ffffff' ? accent : primary
    
    if (style === 'underline') {
        return {
            backgroundColor: 'transparent',
            borderColor: accent,
            color: accent,
            borderRadius: '0'
        }
    }

    if (style === 'minimal') {
        return {
            backgroundColor: 'white',
            borderColor: accent,
            color: accent,
            boxShadow: 'none'
        }
    }
    
    return {
        backgroundColor: bgColor,
        borderColor: accent,
        color: getContrast(bgColor)
    }
}

// Auto-scroll active tab into view
watch(activeCategory, async (newId) => {
  await nextTick()
  const activeTab = tabs.value.get(newId)
  if (activeTab && scrollContainer.value) {
    const container = scrollContainer.value
    const tabRect = activeTab.getBoundingClientRect()
    const containerRect = container.getBoundingClientRect()

    // Scroll if tab is out of view horizontally
    if (tabRect.left < containerRect.left || tabRect.right > containerRect.right) {
      activeTab.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center'
      })
    }
  }
})

let observer: IntersectionObserver | null = null

const setupObserver = () => {
  const options = {
    root: null,
    rootMargin: '-100px 0px -70% 0px', // Detect when category starts at top
    threshold: 0
  }

  observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id.replace('category-', '')
        activeCategory.value = isNaN(Number(id)) ? id : Number(id)
      }
    })
  }, options)

  props.categories.forEach((cat) => {
    const el = document.getElementById(`category-${cat.id}`)
    if (el) observer?.observe(el)
  })
}

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  setupObserver()
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  if (observer) observer.disconnect()
})

// Re-setup observer if categories change
watch(() => props.categories, () => {
  if (observer) observer.disconnect()
  nextTick(setupObserver)
}, { deep: true })
</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}

.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

/* RTL Support */
[dir="rtl"] .no-scrollbar {
  direction: rtl;
}
</style>
