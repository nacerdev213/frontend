<template>
  <div class="animate-in fade-in slide-in-from-bottom-4 duration-700 space-y-10 pb-20">
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-10">
      
      <!-- Theme Selection Grid -->
      <div class="lg:col-span-2 space-y-8">
        <div class="bg-white rounded-[3.5rem] border border-slate-100 p-10 shadow-sm relative overflow-hidden group/themes">
          <div class="absolute -left-20 -top-20 w-64 h-64 bg-[#05b0ac]/5 rounded-full blur-3xl group-hover/themes:bg-[#05b0ac]/10 transition-colors duration-500"></div>
          
          <div class="relative flex items-center justify-between mb-10">
            <h3 class="text-xl font-black text-slate-900 tracking-tight flex items-center gap-4">
              {{ $t('admin.choose_theme') }}
            </h3>
            <div class="flex items-center gap-2">
               <span class="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[8px] font-black uppercase tracking-widest border border-emerald-100">{{ $t('admin.templates_count', { count: 6 }) }}</span>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            <button v-for="theme in availableThemes" :key="theme.slug" @click="selectTheme(theme.slug)"
              :class="['relative rounded-[2.5rem] overflow-hidden border transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl group text-left h-full flex flex-col',
              selectedTheme === theme.slug ? 'border-[#05b0ac] shadow-2xl shadow-[#05b0ac]/10 bg-[#05b0ac]/5' : 'border-slate-100 bg-white hover:border-slate-200']">
              
              <div class="h-32 relative overflow-hidden group/img">
                <div class="absolute inset-0 transition-transform duration-700 group-hover/img:scale-110" :style="{ background: theme.gradient || '#f3f4f6' }"></div>
                <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <span class="text-4xl transition-all duration-500 group-hover:scale-125 group-hover:rotate-6 drop-shadow-2xl">{{ theme.emoji }}</span>
                </div>
                <div v-if="selectedTheme === theme.slug" class="absolute top-4 left-4 w-6 h-6 bg-[#05b0ac] rounded-full flex items-center justify-center shadow-lg border-2 border-white scale-110 animate-in zoom-in duration-300">
                  <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg>
                </div>
              </div>

              <div class="p-5 relative">
                <div class="font-black text-slate-900 text-xs truncate group-hover:text-[#05b0ac] transition-colors mb-0.5">{{ $t(theme.nameKey) }}</div>
                <div class="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{{ $t(theme.styleKey) }}</div>
              </div>
            </button>
          </div>

          <!-- Bottom Action -->
          <div class="mt-12 pt-8 border-t border-slate-100 flex items-center justify-between">
            <div class="flex items-center gap-3">
              <button @click="saveTheme" :disabled="saving" class="px-8 py-4 bg-slate-900 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-slate-800 transition-all disabled:opacity-30 shadow-xl shadow-slate-200 flex items-center gap-3">
                <span v-if="saving" class="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                {{ saving ? $t('admin.saving') : $t('admin.save_changes') }}
              </button>
            </div>
            
            <NuxtLink :to="`/admin/theme-customize/${selectedTheme}`" class="flex items-center gap-3 px-6 py-4 bg-[#05b0ac]/10 text-[#05b0ac] rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-[#05b0ac] hover:text-white transition-all">
               {{ $t('admin.studio_designer') }}
            </NuxtLink>
          </div>
        </div>
      </div>

      <!-- Live Mobile Preview -->
      <div class="lg:col-span-1">
        <div class="sticky top-10">
          <div class="relative group/device mx-auto w-full max-w-[300px]">
             <!-- Phone Frame -->
             <div class="bg-slate-900 rounded-[3rem] p-3 shadow-2xl border-4 border-slate-800 relative overflow-hidden h-[540px]">
                <div class="absolute top-4 left-1/2 -translateX-1/2 w-20 h-5 bg-slate-800 rounded-full z-10 flex items-center justify-center">
                   <div class="w-1.5 h-1.5 rounded-full bg-slate-700"></div>
                </div>
                <!-- Screen Content -->
                <div class="bg-white h-full rounded-[2.2rem] overflow-hidden relative">
                   <div class="h-1/3 w-full relative" :style="{ background: previewTheme.gradient }">
                      <div class="absolute inset-0 flex flex-col items-center justify-center pt-6 px-4 text-white text-center">
                         <div class="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 mb-3 shadow-xl overflow-hidden">
                            <img v-if="logo" :src="logo" class="w-full h-full object-cover" />
                            <span v-else class="text-2xl mt-3 block">🍽️</span>
                         </div>
                         <h5 class="font-black text-sm tracking-tight truncate w-full">{{ restaurantName }}</h5>
                         <div class="w-6 h-0.5 bg-white/30 rounded-full my-1"></div>
                         <p class="text-[8px] font-medium opacity-70 line-clamp-1">{{ $t('admin.premium_experience') }}</p>
                      </div>
                   </div>
                   <div class="p-4 space-y-3">
                      <div v-for="i in 3" :key="i" class="h-16 bg-slate-50 rounded-2xl border border-slate-100 flex items-center gap-3 p-3">
                         <div class="w-10 h-10 bg-white rounded-xl"></div>
                         <div class="flex-1 space-y-1">
                            <div class="h-2 w-2/3 bg-slate-200 rounded-full"></div>
                            <div class="h-2 w-1/3 bg-slate-100 rounded-full"></div>
                         </div>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useApi, useTranslate, useI18n, useTheme } from '#imports'

const props = defineProps<{
  restaurantId: string|number,
  logo?: string,
  restaurantName?: string
}>()

const api = useApi()
const { t } = useI18n()
const { setTheme, resetCustomStyles } = useTheme()

const saving = ref(false)
const selectedTheme = ref('traditional')
const savedTheme = ref('traditional')

const availableThemes = [
    { nameKey: 'admin.theme_traditional', slug: 'traditional', emoji: '🍷', styleKey: 'admin.theme_style_classic', gradient: 'linear-gradient(135deg, #2c3e50, #bdc3c7)' },
    { nameKey: 'admin.theme_fast_food', slug: 'fast-food', emoji: '🍔', styleKey: 'admin.theme_style_vibrant', gradient: 'linear-gradient(135deg, #ff4757, #ffa502)' },
    { nameKey: 'admin.theme_cafe_bakery', slug: 'cafe-bakery', emoji: '☕', styleKey: 'admin.theme_style_cozy', gradient: 'linear-gradient(135deg, #deb887, #8b4513)' },
    { nameKey: 'admin.theme_fine_dining', slug: 'fine-dining', emoji: '✨', styleKey: 'admin.theme_style_elegant', gradient: 'linear-gradient(135deg, #1a1a2e, #C9A84C)' },
    { nameKey: 'admin.theme_pizzeria', slug: 'pizzeria', emoji: '🍕', styleKey: 'admin.theme_style_woodfired', gradient: 'linear-gradient(135deg, #ff6b6b, #c0392b)' },
    { nameKey: 'admin.theme_seafood_sushi', slug: 'seafood-sushi', emoji: '🍣', styleKey: 'admin.theme_style_fresh', gradient: 'linear-gradient(135deg, #0f0f1a, #0ea5e9)' },
]

const previewTheme = computed(() => availableThemes.find(t => t.slug === selectedTheme.value) || availableThemes[0])

async function loadAppearance() {
  try {
    const res = await api.get('/restaurant', { headers: { 'X-Restaurant-ID': String(props.restaurantId) } }) as any
    if (res.theme) {
      selectedTheme.value = res.theme.slug
      savedTheme.value = res.theme.slug
    }
  } catch (e) { console.error(e) }
}

function selectTheme(slug: string) {
  selectedTheme.value = slug
}

async function saveTheme() {
  saving.value = true
  try {
    await api.put('/restaurant/appearance', {
      theme_slug: selectedTheme.value,
    }, { headers: { 'X-Restaurant-ID': String(props.restaurantId) } })
    savedTheme.value = selectedTheme.value
  } catch (e) {
    console.error('Failed to save theme:', e)
  } finally {
    saving.value = false
  }
}

onMounted(loadAppearance)
</script>
