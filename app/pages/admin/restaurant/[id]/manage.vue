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
           <button @click="previewRestaurant" class="w-14 h-14 bg-white rounded-2xl flex items-center justify-center border border-slate-100 shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 group/preview">
              <svg class="w-6 h-6 text-slate-400 group-hover/preview:text-[#05b0ac] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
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
          <div class="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center transition-all duration-500 group-hover/tab:scale-110 group-hover/tab:bg-[#05b0ac]/5" :class="activeTab === tab.id ? 'bg-[#05b0ac]/10 text-[#05b0ac]' : 'text-slate-400'">
            <!-- Branding Icon -->
            <svg v-if="tab.id === 'branding'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A10.003 10.003 0 0012 3m0 0c.883 0 1.745.075 2.583.22M12 3v2m6.364 1.636l-1.414 1.414m-1.414 1.414L14 10.5M18 10.5l-2 2m-2 2l-2 2m5.018-4.518A11.95 11.95 0 0012 10.5M12 10.5c-1.354 0-2.594.448-3.588 1.206M12 10.5a11.94 11.94 0 015.196 5.196M12 10.5V13" /></svg>
            <!-- Menus Icon -->
            <svg v-if="tab.id === 'menus'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.168.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
            <!-- Operations Icon -->
            <svg v-if="tab.id === 'operations'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
            <!-- Appearance Icon -->
            <svg v-if="tab.id === 'appearance'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7l5 5m5-5H11m10 5l-5-5" /></svg>
          </div>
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
