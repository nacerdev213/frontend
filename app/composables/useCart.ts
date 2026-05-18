import { ref, computed } from 'vue'

interface CartItem {
    id: number
    name: string
    price: string | number
    quantity: number
    image_path?: string
    category_name?: string
    note?: string
}

const items = ref<CartItem[]>([])
const restaurantId = ref<number | null>(null)
const tableId = ref<number | null>(null)
const tableNumber = ref<string | null>(null)

export const useCart = () => {
    const total = computed(() => {
        return items.value.reduce((acc, item) => {
            return acc + (parseFloat(item.price as string) * item.quantity)
        }, 0)
    })

    function addToCart(item: any) {
        const existing = items.value.find(i => i.id === item.id)
        if (existing) {
            existing.quantity++
        } else {
            items.value.push({
                id: item.id,
                name: item.name,
                price: item.price,
                image_path: item.image_path,
                category_name: item.category_name,
                quantity: 1
            })
        }
    }

    function removeFromCart(id: number) {
        const index = items.value.findIndex(i => i.id === id)
        if (index > -1) {
            if (items.value[index].quantity > 1) {
                items.value[index].quantity--
            } else {
                items.value.splice(index, 1)
            }
        }
    }

    function clearCart() {
        items.value = []
    }

    return {
        items,
        restaurantId,
        tableId,
        tableNumber,
        total,
        addToCart,
        removeFromCart,
        clearCart
    }
}
