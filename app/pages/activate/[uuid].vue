<template>
    <div class="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
        <div class="sm:mx-auto sm:w-full sm:max-w-md">
            <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900">
                {{ $t('activate_qr_title') }}
            </h2>
            <p class="mt-2 text-center text-sm text-gray-600">
                {{ $t('activate_qr_subtitle') }}
            </p>
        </div>

        <div class="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
            <div class="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
                <!-- Option 1: Create New Restaurant -->
                <div class="mb-6">
                    <div class="flex items-center justify-between mb-4">
                        <h3 class="text-lg font-medium text-gray-900">{{ $t('create_restaurant_title') }}</h3>
                    </div>
                    <div class="space-y-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-700">{{ $t('restaurant_name') }}</label>
                            <input v-model="form.name" type="text"
                                class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
                                :placeholder="$t('restaurant_placeholder_new')">
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700">{{ $t('description') }}</label>
                            <textarea v-model="form.description" rows="3"
                                class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
                                :placeholder="$t('restaurant_desc_placeholder')"></textarea>
                        </div>
                        <button @click="createRestaurant" :disabled="loading"
                            class="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:opacity-50">
                            {{ loading ? $t('creating_btn') : $t('create_activate_btn') }}
                        </button>
                    </div>
                </div>

                <div class="relative my-6">
                    <div class="absolute inset-0 flex items-center">
                        <div class="w-full border-t border-gray-300"></div>
                    </div>
                    <div class="relative flex justify-center text-sm">
                        <span class="px-2 bg-white text-gray-500">{{ $t('link_existing_title') }}</span>
                    </div>
                </div>

                <!-- Option 2: Link to Existing -->
                <div>
                    <div v-if="restaurants.length === 0" class="text-center text-sm text-gray-500">
                        {{ $t('no_restaurants_to_link') }}
                    </div>
                    <div v-else class="space-y-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-700">{{ $t('select_restaurant_label')
                            }}</label>
                            <select v-model="selectedRestaurantId"
                                class="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm rounded-md">
                                <option :value="null" disabled>{{ $t('select_restaurant_placeholder') }}</option>
                                <option v-for="r in restaurants" :key="r.id" :value="r.id">{{ r.name }}</option>
                            </select>
                        </div>
                        <button @click="linkToExisting" :disabled="loading || !selectedRestaurantId"
                            class="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gray-600 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 disabled:opacity-50">
                            {{ loading ? $t('linking_btn') : $t('link_qr_btn') }}
                        </button>
                    </div>
                </div>

                <div v-if="error"
                    class="mt-4 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md text-sm">
                    {{ error }}
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

definePageMeta({
    layout: 'admin',
    middleware: ['auth']
})

const route = useRoute()
const router = useRouter()
const api = useApi()
const { t } = useI18n()

const cardUuid = route.params.uuid as string
const loading = ref(false)
const error = ref('')

const restaurants = ref<any[]>([])
const selectedRestaurantId = ref<number | null>(null)

const form = ref({
    name: '',
    description: ''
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
            // Redirect to view (which will then redirect to the restaurant)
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
    if (!form.value.name) return
    loading.value = true
    error.value = ''

    try {
        await api.post('/restaurant/create', {
            qr_code_uuid: cardUuid,
            name: form.value.name,
            description: form.value.description
        })
        // Redirect to dashboard (maybe force refresh or select logic?)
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
