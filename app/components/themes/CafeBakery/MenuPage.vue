<template>
  <div
    class="cafe-theme min-h-screen overflow-x-hidden pb-24"
    :dir="$i18n.locale === 'ar' ? 'rtl' : 'ltr'"
  >
    <!-- ═══════ HERO — Warm & Soft ═══════ -->
    <header class="relative isolate overflow-hidden min-h-[50vh] flex items-end" :style="{ minHeight: settings?.show_banner ? '50vh' : 'auto' }">
      <div v-if="settings?.show_banner" class="absolute inset-0 z-0">
        <div class="absolute inset-0 bg-cover bg-center" :style="{ backgroundImage: coverStyle }"></div>
      </div>
      <div v-else>
        <div class="absolute inset-0 bg-cover bg-center" :style="{ backgroundImage: coverStyle }"></div>
      </div>
      


      <div class="relative z-10 w-full px-5 pb-20 md:px-10 md:pb-24"
        :class="settings?.header_align === 'center' ? 'text-center' : 'text-start'">
        <div class="mx-auto max-w-5xl">
          <div class="flex flex-col" :class="settings?.header_align === 'center' ? 'items-center' : 'items-start'">
            <!-- Logo -->
            <div class="cafe-logo relative mb-6">
              <div class="absolute -inset-3 rounded-full bg-[#d4956a]/20 blur-2xl"></div>
              <div class="relative h-24 w-24 md:h-28 md:w-28 overflow-hidden rounded-full border-4 border-white/90 bg-white shadow-[0_16px_40px_rgba(109,76,65,0.15)]">
                <template v-if="restaurant?.logo">
                  <img :src="restaurant.logo" alt="Logo" class="h-full w-full object-cover" />
                </template>
                <span v-else class="flex h-full w-full items-center justify-center text-4xl">☕</span>
              </div>
            </div>


            <h1 class="cafe-title max-w-3xl text-5xl md:text-7xl font-serif italic text-white drop-shadow-2xl leading-tight"
              :style="{ fontFamily: 'var(--font-heading)' }">
              {{ t_attr(restaurant?.name) || 'Cozy Corner' }}
            </h1>
            
            <p v-if="t_attr(restaurant?.tagline) || t_attr(restaurant?.description)"
              class="cafe-tagline mt-6 max-w-lg rounded-2xl bg-[#6f4e37]/40 backdrop-blur-md px-8 py-5 text-lg leading-relaxed text-white/95 shadow-2xl border border-white/20">
              {{ t_attr(restaurant?.tagline) || t_attr(restaurant?.description) }}
            </p>
          </div>
        </div>
      </div>
    </header>

    <!-- ═══════ QUICK PICKS (Compact Slider to avoid duplication feel) ═══════ -->
    <section v-if="featuredItems.length" class="mx-auto max-w-6xl px-4 md:px-8 -mt-10 mb-12 relative z-30">
      <div class="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
        <article v-for="item in featuredItems" :key="'feat-'+item.id"
          class="group shrink-0 flex flex-col items-center w-24 cursor-pointer"
          @click="openPreview(item, item.category_name)">
          <div class="h-20 w-20 rounded-full bg-white p-1 border-2 border-[#6f4e37]/20 group-hover:border-[#6f4e37] transition-all shadow-lg overflow-hidden mb-2">
            <img v-if="resolveItemImage(item)" :src="resolveItemImage(item)" class="h-full w-full object-cover rounded-full" />
            <div v-else class="h-full w-full flex items-center justify-center bg-[#faf3e0] rounded-full text-xl">☕</div>
          </div>
          <span class="text-[10px] font-bold text-[#3d2b1f] text-center line-clamp-1 opacity-80">{{ t_attr(item.name) }}</span>
        </article>
      </div>
    </section>

    <!-- ═══════ MENU SECTIONS ═══════ -->
    <main class="relative z-10 mx-auto max-w-5xl px-4 md:px-8">
      <template v-for="(category, catIdx) in menu" :key="category.id">
        <section :id="'category-' + category.id" class="mb-14 scroll-mt-28">
          <!-- Category Header -->
          <div class="cafe-cat mb-12 flex flex-col transition-all duration-500"
            :class="settings?.header_align === 'center' ? 'items-center text-center' : 'items-start text-start'">
            <h2 class="text-3xl md:text-5xl font-serif italic text-[#3d2b1f] tracking-tight" :style="{ fontFamily: 'var(--font-heading)' }">
              {{ t_attr(category.name) }}
            </h2>
            <div class="mt-4 h-1.5 w-24 rounded-full bg-gradient-to-r from-[#6f4e37] to-transparent"></div>
          </div>

          <!-- Items -->
          <div class="grid gap-5" :class="settings?.item_style === 'grid' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'">
            <article v-for="(item, itemIdx) in category.items" :key="item.id"
              class="cafe-card reveal-item group flex flex-col gap-5 rounded-[2rem] bg-white border border-[#e8d5c4]/30 p-5 cursor-pointer"
              :class="settings?.item_style === 'grid' ? '' : 'sm:flex-row'"
              :style="{ animationDelay: `${itemIdx * 100}ms` }"
              @click="openPreview(item, category.name)">
              
              <!-- Image -->
              <div v-if="settings?.show_images !== false" class="shrink-0 overflow-hidden rounded-2xl bg-[#fdf0e6] border-2 border-[#e8d5c4]/30 shadow-inner"
                :class="settings?.item_style === 'grid' ? 'h-52 w-full' : 'h-32 w-32 md:h-40 md:w-40'">
                <template v-if="resolveItemImage(item)">
                  <img :src="resolveItemImage(item)" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                </template>
                <div v-else class="h-full w-full flex items-center justify-center">
                  <span class="text-3xl opacity-10">☕</span>
                </div>
              </div>

              <!-- Content -->
              <div class="flex flex-1 flex-col min-w-0" :class="settings?.item_style === 'grid' && settings?.header_align === 'center' ? 'items-center text-center' : ''">
                <div class="flex items-start justify-between gap-3 mb-2 w-full" :class="settings?.item_style === 'grid' && settings?.header_align === 'center' ? 'flex-col items-center' : ''">
                  <h3 class="text-2xl md:text-3xl font-serif italic font-bold text-[#3d2b1f] leading-tight group-hover:text-[#6f4e37] transition-colors duration-300">
                    {{ t_attr(item.name) }}
                  </h3>
                  <div class="shrink-0 px-4 py-1.5 rounded-xl bg-[#6f4e37] text-white text-base font-black shadow-lg">
                    {{ formatPrice(item.price) }} {{ $t('common.currency') }}
                  </div>
                </div>

                <p v-if="t_attr(item.description)" class="text-base leading-relaxed text-[#6f4e37]/70 line-clamp-2 mt-2 italic font-medium">
                  {{ t_attr(item.description) }}
                </p>

                <!-- Tags -->
                <div v-if="item.dietary_tags?.length" class="flex flex-wrap gap-2 mt-4">
                  <span v-for="tag in item.dietary_tags" :key="tag.id" 
                    class="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-[#faf3e0] border border-[#e8d5c4] text-[#6f4e37]">
                    {{ tag.icon }} {{ t_attr(tag.name) }}
                  </span>
                </div>

                <!-- CTA -->
                <div v-if="cardMode === 'basic-pro'" class="mt-auto pt-4">
                  <button @click.stop="$emit('addToCart', { ...item, category_name: category.name })"
                    class="cafe-cta h-11 px-6 rounded-full text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2"
                    :style="{ backgroundColor: 'var(--color-primary)', color: 'var(--text-on-primary)', borderRadius: 'var(--border-radius)' }">
                    {{ $t('add_to_cart') }}
                    <span class="text-base leading-none">+</span>
                  </button>
                </div>
              </div>
            </article>
          </div>
        </section>
      </template>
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
    : 'linear-gradient(135deg, #d4956a 0%, #a67c5b 45%, #5d4037 100%)'
})

const featuredItems = computed(() => props.menu?.flatMap((category: any) => (category.items || []).map((i: any) => ({ ...i, category_name: category.name }))).slice(0, 10) || [])

const resolveItemImage = (item: any) => item?.image || item?.image_path || null
const formatPrice = (price: string | number) => Number(price || 0).toFixed(2)

defineEmits(['addToCart'])
</script>

<style scoped>
/* ── Base ── */
.cafe-theme {
  background-color: #faf3e0;
  background-image: 
    radial-gradient(circle at 15% 15%, rgba(111, 78, 55, 0.05) 0%, transparent 40%),
    radial-gradient(circle at 85% 85%, rgba(212, 149, 106, 0.05) 0%, transparent 40%),
    url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 30c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10-10-4.477-10-10zM10 10c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10-10-4.477-10-10z' fill='%236f4e37' fill-opacity='0.02' fill-rule='evenodd'/%3E%3C/svg%3E");
  scroll-behavior: smooth;
}

/* ── Logo ── */
.cafe-logo {
  animation: cafe-float 0.8s ease both;
}

@keyframes cafe-float {
  from { opacity: 0; transform: translateY(20px) scale(0.9); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

/* ── Title ── */
.cafe-title {
  animation: cafe-title-in 1s cubic-bezier(0.22, 1, 0.36, 1) 0.2s both;
}

@keyframes cafe-title-in {
  from { opacity: 0; transform: translateY(24px); filter: blur(6px); }
  to { opacity: 1; transform: translateY(0); filter: blur(0); }
}

/* ── Tagline ── */
.cafe-tagline {
  animation: cafe-title-in 1s cubic-bezier(0.22, 1, 0.36, 1) 0.4s both;
}

/* ── Featured Card ── */
.cafe-featured-card {
  box-shadow: 0 4px 20px rgba(93, 64, 55, 0.06);
  transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1);
}

.cafe-featured-card:hover {
  transform: translateY(-4px) scale(1.02);
  box-shadow: 0 16px 40px rgba(93, 64, 55, 0.1);
  border-color: #a8d5ba;
}

/* ── Category Header ── */
.cafe-cat {
  animation: cafe-fade-up 0.7s ease both;
}

@keyframes cafe-fade-up {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
}

/* ── Item Cards ── */
.cafe-card {
  box-shadow: 0 10px 30px rgba(111, 78, 55, 0.03);
  transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
  border-bottom: 4px solid #e8d5c4;
}

.cafe-card:hover {
  transform: translateY(-8px);
  border-color: #6f4e37;
  box-shadow: 0 30px 60px rgba(111, 78, 55, 0.1);
}

/* ── CTA ── */
.cafe-cta {
  box-shadow: 0 4px 16px rgba(168, 213, 186, 0.3);
}

/* ── Scrollbar ── */
.no-scrollbar::-webkit-scrollbar { display: none; }
.no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
</style>
