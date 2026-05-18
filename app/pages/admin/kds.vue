<template>
    <div class="h-[calc(100vh-5rem)] flex flex-col bg-slate-50 overflow-hidden">
        
        <!-- Station Selection Overlay -->
        <div v-if="!selectedStation" class="fixed inset-0 z-[110] bg-slate-900/95 backdrop-blur-xl flex flex-col items-center justify-center p-6 text-center">
           <div class="w-24 h-24 rounded-[2.5rem] bg-[#05b0ac] text-white flex items-center justify-center text-4xl mb-8 shadow-2xl shadow-[#05b0ac]/30 animate-bounce">👨‍🍳</div>
           <h2 class="text-4xl font-black text-white mb-4 tracking-tight">{{ $t('admin.select_station') }}</h2>
           <p class="text-slate-400 font-bold uppercase tracking-[0.2em] text-xs mb-12">{{ $t('admin.kds_filter_subtitle') }}</p>
           
           <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-5xl w-full">
              <button v-for="station in availableStations" :key="station" @click="selectStation(station)"
                class="bg-white/10 hover:bg-[#05b0ac] border border-white/10 hover:border-white/20 p-8 rounded-[2.5rem] transition-all duration-500 group">
                 <div class="text-4xl mb-4 group-hover:scale-125 group-hover:rotate-12 transition-transform duration-500">
                    {{ getStationIcon(station) }}
                 </div>
                 <span class="block text-white font-black uppercase tracking-widest text-xs">{{ station }}</span>
              </button>
              
              <button @click="selectStation('all')" class="bg-white/5 hover:bg-slate-700 border border-white/5 p-8 rounded-[2.5rem] transition-all duration-500 group">
                 <div class="text-4xl mb-4 group-hover:scale-110 transition-all">🏗️</div>
                 <span class="block text-white font-black uppercase tracking-widest text-xs">{{ $t('admin.all_stations') }}</span>
              </button>
           </div>

           <p v-if="availableStations.length === 0" class="mt-12 text-white/30 text-[10px] font-black uppercase tracking-[0.3em] animate-pulse">
               {{ $t('admin.waiting_new_orders') }}
            </p>
        </div>

        <!-- Main KDS Header -->
        <div class="bg-white border-b border-slate-100 px-8 py-6 flex items-center justify-between shadow-sm z-10">
            <div class="flex items-center gap-6">
                <div class="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center text-2xl shadow-xl shadow-slate-200">
                   {{ getStationIcon(selectedStation) }}
                </div>
                <div>
                    <div class="flex items-center gap-3">
                        <h1 class="text-2xl font-black text-slate-900 tracking-tight">{{ selectedStation === 'all' ? $t('admin.kds_full_view') : selectedStation }}</h1>
                        <button @click="selectedStation = null" class="text-[9px] font-black uppercase tracking-widest text-[#05b0ac] hover:underline">{{ $t('admin.change_station') }}</button>
                    </div>
                    <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed">{{ filteredOrders.length }} {{ $t('admin.active_orders_today') }}</p>
                </div>
            </div>
            
            <div class="flex items-center gap-6">
                <div class="flex flex-col items-end">
                    <span class="text-2xl font-black text-slate-900 font-mono tracking-tighter">{{ currentTime }}</span>
                    <span class="text-[9px] font-black text-slate-300 uppercase tracking-widest">{{ $t('admin.live_syncing') }}</span>
                </div>
                <div class="w-px h-10 bg-slate-100"></div>
                <!-- Connection Status -->
                <div :class="['flex items-center gap-2 px-4 py-2 rounded-full border transition-all duration-500', 
                    isConnected ? 'bg-emerald-50 border-emerald-100' : 'bg-rose-50 border-rose-100']">
                    <span :class="['w-2 h-2 rounded-full', isConnected ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500']"></span>
                    <span :class="['text-[10px] font-black uppercase tracking-widest', isConnected ? 'text-emerald-600' : 'text-rose-600']">
                        {{ isConnected ? $t('admin.connected') : $t('admin.reconnecting') }}
                    </span>
                </div>
            </div>
        </div>

        <!-- Orders Grid -->
        <div class="flex-1 overflow-x-auto p-8 flex items-start gap-8 bg-slate-50/50">
            <div v-if="filteredOrders.length === 0" class="flex-1 flex flex-col items-center justify-center opacity-20">
                <span class="text-8xl mb-6">🏜️</span>
                <p class="text-xl font-black uppercase tracking-[0.3em] font-mono">{{ $t('admin.no_active_orders') }}</p>
                <p class="text-xs font-bold uppercase tracking-widest mt-2">{{ $t('admin.waiting_for_arrivals') }}</p>
            </div>

            <div v-else class="flex gap-8">
                <div v-for="order in filteredOrders" :key="order.id" 
                    :class="['w-80 shrink-0 flex flex-col rounded-[2.5rem] shadow-2xl transition-all duration-500 group animate-in slide-in-from-right-10', 
                    order.status === 'pending' ? 'bg-white shadow-slate-200/50' : 'bg-white shadow-orange-100/50 ring-2 ring-orange-500/20']">
                    
                    <!-- Order Header -->
                    <div :class="['p-6 rounded-t-[2.5rem] flex items-center justify-between text-white', 
                      order.status === 'pending' ? 'bg-slate-900 shadow-xl' : 'bg-orange-500 shadow-xl shadow-orange-500/20']">
                        <div>
                            <div class="flex items-center gap-2 mb-1">
                                <span class="text-2xl font-black tracking-tighter">#{{ order.id }}</span>
                                <span class="px-2 py-0.5 bg-white/20 rounded-md text-[8px] font-black uppercase">{{ order.type }}</span>
                            </div>
                            <p v-if="order.table" class="text-[10px] font-black uppercase tracking-widest opacity-80">{{ $t('admin.table') }} {{ order.table?.number }}</p>
                        </div>
                        <div class="text-right">
                           <p class="text-lg font-black font-mono">{{ getOrderAge(order.created_at) }}m</p>
                           <p class="text-[8px] font-black uppercase opacity-60">{{ getOrderTime(order.created_at) }}</p>
                        </div>
                    </div>

                    <!-- Items List -->
                    <div class="flex-1 p-6 overflow-y-auto space-y-4">
                        <li v-for="(item, idx) in order.items" :key="idx" 
                            :class="['list-none flex items-start gap-3 transition-opacity duration-300', 
                            shouldDimItem(item) ? 'opacity-30 grayscale' : 'opacity-100']">
                            <span class="w-8 h-8 rounded-xl bg-slate-50 flex items-center justify-center font-black text-slate-400 text-sm border border-slate-100 shrink-0">{{ item.quantity }}</span>
                            <div class="flex-1 min-w-0">
                                <span class="block font-black text-slate-900 text-sm leading-tight mb-1">{{ t_attr(item.name) }}</span>
                                <p v-if="item.notes" class="text-[10px] font-black italic text-rose-500 uppercase leading-snug">"{{ t_attr(item.notes) }}"</p>
                                <div class="flex flex-wrap gap-1 mt-2">
                                   <span v-for="opt in item.options" :key="opt" class="px-2 py-0.5 bg-slate-100 rounded-lg text-[8px] font-black text-slate-400 uppercase tracking-tighter">{{ t_attr(opt) }}</span>
                                </div>
                            </div>
                        </li>
                    </div>

                    <!-- Actions -->
                    <div class="p-6 pt-0">
                        <button v-if="order.status === 'pending'" @click="updateStatus(order.id, 'preparing')"
                            class="w-full py-5 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] hover:bg-slate-800 transition-all shadow-xl shadow-slate-200">
                            {{ $t('admin.start_preparing') }}
                        </button>
                        <button v-if="order.status === 'preparing'" @click="updateStatus(order.id, 'ready')"
                            class="w-full py-5 bg-orange-500 text-white rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] hover:bg-orange-600 transition-all shadow-xl shadow-orange-200">
                            {{ $t('admin.mark_ready') }}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref, computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useOrderStore } from '@/stores/useOrderStore'
import { useI18n, useTranslate, useCookie, useRuntimeConfig, useAuth } from '#imports'

definePageMeta({ layout: 'admin', middleware: 'auth' })

const { restaurant } = useAuth()
const store = useOrderStore()
const { orders } = storeToRefs(store)
const { t } = useI18n()
const { t_attr } = useTranslate()

useHead({ title: `${t('admin.kds_title')} — DZQR` })

const currentTime = ref('')
const selectedStation = ref<string | null>('all')
const isConnected = ref(false)
const connectionError = ref(false)

// Discovery logic: find all unique categories in current orders
const availableStations = computed(() => {
    const stations = new Set<string>()
    orders.value.forEach(order => {
        order.items.forEach((item: any) => {
            if (item.category_name) {
                stations.add(t_attr(item.category_name))
            }
        })
    })
    return Array.from(stations)
})

const filteredOrders = computed(() => {
    if (!selectedStation.value || selectedStation.value === 'all') return orders.value
    
    // Show orders that have AT LEAST ONE item for this station
    return orders.value.filter(order => 
        order.items.some((item: any) => t_attr(item.category_name) === selectedStation.value)
    )
})

function shouldDimItem(item: any) {
    if (!selectedStation.value || selectedStation.value === 'all') return false
    return t_attr(item.category_name) !== selectedStation.value
}

function getStationIcon(station: string | null) {
  if (!station || station === 'all') return '👨‍🍳'
  const low = station.toLowerCase()
  if (low.includes('drink') || low.includes('coffee') || low.includes('مشروبات')) return '☕'
  if (low.includes('pizza') || low.includes('بيتزا')) return '🍕'
  if (low.includes('grill') || low.includes('مشويات')) return '🔥'
  if (low.includes('cold') || low.includes('سلطات')) return '🥗'
  if (low.includes('dessert') || low.includes('حلويات')) return '🥐'
  return '🍳'
}

function selectStation(station: string) {
    selectedStation.value = station
}

let eventSource: EventSource | null = null
let timeInterval: any

onMounted(() => {
    const token = useCookie('auth_token').value
    const config = useRuntimeConfig()
    const sseUrl = `${config.public.apiBase}/orders/sse?token=${token}&restaurant_id=${restaurant.value?.id}`

    eventSource = new EventSource(sseUrl)

    eventSource.onopen = () => {
        isConnected.value = true
        connectionError.value = false
    }

    eventSource.addEventListener('update', (event: MessageEvent) => {
        const data = JSON.parse(event.data)
        store.orders = data
        store.fetchStats()
        isConnected.value = true
    })

    eventSource.addEventListener('heartbeat', () => {
        isConnected.value = true
    })

    eventSource.onerror = () => {
        isConnected.value = false
        connectionError.value = true
    }

    store.fetchOrders({ mode: 'kds' })
    updateTime()
    timeInterval = setInterval(updateTime, 1000)
})

onUnmounted(() => {
    if (eventSource) eventSource.close()
    if (timeInterval) clearInterval(timeInterval)
})

function updateTime() {
    currentTime.value = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

function getOrderAge(dateStr: string) {
    const start = new Date(dateStr).getTime()
    const now = new Date().getTime()
    return Math.floor((now - start) / 60000)
}

async function updateStatus(id: number, status: string) {
    await store.updateStatus(id, status)
    store.fetchOrders({ mode: 'kds' })
}

function getOrderTime(dateStr: string) {
    return new Date(dateStr).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}
</script>

<style scoped>
/* Disable layout scroll to keep KDS full screen */
:global(body) {
    overflow: hidden;
}

.scrollbar-hide::-webkit-scrollbar {
    display: none;
}
</style>
