<template>
    <div class="max-w-7xl mx-auto pb-12">
        <!-- Header -->
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div>
                <h2 class="text-4xl font-black text-slate-900 tracking-tighter mb-2">{{ $t('admin.dashboard') }}</h2>
                <p class="text-slate-500 text-base font-medium flex items-center gap-2">
                    <span class="w-1.5 h-1.5 rounded-full bg-[#05b0ac]"></span>
                    {{ $t('admin.dashboard_subtitle') }}
                </p>
            </div>
            <div class="inline-flex items-center gap-3 px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-[0.2em] shadow-sm border border-slate-100 bg-white" :class="{
                'text-blue-600': restaurant?.menu_mode === 'digital',
                'text-slate-600': restaurant?.menu_mode === 'image'
            }">
                <span class="relative flex h-2 w-2">
                    <span class="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" :class="{
                        'bg-blue-400': restaurant?.menu_mode === 'digital',
                        'bg-slate-400': restaurant?.menu_mode === 'image'
                    }"></span>
                    <span class="relative inline-flex rounded-full h-2 w-2" :class="{
                        'bg-blue-500': restaurant?.menu_mode === 'digital',
                        'bg-slate-500': restaurant?.menu_mode === 'image'
                    }"></span>
                </span>
                {{ restaurant?.menu_mode === 'digital' ? $t('admin.digital_mode') : $t('admin.image_mode') }}
            </div>
        </div>

        <div v-if="loading" class="flex justify-center p-24">
            <div class="relative w-16 h-16">
                <div class="absolute inset-0 border-4 border-[#05b0ac]/20 rounded-full"></div>
                <div class="absolute inset-0 border-4 border-[#05b0ac] border-t-transparent rounded-full animate-spin"></div>
            </div>
        </div>

        <div v-else class="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">

            <!-- Stats Grid -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div v-for="stat in dashboardStats" :key="stat.label"
                    class="bg-white/40 backdrop-blur-xl rounded-[2.5rem] p-8 border border-white shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-[#05b0ac]/5 transition-all duration-500 group relative overflow-hidden">
                    <div class="absolute -right-8 -top-8 w-24 h-24 bg-slate-50 rounded-full group-hover:bg-[#05b0ac]/5 transition-colors duration-500"></div>
                    
                    <div class="relative flex items-center justify-between mb-6">
                        <div class="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-inner group-hover:scale-110 transition-transform duration-500"
                            :style="{ background: stat.bg }">
                            {{ stat.icon }}
                        </div>
                        <span class="text-[10px] font-black uppercase tracking-widest text-[#05b0ac] bg-[#05b0ac]/5 px-3 py-1.5 rounded-full border border-[#05b0ac]/10">{{ stat.change }}</span>
                    </div>
                    <div class="relative">
                        <div class="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-1">{{ stat.label }}</div>
                        <div class="text-3xl font-black text-slate-900 tracking-tighter">{{ stat.value }}</div>
                    </div>
                </div>
            </div>

            <!-- Recent Orders (Only for digital) -->
            <section v-if="restaurant?.menu_mode === 'digital'" class="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden min-h-[500px]">
                <div class="p-8 border-b border-slate-50">
                    <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                        <div>
                            <h3 class="text-2xl font-black text-slate-900 tracking-tight mb-1">{{ $t('admin.incoming_orders') }}</h3>
                            <p class="text-slate-400 text-sm font-medium">{{ $t('admin.view_manage_orders') }}</p>
                        </div>
                        
                        <div class="flex flex-wrap items-center gap-4">
                            <!-- Status Tabs -->
                            <div class="bg-slate-100 p-1 rounded-2xl flex items-center shadow-inner border border-slate-200/50">
                                <button @click="statusGroup = 'waiting'" 
                                    :class="['px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-300', statusGroup === 'waiting' ? 'bg-white shadow-lg text-[#05b0ac]' : 'text-slate-400 hover:text-slate-600']">
                                    {{ $t('admin.orders_waiting') || 'In Waiting' }}
                                </button>
                                <button @click="statusGroup = 'completed'"
                                    :class="['px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-300', statusGroup === 'completed' ? 'bg-white shadow-lg text-[#05b0ac]' : 'text-slate-400 hover:text-slate-600']">
                                    {{ $t('admin.completed') || 'Completed' }}
                                </button>
                            </div>

                            <!-- Date Picks -->
                            <div class="flex items-center gap-2 bg-white border border-slate-200 rounded-2xl px-4 py-2 shadow-sm">
                                <input type="date" v-model="startDate" class="bg-transparent text-xs font-black text-slate-600 outline-none border-none">
                                <span class="text-slate-300">→</span>
                                <input type="date" v-model="endDate" class="bg-transparent text-xs font-black text-slate-600 outline-none border-none">
                            </div>
                        </div>
                    </div>
                </div>
                <div class="overflow-x-auto">
                    <table class="w-full text-left border-collapse">
                        <thead>
                            <tr class="bg-slate-50/50">
                                <th class="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">{{ $t('admin.order_id') }}</th>
                                <th class="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">{{ $t('admin.status') }}</th>
                                <th class="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">{{ $t('admin.table_label') }}</th>
                                <th class="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">{{ $t('admin.total_price') }}</th>
                                <th class="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400 text-right">{{ $t('admin.time') }}</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-50">
                            <tr v-for="order in orders" :key="order.id" class="hover:bg-slate-50 transition-colors group">
                                <td class="px-8 py-6">
                                    <div class="text-sm font-black text-slate-900">#{{ order.id }}</div>
                                    <div class="text-[10px] font-bold text-slate-400 truncate w-32">
                                        {{ order.items?.length }} {{ $t('admin.units') }}
                                    </div>
                                </td>
                                <td class="px-8 py-6">
                                    <span class="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider" :class="{
                                        'bg-amber-50 text-amber-600 border border-amber-100': order.status === 'pending',
                                        'bg-blue-50 text-blue-600 border border-blue-100': order.status === 'preparing',
                                        'bg-green-50 text-green-600 border border-green-100': order.status === 'ready' || order.status === 'served',
                                        'bg-red-50 text-red-600 border border-red-100': order.status === 'cancelled'
                                    }">
                                        {{ order.status }}
                                    </span>
                                </td>
                                <td class="px-8 py-6">
                                    <div class="text-sm font-bold text-slate-600">{{ order.table_number ? 'T-' + order.table_number : (order.table?.number ? 'T-' + order.table.number : $t('admin.pickup')) }}</div>
                                </td>
                                <td class="px-8 py-6">
                                    <div class="text-sm font-black text-slate-900">${{ parseFloat(order.total).toFixed(2) }}</div>
                                </td>
                                <td class="px-8 py-6 text-right text-[10px] font-bold text-slate-400 italic">
                                    {{ formatDate(order.created_at) }}
                                </td>
                            </tr>
                            <tr v-if="orders.length === 0">
                                <td colspan="5" class="px-8 py-12 text-center text-slate-300">
                                    <div v-if="fetchLoading" class="animate-pulse">{{ $t('loading') }}</div>
                                    <div v-else class="text-sm italic">{{ $t('admin.no_orders_found') || 'No orders found for this period' }}</div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>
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
    { label: t('admin.waiting_orders'), value: (rawStats.value?.pending_count || 0).toString(), icon: '⏳', bg: '#FFF3E0', change: t('live') },
    { label: t('admin.sales_today'), value: `$${parseFloat((rawStats.value?.sales_today || 0) as any).toFixed(2)}`, icon: '💰', bg: '#E3F2FD', change: t('admin.today') },
    { label: t('admin.completed_today'), value: (rawStats.value?.completed_today_count || 0).toString(), icon: '✅', bg: '#E8F5E9', change: t('admin.done') },
    { label: t('admin.total_sales'), value: `$${parseFloat((rawStats.value?.total_sales || 0) as any).toFixed(2)}`, icon: '📈', bg: '#FFF8E1', change: t('total') },
])

function formatDate(dateStr: string) {
    if (!dateStr) return ''
    const date = new Date(dateStr)
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

async function loadData() {
    fetchLoading.value = true
    try {
        const statuses = statusGroup.value === 'waiting' 
            ? 'pending,preparing,ready' 
            : 'served,delivered,cancelled'

        const [generalStats, orderStats, fetchedOrders] = await Promise.all([
            api.get('/restaurant/stats') as Promise<any>,
            api.get('/orders/stats') as Promise<any>,
            api.get('/orders', {
                params: {
                    start_date: startDate.value,
                    end_date: endDate.value,
                    status: statuses
                }
            }) as Promise<any>
        ])

        rawStats.value = {
            ...(generalStats as any),
            total_orders: (orderStats as any).total_orders,
            total_sales: (orderStats as any).total_sales,
            orders_today_count: (orderStats as any).orders_today_count
        }

        orders.value = Array.isArray(fetchedOrders) ? fetchedOrders : (fetchedOrders?.data || [])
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
