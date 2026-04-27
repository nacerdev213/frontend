<template>
  <div
    class="fast-food-modern min-h-screen overflow-x-hidden bg-[linear-gradient(180deg,#fff9f2_0%,#fff2ef_45%,#fffef8_100%)] text-[#201311] pb-24"
    :dir="$i18n.locale === 'ar' ? 'rtl' : 'ltr'"
  >
    <header class="relative isolate overflow-hidden" 
      :style="{ minHeight: settings?.show_banner ? '40vh' : 'auto' }">
      <!-- Dynamic Background Banner -->
      <div v-if="settings?.show_banner" class="absolute inset-0 z-0">
          <div class="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-[#fff7f1]"></div>
          <img src="https://images.unsplash.com/photo-1594212699903-ec8a3eea50f6?auto=format&fit=crop&q=80" 
            class="w-full h-full object-cover opacity-60" alt="Banner" />
      </div>
      <div v-else>
          <div class="absolute inset-0 bg-cover bg-center" :style="{ backgroundImage: coverStyle }"></div>
          <div class="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,183,3,0.45),transparent_25%),radial-gradient(circle_at_left,rgba(230,57,70,0.35),transparent_28%)]"></div>
          <div class="absolute inset-0 bg-gradient-to-b from-[#371511]/48 via-[#371511]/68 to-[#fff7f1]"></div>
      </div>
      <div class="absolute -bottom-24 left-1/2 h-56 w-[130%] -translate-x-1/2 rounded-[50%] bg-[#fff7f1]"></div>

      <div class="relative z-10 px-5 pt-14 pb-20 md:px-8 md:pt-20 md:pb-28"
        :class="settings?.header_align === 'center' ? 'text-center' : 'text-left text-start'">
        <div class="mx-auto max-w-6xl">
          <div class="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/34 px-4 py-2 text-[11px] font-black uppercase tracking-[0.35em] text-[#fff7ef] backdrop-blur-xl shadow-xl"
            :class="settings?.header_align === 'center' ? 'mx-auto' : ''">
            <span class="h-2.5 w-2.5 rounded-full bg-[#ffb703] shadow-[0_0_18px_rgba(255,183,3,0.9)]"></span>
            {{ t_attr(settings?.tagline) || 'Street energy' }}
          </div>

            <div class="mt-10 flex flex-col transition-all duration-500" 
              :class="settings?.header_align === 'center' ? 'items-center text-center' : 'items-start text-left text-start'">
              <div class="relative mb-6">
                <div class="absolute -inset-4 rotate-6 rounded-[2rem] bg-[#ffb703]/35 blur-xl"></div>
                <div class="absolute -inset-1 rotate-6 rounded-[2rem] border border-white/35"></div>
                <div class="relative h-24 w-24 overflow-hidden rounded-[1.8rem] border-4 border-white/80 bg-white shadow-[0_24px_55px_rgba(0,0,0,0.3)] md:h-32 md:w-32">
                  <template v-if="restaurant?.logo">
                    <img :src="restaurant.logo" alt="Restaurant logo" class="h-full w-full object-cover" />
                  </template>
                  <img v-else src="file:///C:/Users/DMM/.gemini/antigravity/brain/236682ac-97c6-4bc1-8fa8-9cf92e3e9f6f/icon_luxury_gold_logo_1774700005014.png" 
                    class="h-full w-full object-contain p-4" />
                </div>
              </div>

            <h1 class="max-w-4xl text-4xl font-black uppercase tracking-tight text-white drop-shadow-[0_10px_25px_rgba(0,0,0,0.35)] md:text-6xl">
              {{ t_attr(restaurant?.name) || 'Fast Bites' }}
            </h1>
            <p class="mt-5 max-w-2xl rounded-full border border-white/20 bg-black/38 px-5 py-2 text-sm font-semibold text-[#fff8f3] backdrop-blur-lg shadow-[0_14px_30px_rgba(0,0,0,0.18)] md:text-base">
              {{ t_attr(restaurant?.description) || 'Fast, bold, crispy and made to impress at first glance.' }}
            </p>
          </div>

        </div>
      </div>
    </header>


    <main class="mx-auto max-w-7xl px-4 py-8 md:px-8">
      <section v-for="category in menu" :key="category.id" :id="'category-' + category.id" class="mb-12 scroll-mt-28">
        <div class="mb-6 flex items-end justify-between gap-4"
          :class="settings?.header_align === 'center' ? 'flex-col items-center text-center' : ''">
          <div :class="settings?.header_align === 'center' ? 'text-center' : ''">
            <div class="text-[10px] font-black uppercase tracking-[0.35em] text-[#e63946]/55" :style="{ fontFamily: 'var(--font-body)' }">Hot zone</div>
            <h2 class="mt-2 text-2xl font-black uppercase italic text-[#e63946] md:text-3xl" :style="{ fontFamily: 'var(--font-heading)' }">
              {{ t_attr(category.name) }}
            </h2>
          </div>
          <div class="rounded-full bg-white px-4 py-2 text-xs font-black uppercase tracking-[0.24em] text-[#8d7a73] shadow-md border border-slate-100">
            {{ category.items.length }} items
          </div>
        </div>

        <div class="grid gap-8" :class="settings?.item_style === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-2 lg:grid-cols-2' : 'grid-cols-1'">
          <article
            v-for="item in category.items"
            :key="item.id"
            class="group relative overflow-hidden rounded-[2.5rem] border border-white bg-white p-6 shadow-[0_16px_45px_rgba(79,24,16,0.08)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_28px_60px_rgba(230,57,70,0.16)] flex flex-col"
            :class="settings?.item_style === 'grid' ? '' : 'sm:flex-row items-center sm:items-start gap-8'"
          >
            <!-- Image Area (Rule: Dedicated space, object-cover, rounded-lg) -->
            <div v-if="settings?.show_images !== false" class="relative overflow-hidden rounded-2xl bg-[#fff4eb] shrink-0"
              :class="settings?.item_style === 'grid' ? 'mb-6 h-52 w-full' : 'h-32 w-32'">
              <template v-if="resolveItemImage(item)">
                <img :src="resolveItemImage(item)" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </template>
              <img v-else src="file:///C:/Users/DMM/.gemini/antigravity/brain/236682ac-97c6-4bc1-8fa8-9cf92e3e9f6f/fallback_fast_food_1774701021913.png" 
                class="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" />
            </div>

            <div class="flex flex-col flex-1">
              <div class="flex items-start justify-between gap-4 mb-2">
                <!-- Name (Rule: Most prominent, Large & Bold) -->
                <h3 class="text-2xl font-black italic uppercase leading-tight text-[#201311] transition-colors duration-300 group-hover:text-[#e63946]">
                  {{ t_attr(item.name) }}
                </h3>
                <!-- Price (Rule: Clear & Distinct) -->
                <div class="shrink-0 px-3 py-1 bg-[#201311] rounded-xl text-lg font-black text-[#ffb703] border border-[#ffb703]/20">
                  ${{ formatPrice(item.price) }}
                </div>
              </div>

              <!-- Description (Rule: Small & Greyed) -->
              <p class="text-sm leading-relaxed text-[#6f5c55]/80 line-clamp-2">
                {{ t_attr(item.description) || 'Crowd-pleasing flavor packed into a loud and memorable presentation.' }}
              </p>

              <!-- CTA (Rule: 10% Accent, 44px min height) -->
              <div class="mt-auto pt-6">
                  <button
                    @click.stop="$emit('addToCart', item)"
                    class="h-[52px] w-full inline-flex items-center justify-center gap-3 rounded-2xl text-xs font-black uppercase tracking-[0.2em] shadow-lg transition-all duration-300 hover:opacity-90 active:scale-95"
                    :style="{ backgroundColor: 'var(--color-primary)', color: 'var(--text-on-primary)', borderRadius: 'var(--border-radius)' }"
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
import { computed, ref } from 'vue'
import { useTranslate } from '#imports'

const props = defineProps({
  restaurant: Object,
  menu: Array as any,
  settings: Object
})

const { t_attr } = useTranslate()
const activeCategoryId = ref(props.menu?.[0]?.id || null)

const coverStyle = computed(() => {
  const image = props.restaurant?.cover_image
  return image
    ? `linear-gradient(rgba(32,19,17,0.15), rgba(32,19,17,0.15)), url('${image}')`
    : 'linear-gradient(135deg, #ff5a36 0%, #e63946 42%, #35110d 100%)'
})

const totalItems = computed(() => props.menu?.reduce((sum: number, category: any) => sum + (category.items?.length || 0), 0) || 0)

const resolveItemImage = (item: any) => item?.image || item?.image_path || null
const formatPrice = (price: string | number) => Number(price || 0).toFixed(2)

const scrollToCategory = (id: number) => {
  activeCategoryId.value = id
  const el = document.getElementById('category-' + id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

defineEmits(['addToCart'])
</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}

.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
