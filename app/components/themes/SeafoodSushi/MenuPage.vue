<template>
  <div
    class="theme-seafood-sushi min-h-screen overflow-x-hidden bg-[linear-gradient(180deg,#edfdfd_0%,#e8f8fb_40%,#f7ffff_100%)] text-[#0c4b4b]"
    :dir="$i18n.locale === 'ar' ? 'rtl' : 'ltr'"
  >
    <header class="relative isolate overflow-hidden" :style="{ minHeight: settings?.show_banner ? '40vh' : 'auto' }">
      <!-- Dynamic Banner -->
      <div v-if="settings?.show_banner" class="absolute inset-0 z-0">
          <div class="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-[#edfdfd]"></div>
          <img src="https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80" 
            class="w-full h-full object-cover opacity-60" alt="Banner" />
      </div>
      <div v-else>
          <div class="absolute inset-0 bg-cover bg-center scale-105" :style="{ backgroundImage: coverStyle }"></div>
          <div class="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(0,188,212,0.35),transparent_24%),radial-gradient(circle_at_80%_20%,rgba(0,150,136,0.28),transparent_24%),radial-gradient(circle_at_bottom,rgba(255,255,255,0.25),transparent_35%)]"></div>
          <div class="absolute inset-0 bg-gradient-to-b from-[#003b43]/34 via-[#003b43]/56 to-[#edfdfd]"></div>
      </div>
      <div class="absolute bottom-0 left-0 right-0 h-24 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.75),transparent_70%)]"></div>

      <div class="relative z-10 px-5 pt-14 pb-20 md:px-8 md:pt-20 md:pb-28"
        :class="settings?.header_align === 'center' ? 'text-center' : 'text-left text-start'">
        <div class="mx-auto max-w-6xl">
          <div class="inline-flex items-center gap-3 rounded-full border border-white/40 bg-[#003b43]/36 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.35em] text-[#f3ffff] backdrop-blur-xl"
            :class="settings?.header_align === 'center' ? 'mx-auto' : ''">
            <span class="h-2.5 w-2.5 rounded-full bg-[#7ff9ff] shadow-[0_0_18px_rgba(127,249,255,0.9)]"></span>
            {{ t_attr(settings?.tagline) || 'Ocean premium' }}
          </div>

          <div class="mt-10 flex flex-col transition-all duration-500" :class="settings?.header_align === 'center' ? 'items-center' : 'items-start text-left text-start'">
            <div class="relative mb-6">
              <div class="absolute -inset-5 rounded-full bg-cyan-200/35 blur-2xl"></div>
              <div class="absolute -inset-2 rounded-full border border-white/35"></div>
              <div class="h-24 w-24 overflow-hidden rounded-full border-4 border-white/90 bg-white shadow-[0_20px_55px_rgba(0,77,64,0.2)] md:h-32 md:w-32">
                <template v-if="restaurant?.logo">
                  <img :src="restaurant.logo" alt="Restaurant logo" class="h-full w-full object-cover" />
                </template>
                <img v-else src="file:///C:/Users/DMM/.gemini/antigravity/brain/236682ac-97c6-4bc1-8fa8-9cf92e3e9f6f/icon_luxury_gold_logo_1774700005014.png" 
                  class="h-full w-full object-contain p-4" />
              </div>
            </div>

            <h1 class="max-w-4xl text-4xl font-extrabold tracking-tight text-[#f8ffff] drop-shadow-[0_14px_32px_rgba(0,0,0,0.42)] md:text-6xl"
              :style="{ fontFamily: 'var(--font-heading)' }">
              {{ t_attr(restaurant?.name) || 'Seafood & Sushi Restaurant' }}
            </h1>
            <p class="mt-5 max-w-2xl rounded-[1.6rem] border border-white/35 bg-[#003b43]/34 px-5 py-3 text-sm leading-7 text-[#f2ffff] backdrop-blur-xl shadow-[0_16px_35px_rgba(0,0,0,0.16)] md:text-lg">
              {{ t_attr(restaurant?.description) || 'Fresh catches, elegant plating and a luminous marine mood across the full menu.' }}
            </p>
          </div>

        </div>
      </div>
    </header>

    <main class="mx-auto -mt-8 max-w-6xl px-4 pb-16 md:px-8">
        <section v-for="(cat, index) in menu" :key="cat.id" :id="'category-' + cat.id"
        class="mb-10 overflow-hidden rounded-[2.5rem] border border-white/55 bg-white/70 p-6 shadow-[0_24px_60px_rgba(0,121,107,0.09)] backdrop-blur-2xl md:p-8 scroll-mt-28"
        :style="{ animationDelay: `${index * 100}ms` }"
      >
        <div class="mb-6 flex flex-col gap-3 transition-all duration-500"
          :class="settings?.header_align === 'center' ? 'items-center text-center' : 'md:flex-row md:items-center md:justify-between'">
          <div :class="settings?.header_align === 'center' ? 'items-center' : ''">
            <div class="text-[10px] font-black uppercase tracking-[0.34em] text-[#00a7b5]">Fresh tide</div>
            <h2 class="mt-2 text-2xl font-black tracking-tight text-[#00695c] md:text-3xl" :style="{ fontFamily: 'var(--font-heading)' }">
              {{ t_attr(cat.name) }}
            </h2>
          </div>
          <div class="rounded-full border border-cyan-100 bg-cyan-50/70 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-[#00897b]">
            {{ cat.items.length }} items
          </div>
        </div>

        <div class="grid gap-8" :class="settings?.item_style === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-2' : 'grid-cols-1'">
          <article
            v-for="item in cat.items"
            :key="item.id"
            class="group overflow-hidden rounded-[2.5rem] border border-white/70 bg-[linear-gradient(180deg,#ffffff_0%,#f1fdfd_100%)] p-6 shadow-[0_16px_35px_rgba(0,121,107,0.06)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_26px_50px_rgba(0,121,107,0.12)] flex flex-col gap-6"
            :class="settings?.item_style === 'grid' ? '' : 'sm:flex-row'"
          >
            <!-- Image Area -->
            <div v-if="settings?.show_images !== false" class="relative overflow-hidden rounded-2xl bg-cyan-50 shrink-0"
              :class="settings?.item_style === 'grid' ? 'h-52 w-full' : 'h-32 w-32'">
              <template v-if="resolveItemImage(item)">
                <img :src="resolveItemImage(item)" alt="Menu item" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </template>
              <img v-else src="file:///C:/Users/DMM/.gemini/antigravity/brain/236682ac-97c6-4bc1-8fa8-9cf92e3e9f6f/fallback_fine_sushi_1774701056321.png" 
                class="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div class="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#003b43]/30 to-transparent"></div>
            </div>

            <div class="flex flex-col flex-1" :class="settings?.item_style === 'grid' && settings?.header_align === 'center' ? 'items-center text-center' : ''">
              <div class="flex items-start justify-between gap-4 mb-2 w-full" :class="settings?.item_style === 'grid' && settings?.header_align === 'center' ? 'flex-col items-center' : ''">
                <!-- Name -->
                <h3 class="text-2xl font-black text-[#00695c] leading-tight transition-colors duration-300 group-hover:text-[#00a7b5]" :style="{ fontFamily: 'var(--font-heading)' }">
                  {{ t_attr(item.name) }}
                </h3>
                <!-- Price -->
                <div class="shrink-0 rounded-xl bg-[#00695c]/5 border border-[#00695c]/20 px-3 py-1 text-lg font-black text-[#00695c]"
                  :style="{ color: 'var(--color-primary)', borderColor: 'var(--color-primary)33' }">
                  ${{ formatPrice(item.price) }}
                </div>
              </div>

              <!-- Description -->
              <p class="text-sm leading-relaxed text-[#4e7070]/80 line-clamp-2">
                {{ t_attr(item.description) || 'A polished ocean-inspired dish presented with freshness, shine and calm depth.' }}
              </p>

              <!-- CTA -->
              <div class="mt-auto pt-6 flex w-full">
                <button
                  @click.stop="$emit('addToCart', item)"
                  class="h-[48px] w-full inline-flex items-center justify-center gap-3 rounded-full text-white text-xs font-black uppercase tracking-[0.24em] shadow-[0_14px_30px_rgba(0,105,92,0.3)] transition-all duration-300 hover:scale-105 active:scale-95"
                  :style="{ backgroundColor: 'var(--color-primary)', borderRadius: 'var(--border-radius)', color: 'var(--text-on-primary)' }"
                >
                  <span>{{ $t('add_to_cart') }}</span>
                  <span class="text-xl">+</span>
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
    ? `linear-gradient(rgba(0,77,64,0.1), rgba(0,77,64,0.1)), url('${image}')`
    : 'linear-gradient(135deg, #0097a7 0%, #00bcd4 45%, #003b43 100%)'
})

const totalItems = computed(() => props.menu?.reduce((sum: number, category: any) => sum + (category.items?.length || 0), 0) || 0)

const resolveItemImage = (item: any) => item?.image || item?.image_path || null
const formatPrice = (price: string | number) => Number(price || 0).toFixed(2)

defineEmits(['addToCart'])
</script>
