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
                    class="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-xl shadow-slate-200/40 hover:shadow-2xl hover:shadow-[#05b0ac]/5 transition-all duration-500 group relative overflow-hidden">
                    <div class="absolute -right-8 -top-8 w-24 h-24 bg-slate-50 rounded-full group-hover:bg-[#05b0ac]/5 transition-colors duration-500"></div>
                    
                    <div class="relative flex items-center justify-between mb-6">
                        <div class="w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-500 border border-white"
                            :style="{ background: stat.bg, color: stat.color }">
                            <span v-html="stat.icon" class="w-7 h-7"></span>
                        </div>
                        <span class="text-[10px] font-black uppercase tracking-widest text-slate-500 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100 group-hover:border-[#05b0ac]/20 group-hover:text-[#05b0ac] transition-colors">{{ stat.change }}</span>
                    </div>
                    <div class="relative">
                        <div class="text-xs font-black text-slate-500 uppercase tracking-[0.2em] mb-1 opacity-80">{{ stat.label }}</div>
                        <div class="text-3xl font-black text-slate-900 tracking-tighter">{{ stat.value }}</div>
                    </div>
                </div>
            </div>

            <!-- Recent Orders (Only for digital) -->
            <section v-if="restaurant?.menu_mode === 'digital'" class="bg-white rounded-[3rem] border border-slate-100 shadow-2xl shadow-slate-200/30 overflow-hidden min-h-[500px]">
                <div class="p-10 border-b border-slate-100">
                    <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                        <div>
                            <h3 class="text-3xl font-black text-slate-900 tracking-tighter mb-1">{{ $t('admin.incoming_orders') }}</h3>
                            <p class="text-slate-500 text-sm font-bold uppercase tracking-widest opacity-70">{{ $t('admin.view_manage_orders') }}</p>
                        </div>
                        
                        <div class="flex flex-wrap items-center gap-6">
                            <!-- Status Tabs -->
                            <div class="bg-slate-100/50 p-1.5 rounded-2xl flex items-center border border-slate-200/50">
                                <button @click="statusGroup = 'waiting'" 
                                    :class="['px-7 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300', statusGroup === 'waiting' ? 'bg-white shadow-lg text-[#05b0ac]' : 'text-slate-400 hover:text-slate-600']">
                                    {{ $t('admin.orders_waiting') || 'In Waiting' }}
                                </button>
                                <button @click="statusGroup = 'completed'"
                                    :class="['px-7 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300', statusGroup === 'completed' ? 'bg-white shadow-lg text-[#05b0ac]' : 'text-slate-400 hover:text-slate-600']">
                                    {{ $t('admin.completed') || 'Completed' }}
                                </button>
                            </div>

                            <!-- Date Picks -->
                            <div class="flex items-center gap-3 bg-white border border-slate-200 rounded-2xl px-5 py-2.5 shadow-sm hover:border-[#05b0ac]/30 transition-all">
                                <input type="date" v-model="startDate" class="bg-transparent text-[10px] font-black text-slate-700 outline-none border-none uppercase tracking-widest cursor-pointer">
                                <span class="text-slate-300">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                                </span>
                                <input type="date" v-model="endDate" class="bg-transparent text-[10px] font-black text-slate-700 outline-none border-none uppercase tracking-widest cursor-pointer">
                            </div>
                        </div>
                    </div>
                </div>
                <div class="overflow-x-auto overflow-y-hidden">
                    <table class="w-full text-start border-collapse">
                        <thead>
                            <tr class="bg-slate-50/50">
                                <th class="px-10 py-6 text-[10px] font-black uppercase tracking-widest text-slate-500 border-b border-slate-100 text-start">{{ $t('admin.order_id') }}</th>
                                <th class="px-10 py-6 text-[10px] font-black uppercase tracking-widest text-slate-500 border-b border-slate-100 text-start">{{ $t('admin.status') }}</th>
                                <th class="px-10 py-6 text-[10px] font-black uppercase tracking-widest text-slate-500 border-b border-slate-100 text-start">{{ $t('admin.table_label') }}</th>
                                <th class="px-10 py-6 text-[10px] font-black uppercase tracking-widest text-slate-500 border-b border-slate-100 text-start">{{ $t('admin.total_price') }}</th>
                                <th class="px-10 py-6 text-[10px] font-black uppercase tracking-widest text-slate-500 border-b border-slate-100 text-end">{{ $t('admin.time') }}</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-50">
                            <tr v-for="order in orders" :key="order.id" class="hover:bg-slate-50/80 transition-all duration-300 group cursor-pointer">
                                <td class="px-10 py-8">
                                    <div class="flex items-center gap-3">
                                        <div class="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center text-[10px] font-black">#</div>
                                        <div>
                                            <div class="text-sm font-black text-slate-900 tracking-tight">#{{ order.id }}</div>
                                            <div class="text-[10px] font-bold text-slate-500 uppercase tracking-tighter opacity-70">
                                                {{ order.items?.length }} {{ $t('admin.units') }}
                                            </div>
                                        </div>
                                    </div>
                                </td>
                                <td class="px-10 py-8">
                                    <span class="px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border" :class="{
                                        'bg-amber-50 text-amber-600 border-amber-100 shadow-sm shadow-amber-100/50': order.status === 'pending',
                                        'bg-blue-50 text-blue-600 border-blue-100 shadow-sm shadow-blue-100/50': order.status === 'preparing',
                                        'bg-emerald-50 text-emerald-600 border-emerald-100 shadow-sm shadow-emerald-100/50': order.status === 'ready' || order.status === 'served',
                                        'bg-rose-50 text-rose-600 border-rose-100 shadow-sm shadow-rose-100/50': order.status === 'cancelled'
                                    }">
                                        {{ order.status }}
                                    </span>
                                </td>
                                <td class="px-10 py-8">
                                    <div class="flex items-center gap-2">
                                        <div class="w-6 h-6 rounded-md bg-slate-100 flex items-center justify-center text-[10px] font-black text-slate-600 tracking-tighter">T</div>
                                        <div class="text-sm font-black text-slate-800">{{ order.table_number ? order.table_number : (order.table?.number ? order.table.number : $t('admin.pickup')) }}</div>
                                    </div>
                                </td>
                                <td class="px-10 py-8">
                                    <div class="text-sm font-black text-slate-900 tracking-tighter">${{ parseFloat(order.total).toFixed(2) }}</div>
                                </td>
                                <td class="px-10 py-8 text-end">
                                    <div class="text-[10px] font-black text-slate-400 uppercase tracking-widest italic group-hover:text-slate-900 transition-colors">
                                        {{ formatDate(order.created_at) }}
                                    </div>
                                </td>
                            </tr>
                            <tr v-if="orders.length === 0">
                                <td colspan="5" class="px-10 py-24 text-center">
                                    <div v-if="fetchLoading" class="flex flex-col items-center gap-4">
                                        <div class="w-10 h-10 border-4 border-slate-100 border-t-[#05b0ac] rounded-full animate-spin"></div>
                                        <span class="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">{{ $t('loading') }}</span>
                                    </div>
                                    <div v-else class="flex flex-col items-center gap-4">
                                        <div class="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center text-4xl shadow-inner">📥</div>
                                        <div class="text-sm font-black text-slate-400 uppercase tracking-widest italic opacity-50">{{ $t('admin.no_orders_found') || 'No orders found for this period' }}</div>
                                    </div>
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
    { 
        label: t('admin.waiting_orders'), 
        value: (rawStats.value?.pending_count || 0).toString(), 
        icon: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>', 
        color: '#f59e0b',
        bg: '#fffbeb', 
        change: t('live') 
    },
    { 
        label: t('admin.sales_today'), 
        value: `$${parseFloat((rawStats.value?.sales_today || 0) as any).toFixed(2)}`, 
        icon: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>', 
        color: '#10b981',
        bg: '#ecfdf5', 
        change: t('admin.today') 
    },
    { 
        label: t('admin.completed_today'), 
        value: (rawStats.value?.completed_today_count || 0).toString(), 
        icon: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>', 
        color: '#3b82f6',
        bg: '#eff6ff', 
        change: t('admin.done') 
    },
    { 
        label: t('admin.total_sales'), 
        value: `$${parseFloat((rawStats.value?.total_sales || 0) as any).toFixed(2)}`, 
        icon: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>', 
        color: '#8b5cf6',
        bg: '#f5f3ff', 
        change: t('total') 
    },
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
