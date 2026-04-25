<template>
  <div class="fixed right-0 top-0 z-[100] h-full w-80 translate-x-full border-l border-white/20 bg-white shadow-2xl transition-transform duration-500 ease-out" :class="{ '!translate-x-0': isOpen }">
    <div class="flex h-full flex-col p-6">
      <div class="mb-8 flex items-center justify-between">
        <h3 class="text-xl font-black uppercase tracking-widest text-[#2c1810]">Menu Style</h3>
        <button @click="$emit('close')" class="h-10 w-10 rounded-full bg-[#f8fafc] text-xl transition-all hover:bg-red-50 hover:text-red-500">×</button>
      </div>

      <div class="flex-1 space-y-8 overflow-y-auto no-scrollbar pr-1">
        <!-- Colors -->
        <section>
          <label class="mb-4 block text-[10px] font-black uppercase tracking-[0.2em] text-[#846b5b]">Brand Identity</label>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <span class="mb-2 block text-xs">Primary</span>
              <input type="color" :value="modelValue.primary_color" @input="update('primary_color', $event.target.value)" class="h-12 w-full cursor-pointer rounded-xl" />
            </div>
            <div>
              <span class="mb-2 block text-xs">Secondary</span>
              <input type="color" :value="modelValue.secondary_color" @input="update('secondary_color', $event.target.value)" class="h-12 w-full cursor-pointer rounded-xl" />
            </div>
          </div>
        </section>

        <!-- Typography -->
        <section>
          <label class="mb-4 block text-[10px] font-black uppercase tracking-[0.2em] text-[#846b5b]">Typography</label>
          <div class="flex gap-2">
            <button 
              v-for="font in ['sans', 'serif']" :key="font"
              @click="update('font_family', font)"
              class="flex-1 rounded-xl px-4 py-3 text-sm font-bold capitalize transition-all"
              :class="modelValue.font_family === font ? 'bg-[#3b82f6] text-white shadow-lg' : 'bg-[#f1f5f9] text-[#64748b] hover:bg-[#e2e8f0]'"
            >
              {{ font }}
            </button>
          </div>
        </section>

        <!-- Layout -->
        <section>
          <label class="mb-4 block text-[10px] font-black uppercase tracking-[0.2em] text-[#846b5b]">Layout Type</label>
          <div class="grid grid-cols-1 gap-2">
            <button 
              v-for="layout in ['grid', 'list', 'masonry']" :key="layout"
              @click="update('layout_type', layout)"
              class="rounded-xl px-4 py-3 text-sm font-bold capitalize transition-all flex items-center justify-between"
              :class="modelValue.layout_type === layout ? 'bg-[#3b82f6] text-white' : 'bg-[#f1f5f9] text-[#64748b] hover:bg-[#e2e8f0]'"
            >
              {{ layout }}
              <span v-if="modelValue.layout_type === layout">✓</span>
            </button>
          </div>
        </section>

        <!-- Card Style -->
        <section>
          <label class="mb-4 block text-[10px] font-black uppercase tracking-[0.2em] text-[#846b5b]">Card Style</label>
          <div class="flex flex-wrap gap-2">
            <button 
              v-for="style in ['flat', 'elevated', 'glass']" :key="style"
              @click="update('card_style', style)"
              class="rounded-xl px-4 py-2 text-xs font-bold capitalize transition-all"
              :class="modelValue.card_style === style ? 'bg-[#3b82f6] text-white' : 'bg-[#f1f5f9] text-[#64748b]'"
            >
              {{ style }}
            </button>
          </div>
        </section>

        <!-- Image Style -->
        <section>
          <label class="mb-4 block text-[10px] font-black uppercase tracking-[0.2em] text-[#846b5b]">Images</label>
          <div class="flex flex-wrap gap-2">
            <button 
              v-for="img in ['rounded', 'circle', 'full']" :key="img"
              @click="update('image_style', img)"
              class="rounded-xl px-4 py-2 text-xs font-bold capitalize transition-all"
              :class="modelValue.image_style === img ? 'bg-[#3b82f6] text-white' : 'bg-[#f1f5f9] text-[#64748b]'"
            >
              {{ img }}
            </button>
          </div>
        </section>
      </div>

      <div class="pt-6">
        <button 
          @click="$emit('save')" 
          class="h-[52px] w-full rounded-2xl bg-[#000000] text-sm font-black uppercase tracking-widest text-white shadow-xl transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          Save Configuration
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ThemeSettings } from '~/composables/useDynamicTheme'

const props = defineProps<{
  isOpen: boolean
  modelValue: ThemeSettings
}>()

const emit = defineEmits(['update:modelValue', 'close', 'save'])

const update = (key: keyof ThemeSettings, value: any) => {
  emit('update:modelValue', {
    ...props.modelValue,
    [key]: value
  })
}
</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
</style>
