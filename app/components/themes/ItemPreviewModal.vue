<template>
  <Transition name="item-modal">
    <div v-if="isOpen && item" class="fixed inset-0 z-[200] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80" @click.self="close">
      <!-- Modal Container -->
      <div 
        class="relative w-full max-w-2xl bg-white sm:rounded-[2.5rem] rounded-t-[3rem] overflow-hidden shadow-2xl animate-in slide-in-from-bottom duration-500 max-h-[92vh] flex flex-col modal-container"
        :class="[activeTheme]"
        :dir="$i18n.locale === 'ar' ? 'rtl' : 'ltr'"
        :style="{ backgroundColor: 'var(--color-card-bg)', color: 'var(--color-on-surface)' }"
      >
        <!-- Close Button (Mobile Floating) -->
        <button @click="close" class="absolute top-6 right-6 z-30 w-10 h-10 bg-black/20 text-white rounded-full flex items-center justify-center hover:bg-black/40 transition-all sm:hidden">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>

        <!-- Scrollable Content -->
        <div class="overflow-y-auto no-scrollbar flex-1">
          <!-- Hero Image Area -->
          <div class="relative w-full aspect-[4/3] sm:aspect-video bg-slate-100 group">
            <img v-if="item.image_path || item.image" :src="item.image_path || item.image" class="w-full h-full object-cover" />
            <div v-else class="w-full h-full flex items-center justify-center text-7xl opacity-20">🍽️</div>
            
            <!-- Gradient Overlay -->
            <div class="absolute inset-0 bg-gradient-to-t from-[var(--color-card-bg)] via-transparent to-transparent opacity-60"></div>

            <!-- Price Badge (Floating on image) -->
            <div class="absolute bottom-6 right-6 sm:right-10 bg-white/90 px-6 py-3 rounded-2xl shadow-xl border border-white/50 animate-in zoom-in-95 duration-700">
               <span class="text-2xl font-black tracking-tight" :style="{ color: 'var(--color-accent)' }">
                 {{ Number(item.price).toFixed(2) }} {{ $t('common.currency') }}
               </span>
            </div>
          </div>

          <!-- Content Padding -->
          <div class="px-8 sm:px-12 pb-12 -mt-8 relative z-10">
            <!-- Header -->
            <div class="rounded-[2rem] p-1 mb-8" :style="{ backgroundColor: 'var(--color-card-bg)' }">
              <h2 class="text-3xl sm:text-4xl font-black leading-tight mb-2 tracking-tight" :style="{ fontFamily: 'var(--font-heading)' }">
                {{ t_attr(item.name) }}
              </h2>
              <div class="flex items-center gap-2">
                <span class="w-2 h-2 rounded-full" :style="{ backgroundColor: 'var(--color-accent)' }"></span>
                <span class="text-[10px] font-black uppercase tracking-[0.2em] opacity-70">{{ categoryName ? t_attr(categoryName) : $t('menu_item') }}</span>
              </div>
            </div>

            <!-- Description -->
            <div class="mb-10">
              <h4 class="text-[10px] font-black uppercase tracking-[0.3em] mb-4 opacity-60">{{ $t('about_this_dish') }}</h4>
              <p class="text-lg leading-relaxed font-medium italic text-current" :style="{ fontFamily: 'var(--font-body)' }">
                {{ t_attr(item.description) || $t('no_description_available') }}
              </p>
            </div>

            <!-- Dietary Tags -->
            <div v-if="item.dietary_tags && item.dietary_tags.length" class="mb-10">
              <h4 class="text-[10px] font-black uppercase tracking-[0.3em] mb-4 opacity-60">{{ $t('dietary_traits') }}</h4>
              <div class="flex flex-wrap gap-3">
                <div v-for="tag in item.dietary_tags" :key="tag.id" 
                  class="flex items-center gap-2 px-4 py-2 rounded-2xl border transition-all hover:scale-105 dietary-tag"
                  :style="{ 
                    backgroundColor: (tag.color || 'var(--color-accent)') + '15', 
                    color: tag.color || 'var(--color-accent)',
                    borderColor: (tag.color || 'var(--color-accent)') + '30'
                  }"
                >
                  <span class="text-lg">{{ tag.icon }}</span>
                  <span class="text-xs font-black uppercase tracking-wider">{{ t_attr(tag.name) }}</span>
                </div>
              </div>
            </div>

            <!-- Ingredients (If available) -->
            <div v-if="item.ingredients && item.ingredients.length" class="mb-10">
              <h4 class="text-[10px] font-black uppercase tracking-[0.3em] mb-4 opacity-60">{{ $t('ingredients') }}</h4>
              <div class="flex flex-wrap gap-2">
                <span v-for="(ing, idx) in item.ingredients" :key="idx" 
                  class="px-3 py-1.5 bg-slate-500/5 rounded-lg text-xs font-bold border border-slate-500/10 opacity-60">
                  {{ ing }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Sticky Footer Action -->
        <div v-if="cardMode === 'basic-pro'" class="p-6 md:p-8 border-t flex items-center justify-between modal-footer" :style="{ borderColor: 'var(--color-on-surface)08' }">
           <div class="flex flex-col">
             <span class="text-[10px] font-black uppercase tracking-[0.2em] text-[#0ea5e9] mb-1">{{ $t('unit_price') }}</span>
             <div class="flex items-baseline gap-1">
                <span class="text-3xl font-black text-current">{{ Number(item.price).toFixed(2) }}</span>
                <span class="text-xs font-bold opacity-60">{{ $t('common.currency') }}</span>
             </div>
           </div>
           
           <button @click="handleAddToCart" 
              class="w-16 h-16 rounded-full shadow-2xl transition-all active:scale-90 flex items-center justify-center add-btn group"
              :style="{ backgroundColor: 'var(--color-accent)', color: 'var(--text-on-accent)' }"
           >
              <svg class="w-8 h-8 transform group-hover:rotate-90 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M12 4v16m8-8H4" />
              </svg>
           </button>
        </div>
        
        <!-- Desktop Close Button -->
        <button @click="close" class="hidden sm:flex absolute top-8 right-8 w-12 h-12 bg-black/20 text-white rounded-full items-center justify-center hover:bg-black/40 transition-all border border-white/20 shadow-2xl group">
           <svg class="w-6 h-6 group-hover:rotate-90 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { inject } from 'vue'
import { useTranslate } from '#imports'

const props = defineProps<{
  item: any
  isOpen: boolean
  categoryName?: string
}>()

const emit = defineEmits(['close', 'add-to-cart'])
const { t_attr } = useTranslate()
const cardMode = inject('cardMode', 'basic')
const activeTheme = inject('activeTheme', 'traditional') as any

const close = () => emit('close')
const handleAddToCart = () => {
  emit('add-to-cart', { ...props.item, category_name: props.categoryName })
  close()
}
</script>

<style scoped>
.item-modal-enter-active, .item-modal-leave-active {
  transition: opacity 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
.item-modal-enter-from, .item-modal-leave-to {
  opacity: 0;
}

.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

/* ── Theme Specific Overrides ── */

/* Fast Food (Neo-Brutalism) */
.modal-container.fast-food {
  border: 6px solid #000;
  border-radius: 0 !important;
  box-shadow: 12px 12px 0px 0px #000;
}

.fast-food .add-btn {
  border: 4px solid #000;
  border-radius: 0 !important;
  box-shadow: 4px 4px 0px 0px #000;
}

.fast-food .add-btn:active {
  transform: translate(4px, 4px);
  box-shadow: 0px 0px 0px 0px #000;
}

.fast-food .dietary-tag {
  border: 3px solid #000 !important;
  border-radius: 0 !important;
  box-shadow: 3px 3px 0px 0px #000;
}

.fast-food button.absolute {
  border: 4px solid #000;
  border-radius: 0 !important;
  background: #fff;
  color: #000;
  box-shadow: 4px 4px 0px 0px #000;
}

/* Fine Dining (Luxury) */
.modal-container.fine-dining {
  border: 1px solid rgba(212, 175, 55, 0.3);
  background: linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%);
  color: #fff !important;
}

.fine-dining .add-btn {
  border: 1px solid var(--color-accent);
  border-radius: 9999px !important;
  color: #000 !important; /* Ensure high contrast on cyan/gold buttons */
  font-weight: 900;
}

.fine-dining h4, .fine-dining .modal-footer span:first-child {
  color: var(--color-accent) !important;
  opacity: 0.8 !important;
}

.fine-dining p, .fine-dining .modal-footer div span {
  color: rgba(255, 255, 255, 0.9) !important;
}

.fine-dining .add-btn svg {
  stroke: #000 !important;
}
</style>
