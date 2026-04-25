<template>
  <div class="animate-in fade-in slide-in-from-bottom-4 duration-700 space-y-10 pb-20">
    
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-10">
      
      <!-- QR Code Management -->
      <div class="space-y-6">
        <div class="bg-white rounded-[3.5rem] border border-slate-100 p-10 shadow-sm min-h-[500px]">
          <div class="flex items-center gap-5 mb-10">
            <div class="w-14 h-14 bg-indigo-50 text-indigo-500 rounded-2xl flex items-center justify-center text-2xl">🔗</div>
            <div>
              <h3 class="text-xl font-black text-slate-900 tracking-tight">{{ $t('admin.manage_qr_codes') }}</h3>
              <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{{ $t('admin.linking_devices') }}</p>
            </div>
          </div>

          <!-- Add QR Form -->
          <div class="bg-slate-50 border border-slate-100 rounded-3xl p-6 mb-8">
            <p class="text-[10px] font-black text-[#05b0ac] uppercase tracking-widest mb-4">{{ $t('admin.link_new_qr_card') }}</p>
            <div class="flex flex-col gap-3">
              <input v-model="newQrUuid" class="w-full bg-white border border-slate-200 rounded-xl px-5 py-3.5 text-xs font-mono font-bold outline-none focus:border-[#05b0ac] transition-all" :placeholder="$t('admin.enter_card_uuid')" />
              <button @click="linkQr" :disabled="!newQrUuid.trim() || linking" class="w-full bg-slate-900 text-white rounded-xl py-3.5 text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 disabled:opacity-30 transition-all flex items-center justify-center gap-3">
                <span v-if="linking" class="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                {{ $t('admin.link_qr_btn') }}
              </button>
            </div>
          </div>

          <!-- Linked Cards List -->
          <div class="space-y-3">
            <div v-for="card in cards" :key="card.id" class="group flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-100 hover:border-[#05b0ac]/30 hover:shadow-lg transition-all duration-300">
               <div class="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-lg">🎴</div>
               <div class="flex-1 min-w-0">
                 <div class="flex items-center gap-2">
                   <span class="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                   <span class="text-xs font-mono font-bold text-slate-600 truncate opacity-70">{{ card.card?.qr_code_uuid.substring(0, 12) }}...</span>
                 </div>
                 <p class="text-[10px] font-black text-slate-900 uppercase tracking-tight">{{ card.label || $t('admin.standard_menu_card') }}</p>
               </div>
               <button @click="handleUnlink(card.id)" class="w-8 h-8 rounded-lg flex items-center justify-center text-slate-300 hover:text-red-500 hover:bg-red-50 transition-all">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
               </button>
            </div>
            <div v-if="cards.length === 0" class="text-center py-10 opacity-30 italic text-sm">{{ $t('admin.no_cards_linked_yet') }}</div>
          </div>
        </div>
      </div>

      <!-- Table Management -->
      <div class="space-y-6">
        <div class="bg-white rounded-[3.5rem] border border-slate-100 p-10 shadow-sm min-h-[500px]">
          <div class="flex items-center gap-5 mb-10">
            <div class="w-14 h-14 bg-orange-50 text-orange-500 rounded-2xl flex items-center justify-center text-2xl">🪑</div>
            <div>
              <h3 class="text-xl font-black text-slate-900 tracking-tight">{{ $t('admin.tables') }}</h3>
              <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{{ $t('admin.order_tracking_by_table') }}</p>
            </div>
          </div>

          <!-- Add Table Form -->
          <div class="bg-slate-50 border border-slate-100 rounded-3xl p-6 mb-8">
            <p class="text-[10px] font-black text-orange-500 uppercase tracking-widest mb-4">{{ $t('admin.add_table') }}</p>
            <div class="flex gap-2">
              <input v-model="newTableNumber" class="flex-1 bg-white border border-slate-200 rounded-xl px-5 py-3.5 text-sm font-bold outline-none focus:border-orange-500 transition-all" :placeholder="$t('admin.table_number_placeholder')" />
              <button @click="addTable" :disabled="!newTableNumber || addingTable" class="bg-orange-600 text-white rounded-xl px-6 font-black uppercase text-[10px] tracking-widest hover:bg-orange-700 disabled:opacity-30 transition-all shadow-xl shadow-orange-100">
                {{ addingTable ? '...' : $t('admin.add') }}
              </button>
            </div>
          </div>

          <!-- Tables Grid -->
          <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div v-for="table in tables" :key="table.id" class="group relative bg-slate-50 border border-slate-100 p-5 rounded-[2rem] text-center hover:bg-white hover:shadow-xl transition-all duration-500">
               <div class="w-12 h-12 bg-white rounded-2xl mx-auto mb-3 flex items-center justify-center font-black text-lg shadow-sm group-hover:scale-110 transition-transform">{{ table.number }}</div>
               <p class="text-[9px] font-black uppercase text-slate-400 tracking-widest">{{ $t('admin.table_num', { number: table.number }) }}</p>
               <button @click="handleDeleteTable(table.id)" class="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-xl shadow-lg flex items-center justify-center text-red-500 opacity-0 group-hover:opacity-100 transition-all hover:scale-110">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
               </button>
            </div>
            <div v-if="tables.length === 0" class="col-span-full text-center py-10 opacity-30 italic text-sm">{{ $t('admin.no_tables') }}</div>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useApi, useI18n, useSwal } from '#imports'

const props = defineProps<{
  restaurantId: string|number
}>()

const api = useApi()
const { t } = useI18n()
const { confirm, error: swalError } = useSwal()

const cards = ref<any[]>([])
const tables = ref<any[]>([])
const newQrUuid = ref('')
const newTableNumber = ref('')
const linking = ref(false)
const addingTable = ref(false)

async function loadOpsData() {
  try {
    const headers = { 'X-Restaurant-ID': String(props.restaurantId) }
    const [cardsRes, tablesRes] = await Promise.all([
      api.get('/restaurant/cards', { headers }),
      api.get('/tables', { headers })
    ])
    cards.value = cardsRes as any[]
    tables.value = (tablesRes as any[]).sort((a, b) => a.number.localeCompare(b.number, undefined, { numeric: true }))
  } catch (e) { console.error(e) }
}

async function linkQr() {
  linking.value = true
  try {
    await api.post('/restaurant/cards', {
      qr_code_uuid: newQrUuid.value,
      restaurant_id: props.restaurantId
    }, { headers: { 'X-Restaurant-ID': String(props.restaurantId) } })
    newQrUuid.value = ''
    loadOpsData()
  } catch (e: any) {
    swalError(e.response?.data?.message || t('admin.failed_link_card'))
  } finally { linking.value = false }
}

async function handleUnlink(id: number) {
  const res = await confirm({ title: t('admin.unlink_card_confirm'), danger: true })
  if (!res.isConfirmed) return
  try {
    await api.delete(`/restaurant/cards/${id}`, { headers: { 'X-Restaurant-ID': String(props.restaurantId) } })
    loadOpsData()
  } catch (e) { console.error(e) }
}

async function addTable() {
  addingTable.value = true
  try {
    await api.post('/tables', { number: newTableNumber.value }, { headers: { 'X-Restaurant-ID': String(props.restaurantId) } })
    newTableNumber.value = ''
    loadOpsData()
  } catch (e:any) {
    swalError(e.response?.data?.message || t('admin.failed_add_table'))
  } finally { addingTable.value = false }
}

async function handleDeleteTable(id: number) {
  const res = await confirm({ title: t('admin.delete_table_confirm'), danger: true })
  if (!res.isConfirmed) return
  try {
    await api.delete(`/tables/${id}`, { headers: { 'X-Restaurant-ID': String(props.restaurantId) } })
    loadOpsData()
  } catch (e) { console.error(e) }
}

onMounted(loadOpsData)
</script>
