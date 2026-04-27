<template>
  <div class="max-w-7xl mx-auto px-4 py-10">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-10 mb-20 group">
      <div>
        <h2 class="text-5xl font-black text-slate-900 tracking-tighter mb-3 group-hover:text-[#05b0ac] transition-colors duration-500">
          {{ $t('admin.my_restaurants') }}
        </h2>
        <p class="text-slate-500 font-black uppercase tracking-[0.3em] text-[10px] opacity-70">{{ $t('admin.manage_portfolio_subtitle') || 'Organize and grow your restaurant network' }}</p>
      </div>
      <button @click="showCreateRestaurantModal = true"
        class="relative inline-flex items-center gap-5 bg-slate-900 text-white px-10 py-6 rounded-[2.5rem] font-black uppercase text-[10px] tracking-widest hover:bg-slate-800 transition-all duration-500 shadow-2xl shadow-slate-300 group/add">
        <span class="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center group-hover/add:rotate-12 group-hover/add:scale-110 transition-all duration-500">
          <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" /></svg>
        </span>
        <span>{{ $t('admin.create_restaurant_title') }}</span>
      </button>
    </div>


    <!-- Restaurants List -->
    <div v-if="loading" class="flex justify-center p-32">
      <div class="relative w-16 h-16">
        <div class="absolute inset-0 border-4 border-slate-100 rounded-full"></div>
        <div class="absolute inset-0 border-4 border-[#05b0ac] border-t-transparent rounded-full animate-spin"></div>
      </div>
    </div>

    <div v-else-if="allRestaurants.length === 0" class="bg-white rounded-[4rem] border border-slate-100 p-24 text-center shadow-2xl shadow-slate-200/50 max-w-3xl mx-auto">
      <div class="w-32 h-32 rounded-[3.5rem] bg-slate-50 flex items-center justify-center mx-auto mb-10 shadow-inner group">
        <svg class="w-14 h-14 text-slate-300 group-hover:text-[#05b0ac] transition-colors duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      </div>
      <h3 class="text-3xl font-black text-slate-900 mb-4 tracking-tight">{{ $t('admin.no_restaurants_yet') }}</h3>
      <p class="text-slate-500 font-bold mb-12 max-w-sm mx-auto uppercase text-[11px] tracking-[0.2em] leading-loose opacity-70">{{ $t('admin.create_first_restaurant_desc') || 'Your portfolio is empty. Start by creating your first restaurant brand today.' }}</p>
      <button @click="showCreateRestaurantModal = true"
        class="px-12 py-6 bg-[#05b0ac] text-white rounded-[2rem] font-black uppercase text-[10px] tracking-widest hover:bg-[#049692] transition-all duration-500 shadow-2xl shadow-[#05b0ac]/20 active:scale-95">
        {{ $t('admin.setup_now') || 'Setup First Restaurant' }}
      </button>
    </div>

    <div v-else class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-12">
      <div v-for="rest in allRestaurants" :key="rest.id" class="group relative bg-white rounded-[4rem] border border-slate-100 shadow-xl shadow-slate-200/40 hover:shadow-[0_48px_80px_-16px_rgba(0,0,0,0.12)] hover:-translate-y-2 transition-all duration-700 overflow-hidden">
        
        <!-- Premium Hero Header -->
        <div class="h-44 bg-gradient-to-br from-slate-50 via-white to-slate-100/50 relative overflow-hidden">
           <!-- Decorative Pattern -->
           <div class="absolute inset-0 opacity-[0.03] rotate-12 scale-150">
              <svg class="w-full h-full" fill="currentColor" viewBox="0 0 100 100"><rect width="100" height="100" fill="url(#grid)" /><defs><pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" stroke-width="0.5"/></pattern></defs></svg>
           </div>
           
           <!-- Manage Button (Cog) -->
           <NuxtLink :to="`/admin/restaurant/${rest.id}/manage`" 
             class="absolute top-8 end-8 w-14 h-14 bg-white/80 backdrop-blur-md rounded-2xl border border-white shadow-xl flex items-center justify-center text-slate-400 hover:text-[#05b0ac] hover:rotate-90 hover:scale-110 transition-all duration-500 group/cog z-10">
             <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
               <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
               <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
             </svg>
           </NuxtLink>

           <!-- Logo Container -->
           <div class="absolute -bottom-10 inset-x-0 flex justify-center">
              <div class="w-32 h-32 rounded-[2.5rem] bg-white border-[6px] border-white overflow-hidden shadow-2xl group-hover:scale-105 transition-transform duration-700 relative">
                 <img v-if="rest.logo" :src="rest.logo" class="w-full h-full object-cover" />
                 <div v-else class="w-full h-full bg-slate-50 flex items-center justify-center text-4xl">
                     <svg class="w-12 h-12 text-slate-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9s2.015-9 4.5-9m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" /></svg>
                 </div>
                 <!-- Live Indicator -->
                 <div class="absolute top-2 right-2 w-3 h-3 bg-green-500 rounded-full border-2 border-white animate-pulse"></div>
              </div>
           </div>
        </div>

        <div class="pt-16 px-10 pb-8 text-center border-b border-slate-50">
          <h4 class="text-3xl font-black text-slate-900 tracking-tighter truncate mb-2">{{ t_attr(rest.name) }}</h4>
          <div class="flex items-center justify-center gap-3">
             <span class="px-3 py-1 bg-slate-900 text-white rounded-full text-[9px] font-black uppercase tracking-widest">{{ rest.slug }}</span>
             <span v-if="rest.theme" class="text-[9px] font-black text-[#05b0ac] uppercase tracking-[0.2em] italic opacity-80">{{ rest.theme.name }}</span>
          </div>
        </div>

        <!-- Content Visualization Grid -->
        <div class="px-10 py-8 grid grid-cols-2 gap-4 bg-slate-50/30">
           <div class="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm group/stat cursor-pointer hover:border-[#05b0ac] transition-colors">
              <div class="flex items-center justify-between mb-3">
                 <div class="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover/stat:text-[#05b0ac] transition-colors">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
                 </div>
                 <span class="text-xl font-black text-slate-900">{{ rest.menus_count || 0 }}</span>
              </div>
              <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest">{{ $t('admin.menus') }}</p>
           </div>
           
           <div class="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm group/stat cursor-pointer hover:border-[#05b0ac] transition-colors">
              <div class="flex items-center justify-between mb-3">
                 <div class="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover/stat:text-[#05b0ac] transition-colors">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                 </div>
                 <span class="text-xl font-black text-slate-900">{{ rest.cards_count || 0 }}</span>
              </div>
              <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest">{{ $t('admin.tables') }}</p>
           </div>
        </div>

        <!-- Dynamic Actions Footer -->
        <div class="px-10 py-6 border-t border-slate-50 flex items-center gap-4 bg-white">
           <button @click="previewUrl(`/${rest.slug}`)" class="flex-[2] flex items-center justify-center gap-3 px-6 py-4 bg-[#05b0ac] text-white rounded-[1.5rem] font-black text-[10px] uppercase tracking-widest transition-all duration-500 shadow-xl shadow-[#05b0ac]/20 hover:bg-[#049692] group/preview">
              <svg class="w-4 h-4 text-white/70 group-hover/preview:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>{{ $t('admin.live_view') }}</span>
           </button>
           
           <NuxtLink :to="`/admin/restaurant/${rest.id}/manage`" class="flex-1 flex items-center justify-center w-14 h-14 bg-slate-900 text-white rounded-[1.5rem] hover:bg-slate-800 transition-colors shadow-lg group/manage">
              <svg class="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" /></svg>
           </NuxtLink>
        </div>
      </div>
    </div>

    <!-- Create Restaurant Modal -->
    <div v-if="showCreateRestaurantModal" class="fixed inset-0 bg-slate-900/60 z-[100] flex items-center justify-center p-4 backdrop-blur-2xl">
      <div class="bg-white rounded-[4rem] w-full max-w-xl overflow-hidden shadow-2xl border border-white/20 animate-in zoom-in duration-500">
        <div class="p-16">
          <div class="w-24 h-24 rounded-[2.5rem] bg-[#05b0ac] text-white flex items-center justify-center shadow-2xl shadow-[#05b0ac]/40 mx-auto mb-10">
              <svg class="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
          </div>
          <h3 class="text-4xl font-black text-slate-900 mb-4 text-center tracking-tighter">{{ $t('admin.create_new_restaurant') }}</h3>
          <p class="text-sm text-slate-500 text-center mb-12 font-black uppercase tracking-[0.2em] opacity-70">{{ $t('admin.start_journey') || 'Start your digital dining experience' }}</p>
          
          <div class="space-y-8">
             <div class="space-y-3">
               <label class="text-[10px] font-black text-slate-500 uppercase tracking-widest ms-2 opacity-80">{{ $t('admin.name_en') }}</label>
               <input v-model="newRestaurant.name_en" class="w-full bg-slate-50 border border-slate-100 rounded-3xl px-8 py-5 text-base font-bold outline-none focus:border-[#05b0ac] focus:bg-white transition-all text-start shadow-inner" placeholder="e.g. Luna Mediterranean" />
             </div>
             <div class="space-y-3 text-end">
               <label class="text-[10px] font-black text-slate-500 uppercase tracking-widest me-2 opacity-80 block">{{ $t('admin.name_ar') }}</label>
               <input v-model="newRestaurant.name_ar" dir="rtl" class="w-full bg-slate-50 border border-slate-100 rounded-3xl px-8 py-5 text-base font-bold outline-none focus:border-[#05b0ac] focus:bg-white transition-all text-end shadow-inner" placeholder="مثلاً: مطعم القمر" />
             </div>
          </div>

          <div class="flex gap-6 mt-16">
             <button @click="showCreateRestaurantModal = false" class="flex-1 py-5 text-slate-500 font-black uppercase text-[10px] tracking-widest hover:text-slate-900 transition-colors">{{ $t('admin.cancel') }}</button>
             <button @click="handleCreate" :disabled="!newRestaurant.name_en || !newRestaurant.name_ar || submitting" class="flex-[2] py-6 bg-[#05b0ac] text-white rounded-3xl font-black uppercase text-[10px] tracking-widest hover:bg-[#049692] shadow-2xl shadow-[#05b0ac]/30 disabled:opacity-30 transition-all duration-500 flex items-center justify-center gap-4">
                <span v-if="submitting" class="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                <span>{{ submitting ? $t('admin.creating') : $t('admin.finish_and_setup') }}</span>
             </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useApi, useTranslate, useI18n, useSwal } from '#imports'

definePageMeta({ layout: 'admin' })

const api = useApi()
const { t } = useI18n()
const { t_attr } = useTranslate()
const { error: swalError } = useSwal()

const allRestaurants = ref<any[]>([])
const loading = ref(true)
const submitting = ref(false)
const showCreateRestaurantModal = ref(false)

const newRestaurant = ref({ name_en: '', name_ar: '', name_fr: '', qr_uuid: '' })


async function fetchRestaurants() {
  loading.value = true
  try {
    allRestaurants.value = await api.get('/restaurants')
  } catch (e) {
    console.error('Failed to fetch restaurants', e)
  } finally {
    loading.value = false
  }
}

async function handleCreate() {
  submitting.value = true
  try {
    const restaurant_name = { en: newRestaurant.value.name_en, ar: newRestaurant.value.name_ar, fr: newRestaurant.value.name_en }
    const res = await api.post('/restaurant/create', { restaurant_name }) as any
    showCreateRestaurantModal.value = false
    newRestaurant.value = { name_en: '', name_ar: '', name_fr: '', qr_uuid: '' }
    // Redirect to the new manage hub for this restaurant
    navigateTo(`/admin/restaurant/${res.restaurant?.id || res.id}/manage`)
  } catch (e: any) {
    swalError(e.response?.data?.message || 'Failed to create')
  } finally {
    submitting.value = false
  }
}

function previewUrl(url: string) {
  window.open(url, '_blank')
}

onMounted(fetchRestaurants)
</script>

<style scoped>
.animate-shine {
  animation: shine 2s infinite;
}
@keyframes shine {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}
</style>
