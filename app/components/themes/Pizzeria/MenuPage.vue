<template>
  <div
    class="theme-pizzeria min-h-screen overflow-x-hidden bg-[linear-gradient(180deg,#fff7ee_0%,#fff2e5_42%,#fffaf4_100%)] text-[#4f2415] pt-8"
    :dir="$i18n.locale === 'ar' ? 'rtl' : 'ltr'"
  >
    <header class="relative isolate overflow-hidden px-4 pb-16 pt-10 md:px-8">
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(255,194,84,0.32),transparent_25%),radial-gradient(circle_at_80%_20%,rgba(182,73,38,0.22),transparent_25%),radial-gradient(circle_at_50%_100%,rgba(255,140,66,0.18),transparent_30%)]"></div>
      <div class="mx-auto max-w-6xl rounded-[2.8rem] border border-[#f3d7bd] bg-[#fffdf8]/90 shadow-[0_28px_70px_rgba(153,59,31,0.12)] backdrop-blur-sm">
        <div class="relative h-[320px] overflow-hidden rounded-t-[2.8rem]">
          <div v-if="settings?.show_banner" class="absolute inset-0 z-0 scale-105">
              <div class="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-[#71321d]"></div>
              <img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80" 
                class="w-full h-full object-cover opacity-70" alt="Banner" />
          </div>
          <div v-else>
              <div class="absolute inset-0 bg-cover bg-center scale-105" :style="{ backgroundImage: coverStyle }"></div>
              <div class="absolute inset-0 bg-gradient-to-b from-[#71321d]/28 via-[#71321d]/52 to-[#71321d]/76"></div>
          </div>
          <div class="absolute left-6 top-6 rounded-full bg-[#fff7ed]/90 px-4 py-2 text-[11px] font-black uppercase tracking-[0.35em] text-[#b64926] shadow-lg">
            {{ t_attr(settings?.tagline) || 'Pizza Atelier' }}
          </div>
          <div class="absolute right-6 top-6 rounded-full border border-white/35 bg-black/28 px-4 py-2 text-[11px] font-black uppercase tracking-[0.28em] text-[#fff8f2] backdrop-blur-lg">
            Italian soul
          </div>
        </div>

        <div class="relative px-5 pb-8 md:px-10">
          <div class="mt-10 flex flex-col transition-all duration-500" 
            :class="settings?.header_align === 'center' ? 'items-center text-center' : 'items-start text-left text-start'">
            <div class="relative mb-5">
              <div class="absolute -inset-4 rounded-full bg-[#ffc254]/35 blur-xl"></div>
              <div class="h-28 w-28 overflow-hidden rounded-full border-[5px] border-white bg-white shadow-[0_20px_50px_rgba(79,36,21,0.18)] md:h-36 md:w-36">
                <template v-if="restaurant?.logo">
                  <img :src="restaurant.logo" alt="Restaurant logo" class="h-full w-full object-cover" />
                </template>
                <img v-else src="file:///C:/Users/DMM/.gemini/antigravity/brain/236682ac-97c6-4bc1-8fa8-9cf92e3e9f6f/icon_luxury_gold_logo_1774700005014.png" 
                  class="h-full w-full object-contain p-4" />
              </div>
            </div>

            <h1 class="max-w-4xl text-4xl font-black tracking-tight text-[#b64926] md:text-6xl"
              :style="{ fontFamily: 'var(--font-heading)' }">
              {{ t_attr(restaurant?.name) || 'Pizzeria Theme' }}
            </h1>
            <p class="mt-4 max-w-2xl rounded-[1.4rem] bg-[#fff8f0] px-5 py-3 text-sm leading-7 text-[#6f4736] shadow-[0_14px_30px_rgba(79,36,21,0.08)] md:text-lg">
              {{ t_attr(restaurant?.description) || 'Wood-fired charm, poster-style energy and premium Italian warmth.' }}
            </p>
          </div>
        </div>
      </div>
    </header>

    <main class="mx-auto max-w-6xl px-4 pb-16 md:px-8">
      <section v-for="(cat, index) in menu" :key="cat.id" :id="'category-' + cat.id" class="mb-10 scroll-mt-28">
        <div
          class="relative overflow-hidden rounded-[2.4rem] border border-[#f0d7bd] bg-white/80 p-6 shadow-[0_20px_60px_rgba(149,59,31,0.08)] backdrop-blur-xl md:p-8"
          :style="{ transform: index % 2 === 0 ? 'rotate(-0.4deg)' : 'rotate(0.4deg)' }"
        >
          <div class="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-[#b64926] via-[#ffc254] to-[#e67e22]"></div>
          <div class="mb-6 flex flex-col gap-3 transition-all duration-500"
            :class="settings?.header_align === 'center' ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between'">
            <div :class="settings?.header_align === 'center' ? 'items-center' : ''">
              <div class="text-[10px] font-black uppercase tracking-[0.35em] text-[#d49446]">Fresh section</div>
              <h2 class="mt-2 text-2xl font-black tracking-tight text-[#953b1f] md:text-3xl" :style="{ fontFamily: 'var(--font-heading)' }">{{ t_attr(cat.name) }}</h2>
            </div>
            <div class="rounded-full border border-[#f5d7b6] bg-[#fff7ed] px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-[#a85836]">
              {{ cat.items.length }} items
            </div>
          </div>

          <div class="grid gap-8" :class="settings?.item_style === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-2' : 'grid-cols-1'">
            <article
              v-for="item in cat.items"
              :key="item.id"
              class="group relative rounded-[2.5rem] border border-[#f3e5d5] bg-[linear-gradient(180deg,#ffffff_0%,#fffaf6_100%)] p-6 shadow-[0_12px_30_rgba(149,59,31,0.05)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_22px_45px_rgba(149,59,31,0.12)] flex flex-col gap-6"
              :class="settings?.item_style === 'grid' ? '' : 'sm:flex-row'"
            >
              <!-- Image Area -->
              <div v-if="settings?.show_images !== false" class="shrink-0 overflow-hidden rounded-2xl bg-[#fff1e2] shadow-sm transform transition-all duration-500"
                :class="settings?.item_style === 'grid' ? 'h-48 w-full' : 'h-32 w-32'">
                <template v-if="resolveItemImage(item)">
                  <img :src="resolveItemImage(item)" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                </template>
                <img v-else src="file:///C:/Users/DMM/.gemini/antigravity/brain/236682ac-97c6-4bc1-8fa8-9cf92e3e9f6f/fallback_pizza_pizzeria_1774701040107.png" 
                  class="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>

              <div class="flex flex-1 flex-col" :class="settings?.item_style === 'grid' && settings?.header_align === 'center' ? 'items-center text-center' : ''">
                <div class="flex items-start justify-between gap-4 mb-2 w-full" :class="settings?.item_style === 'grid' && settings?.header_align === 'center' ? 'flex-col items-center' : ''">
                  <!-- Name (Rule: Most prominent, Large & Bold) -->
                  <h3 class="text-2xl font-black text-[#b64926] leading-tight transition-colors duration-300 group-hover:text-[#ffc254]" :style="{ fontFamily: 'var(--font-heading)' }">
                    {{ t_attr(item.name) }}
                  </h3>
                  <!-- Price (Rule: Clear & Distinct) -->
                  <div class="shrink-0 rounded-xl bg-[#b64926]/5 border border-[#b64926]/10 px-3 py-1 text-lg font-black text-[#8c3d1f]"
                    :style="{ color: 'var(--color-primary)', borderColor: 'var(--color-primary)33' }">
                    ${{ formatPrice(item.price) }}
                  </div>
                </div>

                <!-- Description (Rule: Small & Greyed) -->
                <p class="text-sm leading-relaxed text-[#7a5b4a]/70 line-clamp-2">
                  {{ t_attr(item.description) || 'Bold Italian flavor with a crafted menu card that feels alive.' }}
                </p>

                <!-- CTA (Rule: 10% Accent, 44px min height) -->
                <div class="mt-auto pt-6 flex w-full">
                  <button
                    @click.stop="$emit('addToCart', item)"
                    class="h-[48px] w-full inline-flex items-center justify-center gap-3 rounded-full text-white text-xs font-black uppercase tracking-[0.22em] shadow-[0_12px_30_rgba(182,73,38,0.25)] transition-all duration-300 hover:scale-105 active:scale-95"
                    :style="{ backgroundColor: 'var(--color-primary)', borderRadius: 'var(--border-radius)', color: 'var(--text-on-primary)' }"
                  >
                    <span>{{ $t('add_to_cart') }}</span>
                    <span class="text-xl">+</span>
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
    ? `linear-gradient(rgba(79,36,21,0.12), rgba(79,36,21,0.12)), url('${image}')`
    : 'linear-gradient(135deg, #b64926 0%, #e67e22 45%, #5e2818 100%)'
})

const totalItems = computed(() => props.menu?.reduce((sum: number, category: any) => sum + (category.items?.length || 0), 0) || 0)

const resolveItemImage = (item: any) => item?.image || item?.image_path || null
const formatPrice = (price: string | number) => Number(price || 0).toFixed(2)

defineEmits(['addToCart'])
</script>
