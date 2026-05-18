<template>
  <div class="max-w-[1400px] mx-auto pb-16">
    <!-- Header Refined -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
      <div>
        <h2 class="text-4xl font-extrabold text-slate-900 tracking-tight mb-2">{{ $t('admin.dashboard') }}</h2>
        <p class="text-slate-400 text-sm font-bold flex items-center gap-2">
          <span class="w-1.5 h-1.5 rounded-full bg-[#05b0ac]"></span>
          {{ $t('admin.dashboard_subtitle') }}
        </p>
      </div>
      <div class="inline-flex items-center gap-3 px-6 py-3 rounded-2xl text-[10px] font-bold uppercase tracking-widest shadow-sm border border-slate-100 bg-white" :class="{
        'text-blue-600': restaurant?.menu_type === 'digital',
        'text-slate-600': restaurant?.menu_type === 'image'
      }">
        <span class="relative flex h-2 w-2">
          <span class="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" :class="{
            'bg-blue-400': restaurant?.menu_type === 'digital',
            'bg-slate-400': restaurant?.menu_type === 'image'
          }"></span>
          <span class="relative inline-flex rounded-full h-2 w-2" :class="{
            'bg-blue-500': restaurant?.menu_type === 'digital',
            'bg-slate-500': restaurant?.menu_type === 'image'
          }"></span>
        </span>
        {{ restaurant?.menu_type === 'digital' ? $t('admin.digital_mode') : $t('admin.image_mode') }}
      </div>
    </div>

    <div v-if="loading" class="flex justify-center p-32">
      <div class="relative w-12 h-12">
        <div class="absolute inset-0 border-4 border-slate-100 rounded-full"></div>
        <div class="absolute inset-0 border-4 border-[#05b0ac] border-t-transparent rounded-full animate-spin"></div>
      </div>
    </div>

    <div v-else class="space-y-16 animate-in fade-in slide-in-from-bottom-4 duration-700">

      <!-- Stats Grid Refined -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div v-for="stat in dashboardStats" :key="stat.label"
          class="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500 group relative overflow-hidden">
          <div class="absolute -right-8 -top-8 w-20 h-20 bg-slate-50/50 rounded-full group-hover:bg-[#05b0ac]/5 transition-colors duration-700"></div>
          
          <div class="relative flex items-center justify-between mb-6">
            <div class="w-11 h-11 rounded-xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-500 border border-white"
              :style="{ background: stat.bg, color: stat.color }">
              <span v-html="stat.icon" class="w-5 h-5"></span>
            </div>
            <span class="text-[8px] font-bold uppercase tracking-widest text-slate-400 bg-slate-50 px-2.5 py-1.5 rounded-full border border-slate-100 group-hover:border-[#05b0ac]/20 group-hover:text-[#05b0ac] transition-colors">{{ stat.change }}</span>
          </div>
          <div class="relative">
            <div class="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">{{ stat.label }}</div>
            <div class="text-2xl font-extrabold text-slate-900 tracking-tight">{{ stat.value }}</div>
          </div>
        </div>
      </div>


    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useApi, useAuth, useHead, useI18n, useOrderStore } from '#imports'

definePageMeta({
    layout: 'admin',
    middleware: ['auth']
})
const { restaurant } = useAuth()
const api = useApi()
const { t } = useI18n()
const store = useOrderStore()

const todayStr = new Date().toISOString().split('T')[0]
const startDate = ref(todayStr)
const endDate = ref(todayStr)
const statusGroup = ref<'waiting' | 'completed'>('waiting')

useHead({ title: `${t('admin.dashboard')} — DZQR` })

const loading = ref(true)
const fetchLoading = ref(false)
const orders = ref<any[]>([])
const rawStats = ref({
    menu_items_count: 0,
    categories_count: 0,
    views_count: 0,
    total_orders: 0,
    total_sales: 0,
    orders_today_count: 0
})

const dashboardStats = computed(() => [
    { 
        label: t('admin.menu_items', 'Menu Items'), 
        value: (rawStats.value?.menu_items_count || 0).toString(), 
        icon: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>', 
        color: '#f59e0b',
        bg: '#fffbeb', 
        change: t('total') 
    },
    { 
        label: t('admin.categories', 'Categories'), 
        value: (rawStats.value?.categories_count || 0).toString(), 
        icon: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>', 
        color: '#10b981',
        bg: '#ecfdf5', 
        change: t('total') 
    },
    { 
        label: t('admin.menus', 'Menus'), 
        value: (rawStats.value?.menus_count || 0).toString(), 
        icon: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>', 
        color: '#3b82f6',
        bg: '#eff6ff', 
        change: t('total') 
    }
])

function formatDate(dateStr: string) {
    if (!dateStr) return ''
    const date = new Date(dateStr)
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

async function loadData() {
    fetchLoading.value = true
    try {
        const generalStats = await api.get('/restaurant/stats') as any
        
        rawStats.value = {
            ...(generalStats as any)
        }
    } catch (e) {
        console.error('Failed to fetch dashboard data', e)
    } finally {
        fetchLoading.value = false
        loading.value = false
    }
}

watch([startDate, endDate, statusGroup], loadData)

onMounted(() => {
    loadData()
})
</script>
