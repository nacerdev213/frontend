<template>
  <div
    class="ff-theme min-h-screen overflow-x-hidden pb-24"
    :dir="$i18n.locale === 'ar' ? 'rtl' : 'ltr'"
  >
    <!-- ═══════ HERO — Bold & Explosive ═══════ -->
    <header class="relative isolate overflow-hidden min-h-[50vh] flex items-end">
      <div v-if="settings?.show_banner" class="absolute inset-0 z-0">
        <div class="absolute inset-0 bg-cover bg-center scale-110" :style="{ backgroundImage: coverStyle }"></div>
      </div>
      <div v-else>
        <div class="absolute inset-0 bg-cover bg-center scale-110" :style="{ backgroundImage: coverStyle }"></div>
      </div>
      

      
      <!-- Halftone pattern overlay -->
      <div class="absolute inset-0 ff-halftone opacity-[0.03]"></div>

      <div class="relative z-10 w-full px-5 pb-12 md:px-10 md:pb-16"
        :class="settings?.header_align === 'center' ? 'text-center' : 'text-start'">
        <div class="mx-auto max-w-6xl">
          <div class="flex flex-col" :class="settings?.header_align === 'center' ? 'items-center' : 'items-start'">
            <!-- Logo with glow -->
            <div class="relative mb-6">
              <div class="absolute -inset-3 rounded-2xl bg-[#ffb703]/30 blur-2xl ff-glow"></div>
              <div class="relative h-22 w-22 md:h-28 md:w-28 overflow-hidden rounded-2xl rotate-3 border-4 border-white/90 bg-white shadow-[0_20px_50px_rgba(0,0,0,0.4)]">
                <template v-if="restaurant?.logo">
                  <img :src="restaurant.logo" alt="Logo" class="h-full w-full object-cover" />
                </template>
                <span v-else class="flex h-full w-full items-center justify-center text-4xl">🍔</span>
              </div>
            </div>


            <!-- Name with stamp effect -->
            <h1 class="ff-stamp max-w-4xl text-4xl md:text-7xl font-black uppercase tracking-tight text-white leading-[0.95]">
              {{ t_attr(restaurant?.name) || 'Fast Bites' }}
            </h1>

            <!-- Tagline pill -->
            <p v-if="t_attr(restaurant?.tagline) || t_attr(restaurant?.description)" 
              class="ff-tagline mt-5 max-w-lg rounded-2xl bg-black/50 backdrop-blur-md px-5 py-3 text-sm md:text-base font-semibold text-white/90 border border-white/10">
              {{ t_attr(restaurant?.tagline) || t_attr(restaurant?.description) }}
            </p>
          </div>
        </div>
      </div>
    </header>

    <!-- ═══════ MENU SECTIONS ═══════ -->
    <main class="mx-auto max-w-6xl px-4 py-10 md:px-8">
      <section v-for="(category, catIdx) in menu" :key="category.id" :id="'category-' + category.id" class="mb-16 scroll-mt-28">
        
        <!-- Infinite Marquee Category Header -->
        <div class="ff-marquee-wrapper mb-10 w-[110%] -ml-[5%] rotate-[-1deg]">
          <div class="ff-marquee-container bg-black border-y-4 border-black py-3 overflow-hidden flex shadow-[4px_4px_0px_0px_rgba(0,0,0,0.3)]">
            <div class="ff-marquee-content flex gap-8 whitespace-nowrap text-[#ffb703] font-black text-2xl md:text-4xl uppercase tracking-widest">
              <span v-for="i in 15" :key="i" class="flex items-center gap-8">
                {{ t_attr(category.name) }} 
                <span class="text-white text-xl">⚡</span>
              </span>
            </div>
            <!-- Duplicate for seamless scroll -->
            <div class="ff-marquee-content flex gap-8 whitespace-nowrap text-[#ffb703] font-black text-2xl md:text-4xl uppercase tracking-widest ml-8">
              <span v-for="i in 15" :key="i" class="flex items-center gap-8">
                {{ t_attr(category.name) }} 
                <span class="text-white text-xl">⚡</span>
              </span>
            </div>
          </div>
        </div>

        <!-- Items -->
        <div class="grid gap-8" :class="settings?.item_style === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'">
          <article
            v-for="(item, itemIdx) in category.items"
            :key="item.id"
            class="ff-brutal-card reveal-item group relative bg-white border-4 border-black p-5 flex flex-col cursor-pointer transition-all duration-200"
            :class="settings?.item_style === 'grid' ? '' : 'sm:flex-row items-start gap-6'"
            :style="{ animationDelay: `${itemIdx * 80}ms` }"
            @click="openPreview(item, category.name)"
          >
            <!-- Image -->
            <div v-if="settings?.show_images !== false" class="relative overflow-hidden bg-[#ffb703] border-4 border-black shrink-0 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              :class="settings?.item_style === 'grid' ? 'mb-5 h-48 w-full' : 'h-32 w-32'">
              <template v-if="resolveItemImage(item)">
                <img :src="resolveItemImage(item)" class="h-full w-full object-cover grayscale-[20%] contrast-125 group-hover:grayscale-0 transition-all duration-300" />
              </template>
              <div v-else class="h-full w-full flex items-center justify-center bg-[#e63946]">
                <span class="text-6xl drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">🍔</span>
              </div>
            </div>

            <!-- Content -->
            <div class="flex flex-col flex-1 min-w-0">
              <div class="flex items-start justify-between gap-3 mb-2">
                <h3 class="text-xl md:text-2xl font-black uppercase tracking-tight text-black group-hover:text-[#e63946] transition-colors line-clamp-2">
                  {{ t_attr(item.name) }}
                </h3>
                <!-- Brutalist Price -->
                <div class="shrink-0 bg-[#ffb703] border-2 border-black px-3 py-1 text-lg font-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] rotate-3">
                  {{ formatPrice(item.price) }} {{ $t('common.currency') }}
                </div>
              </div>

              <p v-if="t_attr(item.description)" class="text-sm font-bold text-black/70 line-clamp-2 mb-4">
                {{ t_attr(item.description) }}
              </p>

              <!-- Dietary Tags -->
              <div v-if="item.dietary_tags?.length" class="flex flex-wrap gap-2 mb-4">
                <span v-for="tag in item.dietary_tags" :key="tag.id" 
                  class="inline-flex items-center gap-1 px-2 py-1 text-[9px] font-black uppercase tracking-wider bg-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                  :style="{ color: tag.color || '#e63946' }">
                  {{ tag.icon }} {{ t_attr(tag.name) }}
                </span>
              </div>

              <!-- Arcade Button -->
              <div v-if="cardMode === 'basic-pro'" class="mt-auto pt-2">
                <button @click.stop="$emit('addToCart', { ...item, category_name: category.name })"
                  class="ff-arcade-btn w-full h-12 bg-[#e63946] text-white border-4 border-black text-sm font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-all">
                  {{ $t('add_to_cart') }}
                  <span class="text-xl font-black drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">+</span>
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
    : 'linear-gradient(135deg, #ff5a36 0%, #e63946 42%, #35110d 100%)'
})

const resolveItemImage = (item: any) => item?.image || item?.image_path || null
const formatPrice = (price: string | number) => Number(price || 0).toFixed(2)

defineEmits(['addToCart'])
</script>

<style scoped>
/* ── Base ── */
.ff-theme {
  background-color: #fff4e0;
  background-image: radial-gradient(#000000 1px, transparent 1px);
  background-size: 20px 20px;
  scroll-behavior: smooth;
}

/* ── Hero Brutalist Mods ── */
.ff-stamp {
  text-shadow: 6px 6px 0px #e63946, 10px 10px 0px #000;
  transform: rotate(-2deg);
}

/* ── Infinite Marquee ── */
.ff-marquee-container {
  display: flex;
  width: 100%;
}
.ff-marquee-content {
  animation: marquee 20s linear infinite;
  min-width: 100%;
  flex-shrink: 0;
}
@keyframes marquee {
  0% { transform: translateX(0); }
  100% { transform: translateX(-100%); }
}

[dir="rtl"] .ff-marquee-content {
  animation: marquee-rtl 20s linear infinite;
}
@keyframes marquee-rtl {
  0% { transform: translateX(0); }
  100% { transform: translateX(100%); }
}

/* ── Brutalist Cards ── */
.ff-brutal-card {
  box-shadow: 8px 8px 0px 0px #000;
  transform: translate(0, 0);
}
.ff-brutal-card:hover {
  transform: translate(-4px, -4px);
  box-shadow: 12px 12px 0px 0px #e63946, 16px 16px 0px 0px #000;
  z-index: 10;
}

/* ── Arcade Buttons ── */
.ff-arcade-btn {
  box-shadow: 6px 6px 0px 0px #000;
  transform: translate(0, 0);
}
.ff-arcade-btn:hover {
  animation: shake 0.4s cubic-bezier(.36,.07,.19,.97) both;
}
.ff-arcade-btn:active {
  transform: translate(6px, 6px) !important;
  box-shadow: 0px 0px 0px 0px #000 !important;
}

@keyframes ff-reveal {
  0% { transform: translate(30px, 30px) scale(0.6) rotate(-8deg); opacity: 0; }
  85% { transform: translate(-8px, -8px) scale(1.08) rotate(3deg); opacity: 1; }
  100% { transform: translate(0, 0) scale(1) rotate(0deg); opacity: 1; }
}

.ff-reveal {
  opacity: 0;
  animation: ff-reveal 0.7s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
}

@keyframes shake {
  10%, 90% { transform: translate3d(-1px, 0, 0); }
  20%, 80% { transform: translate3d(2px, 0, 0); }
  30%, 50%, 70% { transform: translate3d(-4px, 0, 0); }
  40%, 60% { transform: translate3d(4px, 0, 0); }
}

/* ── Reduced Motion ── */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
</style>
