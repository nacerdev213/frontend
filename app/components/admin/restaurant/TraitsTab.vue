<template>
  <div class="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
    <!-- Header Section -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h3 class="text-xl font-black text-slate-900 tracking-tight">{{ $t('traits.title') }}</h3>
        <p class="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1 opacity-70">{{ $t('traits.subtitle') }}</p>
      </div>
      <button @click="openAddModal" class="px-6 py-3 bg-[#05b0ac] text-white rounded-xl font-black uppercase text-[10px] tracking-widest hover:bg-[#048a87] transition-all shadow-lg shadow-[#05b0ac]/20 active:scale-95 flex items-center gap-2">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4" /></svg>
        {{ $t('traits.add_custom') }}
      </button>
    </div>

    <!-- Trait Category Tabs -->
    <div class="flex p-1 bg-slate-100 rounded-2xl w-fit overflow-x-auto no-scrollbar whitespace-nowrap border border-slate-200/50">
       <button v-for="type in traitTypes" :key="type.id"
          @click="activeType = type.id"
          :class="['px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-3', 
          activeType === type.id ? 'bg-white text-slate-900 shadow-sm border border-slate-200/50' : 'text-slate-400 hover:text-slate-600']">
          <component :is="type.iconComponent" class="w-3 h-3" />
          {{ $t('traits.types.' + type.id) }}
       </button>
    </div>

    <!-- Active Category Content -->
    <div class="animate-in fade-in slide-in-from-top-2 duration-500">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <!-- Global Tags -->
        <div v-for="tag in filteredGlobalTags(activeType)" :key="tag.id" 
          class="group flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-all relative overflow-hidden">
          <div class="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shadow-inner" :style="{ backgroundColor: tag.color + '10', color: tag.color }">
            {{ tag.icon || '🏷️' }}
          </div>
          <div class="flex-1">
            <p class="text-sm font-black text-slate-900">{{ t_attr(tag.name) }}</p>
            <span class="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{{ $t('traits.global_badge') }}</span>
          </div>
          <div class="absolute top-2 right-2">
             <span class="w-1.5 h-1.5 rounded-full bg-slate-200"></span>
          </div>
        </div>

        <!-- Custom User Tags -->
        <div v-for="tag in filteredCustomTags(activeType)" :key="tag.id" 
          class="group flex items-center gap-4 p-4 rounded-2xl bg-white border border-[#05b0ac]/20 shadow-sm hover:shadow-lg transition-all relative overflow-hidden border-dashed">
          <div class="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shadow-inner" :style="{ backgroundColor: (tag.color || '#05b0ac') + '10', color: tag.color || '#05b0ac' }">
            {{ tag.icon || '✨' }}
          </div>
          <div class="flex-1">
            <p class="text-sm font-black text-slate-900">{{ t_attr(tag.name) }}</p>
            <div class="flex items-center gap-2">
               <span class="text-[9px] font-bold text-[#05b0ac] uppercase tracking-widest">{{ $t('traits.your_custom') }}</span>
            </div>
          </div>
          <div class="flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button @click="editTag(tag)" class="p-1.5 text-slate-400 hover:text-[#05b0ac] transition-colors">
               <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
            </button>
            <button @click="confirmDeleteTag(tag.id)" class="p-1.5 text-slate-400 hover:text-red-500 transition-colors">
               <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-if="!loading && globalTags.length === 0 && customTags.length === 0" class="py-20 flex flex-col items-center justify-center opacity-20">
       <svg class="w-20 h-20 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" /></svg>
       <p class="font-black uppercase tracking-[0.4em] text-[10px]">{{ $t('traits.no_tags') }}</p>
    </div>

    <!-- Add/Edit Modal -->
    <div v-if="showModal" class="fixed inset-0 z-[100] flex items-center justify-center p-6">
       <div class="absolute inset-0 bg-slate-900/60 backdrop-blur-xl animate-in fade-in" @click="showModal = false"></div>
       <div class="bg-white w-full max-w-lg rounded-3xl shadow-2xl relative z-10 overflow-hidden animate-in zoom-in-95">
          <div class="p-6 border-b border-slate-50 flex items-center justify-between">
             <h4 class="text-lg font-black text-slate-900 tracking-tight">{{ editMode ? $t('traits.edit_trait') : $t('traits.new_trait') }}</h4>
             <button @click="showModal = false" class="text-slate-400 hover:text-slate-900">✕</button>
          </div>

          <div class="p-8 space-y-6">
             <!-- Type Selection -->
             <div>
                <label class="block text-[10px] font-black uppercase tracking-widest text-[#05b0ac] mb-3 ml-1">{{ $t('traits.trait_type') }}</label>
                <div class="grid grid-cols-3 gap-2">
                   <button v-for="t in traitTypes" :key="t.id" 
                      @click="form.type = t.id"
                      :class="['h-11 rounded-xl border-2 transition-all font-black uppercase text-[8px] tracking-widest flex items-center justify-center gap-2', 
                      form.type === t.id ? 'border-[#05b0ac] bg-[#05b0ac]/5 text-[#05b0ac]' : 'border-slate-50 text-slate-400']">
                      <component :is="t.iconComponent" class="w-3 h-3" />
                      {{ $t('traits.types.' + t.id) }}
                   </button>
                </div>
             </div>

             <!-- Visual info -->
             <div class="grid grid-cols-2 gap-6">
                <div>
                   <label class="block text-[10px] font-black uppercase tracking-widest text-[#05b0ac] mb-2 ml-1">{{ $t('traits.icon_emoji') }}</label>
                   <input v-model="form.icon" class="form-input text-xl py-2 text-center" placeholder="e.g. 🌿" />
                </div>
                <div>
                   <label class="block text-[10px] font-black uppercase tracking-widest text-[#05b0ac] mb-2 ml-1">{{ $t('traits.badge_color') }}</label>
                   <div class="flex items-center gap-3">
                      <input type="color" v-model="form.color" class="w-12 h-12 rounded-xl overflow-hidden border-0 p-0 cursor-pointer shadow-sm" />
                      <input v-model="form.color" class="flex-1 form-input font-mono text-xs uppercase" />
                   </div>
                </div>
             </div>

             <!-- Names -->
             <div class="space-y-4">
                <div>
                   <label class="block text-[10px] font-black uppercase tracking-widest text-[#05b0ac] mb-2 ml-1">{{ $t('traits.arabic_name') }}</label>
                   <input v-model="form.name.ar" class="form-input text-lg font-black" dir="rtl" />
                </div>
                <div>
                   <label class="block text-[10px] font-black uppercase tracking-widest text-[#05b0ac] mb-2 ml-1">{{ $t('traits.english_name') }}</label>
                   <input v-model="form.name.en" class="form-input font-bold" />
                </div>
                <div>
                   <label class="block text-[10px] font-black uppercase tracking-widest text-[#05b0ac] mb-2 ml-1">{{ $t('traits.french_name') }}</label>
                   <input v-model="form.name.fr" class="form-input font-bold" />
                </div>
             </div>
          </div>

          <div class="px-8 pb-8 flex gap-3">
             <button @click="saveTag" :disabled="saving" class="flex-1 h-14 bg-slate-900 text-white rounded-xl font-black uppercase text-[9px] tracking-widest shadow-xl hover:bg-slate-800 transition-all flex items-center justify-center gap-3">
                <span v-if="saving" class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                {{ saving ? $t('common.saving') : (editMode ? $t('traits.save_changes') : $t('traits.create_trait')) }}
             </button>
          </div>
       </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, markRaw } from 'vue'
import { useApi, useTranslate, useI18n, useSwal } from '#imports'

const { t } = useI18n()
const { t_attr } = useTranslate()
const api = useApi()
const { toast, confirm } = useSwal()

const loading = ref(true)
const saving = ref(false)
const globalTags = ref<any[]>([])
const customTags = ref<any[]>([])
const showModal = ref(false)
const editMode = ref(false)
const selectedTagId = ref<number|null>(null)
const activeType = ref('dietary')

const form = ref({
  type: 'allergy',
  name: { ar: '', en: '', fr: '' },
  icon: '',
  color: '#05b0ac'
})

const traitTypes = [
  { 
    id: 'allergy', 
    iconComponent: markRaw({
      template: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>'
    })
  },
  { 
    id: 'dietary', 
    iconComponent: markRaw({
      template: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>'
    })
  },
  { 
    id: 'preference', 
    iconComponent: markRaw({
      template: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>'
    })
  }
]

async function loadTags() {
  loading.value = true
  try {
    const res = await api.get('/dietary-tags') as any
    globalTags.value = res.global
    customTags.value = res.custom
  } catch (e) {
    console.error('Failed to load tags', e)
  } finally {
    loading.value = false
  }
}

function filteredGlobalTags(type: string) {
  return globalTags.value.filter(t => t.type === type)
}

function filteredCustomTags(type: string) {
  return customTags.value.filter(t => t.type === type)
}

function openAddModal() {
  editMode.value = false
  selectedTagId.value = null
  form.value = {
    type: 'allergy',
    name: { ar: '', en: '', fr: '' },
    icon: '',
    color: '#05b0ac'
  }
  showModal.value = true
}

function editTag(tag: any) {
  editMode.value = true
  selectedTagId.value = tag.id
  form.value = {
    type: tag.type,
    name: { 
        ar: tag.name?.ar || '', 
        en: tag.name?.en || '', 
        fr: tag.name?.fr || '' 
    },
    icon: tag.icon || '',
    color: tag.color || '#05b0ac'
  }
  showModal.value = true
}

async function saveTag() {
  if (!form.value.name.ar) {
    toast({ title: t('traits.error_ar_name'), icon: 'error' })
    return
  }

  saving.value = true
  try {
    if (editMode.value && selectedTagId.value) {
      await api.put(`/dietary-tags/${selectedTagId.value}`, form.value)
      toast({ title: t('traits.saved'), icon: 'success' })
    } else {
      await api.post('/dietary-tags', form.value)
      toast({ title: t('traits.created'), icon: 'success' })
    }
    showModal.value = false
    loadTags()
  } catch (e) {
    console.error('Failed to save tag', e)
  } finally {
    saving.value = false
  }
}

async function confirmDeleteTag(id: number) {
  const { isConfirmed } = await confirm({
    title: t('common.confirm_title'),
    text: t('traits.delete_confirm_text'),
    icon: 'warning'
  })

  if (isConfirmed) {
    try {
      await api.delete(`/dietary-tags/${id}`)
      toast({ title: t('traits.deleted'), icon: 'success' })
      loadTags()
    } catch (e) {
      console.error('Failed to delete tag', e)
    }
  }
}

onMounted(loadTags)
</script>
