<template>
    <div class="max-w-4xl mx-auto">
        <div class="flex items-center justify-between mb-8">
            <div>
                <h1 class="text-2xl font-bold text-gray-800">{{ $t('admin.tables') }}</h1>
                <p class="text-gray-500">{{ $t('admin.manage_tables_subtitle') }}</p>
            </div>
            <form @submit.prevent="addTable" class="flex gap-2">
                <input v-model="newTableNumber" type="text" :placeholder="$t('admin.table_number_placeholder')"
                    class="bg-white border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 focus:outline-none"
                    :disabled="loading" />
                <button type="submit" :disabled="loading || !newTableNumber"
                    class="bg-orange-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-orange-700 transition-colors shadow-lg shadow-orange-200 disabled:opacity-50">
                    {{ loading ? $t('admin.adding') : $t('admin.add_table') }}
                </button>
            </form>
        </div>

        <div v-if="error" class="mb-4 bg-red-50 text-red-500 px-4 py-3 rounded-lg border border-red-100">
            {{ error }}
        </div>

        <div class="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
            <div v-if="tables.length === 0" class="p-24 text-center">
                <div class="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg class="w-10 h-10 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                </div>
                <h3 class="text-xl font-black text-slate-900 mb-2">{{ $t('admin.no_tables') }}</h3>
                <p class="text-slate-400 font-medium max-w-sm mx-auto">{{ $t('admin.no_tables_subtitle') }}</p>
            </div>

            <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 p-10">
                <div v-for="table in tables" :key="table.id"
                    class="relative group bg-slate-50 rounded-[2rem] p-8 border border-slate-100 hover:border-[#05b0ac]/30 hover:bg-white hover:shadow-xl hover:shadow-[#05b0ac]/5 transition-all duration-500">
                    <button @click="deleteTable(table.id)"
                        class="absolute top-4 right-4 p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5"
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                    </button>

                    <div class="text-center">
                        <div
                            class="w-20 h-20 bg-white rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-sm border border-slate-100 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                            <span class="font-black text-3xl text-slate-900">{{ table.number }}</span>
                        </div>
                        <h3 class="font-black text-slate-900 tracking-tight text-lg">{{ $t('admin.table') }} {{ table.number }}</h3>
                        
                        <div class="mt-4 p-4 bg-white/50 rounded-2xl border border-slate-100">
                            <p class="text-[10px] font-black text-[#05b0ac] uppercase tracking-widest mb-1">Suffix Pattern</p>
                            <code class="text-xs font-mono text-slate-500">{{ restaurant?.slug }}_{{ table.number }}</code>
                        </div>
                        
                        <p class="mt-4 text-[10px] font-bold text-slate-400 leading-relaxed">
                            Points to the pre-printed table QR card.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useApi, useI18n, useSwal } from '#imports'

definePageMeta({
    layout: 'admin',
    middleware: 'auth'
})

const api = useApi()
const { t } = useI18n(); const { confirm, error: swalError } = useSwal()

useHead({ title: `${t('admin.tables')} — DZQR` })
const tables = ref<any[]>([])
const newTableNumber = ref('')
const loading = ref(false)
const error = ref('')

onMounted(() => {
    fetchTables()
})

async function fetchTables() {
    try {
        const res = await api.get<any[]>('/tables')
        tables.value = res.sort((a, b) => a.number.localeCompare(b.number, undefined, { numeric: true }))
    } catch (e) {
        console.error('Failed to fetch tables', e)
    }
}

async function addTable() {
    if (!newTableNumber.value) return
    loading.value = true
    error.value = ''

    try {
        await api.post('/tables', { number: newTableNumber.value })
        newTableNumber.value = ''
        await fetchTables()
    } catch (e: any) {
        error.value = e?.data?.message || t('admin.failed_add_table')
    } finally {
        loading.value = false
    }
}

async function deleteTable(id: number) {
    const res = await confirm({ title: t('admin.delete_table_confirm'), danger: true }); if (!res.isConfirmed) return

    try {
        await api.delete(`/tables/${id}`)
        tables.value = tables.value.filter(t => t.id !== id)
    } catch (e) {
        swalError(t('admin.failed_delete_table'))
    }
}
</script>
