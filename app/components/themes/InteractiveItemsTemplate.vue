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
              class="shrink-0 overflow-hidden bg-slate-100 cursor-pointer"
              @click="openPreview(item, category.name)"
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

            <div class="flex flex-1 flex-col cursor-pointer" @click="openPreview(item, category.name)">
              <div class="flex items-start justify-between gap-4 mb-2">
                <h3 class="text-xl font-bold leading-tight text-slate-900 group-hover:dynamic-primary-text transition-colors">
                  {{ t_attr(item.name) }}
                </h3>
                <div class="shrink-0 font-black text-lg dynamic-primary-text">
                   {{ Number(item.price).toFixed(2) }} {{ $t('common.currency') }}
                </div>
              </div>

              <p class="text-sm leading-relaxed text-slate-500 line-clamp-2 italic mb-3">
                {{ t_attr(item.description) || 'A delicious and prepared choice from our premium menu.' }}
              </p>

              <!-- Dietary Tags -->
              <div v-if="item.dietary_tags && item.dietary_tags.length" class="flex flex-wrap gap-2 mb-5">
                <div v-for="tag in item.dietary_tags" :key="tag.id" 
                  class="flex items-center gap-1 px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-wider shadow-sm border border-slate-50"
                  :style="{ backgroundColor: (tag.color || '#05b0ac') + '15', color: tag.color || '#05b0ac' }"
                  :title="t_attr(tag.name)"
                >
                  <span>{{ tag.icon }}</span>
                  <span class="opacity-80">{{ t_attr(tag.name) }}</span>
                </div>
              </div>

              <div v-if="cardMode === 'basic-pro'" class="mt-auto">
                <button 
                  @click="$emit('add-to-cart', { ...item, category_name: category.name })"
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
import { inject } from 'vue'
import type { ThemeSettings } from '~/composables/useDynamicTheme'

const cardMode = inject('cardMode', 'basic')
const openPreview = inject('openItemPreview') as any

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
