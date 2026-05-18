<template>
  <div class="min-h-full bg-[#f8fafc] flex justify-center py-12 px-6" :dir="$i18n.locale === 'ar' ? 'rtl' : 'ltr'">
    <div class="w-full max-w-2xl bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-slate-50 overflow-hidden relative self-start mb-10">
      <!-- Background Decoration -->
      <div class="absolute top-0 right-0 w-64 h-64 bg-[#05b0ac]/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
      <div class="absolute bottom-0 left-0 w-64 h-64 bg-[#05b0ac]/5 rounded-full -ml-32 -mb-32 blur-3xl"></div>

      <div class="relative p-10">
        <!-- Header -->
        <div class="text-center mb-10">
          <div class="w-20 h-20 bg-[#05b0ac] rounded-3xl shadow-xl shadow-[#05b0ac]/20 flex items-center justify-center mx-auto mb-6 rotate-3">
             <span class="text-3xl text-white">✨</span>
          </div>
          <h1 class="text-3xl font-black text-slate-900 tracking-tight mb-2">{{ $t('activate_qr_title') }}</h1>
          <p class="text-slate-500 font-medium">{{ $t('activate_qr_subtitle') }}</p>
        </div>

        <!-- Mode Toggle -->
        <div class="flex p-1.5 bg-slate-100 rounded-2xl mb-8">
           <button @click="mode = 'new'" :class="mode === 'new' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'" class="flex-1 py-3 text-xs font-black uppercase tracking-widest rounded-xl transition-all">
              {{ $t('admin.create_new') }}
           </button>
           <button @click="mode = 'existing'" :class="mode === 'existing' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'" class="flex-1 py-3 text-xs font-black uppercase tracking-widest rounded-xl transition-all">
              {{ $t('admin.link_existing') }}
           </button>
        </div>

        <!-- New Restaurant Form -->
        <div v-if="mode === 'new'" class="space-y-6">
           <!-- Language Tabs -->
           <div class="flex gap-2 border-b border-slate-100 mb-6">
              <button v-for="lang in ['ar', 'en', 'fr']" :key="lang" @click="activeLang = lang"
                 :class="activeLang === lang ? 'border-[#05b0ac] text-[#05b0ac]' : 'border-transparent text-slate-400'"
                 class="pb-3 px-4 border-b-2 font-black text-[10px] uppercase tracking-widest transition-all">
                 {{ lang === 'ar' ? 'العربية' : (lang === 'en' ? 'English' : 'Français') }}
              </button>
           </div>

           <!-- Fields based on activeLang -->
           <div class="space-y-4">
              <div>
                 <label class="block text-[10px] font-black uppercase tracking-widest text-[#05b0ac] mb-2 ml-1">
                    {{ $t(`admin.restaurant_name_${activeLang}`) }}
                 </label>
                 <input v-model="form.name[activeLang]" type="text"
                    class="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 text-slate-900 placeholder:text-slate-300 focus:ring-2 focus:ring-[#05b0ac]/20 transition-all"
                    :dir="activeLang === 'ar' ? 'rtl' : 'ltr'"
                    :placeholder="$t('restaurant_placeholder_new')">
              </div>
              <div>
                 <label class="block text-[10px] font-black uppercase tracking-widest text-[#05b0ac] mb-2 ml-1">
                    {{ $t(`admin.description_${activeLang}`) }}
                 </label>
                 <textarea v-model="form.description[activeLang]" rows="3"
                    class="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 text-slate-900 placeholder:text-slate-300 focus:ring-2 focus:ring-[#05b0ac]/20 transition-all resize-none"
                    :dir="activeLang === 'ar' ? 'rtl' : 'ltr'"
                    :placeholder="$t('restaurant_desc_placeholder')"></textarea>
              </div>
           </div>

           <button @click="createRestaurant" :disabled="loading || !form.name[activeLang]"
              class="w-full py-5 bg-[#05b0ac] text-white rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl shadow-[#05b0ac]/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center gap-3 mt-8">
              <span v-if="loading" class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
              {{ loading ? $t('creating_btn') : $t('create_activate_btn') }}
           </button>
        </div>

        <!-- Existing Restaurant Dropdown -->
        <div v-else class="space-y-6">
           <div v-if="restaurants.length === 0" class="p-10 text-center bg-slate-50 rounded-[2rem] border border-dashed border-slate-200">
              <p class="text-slate-400 font-medium italic">{{ $t('no_restaurants_to_link') }}</p>
           </div>
           <div v-else class="space-y-6">
              <div>
                 <label class="block text-[10px] font-black uppercase tracking-widest text-[#05b0ac] mb-3 ml-1">
                    {{ $t('select_restaurant_label') }}
                 </label>
                 <div class="relative">
                    <select v-model="selectedRestaurantId"
                       class="w-full bg-slate-50 border-none rounded-2xl px-5 py-5 text-slate-900 appearance-none focus:ring-2 focus:ring-[#05b0ac]/20 transition-all">
                       <option :value="null" disabled>{{ $t('select_restaurant_placeholder') }}</option>
                       <option v-for="r in restaurants" :key="r.id" :value="r.id">{{ t_attr(r.name) }}</option>
                    </select>
                    <div class="absolute inset-y-0 right-5 flex items-center pointer-events-none text-slate-400">
                       <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                    </div>
                 </div>
              </div>

              <button @click="linkToExisting" :disabled="loading || !selectedRestaurantId"
                 class="w-full py-5 bg-slate-900 text-white rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl shadow-slate-900/10 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center gap-3">
                 <span v-if="loading" class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                 {{ loading ? $t('linking_btn') : $t('link_qr_btn') }}
              </button>
           </div>
        </div>

        <!-- Global Error -->
        <transition enter-active-class="transition duration-200 ease-out" enter-from-class="transform translate-y-2 opacity-0" enter-to-class="transform translate-y-0 opacity-100">
           <div v-if="error" class="mt-6 p-4 bg-red-50 text-red-600 rounded-xl text-[10px] font-bold uppercase tracking-wider flex items-center gap-3 border border-red-100">
              <span class="text-lg">⚠️</span>
              {{ error }}
           </div>
        </transition>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter, navigateTo } from '#imports'

definePageMeta({
    layout: 'admin',
    middleware: ['auth']
})

const route = useRoute()
const router = useRouter()
const api = useApi()
const { t } = useI18n()
const { t_attr } = useTranslate()

const cardUuid = route.params.uuid as string
const loading = ref(false)
const error = ref('')
const mode = ref<'new' | 'existing'>('new')
const activeLang = ref('ar')

const restaurants = ref<any[]>([])
const selectedRestaurantId = ref<number | null>(null)

const form = ref({
    name: { en: '', ar: '', fr: '' },
    description: { en: '', ar: '', fr: '' }
})

onMounted(async () => {
    if (!cardUuid) {
        error.value = t('no_card_uuid')
        return
    }
    
    // Check if card is already active/linked
    try {
        const res = await api.get<any>(`/view/${cardUuid}`)
        if (res.data?.is_active) {
            navigateTo(`/view/${cardUuid}`, { replace: true })
            return
        }
    } catch (e) {
        console.error("Card resolution failed", e)
    }

    await fetchRestaurants()
})

async function fetchRestaurants() {
    try {
        const res = await api.get<any[]>('/restaurants')
        restaurants.value = res || []
    } catch (e) {
        console.error("Failed to fetch restaurants", e)
    }
}

async function createRestaurant() {
    if (!form.value.name[activeLang.value]) return
    loading.value = true
    error.value = ''

    try {
        await api.post('/restaurant/create', {
            qr_code_uuids: [cardUuid],
            restaurant_name: form.value.name,
            description: form.value.description
        })
        router.push('/admin/menu')
    } catch (e: any) {
        error.value = e?.data?.message || t('failed_create_restaurant')
    } finally {
        loading.value = false
    }
}

async function linkToExisting() {
    if (!selectedRestaurantId.value) return
    loading.value = true
    error.value = ''

    try {
        await api.post('/restaurant/cards', {
            qr_code_uuid: cardUuid,
            restaurant_id: selectedRestaurantId.value
        })
        router.push('/admin/menu')
    } catch (e: any) {
        error.value = e?.data?.message || t('admin.failed_link_card')
    } finally {
        loading.value = false
    }
}
</script>
