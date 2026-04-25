<template>
  <div class="min-h-screen bg-slate-50 font-sans pb-24">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
      
      <!-- Premium Header -->
      <div class="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-8 group">
        <div class="flex items-center gap-8">
          <NuxtLink to="/admin" class="w-16 h-16 bg-white rounded-[2rem] flex items-center justify-center border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:border-[#05b0ac]/30 transition-all duration-500 group/back">
            <svg class="w-6 h-6 text-slate-400 group-hover/back:text-[#05b0ac] group-hover/back:-translate-x-1 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M15 19l-7-7 7-7" />
            </svg>
          </NuxtLink>
          
          <div class="space-y-1">
            <div class="flex items-center gap-3">
              <h2 class="text-4xl font-black text-slate-900 tracking-tight">{{ restaurantName }}</h2>
              <span class="px-3 py-1 bg-[#05b0ac]/10 text-[#05b0ac] rounded-full text-[9px] font-black uppercase tracking-widest border border-[#05b0ac]/10">{{ $t('admin.active') }}</span>
            </div>
            <div class="flex items-center gap-3">
               <span class="w-2 h-2 rounded-full bg-[#05b0ac] animate-pulse"></span>
               <p class="text-slate-400 text-xs font-bold uppercase tracking-[0.2em]">{{ restaurantData?.slug }} • {{ activeTabLabel }}</p>
            </div>
          </div>
        </div>

        <div class="flex items-center gap-4">
           <!-- Quick Actions -->
           <button @click="previewRestaurant" class="w-14 h-14 bg-white rounded-2xl flex items-center justify-center border border-slate-100 shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
              <span class="text-2xl">🌍</span>
           </button>
           <button @click="saveAll" :disabled="saving" class="h-14 px-10 bg-slate-900 text-white rounded-[1.8rem] font-black uppercase text-[10px] tracking-[0.25em] hover:bg-slate-800 transition-all duration-300 shadow-2xl shadow-slate-300 disabled:opacity-30 flex items-center gap-4">
             <span v-if="saving" class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
             {{ saving ? $t('admin.saving') : $t('admin.save_all') }}
           </button>
        </div>
      </div>

      <!-- Sophisticated Tab Navigation -->
      <div class="bg-white/60 backdrop-blur-3xl border border-white rounded-[3rem] p-2.5 mb-12 shadow-2xl shadow-slate-200/80 flex flex-wrap items-center gap-2">
        <button v-for="tab in tabs" :key="tab.id" @click="activeTab = tab.id"
          :class="['flex-1 min-w-[140px] h-16 rounded-[2.2rem] text-[11px] font-black uppercase tracking-[0.15em] transition-all duration-500 flex items-center justify-center gap-4 relative overflow-hidden group/tab', 
          activeTab === tab.id ? 'bg-white shadow-2xl text-[#05b0ac] border border-slate-50' : 'text-slate-400 hover:text-slate-700 hover:bg-white/40']">
          <span class="text-2xl transition-transform duration-500 group-hover/tab:scale-125 group-hover/tab:rotate-12">{{ tab.icon }}</span>
          {{ $t('admin.' + tab.label) }}
          <div v-if="activeTab === tab.id" class="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-1 bg-[#05b0ac] rounded-t-full"></div>
        </button>
      </div>

      <!-- Tab View Containers -->
      <div class="relative min-h-[600px]">
        <IdentityTab 
          v-if="activeTab === 'branding'" 
          :form="form" 
          :restaurantId="restaurantId"
          @update:image="handleImageUpdate"
        />
        
        <MenusTab 
          v-if="activeTab === 'menus'" 
          :restaurantId="restaurantId"
        />

        <OperationsTab 
          v-if="activeTab === 'operations'" 
          :restaurantId="restaurantId"
        />

        <AppearanceTab 
          v-if="activeTab === 'appearance'" 
          :restaurantId="restaurantId"
          :logo="form.logo"
          :restaurantName="restaurantName"
        />
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useApi, useTranslate, useI18n, useRoute, useSwal } from '#imports'
import IdentityTab from '@/components/admin/restaurant/IdentityTab.vue'
import MenusTab from '@/components/admin/restaurant/MenusTab.vue'
import OperationsTab from '@/components/admin/restaurant/OperationsTab.vue'
import AppearanceTab from '@/components/admin/restaurant/AppearanceTab.vue'

definePageMeta({
    layout: 'admin',
    middleware: ['auth']
})

const { t } = useI18n()
const { t_attr } = useTranslate()
const api = useApi()
const route = useRoute()
const { toast } = useSwal()

const restaurantId = route.params.id
const activeTab = ref('branding')
const saving = ref(false)
const restaurantData = ref<any>(null)

const tabs = [
  { id: 'branding', label: 'sidebar_branding', icon: '💎' },
  { id: 'menus', label: 'sidebar_menus', icon: '🥯' },
  { id: 'operations', label: 'sidebar_ops', icon: '🛡️' },
  { id: 'appearance', label: 'sidebar_style', icon: '🎨' },
]

const form = ref({
  name: { en: '', ar: '', fr: '' },
  description: { en: '', ar: '', fr: '' },
  logo: '',
  cover_image: '',
})

const restaurantName = computed(() => {
  return t_attr(form.value.name) || t('admin.my_restaurant')
})

const activeTabLabel = computed(() => {
  return tabs.find(t => t.id === activeTab.value)?.label || ''
})

async function loadRestaurant() {
  try {
    const res = await api.get('/restaurant', { 
      headers: { 'X-Restaurant-ID': String(restaurantId) } 
    }) as any
    restaurantData.value = res
    form.value.name = { en: res.name?.en || '', ar: res.name?.ar || '', fr: res.name?.fr || '' }
    form.value.description = { en: res.description?.en || '', ar: res.description?.ar || '', fr: res.description?.fr || '' }
    form.value.logo = res.logo
    form.value.cover_image = res.cover_image
  } catch (e) {
    console.error('Core load error', e)
  }
}

function handleImageUpdate({ type, url }: { type: 'logo'|'cover', url: string }) {
  if (type === 'logo') form.value.logo = url
  else form.value.cover_image = url
  toast({ title: t('admin.upload_success'), icon: 'success' })
}

async function saveAll() {
  saving.value = true
  try {
    await api.put('/restaurant', {
      name: form.value.name,
      description: form.value.description
    }, { headers: { 'X-Restaurant-ID': String(restaurantId) } })
    toast({ title: t('admin.settings_saved'), icon: 'success' })
  } catch (e) {
    console.error('Save error', e)
  } finally {
    saving.value = false
  }
}

function previewRestaurant() {
  if (restaurantData.value?.slug) {
    window.open('/' + restaurantData.value.slug, '_blank')
  }
}

onMounted(loadRestaurant)
</script>
