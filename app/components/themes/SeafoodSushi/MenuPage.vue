<template>
  <div class="bento-theme min-h-screen overflow-x-hidden pb-24 font-sans text-[#1e293b]"
    :dir="$i18n.locale === 'ar' ? 'rtl' : 'ltr'">
    <!-- ═══════ OCEANIC HERO ═══════ -->
    <header class="relative isolate overflow-hidden min-h-[50vh] flex items-end mb-16">
      <!-- Raw Cover Image -->
      <div class="absolute inset-0 z-0">
        <img v-if="restaurant?.cover_image" :src="restaurant.cover_image" class="h-full w-full object-cover" />
        <div v-else class="h-full w-full bg-gradient-to-br from-cyan-100 to-blue-50"></div>
      </div>

      <!-- Logo Floating Near Waves -->
      <div class="absolute inset-0 flex items-end justify-center z-40 pointer-events-none pb-12">
        <div v-if="restaurant?.logo" class="sushi-floating-logo pointer-events-auto">
          <div class="h-24 w-24 md:h-32 md:w-32 rounded-full border-4 border-white/90 bg-white shadow-[0_15px_35px_rgba(0,0,0,0.1)] overflow-hidden">
            <img :src="restaurant.logo" alt="Logo" class="h-full w-full object-cover" />
          </div>
        </div>
        <div v-else class="sushi-floating-logo text-6xl md:text-7xl drop-shadow-lg">🐟</div>
      </div>

      <!-- Animated Waves at bottom -->
      <div class="absolute -bottom-1 left-0 right-0 z-30 pointer-events-none">
        <svg viewBox="0 0 1440 100" preserveAspectRatio="none" class="w-full h-16 md:h-24">
          <path class="sushi-wave-1" d="M0,40 C320,80 440,10 720,40 C1000,70 1120,10 1440,40 L1440,100 L0,100 Z"
            fill="#fcfdfe" opacity="0.7" />
          <path class="sushi-wave-2" d="M0,50 C360,90 480,20 720,50 C960,80 1080,20 1440,50 L1440,100 L0,100 Z"
            fill="#fcfdfe" />
        </svg>
      </div>

      <!-- Header Content (Name & Tagline) below the waves or floating? -->
      <!-- User said logo within cover, so I'll put the name below or as a clean badge -->
    </header>

    <main class="mx-auto max-w-7xl px-4 md:px-8">

      <!-- Restaurant Info Badge -->
      <div class="mb-16 text-center">
        <h1 class="text-4xl md:text-6xl font-black tracking-tight text-[#0f172a] mb-4">
          {{ t_attr(restaurant?.name) || 'Seafood & Sushi' }}
        </h1>
        <p v-if="t_attr(restaurant?.tagline) || t_attr(restaurant?.description)"
          class="text-[#64748b] font-medium max-w-2xl mx-auto leading-relaxed">
          {{ t_attr(restaurant?.tagline) || t_attr(restaurant?.description) }}
        </p>
      </div>

      <!-- ═══════ BENTO MENU SECTIONS ═══════ -->
      <section v-for="(cat, catIdx) in menu" :key="cat.id" :id="'category-' + cat.id" class="mb-20 scroll-mt-28">

        <!-- Category Header -->
        <div class="flex items-center gap-5 mb-10 pl-2">
          <div class="h-12 w-2.5 bg-[#0ea5e9] rounded-full shadow-[0_0_20px_rgba(14,165,233,0.3)]"></div>
          <div>
            <h2 class="text-3xl md:text-4xl font-black tracking-tight text-[#0f172a]">
              {{ t_attr(cat.name) }}
            </h2>
            <p class="text-[10px] font-bold uppercase tracking-[0.2em] text-[#94a3b8] mt-1">Curated with precision</p>
          </div>
          <div
            class="ml-auto bg-slate-100 px-4 py-2 rounded-2xl text-[10px] font-black text-[#64748b] uppercase tracking-widest">
            {{ cat.items.length }} Items
          </div>
        </div>

        <!-- Bento Items Grid -->
        <div class="bento-grid">
          <article v-for="(item, itemIdx) in cat.items" :key="item.id"
            class="bento-card reveal-item group bg-white rounded-[2.5rem] p-6 cursor-pointer overflow-hidden relative flex transition-all duration-500"
            :class="getBentoClass(itemIdx)" 
            :style="{ animationDelay: `${itemIdx * 100}ms` }"
            @click="openPreview(item, cat.name)">
            <!-- Image Area -->
            <div v-if="settings?.show_images !== false"
              class="bento-img-container relative overflow-hidden rounded-[1.8rem] bg-[#f8fafc] shrink-0 border border-slate-50"
              :class="getImageClass(itemIdx)">
              <template v-if="resolveItemImage(item)">
                <img :src="resolveItemImage(item)"
                  class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              </template>
              <div v-else class="absolute inset-0 flex items-center justify-center bg-slate-50">
                <span class="text-5xl opacity-20">🍤</span>
              </div>
              <div v-if="getBentoClass(itemIdx).includes('row-span-2')"
                class="absolute top-4 left-4 bg-white/95 px-3 py-1.5 rounded-xl shadow-sm border border-white/50 z-10">
                <span class="text-sm font-black text-[#0f172a]">{{ formatPrice(item.price) }} {{ $t('common.currency')
                  }}</span>
              </div>
            </div>

            <!-- Content Area -->
            <div class="flex flex-col flex-1 min-w-0 h-full">
              <div class="flex justify-between items-start gap-4 mb-3">
                <h3
                  class="text-xl md:text-2xl font-black text-[#0f172a] leading-[1.2] group-hover:text-[#0ea5e9] transition-colors line-clamp-2">
                  {{ t_attr(item.name) }}
                </h3>
              </div>

              <p v-if="t_attr(item.description)"
                class="text-sm text-[#64748b] leading-relaxed line-clamp-2 mb-4 font-medium italic opacity-80">
                {{ t_attr(item.description) }}
              </p>

              <!-- Tags -->
              <div v-if="item.dietary_tags?.length" class="flex flex-wrap gap-2 mb-5 mt-auto">
                <span v-for="tag in item.dietary_tags" :key="tag.id"
                  class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider bg-[#f8fafc] text-[#64748b] border border-slate-100">
                  {{ tag.icon }} {{ t_attr(tag.name) }}
                </span>
              </div>

              <!-- Price & CTA Bottom Row -->
              <div class="mt-auto pt-4 flex items-center justify-between border-t border-slate-50">
                <div class="flex flex-col">
                  <span class="text-[9px] font-black uppercase tracking-widest text-[#94a3b8] mb-0.5">Price</span>
                  <div class="text-xl font-black text-[#0f172a]">
                    {{ formatPrice(item.price) }} <span class="text-xs text-[#94a3b8] font-bold">{{
                      $t('common.currency') }}</span>
                  </div>
                </div>

                <button v-if="cardMode === 'basic-pro'"
                  @click.stop="$emit('addToCart', { ...item, category_name: cat.name })"
                  class="w-12 h-12 rounded-2xl bg-[#0ea5e9] text-white flex items-center justify-center shadow-lg shadow-[#0ea5e9]/20 transition-all active:scale-90 hover:bg-[#0284c7] hover:rotate-6">
                  <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M12 4v16m8-8H4" />
                  </svg>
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
import { inject } from 'vue'
import { useTranslate } from '#imports'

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

const resolveItemImage = (item: any) => item?.image || item?.image_path || null
const formatPrice = (price: string | number) => Number(price || 0).toFixed(2)

// Dynamic Bento Layout Logic for 4-column Grid
const getBentoClass = (idx: number) => {
  const patterns = [
    'col-span-2 row-span-1 flex-col sm:flex-row gap-6', // 0: Wide
    'col-span-1 row-span-2 flex-col gap-5', // 1: Tall
    'col-span-1 row-span-1 flex-col gap-4', // 2: Square
    'col-span-1 row-span-1 flex-col gap-4', // 3: Square
    'col-span-2 row-span-1 flex-col sm:flex-row gap-6', // 4: Wide
    'col-span-1 row-span-1 flex-col gap-4', // 5: Square
  ]
  return patterns[idx % patterns.length]
}

const getImageClass = (idx: number) => {
  const patterns = [
    'w-full sm:w-[45%] h-48 sm:h-full', // Wide Image
    'w-full aspect-[4/3] md:aspect-[3/4]', // Tall Image
    'w-full aspect-video md:aspect-square', // Square Image
    'w-full aspect-video md:aspect-square', // Square Image
    'w-full sm:w-[45%] h-48 sm:h-full', // Wide Image
    'w-full aspect-video md:aspect-square', // Square Image
  ]
  return patterns[idx % patterns.length]
}

defineEmits(['addToCart'])
</script>

<style scoped>
/* ── Base Theme ── */
.bento-theme {
  background-color: #fcfdfe;
}

/* ── Floating Logo (Static) ── */
.sushi-floating-logo {
  /* Animation removed to avoid any perceived vibration */
}

/* ── Animated Waves (Ultra Calm & Subtle) ── */
.sushi-wave-1 {
  animation: sushi-wave 50s ease-in-out infinite;
}

.sushi-wave-2 {
  animation: sushi-wave 70s ease-in-out infinite reverse;
}

@keyframes sushi-wave {
  0%, 100% { d: path("M0,40 C320,80 440,10 720,40 C1000,70 1120,10 1440,40 L1440,100 L0,100 Z"); }
  50% { d: path("M0,45 C280,25 520,75 720,45 C920,25 1160,75 1440,45 L1440,100 L0,100 Z"); }
}

/* ── Bento Reveal Animation ── */
.bento-reveal {
  opacity: 0;
  animation: bento-fade-in-up 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
}

@keyframes bento-fade-in-up {
  0% {
    opacity: 0;
    transform: translateY(50px) scale(0.9) rotateX(10deg);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1) rotateX(0);
  }
}

/* ── Bento Grid Core ── */
.bento-grid {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  gap: 16px;
  grid-auto-flow: dense;
  grid-auto-rows: minmax(180px, auto);
}

@media (min-width: 640px) {
  .bento-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 24px;
    grid-auto-rows: minmax(220px, auto);
  }
}

@media (min-width: 1024px) {
  .bento-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 32px;
    grid-auto-rows: minmax(260px, auto);
  }
}

.bento-card {
  box-shadow: 0 4px 30px -10px rgba(15, 23, 42, 0.03);
  border: 1px solid rgba(226, 232, 240, 0.5);
  transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

.bento-card:hover {
  transform: translateY(-8px) scale(1.01);
  box-shadow: 0 30px 60px -20px rgba(14, 165, 233, 0.12);
  border-color: rgba(14, 165, 233, 0.2);
  z-index: 10;
}

.bento-img-container img {
  opacity: 0;
  animation: fadeIn 0.8s ease forwards;
}

@keyframes fadeIn {
  to {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {

  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
</style>
