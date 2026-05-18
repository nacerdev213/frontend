<template>
  <div class="animate-in fade-in slide-in-from-bottom-4 duration-700 space-y-10 pb-20">
    
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-10">
      
      <!-- QR Code Management -->
      <div class="space-y-6">
        <div class="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm min-h-[400px]">
          <div class="flex items-center gap-4 mb-6">
            <div class="w-10 h-10 bg-indigo-50 text-indigo-500 rounded-xl flex items-center justify-center text-lg">🔗</div>
            <div>
              <h3 class="text-base font-black text-slate-900 tracking-tight">{{ $t('admin.manage_qr_codes') }}</h3>
              <p class="text-[8px] font-black text-slate-400 uppercase tracking-widest mt-0.5 opacity-80">{{ $t('admin.linking_devices') }}</p>
            </div>
          </div>

          <!-- Add QR Form -->
          <div class="bg-slate-50 border border-slate-100 rounded-xl p-4 mb-5 shadow-inner">
            <p class="text-[8px] font-black text-[#05b0ac] uppercase tracking-widest mb-2.5 opacity-80">{{ $t('admin.link_new_qr_card') }}</p>
            <div class="flex flex-col gap-2">
              <input v-model="newQrUuid" class="w-full bg-white border border-slate-100 rounded-lg px-4 py-2.5 text-[11px] font-mono font-bold outline-none focus:border-[#05b0ac] transition-all" :placeholder="$t('admin.enter_card_uuid')" />
              <button @click="linkQr" :disabled="!newQrUuid.trim() || linking" class="w-full bg-slate-950 text-white rounded-lg py-2.5 text-[8px] font-black uppercase tracking-widest hover:bg-[#05b0ac] disabled:opacity-30 transition-all flex items-center justify-center gap-2">
                <span v-if="linking" class="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                {{ $t('admin.link_qr_btn') }}
              </button>
            </div>
          </div>

          <!-- Linked Cards List -->
          <div class="space-y-2.5">
            <div v-for="card in cards" :key="card.id" class="group flex items-center gap-3.5 p-3.5 rounded-xl bg-white border border-slate-100 hover:border-[#05b0ac]/30 hover:shadow-lg transition-all duration-300">
               <div class="w-9 h-9 rounded-lg bg-slate-50 flex items-center justify-center text-base">🎴</div>
               <div class="flex-1 min-w-0">
                 <div class="flex items-center gap-2">
                   <span class="w-1 h-1 rounded-full bg-green-500"></span>
                   <span class="text-[10px] font-mono font-bold text-slate-600 truncate opacity-70">{{ card.card?.qr_code_uuid.substring(0, 12) }}...</span>
                   <!-- Mode Badge -->
                   <span class="px-1.5 py-0.5 rounded text-[7px] font-black uppercase tracking-tighter" :class="card.card?.mode === 'basic-pro' ? 'bg-[#05b0ac]/10 text-[#05b0ac]' : 'bg-slate-100 text-slate-500'">
                     {{ card.card?.mode || 'basic' }}
                   </span>
                 </div>
                 <p class="text-[9px] font-black text-slate-900 uppercase tracking-tight">{{ card.label || $t('admin.standard_menu_card') }}</p>
               </div>
               <button @click="handleUnlink(card.id)" class="w-7 h-7 rounded-lg flex items-center justify-center text-slate-300 hover:text-red-500 hover:bg-red-50 transition-all">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
               </button>
            </div>
            <div v-if="cards.length === 0" class="text-center py-10 opacity-30 italic text-xs font-bold uppercase tracking-widest">{{ $t('admin.no_cards_linked_yet') }}</div>
          </div>
        </div>
      </div>

      <!-- Table Management (Only for Basic-Pro) -->
      <div v-if="hasBasicPro" class="space-y-6">
        <div class="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm min-h-[400px]">
          <div class="flex items-center gap-4 mb-6">
            <div class="w-10 h-10 bg-orange-50 text-orange-500 rounded-xl flex items-center justify-center text-lg">🪑</div>
            <div>
              <h3 class="text-base font-black text-slate-900 tracking-tight">{{ $t('admin.tables') }}</h3>
              <p class="text-[8px] font-black text-slate-400 uppercase tracking-widest mt-0.5 opacity-80">{{ $t('admin.order_tracking_by_table') }}</p>
            </div>
          </div>

          <!-- Add Table Form -->
          <div class="bg-slate-50 border border-slate-100 rounded-xl p-4 mb-5 shadow-inner">
            <p class="text-[8px] font-black text-orange-500 uppercase tracking-widest mb-2.5 opacity-80">{{ $t('admin.add_table') }}</p>
            <div class="flex gap-2">
              <input v-model="newTableNumber" class="flex-1 bg-white border border-slate-100 rounded-lg px-4 py-2.5 text-xs font-bold outline-none focus:border-orange-500 transition-all" :placeholder="$t('admin.table_number_placeholder')" />
              <button @click="addTable" :disabled="!newTableNumber || addingTable" class="bg-orange-600 text-white rounded-lg px-4 font-black uppercase text-[8px] tracking-widest hover:bg-orange-700 disabled:opacity-30 transition-all">
                {{ addingTable ? '...' : $t('admin.add') }}
              </button>
            </div>
          </div>

          <!-- Tables Grid -->
          <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5">
            <div v-for="table in tables" :key="table.id" class="group relative bg-slate-50 border border-slate-100 p-3 rounded-xl text-center hover:bg-white hover:shadow-lg transition-all duration-500">
               <div class="w-9 h-9 bg-white rounded-lg mx-auto mb-1.5 flex items-center justify-center font-black text-xs shadow-sm group-hover:scale-110 transition-transform">{{ table.number }}</div>
               <p class="text-[7px] font-black uppercase text-slate-400 tracking-widest">{{ $t('admin.table_num', { number: table.number }) }}</p>
               <button @click="handleDeleteTable(table.id)" class="absolute -top-1.5 -right-1.5 w-6 h-6 bg-white rounded-lg shadow-md flex items-center justify-center text-red-500 opacity-0 group-hover:opacity-100 transition-all hover:scale-110">
                  <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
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
  restaurantId: string|number,
  hasBasicPro?: boolean
}>()

const emit = defineEmits(['update-restaurant'])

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
    emit('update-restaurant')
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
    emit('update-restaurant')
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
