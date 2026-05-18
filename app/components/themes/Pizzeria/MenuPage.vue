<template>
  <div
    class="pizza-theme min-h-screen overflow-x-hidden pb-24 pt-6 antialiased"
    :dir="$i18n.locale === 'ar' ? 'rtl' : 'ltr'"
  >
    <!-- ═══════ POSTER-STYLE HEADER ═══════ -->
    <header class="relative isolate overflow-hidden px-4 pb-12 pt-8 md:px-8">
      <div class="mx-auto max-w-5xl pizza-poster rounded-[3rem] border-4 border-black bg-white shadow-[0_30px_70px_rgba(0,0,0,0.3)] overflow-hidden">
        <!-- Red Accent Bar -->
        <div class="h-4 bg-[#ce2b37]"></div>
        
        <!-- Cover Image -->
        <div class="relative h-[280px] md:h-[350px] overflow-hidden">
          <div class="absolute inset-0 z-0">
            <div class="absolute inset-0 bg-cover bg-center" :style="{ backgroundImage: coverStyle }"></div>
            <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
          </div>
          
          <!-- Elegant Overlay -->
          <div class="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
        </div>

        <!-- Restaurant Info -->
        <div class="relative px-6 pb-10 md:px-12 -mt-20">
          <div class="flex flex-col" 
            :class="settings?.header_align === 'center' ? 'items-center text-center' : 'items-start text-start'">
            <!-- Logo -->
            <div class="pizza-logo relative mb-6">
              <div class="relative h-32 w-32 md:h-40 md:w-40 overflow-hidden rounded-full border-[6px] border-[#ce2b37] bg-white shadow-[0_20px_40px_rgba(0,0,0,0.2)]">
                <template v-if="restaurant?.logo">
                  <img :src="restaurant.logo" alt="Logo" class="h-full w-full object-cover" />
                </template>
                <span v-else class="flex h-full w-full items-center justify-center text-6xl">🍕</span>
              </div>
            </div>

            <h1 class="pizza-title max-w-3xl text-5xl md:text-7xl font-black uppercase tracking-tighter text-black leading-[0.9]"
              :style="{ fontFamily: 'var(--font-heading)' }">
              {{ t_attr(restaurant?.name) || 'Pizzeria' }}
            </h1>
            
            <p v-if="t_attr(restaurant?.tagline) || t_attr(restaurant?.description)"
              class="pizza-tagline mt-6 max-w-lg rounded-xl bg-[#ce2b37] px-6 py-3 text-sm md:text-lg font-bold text-white shadow-lg">
              {{ t_attr(restaurant?.tagline) || t_attr(restaurant?.description) }}
            </p>
          </div>
        </div>
      </div>
    </header>

    <!-- ═══════ MENU SECTIONS ═══════ -->
    <main class="mx-auto max-w-5xl px-4 md:px-8">
      <section v-for="(cat, catIdx) in menu" :key="cat.id" :id="'category-' + cat.id" class="mb-12 scroll-mt-28">
        <div class="pizza-section relative overflow-hidden rounded-[2rem] border border-[#e8c9a8]/30 bg-white/90 p-5 md:p-8 hardware-accelerated"
          :style="{ transform: 'none' }">
          
          <!-- Top Premium Gradient Bar -->
          <div class="absolute inset-x-0 top-0 h-2.5 bg-gradient-to-r from-[#ce2b37] via-[#8b1d25] to-[#ce2b37] rounded-t-[2rem] shadow-sm"></div>
          
          <!-- Category Header -->
          <div class="pizza-cat mb-10 flex flex-col gap-4"
            :class="settings?.header_align === 'center' ? 'items-center text-center' : 'md:flex-row md:items-center md:justify-between'"
            :style="{ animationDelay: `${catIdx * 100}ms` }">
            <div class="flex items-center gap-5">
              <div class="h-14 w-3 bg-gradient-to-b from-[#ce2b37] to-black rounded-full shadow-[0_0_15px_rgba(206,43,55,0.4)]"></div>
              <h2 class="text-4xl md:text-6xl font-black uppercase tracking-tighter text-black drop-shadow-sm" :style="{ fontFamily: 'var(--font-heading)' }">
                {{ t_attr(cat.name) }}
              </h2>
            </div>
            <div class="rounded-full bg-[#ce2b37] px-5 py-2 text-xs font-black uppercase tracking-[0.2em] text-white">
              {{ cat.items.length }} {{ $t('items') || 'items' }}
            </div>
          </div>

          <!-- Items -->
          <div class="grid gap-6" :class="settings?.item_style === 'grid' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'">
            <article v-for="(item, itemIdx) in cat.items" :key="item.id"
              class="pizza-card reveal-item group relative rounded-[2rem] border border-[#f3e5d5]/60 bg-[linear-gradient(180deg,#ffffff_0%,#fffaf6_100%)] p-5 flex flex-col gap-5 cursor-pointer"
              :class="settings?.item_style === 'grid' ? '' : 'sm:flex-row'"
              :style="{ animationDelay: `${itemIdx * 80}ms` }"
              @click="openPreview(item, cat.name)">
              
              <!-- Image -->
              <div v-if="settings?.show_images !== false" class="shrink-0 overflow-hidden rounded-full bg-[#f1f1f1] border-4 border-[#ce2b37] shadow-xl hardware-accelerated"
                :class="settings?.item_style === 'grid' ? 'h-48 w-48 mx-auto -mt-12' : 'h-32 w-32'">
                <template v-if="resolveItemImage(item)">
                  <img :src="resolveItemImage(item)" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 hardware-accelerated" />
                </template>
                <div v-else class="h-full w-full flex items-center justify-center">
                  <span class="text-5xl opacity-10">🍕</span>
                </div>
              </div>

              <!-- Content -->
              <div class="flex flex-1 flex-col min-w-0" :class="settings?.item_style === 'grid' && settings?.header_align === 'center' ? 'items-center text-center' : ''">
                <div class="flex items-start justify-between gap-3 mb-1.5 w-full" :class="settings?.item_style === 'grid' && settings?.header_align === 'center' ? 'flex-col items-center' : ''">
                  <h3 class="text-2xl md:text-3xl font-black text-black uppercase tracking-tight leading-tight group-hover:text-[#ce2b37] transition-colors duration-300"
                    :style="{ fontFamily: 'var(--font-heading)' }">
                    {{ t_attr(item.name) }}
                  </h3>
                  <div class="shrink-0 bg-[#ce2b37] px-4 py-1 text-xl font-black text-white rounded-lg shadow-md">
                    {{ formatPrice(item.price) }} {{ $t('common.currency') }}
                  </div>
                </div>

                <p v-if="t_attr(item.description)" class="text-sm leading-relaxed text-[#7a5b4a]/60 line-clamp-2 mt-1">
                  {{ t_attr(item.description) }}
                </p>

                <!-- Tags -->
                <div v-if="item.dietary_tags?.length" class="flex flex-wrap gap-1.5 mt-3">
                  <span v-for="tag in item.dietary_tags" :key="tag.id" 
                    class="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[8px] font-black uppercase tracking-wider bg-[#b64926]/5 border border-[#b64926]/5"
                    :style="{ color: tag.color || '#b64926' }">
                    {{ tag.icon }} {{ t_attr(tag.name) }}
                  </span>
                </div>

                <!-- CTA -->
                <div v-if="cardMode === 'basic-pro'" class="mt-auto pt-4 w-full">
                  <button @click.stop="$emit('addToCart', { ...item, category_name: cat.name })"
                    class="pizza-cta h-16 w-full inline-flex items-center justify-center gap-3 bg-gradient-to-r from-[#ce2b37] to-[#8b1d25] text-white rounded-2xl text-sm font-black uppercase tracking-[0.25em] transition-all duration-500 hover:shadow-[0_15px_40px_rgba(206,43,55,0.4)] hover:-translate-y-1 active:scale-95 shadow-xl border-b-4 border-black/20">
                    {{ $t('add_to_cart') }}
                    <span class="text-2xl">+</span>
                  </button>
                </div>
              </div>
            </article>
          </div>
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
    : 'linear-gradient(135deg, #b64926 0%, #e67e22 45%, #5e2818 100%)'
})

const resolveItemImage = (item: any) => item?.image || item?.image_path || null
const formatPrice = (price: string | number) => Number(price || 0).toFixed(2)

defineEmits(['addToCart'])
</script>

<style scoped>
/* ── Base ── */
.pizza-theme {
  background-color: #fcfdfe;
  background-image: 
    radial-gradient(#ce2b37 0.8px, transparent 0.8px);
  background-size: 30px 30px;
  scroll-behavior: smooth;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
  transform-style: preserve-3d;
}

.hardware-accelerated {
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  transform: translateZ(0) scale(1.0);
  -webkit-transform: translateZ(0) scale(1.0);
  image-rendering: -webkit-optimize-contrast;
}

/* ── Poster ── */
.pizza-poster {
  animation: pizza-poster-in 0.8s cubic-bezier(0.22, 1, 0.36, 1) both;
}

@keyframes pizza-poster-in {
  from { opacity: 0; transform: translateY(30px) scale(0.97); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

/* ── Logo ── */
.pizza-logo {
  animation: pizza-bounce 0.7s cubic-bezier(0.175, 0.885, 0.32, 1.275) 0.3s both;
}

@keyframes pizza-bounce {
  from { opacity: 0; transform: scale(0.5); }
  to { opacity: 1; transform: scale(1); }
}

/* ── Title ── */
.pizza-title {
  animation: pizza-slide-up 0.8s ease 0.4s both;
}

.pizza-tagline {
  animation: pizza-slide-up 0.8s ease 0.5s both;
}

@keyframes pizza-slide-up {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
}

/* ── Section ── */
.pizza-section {
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.08);
  background-image: linear-gradient(135deg, #ffffff, #fdfdfd);
  transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
  border: 1px solid rgba(0, 0, 0, 0.03);
  backface-visibility: hidden;
  transform: translateZ(0);
}

.pizza-section:hover {
  transform: translateY(-2px) !important;
}

/* ── Category ── */
.pizza-cat {
  animation: pizza-slide-up 0.6s ease both;
}

/* ── Item Cards ── */
.pizza-card {
  animation: pizza-card-in 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) both;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
  background: white;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  backface-visibility: hidden;
  transform: translateZ(0);
}

@keyframes pizza-reveal {
  0% { transform: translateY(50px) scale(0.8) rotate(-2deg); opacity: 0; }
  100% { transform: translateY(0) scale(1); opacity: 1; }
}

/* reveal-item handled globally in reveal.css */

@keyframes pizza-card-in {
  from { opacity: 0; transform: translateY(24px) scale(0.97); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

.pizza-card:hover {
  transform: translateY(-8px);
  border-color: #ffc254;
  box-shadow: 0 28px 56px -12px rgba(182, 73, 38, 0.15);
}

/* ── CTA ── */
.pizza-cta {
  box-shadow: 0 6px 20px rgba(182, 73, 38, 0.2);
}

.pizza-cta:hover {
  box-shadow: 0 10px 32px rgba(182, 73, 38, 0.3);
}

/* ── Global Footer Override for Pizzeria ── */
:global([data-theme="pizzeria"] footer) {
  background-color: #000000 !important;
  border-top: 8px solid #ce2b37 !important;
  color: #ffffff !important;
  padding-top: 4rem !important;
  padding-bottom: 6rem !important;
}

:global([data-theme="pizzeria"] footer span) {
  color: #ffffff !important;
  opacity: 1 !important;
}

:global([data-theme="pizzeria"] footer a span) {
  color: #ce2b37 !important;
}

:global([data-theme="pizzeria"] footer .h-px) {
  background-color: #ce2b37 !important;
  opacity: 0.5 !important;
}

/* ── Pizzeria Checkout Modal Overrides ── */
:global([data-theme="pizzeria"] .checkout-modal-root > div) {
  background-color: #ffffff !important;
  border-top: 10px solid #ce2b37 !important;
}

:global([data-theme="pizzeria"] .checkout-modal-root h2),
:global([data-theme="pizzeria"] .checkout-modal-root h4) {
  color: #000000 !important;
  text-transform: uppercase !important;
  letter-spacing: -0.02em !important;
}

:global([data-theme="pizzeria"] .checkout-modal-root button[style*="background-color: var(--color-accent)"]) {
  background-color: #ce2b37 !important;
  color: #000000 !important;
  border-radius: 12px !important;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
</style>
