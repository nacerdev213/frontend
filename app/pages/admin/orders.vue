<template>
    <div class="space-y-6">
        <div class="flex items-center justify-between">
            <div>
                <h1 class="text-2xl font-bold text-gray-800">{{ $t('admin.orders') }}</h1>
                <p class="text-gray-500">{{ $t('admin.view_manage_orders') }}</p>
            </div>
            <div class="flex gap-3">
                <button @click="refresh"
                    class="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors flex items-center gap-2">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    {{ $t('admin.refresh') }}
                </button>
            </div>
        </div>

        <!-- Stats Grid -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div class="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                <p class="text-sm text-gray-500 font-medium">{{ $t('admin.order_status.pending') }}</p>
                <div class="flex items-end justify-between mt-2">
                    <h3 class="text-2xl font-bold text-orange-500">{{ stats.pending }}</h3>
                    <div class="p-2 bg-orange-50 rounded-lg">
                        <svg class="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                </div>
            </div>
            <div class="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                <p class="text-sm text-gray-500 font-medium">{{ $t('admin.active') }} ({{ $t('admin.kds') }})</p>
                <div class="flex items-end justify-between mt-2">
                    <h3 class="text-2xl font-bold text-blue-500">{{ stats.active }}</h3>
                    <div class="p-2 bg-blue-50 rounded-lg">
                        <svg class="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                    </div>
                </div>
            </div>
            <div class="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                <p class="text-sm text-gray-500 font-medium">{{ $t('admin.completed') }}</p>
                <div class="flex items-end justify-between mt-2">
                    <h3 class="text-2xl font-bold text-green-500">{{ stats.completed_today }}</h3>
                    <div class="p-2 bg-green-50 rounded-lg">
                        <svg class="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                </div>
            </div>
            <div class="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                <p class="text-sm text-gray-500 font-medium">{{ $t('admin.stats.total_sales') }}</p>
                <div class="flex items-end justify-between mt-2">
                    <h3 class="text-2xl font-bold text-gray-800">${{ stats.total_sales_today }}</h3>
                    <div class="p-2 bg-gray-50 rounded-lg">
                        <svg class="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                </div>
            </div>
        </div>

        <!-- Orders List -->
        <div class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div class="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50">
                <h3 class="font-bold text-gray-700">{{ $t('admin.orders') }}</h3>
                <span v-if="loading" class="text-sm text-gray-500">{{ $t('loading') }}</span>
            </div>

            <div v-if="orders.length === 0" class="p-8 text-center text-gray-500">
                {{ $t('admin.no_orders') }}
            </div>

            <div v-else class="divide-y divide-gray-100">
                <div v-for="order in orders" :key="order.id" class="p-4 hover:bg-gray-50 transition-colors">
                    <div class="flex flex-col md:flex-row justify-between gap-4">
                        <!-- Order Info -->
                        <div class="flex-1">
                            <div class="flex items-center gap-3 mb-2">
                                <span class="font-mono font-bold text-lg text-gray-800">#{{ order.id }}</span>
                                <span :class="getStatusBadge(order.status)"
                                    class="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wide">
                                    {{ $t(`admin.${order.status}`) || order.status }}
                                </span>
                                <span :class="getTypeBadge(order.type)"
                                    class="px-2 py-0.5 rounded-md text-xs font-medium border">
                                    {{ order.type }}
                                </span>
                            </div>

                            <div class="text-sm text-gray-600 space-y-1">
                                <div v-if="order.table">
                                    📍 {{ $t('admin.table') }}: <span class="font-bold font-mono">{{ order.table.number
                                        }}</span>
                                </div>
                                <div v-if="order.type !== 'table'">
                                    👤 {{ order.customer_phone }} <span v-if="order.customer_address"
                                        class="text-gray-400">| {{ order.customer_address }}</span>
                                </div>
                                <div class="text-xs text-gray-400">
                                    🕐 {{ new Date(order.created_at).toLocaleTimeString() }}
                                </div>
                            </div>
                        </div>

                        <!-- Items -->
                        <div class="flex-1 border-l border-gray-100 pl-4 md:pl-8">
                            <ul class="space-y-1 text-sm">
                                <li v-for="(item, idx) in order.items" :key="idx" class="flex justify-between">
                                    <span><span class="font-bold text-gray-700">{{ item.quantity }}x</span> {{ item.name
                                    }}</span>
                                    <span class="text-gray-500">${{ item.price }}</span>
                                </li>
                            </ul>
                            <div
                                class="mt-3 pt-2 border-t border-gray-100 flex justify-between font-bold text-gray-800">
                                <span>{{ $t('total') }}</span>
                                <span>${{ order.total }}</span>
                            </div>
                        </div>

                        <!-- Actions -->
                        <div class="flex flex-col justify-center gap-2 min-w-[120px]">
                            <button v-if="order.status === 'pending'" @click="updateOrderStatus(order.id, 'preparing')"
                                class="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium text-sm transition-colors shadow-sm shadow-blue-200">
                                {{ $t('admin.accept') }}
                            </button>
                            <button v-if="order.status === 'pending'" @click="updateOrderStatus(order.id, 'cancelled')"
                                class="w-full py-2 bg-white border border-red-200 text-red-500 rounded-lg hover:bg-red-50 font-medium text-sm transition-colors">
                                {{ $t('admin.reject') }}
                            </button>
                            <button v-if="order.status === 'preparing'" @click="updateOrderStatus(order.id, 'ready')"
                                class="w-full py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 font-medium text-sm transition-colors shadow-sm shadow-orange-200">
                                {{ $t('admin.mark_ready') }}
                            </button>
                            <button v-if="order.status === 'ready'" @click="updateOrderStatus(order.id, 'delivered')"
                                class="w-full py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium text-sm transition-colors shadow-sm shadow-green-200">
                                {{ $t('admin.complete') }}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useOrderStore } from '@/stores/useOrderStore'
import { useI18n } from '#imports'

definePageMeta({
    layout: 'admin',
    middleware: 'auth'
})

const store = useOrderStore()
const { orders, stats, loading } = storeToRefs(store)
const { t } = useI18n()

useHead({ title: `${t('admin.orders')} — DZQR` })

let interval: any

onMounted(() => {
    store.fetchOrders()
    interval = setInterval(() => {
        store.fetchOrders() // Simple polling every 10s
    }, 10000)
})

onUnmounted(() => {
    if (interval) clearInterval(interval)
})

function refresh() {
    store.fetchOrders()
}

async function updateOrderStatus(id: number, status: string) {
    await store.updateStatus(id, status)
}

function getStatusBadge(status: string) {
    switch (status) {
        case 'pending': return 'bg-yellow-100 text-yellow-700 border border-yellow-200'
        case 'preparing': return 'bg-blue-100 text-blue-700 border border-blue-200'
        case 'ready': return 'bg-orange-100 text-orange-700 border border-orange-200'
        case 'delivered': return 'bg-green-100 text-green-700 border border-green-200'
        case 'cancelled': return 'bg-red-100 text-red-700 border border-red-200'
        default: return 'bg-gray-100 text-gray-700'
    }
}

function getTypeBadge(type: string) {
    switch (type) {
        case 'table': return 'bg-purple-50 text-purple-700 border-purple-200'
        case 'delivery': return 'bg-sky-50 text-sky-700 border-sky-200'
        case 'pickup': return 'bg-indigo-50 text-indigo-700 border-indigo-200'
        default: return 'bg-gray-50 text-gray-600'
    }
}
</script>
