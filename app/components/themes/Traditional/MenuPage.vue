<template>
  <div
    class="theme-traditional min-h-screen overflow-x-hidden bg-[linear-gradient(180deg,#fff9f1_0%,#fff4e8_42%,#fffdf8_100%)] text-[#2c1810]"
    :dir="$i18n.locale === 'ar' ? 'rtl' : 'ltr'"
    :style="{ 
      fontFamily: 'var(--font-body)',
      '--color-primary': settings?.primary_color || '#8b4513',
      '--color-accent': settings?.accent_color || '#efdc9c'
    }"
  >
    <header class="relative isolate overflow-hidden border-b border-[#8b4513]/10">
      <div class="absolute inset-0 bg-cover bg-center scale-105" :style="{ backgroundImage: coverStyle }"></div>
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(239,220,181,0.38),transparent_24%),radial-gradient(circle_at_80%_20%,rgba(139,69,19,0.18),transparent_24%)]"></div>
      <div class="absolute inset-0 bg-gradient-to-b from-[#4a2a18]/30 via-[#4a2a18]/58 to-[#fff9f1]"></div>
      <div class="absolute -bottom-24 left-1/2 h-56 w-[125%] -translate-x-1/2 rounded-[50%] bg-[#fff9f1]"></div>

      <div class="relative z-10 px-6 pt-16 pb-24 md:px-8 md:pt-24 md:pb-32"
        :class="settings?.header_align === 'center' ? 'text-center' : 'text-left text-start'">
        <div class="mx-auto max-w-6xl" :class="settings?.header_align === 'center' ? 'text-center' : 'text-left text-start'">
          <div class="inline-flex items-center gap-3 rounded-full border border-white/45 bg-[#2f1a11]/42 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.38em] text-[#fff8ef] backdrop-blur-xl shadow-lg">
            <span class="h-2 w-2 rounded-full bg-[#efdc9c] shadow-[0_0_16px_rgba(239,220,156,0.8)]"></span>
            {{ t_attr(settings?.tagline) || 'Heritage Edition' }}
          </div>

            <div class="mt-10 flex flex-col" :class="settings?.header_align === 'center' ? 'items-center' : 'items-start'">
                <!-- Restaurant Logo -->
                <div class="relative mb-8">
                    <div class="h-24 w-24 md:h-32 md:w-32 rounded-full border-4 border-white bg-white shadow-xl overflow-hidden flex items-center justify-center relative z-10">
                        <template v-if="restaurant?.logo">
                            <img :src="restaurant.logo" alt="Logo" class="h-full w-full object-cover" />
                        </template>
                        <div v-else class="text-4xl text-[#8b4513]">✦</div>
                    </div>
                </div>

                <h1 class="max-w-4xl text-4xl font-bold tracking-tight text-[#fffaf4] drop-shadow-lg md:text-6xl"
                    :style="{ fontFamily: 'var(--font-heading)' }">
                    {{ t_attr(restaurant?.name) || 'Traditional Restaurant' }}
                </h1>

                <div class="mt-5 flex items-center gap-4">
                    <div class="h-px w-16 bg-white/70 md:w-24"></div>
                    <span class="text-2xl text-[#efdc9c]">❦</span>
                    <div class="h-px w-16 bg-white/70 md:w-24"></div>
                </div>

                <p class="mt-6 max-w-2xl rounded-2xl border border-white/35 bg-[#2f1a11]/45 px-5 py-3 text-sm leading-7 text-[#fff8ef] backdrop-blur-xl md:text-lg">
                    {{ t_attr(restaurant?.description) || 'Authentic flavors with a refined traditional identity.' }}
                </p>
            </div>
        </div>
    </div>
</header>

<main class="mx-auto -mt-10 max-w-6xl px-4 pb-16 md:px-8">
    <section v-for="(cat, idx) in menu" :key="cat.id" :id="'category-' + cat.id"
        class="mb-16 overflow-hidden rounded-[2.5rem] border border-slate-200 bg-white/78 p-6 shadow-xl backdrop-blur-xl md:p-10 scroll-mt-28"
        :style="{ animationDelay: `${(idx + 1) * 120}ms` }">
        <div class="mb-10 text-center">
            <div class="mx-auto mb-4 inline-flex items-center gap-3 rounded-full bg-[#fcf4e8] px-5 py-2.5 text-[10px] font-black uppercase tracking-[0.35em] text-[#8b4513]">
                <span class="text-sm">✦</span>
                Traditional selection
            </div>
            <h2 class="text-4xl font-bold text-[#4a2a18] md:text-5xl" :style="{ fontFamily: 'var(--font-heading)' }">
                {{ t_attr(cat.name) }}
            </h2>
            <div class="mx-auto mt-6 h-px w-40 bg-gradient-to-r from-transparent via-[#8b4513]/30 to-transparent"></div>
        </div>

        <div class="grid gap-8" :class="settings?.item_style === 'grid' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'">
            <article v-for="item in cat.items" :key="item.id"
                class="group rounded-[2.5rem] border border-[#8b4513]/8 bg-[linear-gradient(180deg,#fffdfa_0%,#fff7ee_100%)] p-6 shadow-[0_12px_30px_rgba(76,42,24,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#8b4513]/20 hover:shadow-[0_20px_45px_rgba(76,42,24,0.1)] flex flex-col gap-6"
                :class="settings?.item_style === 'grid' ? '' : 'sm:flex-row'">
                <!-- Image Area -->
                <div v-if="settings?.show_images !== false" class="h-32 w-full shrink-0 overflow-hidden rounded-2xl bg-[#f7ecdd] sm:w-32"
                    :class="settings?.item_style === 'grid' ? 'mx-auto' : ''">
                    <template v-if="resolveItemImage(item)">
                        <img :src="resolveItemImage(item)" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    </template>
                    <img v-else src="file:///C:/Users/DMM/.gemini/antigravity/brain/236682ac-97c6-4bc1-8fa8-9cf92e3e9f6f/fallback_luxury_general_1774700987965.png" 
                        class="h-full w-full object-cover opacity-60 grayscale-[0.3] group-hover:grayscale-0 transition-all duration-700" />
                </div>

                <div class="flex flex-1 flex-col">
                    <div class="flex items-start justify-between gap-4 mb-2">
                        <h3 class="text-2xl font-bold text-[#2c1810] group-hover:text-[#8b4513] transition-colors leading-tight"
                            :style="{ fontFamily: 'var(--font-heading)' }">
                            {{ t_attr(item.name) }}
                        </h3>
                        <div class="shrink-0 px-3 py-1 bg-[#8b4513]/5 rounded-lg text-lg font-black text-[#8b4513] border border-[#8b4513]/10"
                            :style="{ color: 'var(--color-primary)', borderColor: 'var(--color-primary)' }">
                            ${{ formatPrice(item.price) }}
                        </div>
                    </div>

                    <p class="text-sm leading-relaxed text-[#704f38]/60 line-clamp-2 italic">
                        {{ t_attr(item.description) || 'Prepared with authentic character.' }}
                    </p>

                    <div class="mt-auto pt-5 flex items-center gap-4">
                        <button @click="$emit('addToCart', item)"
                            class="h-[48px] px-6 rounded-full text-[11px] font-black uppercase tracking-[0.2em] shadow-lg transition-all duration-300 hover:opacity-90 hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
                            :style="{ backgroundColor: 'var(--color-primary)', color: 'var(--text-on-primary)', borderRadius: 'var(--border-radius)' }">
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


const props = defineProps({
  restaurant: Object,
  menu: Array as any,
  settings: Object
})

const { t_attr } = useTranslate()

const coverStyle = computed(() => {
  const image = props.restaurant?.cover_image
  return image
    ? `linear-gradient(rgba(76,42,24,0.12), rgba(76,42,24,0.12)), url('${image}')`
    : 'linear-gradient(135deg, #8b4513 0%, #b97735 45%, #4a2a18 100%)'
})

const totalItems = computed(() => props.menu?.reduce((sum: number, category: any) => sum + (category.items?.length || 0), 0) || 0)

const resolveItemImage = (item: any) => item?.image || item?.image_path || null
const formatPrice = (price: string | number) => Number(price || 0).toFixed(2)

defineEmits(['addToCart'])
</script>
