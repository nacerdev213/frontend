<template>
  <div
    class="luxury-template min-h-screen overflow-x-hidden bg-[#120f0b] text-[#f6efe2]"
    :dir="$i18n.locale === 'ar' ? 'rtl' : 'ltr'"
  >
    <header class="relative isolate overflow-hidden">
      <div class="absolute inset-0 bg-cover bg-center scale-105" :style="{ backgroundImage: coverStyle }"></div>
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.22),transparent_30%)]"></div>
      <div class="absolute inset-0 bg-gradient-to-b from-black/40 via-black/68 to-[#120f0b]"></div>

      <div class="relative z-10 px-6 pt-16 pb-24 md:pt-24 md:pb-32" 
        :class="settings?.header_align === 'center' ? 'text-center' : 'text-left text-start'">
        <div class="mx-auto max-w-6xl">
          <div class="inline-flex items-center gap-3 rounded-full border border-[#d4af37]/35 bg-black/35 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.45em] text-[#ffe6a0] backdrop-blur-xl">
            <span class="h-2 w-2 rounded-full bg-[#d4af37] shadow-[0_0_16px_rgba(212,175,55,0.9)]"></span>
            {{ t_attr(settings?.tagline) || 'Signature Experience' }}
          </div>

          <div class="mt-10 flex flex-col transition-all duration-500" 
            :class="settings?.header_align === 'center' ? 'items-center text-center' : 'items-start text-left text-start'">
            <div class="relative mb-7">
              <div class="absolute -inset-3 rounded-full border border-[#d4af37]/40"></div>
              <div class="absolute -inset-7 rounded-full border border-white/10"></div>
              <div class="h-28 w-28 overflow-hidden rounded-full border-[3px] border-[#d4af37] bg-white/10 shadow-[0_25px_80px_rgba(0,0,0,0.55)] backdrop-blur-md md:h-36 md:w-36">
                <template v-if="restaurant?.logo">
                  <img :src="restaurant.logo" alt="Restaurant logo" class="h-full w-full object-cover" />
                </template>
                <img v-else src="file:///C:/Users/DMM/.gemini/antigravity/brain/236682ac-97c6-4bc1-8fa8-9cf92e3e9f6f/icon_luxury_gold_logo_1774700005014.png" 
                  class="h-full w-full object-contain p-6" />
              </div>
            </div>

            <h1 class="max-w-4xl text-4xl font-bold uppercase tracking-[0.18em] text-[#fffdf8] drop-shadow-[0_14px_34px_rgba(0,0,0,0.5)] md:text-6xl">
              {{ t_attr(restaurant?.name) || 'Fine Dining' }}
            </h1>
            <div class="mt-5 flex items-center gap-4">
              <div class="h-px w-16 bg-[#d4af37]/50 md:w-24"></div>
              <span class="text-xl text-[#d4af37]">◆</span>
              <div class="h-px w-16 bg-[#d4af37]/50 md:w-24"></div>
            </div>
            <p class="mt-6 max-w-2xl rounded-[1.4rem] bg-black/24 px-5 py-3 text-sm leading-8 text-[#f8f1e5] shadow-[0_18px_40px_rgba(0,0,0,0.14)] md:text-lg">
              {{ t_attr(restaurant?.description) || 'A refined culinary performance curated with elegance and depth.' }}
            </p>
          </div>
        </div>
      </div>
    </header>

    <div class="mx-auto -mt-10 flex max-w-7xl flex-col gap-12 px-4 pb-16 md:flex-row md:px-6">
      <aside class="hidden w-72 shrink-0 md:block">
        <div class="sticky top-24 rounded-[2rem] border border-[#d4af37]/18 bg-black/32 p-6 backdrop-blur-2xl shadow-[0_20px_60px_rgba(0,0,0,0.3)]">
          <div class="mb-6 text-xs uppercase tracking-[0.35em] text-[#d4af37]">Categories</div>
          <ul class="space-y-3">
            <li v-for="category in menu" :key="category.id">
              <a
                :href="'#category-' + category.id"
                class="block rounded-2xl border px-4 py-3 text-sm transition-all duration-300"
                :class="activeCategoryId === category.id
                  ? 'border-[#d4af37]/40 bg-[#d4af37]/12 text-white shadow-[0_10px_30px_rgba(212,175,55,0.16)]'
                  : 'border-white/8 bg-white/[0.05] text-white/88 hover:border-[#d4af37]/20 hover:bg-white/[0.08] hover:text-white'"
                :style="activeCategoryId === category.id ? { backgroundColor: 'var(--color-primary)', color: 'var(--text-on-primary)', borderColor: 'var(--color-primary)' } : {}"
                @click="activeCategoryId = category.id"
              >
                {{ t_attr(category.name) }}
              </a>
            </li>
          </ul>
        </div>
      </aside>

      <main class="flex-1">

        <section
          v-for="(category, index) in menu"
          :key="category.id"
          :id="'category-' + category.id"
          class="mb-14 scroll-mt-28"
          :class="{ 'pt-16 sm:pt-20': index === 0 }"
        >
          <div class="mb-8 flex items-center gap-5" :class="settings?.header_align === 'center' ? 'justify-center' : ''">
            <div v-if="settings?.header_align !== 'center'" class="hidden h-px flex-1 bg-gradient-to-r from-transparent to-[#d4af37]/20 md:block"></div>
            <div :class="settings?.header_align === 'center' ? 'text-center' : 'text-start text-left'">
              <div class="mb-2 text-[10px] uppercase tracking-[0.35em] text-[#c7b58c]" :style="{ fontFamily: 'var(--font-body)' }">Chef selection</div>
              <h2 class="text-2xl font-bold uppercase tracking-[0.16em] text-[#f3d57a] md:text-3xl" :style="{ fontFamily: 'var(--font-heading)' }">
                {{ t_attr(category.name) }}
              </h2>
            </div>
            <div class="h-px flex-1 bg-gradient-to-l from-transparent to-[#d4af37]/20"></div>
          </div>

          <div :class="settings?.item_style === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 gap-8' : 'flex flex-col gap-10'">
            <article
              v-for="item in category.items"
              :key="item.id"
              class="group relative overflow-hidden rounded-[3rem] border border-white/5 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-10 shadow-[0_40px_100px_rgba(0,0,0,0.35)] transition-all duration-700 hover:-translate-y-2 hover:border-[#d4af37]/40 hover:shadow-[0_50px_120px_rgba(0,0,0,0.45)] flex flex-col gap-10 shimmer-hover items-center sm:items-start text-center sm:text-start"
              :class="settings?.item_style === 'grid' ? '' : 'sm:flex-row'"
            >
              <!-- Image Area (Rule: Dedicated space, object-cover, rounded-2xl) -->
              <div v-if="settings?.show_images !== false" class="h-48 w-48 shrink-0 overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl relative"
                :class="settings?.item_style === 'grid' ? 'mx-auto mb-4' : ''">
                <div class="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-10 transition-opacity group-hover:opacity-0"></div>
                <template v-if="resolveItemImage(item)">
                  <img :src="resolveItemImage(item)" class="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                </template>
                <img v-else src="file:///C:/Users/DMM/.gemini/antigravity/brain/236682ac-97c6-4bc1-8fa8-9cf92e3e9f6f/fallback_luxury_general_1774700987965.png" 
                  class="h-full w-full object-cover opacity-60 group-hover:opacity-100 transition-all duration-1000" />
              </div>

              <div class="flex flex-1 flex-col">
                <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
                  <!-- Name (Rule: Most prominent, Large & Bold) -->
                  <div class="relative">
                    <h3 class="text-3xl font-black uppercase tracking-[0.12em] text-[#fffdf8] transition-colors duration-500 group-hover:text-[#f3d57a] leading-tight"
                      :style="{ fontFamily: 'var(--font-heading)' }">
                      {{ t_attr(item.name) }}
                    </h3>
                    <!-- Decorative separator (Mobile only) -->
                    <div v-if="settings?.item_style === 'list'" class="mt-4 mx-auto w-12 h-px bg-[#d4af37]/30 sm:hidden"></div>
                  </div>
                  <!-- Price (Rule: Clear & Distinct) -->
                  <div class="text-2xl font-black text-[#d4af37] tracking-wider sm:pt-1">
                    ${{ formatPrice(item.price) }}
                  </div>
                </div>

                <!-- Description (Rule: Small & Greyed) -->
                <p class="text-[15px] leading-relaxed text-white/45 font-medium line-clamp-3 mb-8 italic"
                  :style="{ fontFamily: 'var(--font-body)' }">
                  {{ t_attr(item.description) || 'A polished plate designed for memorable evenings and elegant service.' }}
                </p>

                <!-- CTA (Rule: 10% Accent, 44px min height) -->
                <div class="mt-auto pt-4">
                  <button
                    @click="$emit('addToCart', item)"
                    class="h-[52px] px-10 inline-flex items-center gap-4 rounded-full text-[11px] font-black uppercase tracking-[0.4em] transition-all duration-500 hover:opacity-90 active:scale-95 shadow-[0_15px_45px_rgba(0,0,0,0.3)] text-black hover:shadow-[#d4af37]/20"
                    :style="{ backgroundColor: 'var(--color-primary)', borderRadius: 'var(--border-radius)', color: 'var(--text-on-primary)' }"
                  >
                    <span>{{ $t('add_to_cart') }}</span>
                    <i class="text-sm">✦</i>
                  </button>
                </div>
              </div>
            </article>
          </div>
        </section>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { useTranslate } from '#imports'

const props = defineProps({
  restaurant: Object,
  menu: Array as any,
  settings: Object
})

const { t_attr } = useTranslate()
const activeCategoryId = ref(props.menu?.[0]?.id || null)
const observer = ref<IntersectionObserver | null>(null)

const coverStyle = computed(() => {
  const image = props.restaurant?.cover_image
  return image
    ? `linear-gradient(rgba(18,15,11,0.15), rgba(18,15,11,0.15)), url('${image}')`
    : 'linear-gradient(135deg, #20160f 0%, #120f0b 45%, #2f2418 100%)'
})

const totalItems = computed(() => props.menu?.reduce((sum: number, category: any) => sum + (category.items?.length || 0), 0) || 0)

const resolveItemImage = (item: any) => item?.image || item?.image_path || null
const formatPrice = (price: string | number) => Number(price || 0).toFixed(2)

onMounted(() => {
  observer.value = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id.replace('category-', '')
          activeCategoryId.value = Number(id)
        }
      })
    },
    { threshold: 0.3, rootMargin: '-10% 0px -70% 0px' }
  )

  props.menu?.forEach((category: any) => {
    const el = document.getElementById(`category-${category.id}`)
    if (el) observer.value?.observe(el)
  })
})

onUnmounted(() => {
  observer.value?.disconnect()
})

defineEmits(['addToCart'])
</script>

<style scoped>
.luxury-template {
  scroll-behavior: smooth;
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
}

.no-scrollbar::-webkit-scrollbar {
  display: none;
}

.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

/* Premium Shimmer Effect */
.shimmer-hover:hover::after {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: linear-gradient(
    45deg,
    transparent,
    rgba(212, 175, 55, 0.05),
    transparent
  );
  transform: rotate(45deg);
  animation: shimmer 1.5s infinite;
}

@keyframes shimmer {
  0% { transform: translateX(-100%) rotate(45deg); }
  100% { transform: translateX(100%) rotate(45deg); }
}
</style>
