<template>
  <div class="animate-in fade-in slide-in-from-bottom-4 duration-700 space-y-10 pb-20">
    
    <!-- Menu Management Header -->
    <div class="bg-white rounded-[3rem] border border-slate-100 p-8 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
      <div class="flex items-center gap-6">
        <div class="w-14 h-14 bg-[#05b0ac]/10 text-[#05b0ac] rounded-2xl flex items-center justify-center text-2xl shadow-inner">🍱</div>
        <div>
          <h3 class="text-xl font-black text-slate-900 tracking-tight">{{ $t('admin.menu_management') }}</h3>
          <p class="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">{{ menus.length }} {{ $t('admin.menus_available') }}</p>
        </div>
      </div>
      
      <div class="flex items-center gap-2 bg-slate-50 p-1.5 rounded-2xl border border-slate-100">
        <button v-for="menu in menus" :key="menu.id" @click="selectMenu(menu.id)"
          :class="['px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 flex items-center gap-2', 
          selectedMenuId === menu.id ? 'bg-white shadow-xl text-[#05b0ac]' : 'text-slate-400 hover:text-slate-600']">
          {{ t_attr(menu.name) }}
          <span v-if="menu.is_active" class="w-1.5 h-1.5 rounded-full bg-[#05b0ac]"></span>
        </button>
        <button @click="showAddMenu = true" class="w-10 h-10 flex items-center justify-center bg-white text-slate-400 hover:text-[#05b0ac] hover:shadow-lg rounded-xl transition-all">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4" /></svg>
        </button>
      </div>
    </div>

    <!-- Active Menu Content -->
    <div v-if="selectedMenu" class="space-y-10">
      
      <!-- If Digital Menu -->
      <div v-if="selectedMenu.type === 'digital'" class="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        <!-- Sidebar: Categories -->
        <div class="lg:col-span-4 space-y-6">
          <div class="bg-white rounded-[3rem] border border-slate-100 p-8 shadow-sm">
            <div class="flex items-center justify-between mb-8">
              <h4 class="text-sm font-black text-slate-900 uppercase tracking-widest">{{ $t('admin.categories') }}</h4>
              <button @click="showAddCategory = true" class="text-[10px] font-black uppercase tracking-widest text-[#05b0ac] hover:underline">+ {{ $t('admin.add') }}</button>
            </div>
            
            <div class="space-y-2">
              <button v-for="(cat, idx) in categories" :key="cat.id" 
                @click="activeCategoryIdx = idx"
                :class="['w-full flex items-center justify-between p-4 rounded-2xl transition-all duration-300 text-left', 
                activeCategoryIdx === idx ? 'bg-[#05b0ac] text-white shadow-lg shadow-[#05b0ac]/20' : 'bg-slate-50 text-slate-500 hover:bg-slate-100']">
                <span class="text-sm font-black">{{ t_attr(cat.name) }}</span>
                <span class="text-[10px] font-black opacity-50">{{ cat.items?.length || 0 }}</span>
              </button>
              <div v-if="categories.length === 0" class="text-center py-10 opacity-30 italic text-sm">{{ $t('admin.no_categories_yet') }}</div>
            </div>
          </div>
        </div>

        <!-- Main Area: Items -->
        <div class="lg:col-span-8 space-y-6">
          <div v-if="activeCategory" class="bg-white rounded-[3.5rem] border border-slate-100 p-10 shadow-sm relative overflow-hidden min-h-[500px]">
            <div class="flex items-center justify-between mb-10">
              <div class="flex items-center gap-4">
                <span class="text-4xl">📁</span>
                <div>
                  <h4 class="text-2xl font-black text-slate-900 tracking-tight">{{ t_attr(activeCategory.name) }}</h4>
                  <p class="text-xs font-bold text-slate-400 uppercase tracking-widest">{{ activeCategory.items?.length || 0 }} {{ $t('admin.items') }}</p>
                </div>
              </div>
              <button @click="showAddItem = true" class="px-8 py-3.5 bg-slate-900 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-slate-800 transition-all shadow-xl shadow-slate-200">+ {{ $t('admin.add_item_btn') }}</button>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div v-for="(item, idx) in activeCategory.items" :key="item.id" 
                class="group flex items-center gap-5 p-5 rounded-[2.5rem] bg-slate-50 hover:bg-white hover:shadow-2xl hover:shadow-slate-200/50 border border-transparent hover:border-slate-100 transition-all duration-500">
                <div class="w-20 h-20 rounded-[1.8rem] bg-white border border-slate-100 overflow-hidden shadow-inner shrink-0 relative">
                  <img v-if="item.image_path" :src="item.image_path" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <span v-else class="w-full h-full flex items-center justify-center text-2xl opacity-20">🍽️</span>
                  <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                    <button @click="triggerItemImageUpload(item.id)" class="w-8 h-8 bg-white text-slate-900 rounded-lg shadow-xl hover:scale-110 active:scale-95 transition-transform">
                      <svg class="w-4 h-4 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    </button>
                  </div>
                </div>
                <div class="flex-1 min-w-0">
                  <div class="flex items-center justify-between mb-1">
                    <h5 class="text-sm font-black text-slate-900 truncate">{{ t_attr(item.name) }}</h5>
                    <span class="text-sm font-black text-[#05b0ac]">${{ item.price }}</span>
                  </div>
                  <p class="text-[10px] text-slate-400 font-bold line-clamp-1 mb-3">{{ t_attr(item.description) }}</p>
                  <div class="flex items-center gap-2">
                    <button class="text-[9px] font-black uppercase tracking-widest text-[#05b0ac] hover:underline">{{ $t('admin.edit') }}</button>
                    <span class="text-slate-200">|</span>
                    <button @click="handleDeleteItem(item.id, idx)" class="text-[9px] font-black uppercase tracking-widest text-red-400 hover:text-red-500">{{ $t('admin.delete') }}</button>
                  </div>
                </div>
              </div>
            </div>

            <div v-if="!activeCategory.items?.length" class="flex flex-col items-center justify-center py-20 opacity-20">
               <span class="text-6xl mb-4">🥣</span>
               <p class="font-black uppercase tracking-[0.2em] text-xs">{{ $t('admin.hungry_for_items') }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- If Image Menu -->
      <div v-else class="bg-white rounded-[4rem] border border-slate-100 p-12 shadow-sm">
         <div class="flex flex-col items-center justify-center py-20">
            <span class="text-5xl mb-6">📸</span>
            <h4 class="text-2xl font-black text-slate-900 mb-2">{{ $t('admin.image_menu_gallery') }}</h4>
            <p class="text-slate-400 mb-10 max-w-md text-center">{{ $t('admin.image_menu_desc') }}</p>
            <div class="flex flex-wrap items-center justify-center gap-6">
               <div v-for="img in selectedMenu.images" :key="img.id" class="w-40 aspect-[3/4] rounded-3xl bg-slate-100 border-2 border-slate-50 overflow-hidden relative group shadow-sm">
                  <img :src="img.image_path" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <button @click="removeImage(img.id)" class="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur rounded-xl text-red-500 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-xl">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
               </div>
               <button @click="triggerGalleryUpload" class="w-40 aspect-[3/4] rounded-3xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center gap-3 text-slate-400 hover:border-[#05b0ac] hover:text-[#05b0ac] hover:bg-[#05b0ac]/5 transition-all">
                  <span class="text-3xl">+</span>
                  <span class="text-[10px] font-black uppercase tracking-widest">{{ $t('admin.add_page') }}</span>
               </button>
            </div>
         </div>
      </div>

    </div>

    <!-- Modals (Add Category, Add Item, etc) -->
    <!-- I'll add minimized versions for now to keep code readable -->
    <input ref="itemImageFile" type="file" hidden accept="image/*" @change="onItemImageSelected" />
    <input ref="galleryFile" type="file" hidden accept="image/*" multiple @change="onGallerySelected" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useApi, useTranslate, useI18n, useSwal } from '#imports'

const props = defineProps<{
  restaurantId: string|number
}>()

const { t } = useI18n()
const { t_attr } = useTranslate()
const api = useApi()
const { confirm } = useSwal()

const menus = ref<any[]>([])
const selectedMenuId = ref<number|null>(null)
const categories = ref<any[]>([])
const activeCategoryIdx = ref(0)
const uploadingItemId = ref<number|null>(null)

const selectedMenu = computed(() => menus.value.find(m => m.id === selectedMenuId.value))
const activeCategory = computed(() => categories.value[activeCategoryIdx.value])

async function loadMenus() {
  try {
    const res = await api.get('/menus', { headers: { 'X-Restaurant-ID': String(props.restaurantId) } }) as any[]
    menus.value = res
    if (res.length > 0) {
      const active = res.find(m => m.is_active)
      selectedMenuId.value = active ? active.id : res[0].id
    }
  } catch (e) { console.error(e) }
}

async function loadCategories(menuId: number) {
  try {
    categories.value = await api.get(`/menu/categories?menu_id=${menuId}`, { headers: { 'X-Restaurant-ID': String(props.restaurantId) } }) as any[]
  } catch (e) { console.error(e) }
}

function selectMenu(id: number) {
  selectedMenuId.value = id
}

watch(selectedMenuId, (newId) => {
  if (newId) loadCategories(newId)
})

const itemImageFile = ref<HTMLInputElement>()
function triggerItemImageUpload(itemId: number) {
  uploadingItemId.value = itemId
  itemImageFile.value?.click()
}

async function onItemImageSelected(e: any) {
  const file = e.target.files[0]
  if (!file || !uploadingItemId.value) return
  
  const formData = new FormData()
  formData.append('image', file)
  
  try {
    const res = await api.post(`/menu/items/${uploadingItemId.value}/image`, formData, { 
      headers: { 'X-Restaurant-ID': String(props.restaurantId) } 
    }) as any
    // Update local state
    if (activeCategory.value) {
      const item = activeCategory.value.items.find((i:any) => i.id === uploadingItemId.value)
      if (item) item.image_path = res.image
    }
  } catch (e) { console.error(e) }
}

async function handleDeleteItem(id: number, idx: number) {
  const res = await confirm({ title: t('admin.delete_item_confirm'), danger: true })
  if (!res.isConfirmed) return
  try {
    await api.delete(`/menu/items/${id}`, { headers: { 'X-Restaurant-ID': String(props.restaurantId) } })
    activeCategory.value.items.splice(idx, 1)
  } catch (e) { console.error(e) }
}

onMounted(loadMenus)
</script>
