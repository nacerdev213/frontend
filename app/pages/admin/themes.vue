<template>
  <div class="max-w-7xl mx-auto p-4 md:p-8">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
      <div>
        <h2 class="text-3xl font-black text-slate-900 tracking-tight mb-1">{{ $t('admin.theme_library') }}</h2>
        <p class="text-slate-500 text-sm font-medium">{{ $t('admin.theme_library_subtitle') }}</p>
      </div>
    </div>

    <div class="mb-8 rounded-[2rem] border border-slate-100 bg-white/90 p-5 shadow-sm">
      <div class="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <div class="text-[11px] font-black uppercase tracking-[0.28em] text-[#05b0ac]">{{ $t('admin.centralized_theme_control') }}</div>
          <p class="mt-2 text-sm font-medium text-slate-600">
            {{ $t('admin.theme_control_desc') }}
          </p>
        </div>
        <NuxtLink
          to="/admin/themes"
          class="inline-flex items-center justify-center rounded-2xl bg-slate-900 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-slate-200 transition hover:bg-slate-800"
        >
          {{ $t('admin.theme_workspace') }}
        </NuxtLink>
      </div>
    </div>

    <!-- Themes Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <div v-for="theme in filteredThemes" :key="theme.id" class="bg-white rounded-[2.5rem] p-6 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col">
        <!-- Realistic Mobile Theme Preview -->
        <div class="h-[280px] w-full bg-slate-50 rounded-[2.5rem] mb-6 flex items-center justify-center border border-slate-100 relative overflow-hidden group/card shadow-inner">
          <!-- The "Phone" Container -->
          <div class="relative w-[140px] h-[260px] bg-slate-900 rounded-[2rem] border-[6px] border-slate-800 shadow-2xl overflow-hidden transition-all duration-700 group-hover/card:scale-110 group-hover/card:rotate-2">
            <!-- Dynamic Island -->
            <div class="absolute top-1 left-1/2 -translate-x-1/2 w-12 h-3 bg-black rounded-full z-10"></div>
            
            <!-- Real Preview Image -->
            <img v-if="theme.preview_image" :src="theme.preview_image" class="w-full h-full object-cover transition-transform duration-[10s] group-hover/card:scale-150" />
            
            <!-- Fallback -->
            <div v-else class="w-full h-full flex flex-col items-center justify-center p-4 text-center">
              <span class="text-[8px] font-black text-white/20 uppercase tracking-widest">{{ theme.name }}</span>
            </div>

            <!-- Overlays -->
            <div class="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500"></div>
          </div>
          
          <!-- Glossy effect on card -->
          <div class="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 opacity-0 group-hover/card:opacity-100 transition-opacity duration-700"></div>
        </div>
        
        <h3 class="text-xl font-black text-slate-900 tracking-tighter mb-4">{{ theme.name }}</h3>
        <div class="mt-auto grid grid-cols-2 gap-3">
          <button 
            @click="openAssignModal(theme)" 
            class="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-2xl transition-colors duration-300 shadow-md">
            {{ $t('admin.activate') }}
          </button>
          <NuxtLink :to="`/admin/theme-customize/${theme.slug}`" class="w-full inline-flex items-center justify-center border border-slate-100 bg-white text-slate-700 font-bold py-3 px-4 rounded-2xl hover:shadow-md transition">
            {{ $t('admin.customize') }}
          </NuxtLink>
        </div>
      </div>
    </div>

    <!-- Bulk Apply Modal -->
    <Teleport to="body">
      <div v-if="showModal" class="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
        <div class="bg-white rounded-[2.5rem] w-full max-w-lg p-8 shadow-2xl animate-in fade-in zoom-in-95 duration-300">
          <h2 class="text-2xl font-black text-slate-900 tracking-tighter mb-2">{{ $t('admin.assign_theme') }} "{{ selectedTheme?.name }}"</h2>
          <p class="text-slate-500 text-sm mb-6">{{ $t('admin.select_branches_desc') }}</p>
          
          <div v-if="loadingRestaurants" class="flex justify-center p-8">
            <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
          </div>
          
          <div v-else class="max-h-60 overflow-y-auto mb-6 pr-2 space-y-2">
            <label class="flex items-center p-4 bg-slate-50 hover:bg-slate-100 rounded-2xl cursor-pointer transition-colors border border-slate-100">
              <input type="checkbox" @change="toggleAll" :checked="isAllSelected" class="w-5 h-5 rounded border-slate-300 text-orange-600 focus:ring-orange-500 mr-4">
              <span class="font-bold text-slate-900">{{ $t('admin.select_all_branches') }}</span>
            </label>
            
            <div v-for="restaurant in restaurants" :key="restaurant.id" class="flex items-center justify-between p-4 bg-white border border-slate-100 hover:border-slate-300 rounded-2xl transition-colors group">
              <label class="flex items-center cursor-pointer flex-1">
                <input type="checkbox" :value="restaurant.id" v-model="selectedRestaurantIds" class="w-5 h-5 rounded border-slate-300 text-orange-600 focus:ring-orange-500 mr-4">
                <span class="font-bold text-slate-700 group-hover:text-slate-900">{{ typeof restaurant.name === 'object' ? restaurant.name.en : restaurant.name }}</span>
                <span v-if="restaurant.theme_id === selectedTheme?.id" class="ml-3 text-[10px] uppercase tracking-widest font-black bg-green-50 text-green-600 px-3 py-1 rounded-full border border-green-100">{{ $t('admin.current') }}</span>
              </label>
              
              <NuxtLink :to="`/admin/theme-customize/${selectedTheme?.slug}?restaurantId=${restaurant.id}`" class="text-xs font-bold text-blue-600 hover:text-blue-800 ml-4 px-3 py-1.5 bg-blue-50 rounded-lg transition-colors">
                {{ $t('admin.customize') }}
              </NuxtLink>
            </div>
          </div>

          <!-- Actions -->
          <div class="flex gap-4">
            <button @click="closeModal" class="flex-1 py-4 text-slate-700 font-bold bg-slate-50 hover:bg-slate-100 rounded-2xl transition-colors">
              {{ $t('common.cancel') }}
            </button>
            <button 
              @click="applyTheme" 
              :disabled="isApplying || selectedRestaurantIds.length === 0"
              class="flex-[2] py-4 bg-orange-600 text-white font-bold rounded-2xl hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2 shadow-lg shadow-orange-600/20"
            >
              <span v-if="isApplying" class="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
              {{ isApplying ? $t('admin.applying') : $t('admin.assign_to_branches', { count: selectedRestaurantIds.length }) }}
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'; import { useSwal } from '#imports'
import { useApi, useHead } from '#imports'

definePageMeta({
  layout: 'admin',
  middleware: ['auth']
})
useHead({ title: 'Theme Library — DZQR' })

const api = useApi()

// Local State
const themes = ref<any[]>([])
const restaurants = ref<any[]>([])
const loadingThemes = ref(true)
const loadingRestaurants = ref(false)

const showModal = ref(false)
const selectedTheme = ref<any>(null)
const selectedRestaurantIds = ref<number[]>([])
const isApplying = ref(false)
const i18n = useI18n(); const { success, error: swalError } = useSwal()
const activeLang = ref('all')

const localeOptions = computed(() => {
  const raw = (i18n.locales as any)?.value || []
  return raw.map((loc: any) => (loc && (loc.code || loc)).toString())
})

const filteredThemes = computed(() => {
  if (activeLang.value === 'all') return themes.value
  return themes.value.filter((t: any) => {
    if (!t.language && !t.locales) return true
    if (t.language) return t.language === activeLang.value
    if (t.locales && Array.isArray(t.locales)) return t.locales.includes(activeLang.value)
    return true
  })
})

// Fetch themes on mount
onMounted(async () => {
  try {
    const res: any = await api.get('/themes')
    themes.value = res.data || res
  } catch (error) {
    console.error('Failed to load themes:', error)
  } finally {
    loadingThemes.value = false
  }
})

const openAssignModal = async (theme: any) => {
  selectedTheme.value = theme
  selectedRestaurantIds.value = []
  showModal.value = true
  
  if (restaurants.value.length === 0) {
    loadingRestaurants.value = true
    try {
      // The backend returns user's restaurants array.
      // Wait, api.get('/restaurants') might return paginated or data object.
      const res: any = await api.get('/restaurants')
      restaurants.value = res.data || res
    } catch (e) {
      console.error('Failed to fetch restaurants', e)
    } finally {
      loadingRestaurants.value = false
    }
  }
}

const closeModal = () => {
  showModal.value = false
  selectedTheme.value = null
  selectedRestaurantIds.value = []
}

// Computed property for "Select All" logic
const isAllSelected = computed(() => {
  return restaurants.value.length > 0 && 
         selectedRestaurantIds.value.length === restaurants.value.length
})

const toggleAll = (e: Event) => {
  const target = e.target as HTMLInputElement
  if (target.checked) {
    selectedRestaurantIds.value = restaurants.value.map(r => r.id)
  } else {
    selectedRestaurantIds.value = []
  }
}

const applyTheme = async () => {
  if (selectedRestaurantIds.value.length === 0) return
  
  isApplying.value = true
  try {
    const payload = {
      theme_id: selectedTheme.value.id,
      restaurant_ids: selectedRestaurantIds.value
    }
    
    const response: any = await api.post('/themes/apply', payload)
    
    // Update local state to reflect new theme IDs instantly
    restaurants.value.forEach(r => {
      if (selectedRestaurantIds.value.includes(r.id)) {
        r.theme_id = selectedTheme.value.id
      }
    })
    
    closeModal()
    success(response.message || t('admin.theme_applied_success')) 
  } catch (error) {
    console.error('Theme assignment failed:', error)
    swalError(t('admin.theme_applied_failed'))
  } finally {
    isApplying.value = false
  }
}
</script>
