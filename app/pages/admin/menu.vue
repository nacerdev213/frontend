<template>
  <div class="max-w-7xl mx-auto px-4 py-10">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16 group">
      <div>
        <h2 class="text-4xl font-black text-slate-900 tracking-tighter mb-2 group-hover:text-[#05b0ac] transition-colors duration-500">
          {{ $t('admin.my_restaurants') }}
        </h2>
        <p class="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px]">{{ $t('admin.manage_portfolio_subtitle') || 'Organize and grow your restaurant network' }}</p>
      </div>
      <button @click="showCreateRestaurantModal = true"
        class="relative inline-flex items-center gap-4 bg-slate-900 text-white px-10 py-5 rounded-[2rem] font-black uppercase text-[10px] tracking-widest hover:bg-slate-800 transition-all duration-300 shadow-2xl shadow-slate-200 group/add">
        <span class="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center group-hover/add:rotate-12 transition-all">
          <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M12 4v16m8-8H4" /></svg>
        </span>
        <span>{{ $t('admin.create_restaurant_title') }}</span>
      </button>
    </div>


    <!-- Restaurants List -->
    <div v-if="loading" class="flex justify-center p-20">
      <div class="w-12 h-12 border-4 border-[#05b0ac]/20 border-t-[#05b0ac] rounded-full animate-spin"></div>
    </div>

    <div v-else-if="allRestaurants.length === 0" class="bg-white rounded-[4rem] border border-slate-100 p-24 text-center shadow-sm max-w-2xl mx-auto">
      <div class="w-24 h-24 rounded-[2.5rem] bg-slate-50 flex items-center justify-center text-5xl mx-auto mb-8 shadow-inner">🏪</div>
      <h3 class="text-2xl font-black text-slate-900 mb-3">{{ $t('admin.no_restaurants_yet') }}</h3>
      <p class="text-slate-400 font-bold mb-10 max-w-sm mx-auto uppercase text-[10px] tracking-widest leading-relaxed">{{ $t('admin.create_first_restaurant_desc') || 'Your portfolio is empty. Start by creating your first restaurant brand today.' }}</p>
      <button @click="showCreateRestaurantModal = true"
        class="px-10 py-5 bg-[#05b0ac] text-white rounded-[1.5rem] font-black uppercase text-[10px] tracking-widest hover:bg-[#049692] transition-all shadow-xl shadow-[#05b0ac]/20">
        {{ $t('admin.setup_now') || 'Setup First Restaurant' }}
      </button>
    </div>

    <div v-else class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-10">
      <div v-for="rest in allRestaurants" :key="rest.id" class="group relative bg-white rounded-[3.5rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-700 overflow-hidden">
        
        <!-- Header Info -->
        <div class="p-10 pb-6 relative">
          <!-- Manage Button (Cog Icon) - The Primary Action -->
          <NuxtLink :to="`/admin/restaurant/${rest.id}/manage`" 
            class="absolute top-8 right-8 w-14 h-14 bg-white rounded-2xl border border-slate-50 shadow-xl flex items-center justify-center text-slate-300 hover:text-[#05b0ac] hover:rotate-90 hover:scale-110 transition-all duration-500 group/cog">
            <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </NuxtLink>

          <div class="w-20 h-20 rounded-[2rem] bg-slate-50 border border-slate-100 overflow-hidden shadow-inner mb-6 group-hover:scale-105 transition-transform duration-500">
             <img v-if="rest.logo" :src="rest.logo" class="w-full h-full object-cover" />
             <div v-else class="w-full h-full flex items-center justify-center text-3xl">🍽️</div>
          </div>
          
          <h4 class="text-2xl font-black text-slate-900 tracking-tight truncate mb-2">{{ t_attr(rest.name) }}</h4>
          <div class="flex items-center gap-3">
             <span class="px-3 py-1 bg-[#05b0ac]/10 text-[#05b0ac] rounded-full text-[9px] font-black uppercase tracking-widest border border-[#05b0ac]/5">{{ rest.slug }}</span>
             <span v-if="rest.theme" class="text-[9px] font-black text-slate-300 uppercase tracking-widest italic">{{ rest.theme.name }}</span>
          </div>
        </div>

        <div class="px-10 py-6 border-t border-slate-50 flex items-center justify-between">
           <div class="flex items-center gap-6">
              <div class="text-center">
                 <p class="text-[9px] font-black text-slate-300 uppercase tracking-widest mb-1">{{ $t('admin.menus') }}</p>
                 <span class="font-black text-slate-900 text-sm">{{ rest.menus_count || 0 }}</span>
              </div>
              <div class="w-px h-6 bg-slate-100"></div>
              <div class="text-center">
                 <p class="text-[9px] font-black text-slate-300 uppercase tracking-widest mb-1">{{ $t('admin.tables') }}</p>
                 <span class="font-black text-slate-900 text-sm">{{ rest.cards_count || 0 }}</span>
              </div>
           </div>
           
           <button @click="previewUrl(`/${rest.slug}`)" class="px-6 py-2.5 bg-slate-50 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl font-black text-[9px] uppercase tracking-widest transition-all">
              {{ $t('admin.live_view') || 'Live View 🌍' }}
           </button>
        </div>

        <!-- Action Area -->
        <NuxtLink :to="`/admin/restaurant/${rest.id}/manage`" class="block w-full py-6 bg-slate-50 transition-colors hover:bg-slate-900 group/footer overflow-hidden text-center relative">
           <span class="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 group-hover/footer:text-white group-hover/footer:tracking-[0.4em] transition-all duration-500">{{ $t('admin.manage_branding_ops') || 'Manage Branding & Ops' }}</span>
           <div class="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover/footer:animate-shine"></div>
        </NuxtLink>
      </div>
    </div>

    <!-- Create Restaurant Modal -->
    <div v-if="showCreateRestaurantModal" class="fixed inset-0 bg-slate-900/60 z-[100] flex items-center justify-center p-4 backdrop-blur-xl">
      <div class="bg-white rounded-[4rem] w-full max-w-lg overflow-hidden shadow-2xl border border-white/20 animate-in zoom-in duration-300">
        <div class="p-12">
          <div class="w-20 h-20 rounded-[2rem] bg-[#05b0ac] text-white flex items-center justify-center text-3xl mx-auto mb-8 shadow-2xl shadow-[#05b0ac]/30">🏪</div>
          <h3 class="text-3xl font-black text-slate-900 mb-2 text-center tracking-tight">{{ $t('admin.create_new_restaurant') }}</h3>
          <p class="text-sm text-slate-400 text-center mb-10 font-bold uppercase tracking-widest">{{ $t('admin.start_journey') || 'Start your digital dining experience' }}</p>
          
          <div class="space-y-6">
             <div class="space-y-2">
               <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{{ $t('admin.name_en') }}</label>
               <input v-model="newRestaurant.name_en" class="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold outline-none focus:border-[#05b0ac] focus:bg-white transition-all" placeholder="e.g. Luna Mediterranean" />
             </div>
             <div class="space-y-2">
               <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest mr-1 text-right block">{{ $t('admin.name_ar') }}</label>
               <input v-model="newRestaurant.name_ar" dir="rtl" class="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold outline-none focus:border-[#05b0ac] focus:bg-white transition-all text-right" placeholder="مثلاً: مطعم القمر" />
             </div>
          </div>

          <div class="flex gap-4 mt-12">
             <button @click="showCreateRestaurantModal = false" class="flex-1 py-4 text-slate-400 font-black uppercase text-[10px] tracking-widest hover:text-slate-600 transition-colors">{{ $t('admin.cancel') }}</button>
             <button @click="handleCreate" :disabled="!newRestaurant.name_en || !newRestaurant.name_ar || submitting" class="flex-[2] py-5 bg-[#05b0ac] text-white rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-[#049692] shadow-2xl shadow-[#05b0ac]/20 disabled:opacity-30 transition-all flex items-center justify-center gap-3">
                <span v-if="submitting" class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                {{ submitting ? $t('admin.creating') : $t('admin.finish_and_setup') }}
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
