<template>
  <div class="px-4 pb-24 pt-10 md:px-8">
    <div class="mx-auto max-w-7xl">
      <div v-for="category in menu" :key="category.id" class="mb-16">
        <div class="mb-10 text-center">
          <h2 class="text-3xl font-black uppercase tracking-widest dynamic-primary-text md:text-5xl">
            {{ t_attr(category.name) }}
          </h2>
          <div class="mx-auto mt-4 h-1 w-24 dynamic-primary-bg rounded-full opacity-30"></div>
        </div>

        <div :class="layoutClasses">
          <article 
            v-for="item in category.items" 
            :key="item.id"
            class="dynamic-card group relative p-5 flex"
            :class="[
              settings.layout_type === 'list' ? 'flex-row items-center gap-6' : 'flex-col gap-5',
              settings.animation === 'fade' ? 'animate-fade-in' : 'animate-slide-up'
            ]"
          >
            <!-- Image Area -->
            <div 
              class="shrink-0 overflow-hidden bg-slate-100"
              :class="[
                settings.layout_type === 'list' ? 'h-24 w-24' : 'h-52 w-full',
                settings.image_style === 'circle' ? 'rounded-full' : (settings.image_style === 'full' ? 'rounded-none' : 'rounded-2xl')
              ]"
            >
              <img 
                v-if="item.image_path || item.image" 
                :src="item.image_path || item.image" 
                class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" 
              />
              <div v-else class="flex h-full w-full items-center justify-center text-4xl opacity-20">🍽️</div>
            </div>

            <div class="flex flex-1 flex-col">
              <div class="flex items-start justify-between gap-4 mb-2">
                <h3 class="text-xl font-bold leading-tight text-slate-900 group-hover:dynamic-primary-text transition-colors">
                  {{ t_attr(item.name) }}
                </h3>
                <div class="shrink-0 font-black text-lg dynamic-primary-text">
                   ${{ Number(item.price).toFixed(2) }}
                </div>
              </div>

              <p class="text-sm leading-relaxed text-slate-500 line-clamp-2 italic mb-5">
                {{ t_attr(item.description) || 'A delicious and prepared choice from our premium menu.' }}
              </p>

              <div class="mt-auto">
                <button 
                  @click="$emit('add-to-cart', item)"
                  class="h-[44px] px-6 rounded-xl dynamic-primary-bg text-xs font-black uppercase tracking-widest shadow-lg transition-all hover:scale-105 active:scale-95"
                  :style="{ borderRadius: 'var(--border-radius)', color: 'var(--text-on-primary)' }"
                >
                  {{ $t('add_to_cart') }}
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ThemeSettings } from '~/composables/useDynamicTheme'

defineProps<{
  menu: any[]
  settings: ThemeSettings
  layoutClasses: string
  t_attr: (val: any) => any
}>()

defineEmits(['add-to-cart'])
</script>

<style scoped>
@keyframes fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slide-up {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.animate-fade-in {
  animation: fade-in 0.6s ease-out forwards;
}

.animate-slide-up {
  animation: slide-up 0.6s ease-out forwards;
}
</style>
