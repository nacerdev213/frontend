<template>
  <div
    class="cafe-cozy min-h-screen overflow-x-hidden bg-[linear-gradient(180deg,#fffaf8_0%,#fff6f2_45%,#fefbf6_100%)] text-[#6d4c41] pb-24"
    :dir="$i18n.locale === 'ar' ? 'rtl' : 'ltr'"
  >
    <header class="relative isolate overflow-hidden" :style="{ minHeight: settings?.show_banner ? '40vh' : 'auto' }">
      <!-- Dynamic Banner -->
      <div v-if="settings?.show_banner" class="absolute inset-0 z-0">
          <div class="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-[#fffaf8]"></div>
          <img src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80" 
            class="w-full h-full object-cover opacity-70" alt="Banner" />
      </div>
      <div v-else>
          <div class="absolute inset-0 bg-cover bg-center" :style="{ backgroundImage: coverStyle }"></div>
          <div class="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(251,195,188,0.45),transparent_28%),radial-gradient(circle_at_right,rgba(183,228,199,0.35),transparent_25%)]"></div>
          <div class="absolute inset-0 bg-gradient-to-b from-[#5b3e34]/28 via-[#5b3e34]/52 to-[#fffaf8]"></div>
      </div>
      <div class="absolute -bottom-24 left-1/2 h-56 w-[125%] -translate-x-1/2 rounded-[50%] bg-[#fffaf8]"></div>
      <div class="absolute inset-0 opacity-[0.08] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>

      <div class="relative z-10 px-5 pt-14 pb-20 md:px-8 md:pt-20 md:pb-28"
        :class="settings?.header_align === 'center' ? 'text-center' : 'text-left text-start'">
        <div class="mx-auto max-w-6xl">
          <div class="inline-flex items-center gap-3 rounded-full border border-white/45 bg-[#4d342d]/34 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.35em] text-[#fff8f6] backdrop-blur-xl"
            :class="settings?.header_align === 'center' ? 'mx-auto' : ''">
            <span class="h-2 w-2 rounded-full bg-[#b7e4c7] shadow-[0_0_16px_rgba(183,228,199,0.8)]"></span>
            {{ t_attr(settings?.tagline) || 'Freshly baked' }}
          </div>

          <div class="mt-10 flex flex-col transition-all duration-500" :class="settings?.header_align === 'center' ? 'items-center' : 'items-start text-left text-start'">
            <div class="relative mb-6">
              <div class="absolute -inset-4 rounded-full bg-white/35 blur-xl"></div>
              <div class="h-24 w-24 overflow-hidden rounded-full border-4 border-white/90 bg-white shadow-[0_20px_45px_rgba(109,76,65,0.18)] md:h-32 md:w-32">
                <template v-if="restaurant?.logo">
                  <img :src="restaurant.logo" alt="Restaurant logo" class="h-full w-full object-cover" />
                </template>
                <img v-else src="file:///C:/Users/DMM/.gemini/antigravity/brain/236682ac-97c6-4bc1-8fa8-9cf92e3e9f6f/icon_luxury_gold_logo_1774700005014.png" 
                  class="h-full w-full object-contain p-4" />
              </div>
            </div>

            <h1 class="max-w-3xl text-4xl font-extrabold tracking-tight text-[#fffaf8] drop-shadow-[0_12px_28px_rgba(0,0,0,0.4)] md:text-6xl"
              :style="{ fontFamily: 'var(--font-heading)' }">
              {{ t_attr(restaurant?.name) || 'Cozy Corner' }}
            </h1>
            <p class="mt-5 max-w-2xl rounded-[1.5rem] border border-white/35 bg-[#4d342d]/36 px-5 py-3 text-sm leading-7 text-[#fffaf8] backdrop-blur-xl shadow-[0_16px_35px_rgba(0,0,0,0.14)] md:text-lg">
              {{ t_attr(restaurant?.description) || 'Warm pastries, gentle colors, and a soft premium feel from top to bottom.' }}
            </p>
          </div>

        </div>
      </div>
    </header>

    <main class="relative z-10 mx-auto -mt-10 max-w-6xl px-4 md:px-8">
      <section class="mb-14 rounded-[2.4rem] border border-[#fbc3bc]/20 bg-white/85 p-6 shadow-[0_24px_60px_rgba(109,76,65,0.08)] backdrop-blur-2xl md:p-8">
        <div class="mb-8 flex items-center justify-between gap-4">
          <div>
            <div class="text-[10px] font-black uppercase tracking-[0.3em] text-[#b7e4c7]">House spotlight</div>
            <h2 class="mt-2 text-2xl font-black text-[#6d4c41] md:text-3xl">Daily specials</h2>
          </div>
          <div class="hidden rounded-full bg-[#fff3f0] px-4 py-2 text-xs font-bold uppercase tracking-[0.25em] text-[#f19b95] md:block">
            Bakery picks
          </div>
        </div>

        <div class="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          <article
            v-for="item in featuredItems"
            :key="item.id"
            class="group rounded-[1.8rem] border border-[#f4dfdb] bg-[linear-gradient(180deg,#ffffff_0%,#fffaf8_100%)] p-4 shadow-[0_16px_30px_rgba(109,76,65,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_45px_rgba(109,76,65,0.12)]"
          >
            <div class="mb-4 h-40 overflow-hidden rounded-[1.4rem] bg-[#fff1ee]">
              <template v-if="resolveItemImage(item)">
                <img :src="resolveItemImage(item)" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </template>
              <img v-else src="file:///C:/Users/DMM/.gemini/antigravity/brain/236682ac-97c6-4bc1-8fa8-9cf92e3e9f6f/fallback_cafe_bakery_1774701004872.png" 
                class="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" />
            </div>
            <div class="flex items-start justify-between gap-3">
              <h3 class="text-lg font-black text-[#6d4c41]">{{ t_attr(item.name) }}</h3>
              <span class="rounded-full bg-[#b7e4c7]/20 px-3 py-1 text-sm font-black text-[#6d4c41]">${{ formatPrice(item.price) }}</span>
            </div>
            <p class="mt-2 line-clamp-2 text-sm leading-6 text-[#8d7268]">
              {{ t_attr(item.description) || 'A gentle signature choice with a polished, inviting finish.' }}
            </p>
            <button
              @click="$emit('addToCart', item)"
              class="mt-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-white shadow-[0_12px_25px_rgba(251,195,188,0.35)] transition-all duration-300 hover:scale-105"
              :style="{ backgroundColor: 'var(--color-primary)', borderRadius: 'var(--border-radius)', color: 'var(--text-on-primary)' }"
            >
              Add
              <span class="text-base">+</span>
            </button>
          </article>
        </div>
      </section>

      <section v-for="category in menu" :key="category.id" :id="'category-' + category.id" class="mb-12 scroll-mt-28">
        <div class="mb-7 flex flex-col transition-all duration-500"
          :class="settings?.header_align === 'center' ? 'items-center text-center' : 'items-start text-start text-left'">
          <span class="rounded-full bg-[#fff1ee] px-4 py-2 text-[10px] font-black uppercase tracking-[0.35em] text-[#f19b95]">Selection</span>
          <h2 class="mt-4 text-3xl font-black text-[#6d4c41]" :style="{ fontFamily: 'var(--font-heading)' }">{{ t_attr(category.name) }}</h2>
          <div class="mt-4 h-1 w-16 rounded-full bg-[#b7e4c7]" :class="settings?.header_align === 'center' ? '' : 'ml-0 mr-0 rtl:mr-0 ltr:ml-0'"></div>
        </div>

        <div class="grid gap-6" :class="settings?.item_style === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-2' : 'grid-cols-1'">
          <article
            v-for="item in category.items"
            :key="item.id"
            class="group flex flex-col gap-6 rounded-[2.5rem] border border-[#f3e3df] bg-white p-6 shadow-[0_14px_35px_rgba(109,76,65,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#fbc3bc]/35 hover:shadow-[0_24px_45px_rgba(109,76,65,0.09)]"
            :class="settings?.item_style === 'grid' ? '' : 'sm:flex-row'"
          >
            <!-- Image Area (Rule: Dedicated space, object-cover, rounded-lg) -->
            <div v-if="settings?.show_images !== false" class="shrink-0 overflow-hidden rounded-2xl bg-[#fff1ee]"
              :class="settings?.item_style === 'grid' ? 'h-48 w-full' : 'h-32 w-32'">
              <template v-if="resolveItemImage(item)">
                <img :src="resolveItemImage(item)" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </template>
              <img v-else src="file:///C:/Users/DMM/.gemini/antigravity/brain/236682ac-97c6-4bc1-8fa8-9cf92e3e9f6f/fallback_cafe_bakery_1774701004872.png" 
                class="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" />
            </div>

            <div class="flex flex-1 flex-col" :class="settings?.item_style === 'grid' && settings?.header_align === 'center' ? 'items-center text-center' : ''">
              <div class="flex items-start justify-between gap-4 mb-2 w-full" :class="settings?.item_style === 'grid' && settings?.header_align === 'center' ? 'flex-col items-center' : ''">
                <!-- Name (Rule: Most prominent, Large & Bold) -->
                <h3 class="text-2xl font-black text-[#6d4c41] decoration-[#fbc3bc]/30 group-hover:decoration-[#fbc3bc] transition-all underline-offset-4 leading-tight"
                  :style="{ fontFamily: 'var(--font-heading)' }">
                  {{ t_attr(item.name) }}
                </h3>
                <!-- Price (Rule: Clear & Distinct) -->
                <div class="shrink-0 px-3 py-1 bg-[#6d4c41]/5 rounded-lg text-lg font-black text-[#6d4c41] border border-[#6d4c41]/10"
                  :style="{ color: 'var(--color-primary)', borderColor: 'var(--color-primary)33' }">
                  ${{ formatPrice(item.price) }}
                </div>
              </div>

              <!-- Description (Rule: Small & Greyed) -->
              <p class="text-sm leading-relaxed text-[#8d7268]/70 line-clamp-2">
                {{ t_attr(item.description) || 'Comforting, elegant and designed to feel warm on every screen.' }}
              </p>

              <!-- CTA (Rule: 10% Accent, 44px min height) -->
              <div class="mt-auto pt-5 flex items-center">
                <button
                  @click="$emit('addToCart', item)"
                  class="h-[48px] px-8 rounded-full text-white text-[11px] font-black uppercase tracking-[0.2em] shadow-[0_10px_25px_rgba(251,195,188,0.3)] transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
                  :style="{ backgroundColor: 'var(--color-primary)', borderRadius: 'var(--border-radius)', color: 'var(--text-on-primary)' }"
                >
                  <span>{{ $t('add_to_cart') }}</span>
                  <span class="text-lg leading-none">+</span>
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
import { computed } from 'vue'
import { useTranslate } from '#imports'

const props = defineProps({
  restaurant: Object,
  menu: Array as any,
  settings: Object
})

const { t_attr } = useTranslate()

const coverStyle = computed(() => {
  const image = props.restaurant?.cover_image
  return image
    ? `linear-gradient(rgba(109,76,65,0.15), rgba(109,76,65,0.15)), url('${image}')`
    : 'linear-gradient(135deg, #f6b8b0 0%, #d68579 45%, #8d5b4b 100%)'
})

const featuredItems = computed(() => props.menu?.flatMap((category: any) => category.items || []).slice(0, 4) || [])
const totalItems = computed(() => props.menu?.reduce((sum: number, category: any) => sum + (category.items?.length || 0), 0) || 0)

const resolveItemImage = (item: any) => item?.image || item?.image_path || null
const formatPrice = (price: string | number) => Number(price || 0).toFixed(2)

defineEmits(['addToCart'])
</script>

<style scoped>
.cafe-cozy {
  scroll-behavior: smooth;
}
</style>
