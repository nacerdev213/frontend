<template>
  <div
    class="theme-traditional min-h-screen overflow-x-hidden"
    :dir="$i18n.locale === 'ar' ? 'rtl' : 'ltr'"
    :style="{ 
      fontFamily: 'var(--font-body)',
      '--color-primary': settings?.primary_color || '#8b4513',
      '--color-accent': settings?.accent_color || '#efdc9c'
    }"
  >
    <!-- ═══════ HERO HEADER with Parallax ═══════ -->
    <header class="trad-header relative isolate overflow-hidden min-h-[55vh] flex items-end">
      <div class="trad-parallax-bg absolute inset-0 bg-cover bg-center" :style="{ backgroundImage: coverStyle }"></div>

      
      <!-- Grain Overlay -->
      <div class="absolute inset-0 trad-grain opacity-[0.04]"></div>

      <div class="relative z-10 w-full px-6 pb-16 md:px-10 md:pb-20"
        :class="settings?.header_align === 'center' ? 'text-center' : 'text-start'">
        <div class="mx-auto max-w-5xl">
          <div class="flex flex-col" :class="settings?.header_align === 'center' ? 'items-center' : 'items-start'">
            <!-- Logo -->
            <div class="trad-logo-ring relative mb-8">
              <div class="h-24 w-24 md:h-28 md:w-28 rounded-full border-[3px] border-[#efdc9c]/60 bg-[#1a0e08]/40 shadow-[0_20px_60px_rgba(0,0,0,0.4)] overflow-hidden flex items-center justify-center">
                <template v-if="restaurant?.logo">
                  <img :src="restaurant.logo" alt="Logo" class="h-full w-full object-cover" />
                </template>
                <span v-else class="text-4xl text-[#efdc9c]">✦</span>
              </div>
            </div>


            <!-- Restaurant Name -->
            <h1 class="trad-title max-w-4xl text-4xl md:text-6xl font-bold tracking-tight text-[#fff9f1] leading-[1.1]"
              :style="{ fontFamily: 'var(--font-heading)' }">
              {{ t_attr(restaurant?.name) || 'Traditional Restaurant' }}
            </h1>

            <!-- Ornamental Divider -->
            <div class="trad-divider flex items-center gap-4 mt-6">
              <div class="h-px w-12 md:w-20 bg-gradient-to-r from-transparent to-[#efdc9c]/60"></div>
              <span class="text-[#efdc9c] text-lg trad-ornament">❦</span>
              <div class="h-px w-12 md:w-20 bg-gradient-to-l from-transparent to-[#efdc9c]/60"></div>
            </div>

            <!-- Tagline -->
            <p class="mt-6 max-w-xl text-base md:text-lg text-[#d4c4a8] leading-relaxed font-light italic">
              {{ t_attr(restaurant?.tagline) || t_attr(restaurant?.description) || '' }}
            </p>
          </div>
        </div>
      </div>
    </header>

    <!-- ═══════ MENU SECTIONS ═══════ -->
    <main class="relative mx-auto max-w-5xl px-4 md:px-8 -mt-6 pb-20">
      <section v-for="(cat, idx) in menu" :key="cat.id" :id="'category-' + cat.id"
        class="trad-section mb-16 scroll-mt-28">
        
        <!-- Category Header -->
        <div class="trad-cat-header flex flex-col items-center text-center mb-10 pt-8"
          :style="{ animationDelay: `${idx * 120}ms` }">
          <div class="flex items-center gap-4 mb-4">
            <div class="h-px w-10 md:w-16 bg-gradient-to-r from-transparent to-[#8b4513]/25"></div>
            <span class="text-[#8b4513]/40 text-xs">✦</span>
            <div class="h-px w-10 md:w-16 bg-gradient-to-l from-transparent to-[#8b4513]/25"></div>
          </div>
          <h2 class="text-3xl md:text-4xl font-bold text-[#3d1f0e] tracking-tight"
            :style="{ fontFamily: 'var(--font-heading)' }">
            {{ t_attr(cat.name) }}
          </h2>
          <div class="mt-4 w-20 h-[2px] bg-gradient-to-r from-transparent via-[#8b4513]/30 to-transparent rounded-full"></div>
        </div>

        <!-- Items Grid -->
        <div class="grid gap-6" :class="settings?.item_style === 'grid' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'">
          <article v-for="(item, itemIdx) in cat.items" :key="item.id"
            class="trad-card reveal-item group relative rounded-3xl bg-[#fffdf9] border border-[#e8d5c0]/50 p-5 md:p-6 flex flex-col gap-5 cursor-pointer"
            :class="settings?.item_style === 'grid' ? '' : 'sm:flex-row'"
            :style="{ animationDelay: `${itemIdx * 100}ms` }"
            @click="openPreview(item, cat.name)">
            
            <!-- Image -->
            <div v-if="settings?.show_images !== false" 
              class="shrink-0 overflow-hidden rounded-2xl bg-[#f5ebe0]"
              :class="settings?.item_style === 'grid' ? 'h-44 w-full' : 'h-28 w-28 md:h-32 md:w-32'">
              <template v-if="resolveItemImage(item)">
                <img :src="resolveItemImage(item)" class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              </template>
              <div v-else class="h-full w-full flex items-center justify-center">
                <span class="text-4xl opacity-15">🍽</span>
              </div>
            </div>

            <!-- Content -->
            <div class="flex flex-1 flex-col min-w-0">
              <div class="flex items-start justify-between gap-3 mb-2">
                <h3 class="text-xl md:text-2xl font-bold text-[#2c1810] leading-tight group-hover:text-[#8b4513] transition-colors duration-300"
                  :style="{ fontFamily: 'var(--font-heading)' }">
                  {{ t_attr(item.name) }}
                </h3>
                <div class="shrink-0 text-lg font-bold text-[#8b4513] tabular-nums"
                  :style="{ color: 'var(--color-primary)' }">
                  {{ formatPrice(item.price) }} {{ $t('common.currency') }}
                </div>
              </div>

              <!-- Dotted line between name and price (list mode) -->
              <div v-if="settings?.item_style !== 'grid'" class="hidden sm:block h-px bg-[repeating-linear-gradient(90deg,#d4b896_0,#d4b896_4px,transparent_4px,transparent_10px)] opacity-40 my-1"></div>

              <p v-if="t_attr(item.description)" class="text-sm leading-relaxed text-[#8a7260] line-clamp-2 mt-2 italic">
                {{ t_attr(item.description) }}
              </p>

              <!-- Dietary Tags -->
              <div v-if="item.dietary_tags?.length" class="flex flex-wrap gap-1.5 mt-3">
                <span v-for="tag in item.dietary_tags" :key="tag.id" 
                  class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-[#f5ebe0] border border-[#e8d5c0]/50"
                  :style="{ color: tag.color || '#8b4513' }">
                  {{ tag.icon }} {{ t_attr(tag.name) }}
                </span>
              </div>

              <!-- Add to Cart -->
              <div v-if="cardMode === 'basic-pro'" class="mt-auto pt-4">
                <button @click.stop="$emit('addToCart', { ...item, category_name: cat.name })"
                  class="trad-cta h-11 px-6 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2"
                  :style="{ backgroundColor: 'var(--color-primary)', color: 'var(--text-on-primary)', borderRadius: 'var(--border-radius)' }">
                  {{ $t('add_to_cart') }}
                  <span class="text-base leading-none">+</span>
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed, inject } from 'vue'

const cardMode = inject('cardMode', 'basic')
const openPreview = inject('openItemPreview') as any

// Initialize Scroll Reveal
useScrollReveal()

const props = defineProps({
  restaurant: Object,
  menu: Array as any,
  settings: Object
})

const { t_attr } = useTranslate()

const coverStyle = computed(() => {
  const image = props.restaurant?.cover_image
  return image
    ? `url('${image}')`
    : 'linear-gradient(135deg, #8b4513 0%, #b97735 45%, #4a2a18 100%)'
})

const resolveItemImage = (item: any) => item?.image || item?.image_path || null
const formatPrice = (price: string | number) => Number(price || 0).toFixed(2)

defineEmits(['addToCart'])
</script>

<style scoped>
/* ── Base ── */
.theme-traditional {
  background-color: #fff9f1;
  background-image: 
    radial-gradient(circle at 20% 80%, rgba(139, 69, 19, 0.03) 0%, transparent 50%),
    radial-gradient(circle at 80% 20%, rgba(239, 220, 156, 0.05) 0%, transparent 50%);
  scroll-behavior: smooth;
}

/* ── Grain texture (CSS only) ── */
.trad-grain {
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
}

/* ── Parallax Header ── */
.trad-header {
  perspective: 1000px;
}

.trad-parallax-bg {
  transform: scale(1.1);
  will-change: transform;
}

/* ── Logo Ring Animation ── */
.trad-logo-ring::before {
  content: '';
  position: absolute;
  inset: -8px;
  border-radius: 9999px;
  border: 1px solid rgba(239, 220, 156, 0.2);
  animation: trad-ring-pulse 3s ease-in-out infinite;
}

@keyframes trad-ring-pulse {
  0%, 100% { transform: scale(1); opacity: 0.3; }
  50% { transform: scale(1.08); opacity: 0.6; }
}

/* ── Title Entrance ── */
.trad-title {
  animation: trad-title-in 1.2s cubic-bezier(0.22, 1, 0.36, 1) both;
}

@keyframes trad-title-in {
  from { opacity: 0; transform: translateY(30px); filter: blur(8px); }
  to { opacity: 1; transform: translateY(0); filter: blur(0); }
}

/* ── Ornament Spin ── */
.trad-ornament {
  display: inline-block;
  animation: trad-ornament-float 6s ease-in-out infinite;
}

@keyframes trad-ornament-float {
  0%, 100% { transform: rotate(0deg) scale(1); }
  50% { transform: rotate(10deg) scale(1.1); }
}

/* ── Divider Animation ── */
.trad-divider {
  animation: trad-divider-in 1.5s cubic-bezier(0.22, 1, 0.36, 1) 0.4s both;
}

@keyframes trad-divider-in {
  from { opacity: 0; transform: scaleX(0); }
  to { opacity: 1; transform: scaleX(1); }
}

/* ── Category Header ── */
.trad-cat-header {
  animation: trad-fade-up 0.8s cubic-bezier(0.22, 1, 0.36, 1) both;
}

@keyframes trad-fade-up {
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
}

/* ── Item Cards — 3D Lift Effect ── */
.trad-card {
  animation: trad-card-in 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
  transition: transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), 
              box-shadow 0.5s ease,
              border-color 0.3s ease;
  box-shadow: 0 4px 20px rgba(44, 24, 16, 0.04);
}

@keyframes trad-card-in {
  from { opacity: 0; transform: translateY(30px) scale(0.97); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

@keyframes trad-reveal {
  0% { transform: translateY(40px) scale(0.92); opacity: 0; }
  100% { transform: translateY(0) scale(1); opacity: 1; }
}

.trad-reveal {
  opacity: 0;
  animation: trad-reveal 0.9s cubic-bezier(0.25, 1, 0.5, 1) forwards;
}

.trad-card:hover {
  transform: translateY(-6px) scale(1.01);
  box-shadow: 0 24px 48px -12px rgba(139, 69, 19, 0.12), 0 0 0 1px rgba(139, 69, 19, 0.06);
  border-color: rgba(139, 69, 19, 0.15);
}

/* ── CTA Button Glow ── */
.trad-cta {
  box-shadow: 0 4px 14px rgba(139, 69, 19, 0.15);
  transition: all 0.3s ease;
}

.trad-cta:hover {
  box-shadow: 0 8px 28px rgba(139, 69, 19, 0.25);
}

/* ── Respect reduced motion ── */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
</style>
