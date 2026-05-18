import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useApi } from '#imports'

export interface OrderItem {
    name: string
    quantity: number
    price: number
    notes?: string
    options?: any[]
}

export interface Order {
    id: number
    table_id?: number
    type: 'table' | 'pickup' | 'delivery'
    status: 'pending' | 'preparing' | 'ready' | 'delivered' | 'cancelled'
    payment_status: 'paid' | 'unpaid'
    total: number
    items: OrderItem[]
    customer_phone?: string
    customer_address?: string
    created_at: string
    table?: { number: string }
}

export const useOrderStore = defineStore('orders', () => {
    const api = useApi()
    // const toast = useToast() // Assuming we have a toast composable, or use alert for now

    const orders = ref<Order[]>([])
    const stats = ref({
        pending: 0,
        active: 0,
        completed_today: 0,
        total_sales_today: 0
    })
    const loading = ref(false)

    interface FetchOptions {
        mode?: 'admin' | 'kds'
        start_date?: string
        end_date?: string
        status?: string
    }

    async function fetchOrders(options: FetchOptions = {}) {
        loading.value = true
        try {
            const params = new URLSearchParams()
            if (options.mode === 'kds') params.append('mode', 'kds')
            if (options.start_date) params.append('start_date', options.start_date)
            if (options.end_date) params.append('end_date', options.end_date)
            if (options.status) params.append('status', options.status)

            const url = `/orders?${params.toString()}`
            const res = await api.get<any>(url)
            orders.value = Array.isArray(res) ? res : (res.data || [])
            await fetchStats()
        } catch (e) {
            console.error('Failed to fetch orders', e)
        } finally {
            loading.value = false
        }
    }

    async function fetchStats() {
        try {
            const res = await api.get<any>('/orders/stats')
            stats.value = res
        } catch (e) {
            console.error('Failed to fetch stats', e)
        }
    }

    async function updateStatus(orderId: number, status: string, reason?: string) {
        try {
            await api.put(`/orders/${orderId}/status`, { status, rejection_reason: reason })
            // Optimistic update
            const order = orders.value.find(o => o.id === orderId)
            if (order) order.status = status as any

            // Refresh stats
            fetchStats()
            return true
        } catch (e) {
            console.error('Failed to update status', e)
            return false
        }
    }

    // Polling logic could go here or in the component

    return {
        orders,
        stats,
        loading,
        fetchOrders,
        fetchStats,
        updateStatus
    }
})
