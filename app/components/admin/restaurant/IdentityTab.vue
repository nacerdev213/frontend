<template>
  <div class="animate-in fade-in slide-in-from-bottom-4 duration-700 space-y-8">
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Left: Basic Info -->
      <div class="lg:col-span-2 space-y-6">
        <div class="bg-white rounded-[3rem] border border-slate-100 p-10 shadow-sm space-y-8">
          <h3 class="text-xl font-black text-slate-900 tracking-tight flex items-center gap-3">
            <span class="w-8 h-8 rounded-lg bg-blue-50 text-blue-500 flex items-center justify-center text-sm">📝</span>
            {{ $t('admin.basic_info') }}
          </h3>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <!-- Name Inputs -->
            <div class="space-y-6">
              <div class="space-y-2">
                <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{{ $t('admin.name_en') }}</label>
                <input v-model="form.name.en" class="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-sm font-bold outline-none focus:border-[#05b0ac] focus:bg-white transition-all duration-300" placeholder="e.g. Mediterranean Flavors" />
              </div>
              <div class="space-y-2">
                <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest mr-1 text-right block">{{ $t('admin.name_ar') }}</label>
                <input v-model="form.name.ar" dir="rtl" class="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-sm font-bold outline-none focus:border-[#05b0ac] focus:bg-white transition-all duration-300 text-right" placeholder="مثلاً: نكهات البحر الأبيض المتوسط" />
              </div>
              <div class="space-y-2">
                <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{{ $t('admin.name_fr') }}</label>
                <input v-model="form.name.fr" class="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-sm font-bold outline-none focus:border-[#05b0ac] focus:bg-white transition-all duration-300" placeholder="Ex: Saveurs Méditerranéennes" />
              </div>
            </div>
            <!-- Description Inputs -->
            <div class="space-y-6">
              <div class="space-y-2">
                <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{{ $t('admin.desc_en') }}</label>
                <textarea v-model="form.description.en" rows="3" class="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-sm font-bold outline-none focus:border-[#05b0ac] focus:bg-white transition-all duration-300 resize-none" placeholder="Briefly describe your style..."></textarea>
              </div>
              <div class="space-y-2">
                <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest mr-1 text-right block">{{ $t('admin.desc_ar') }}</label>
                <textarea v-model="form.description.ar" dir="rtl" rows="3" class="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-sm font-bold outline-none focus:border-[#05b0ac] focus:bg-white transition-all duration-300 text-right resize-none" placeholder="وصف قصير لمطعمك..."></textarea>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Right: Media (Logo & Cover) -->
      <div class="space-y-8">
        <!-- Logo Section -->
        <div class="bg-white rounded-[3rem] border border-slate-100 p-8 shadow-sm text-center group">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-6">{{ $t('admin.logo_avatar') }}</h3>
          <div class="relative w-32 h-32 mx-auto mb-6">
            <div class="w-full h-full rounded-[2.5rem] bg-slate-50 border-2 border-dashed border-slate-200 overflow-hidden flex items-center justify-center group-hover:border-[#05b0ac] transition-all duration-500">
              <img v-if="form.logo" :src="form.logo" class="w-full h-full object-cover" />
              <div v-else class="flex flex-col items-center opacity-20">
                <span class="text-4xl mb-1">🏪</span>
                <span class="text-[8px] font-black uppercase tracking-widest">No Logo</span>
              </div>
            </div>
            <button @click="$refs.logoInput.click()" class="absolute -right-2 -bottom-2 w-10 h-10 bg-[#05b0ac] text-white rounded-xl shadow-lg flex items-center justify-center hover:scale-110 transition-transform active:scale-95">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4" /></svg>
            </button>
            <input ref="logoInput" type="file" hidden accept="image/*" @change="e => onImageSelect('logo', e)" />
          </div>
          <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{{ $t('admin.upload_note') }}</p>
        </div>

        <!-- Cover Section -->
        <div class="bg-white rounded-[3rem] border border-slate-100 p-8 shadow-sm text-center group">
          <h3 class="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-6">{{ $t('admin.cover_image') }}</h3>
          <div class="relative w-full aspect-video rounded-3xl bg-slate-50 border-2 border-dashed border-slate-200 overflow-hidden flex items-center justify-center group-hover:border-[#05b0ac] transition-all duration-500 mb-6">
            <img v-if="form.cover_image" :src="form.cover_image" class="w-full h-full object-cover" />
            <div v-else class="flex flex-col items-center opacity-20">
              <span class="text-4xl mb-1">🖼️</span>
              <span class="text-[8px] font-black uppercase tracking-widest">No Cover</span>
            </div>
            <div class="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
              <button @click="$refs.coverInput.click()" class="px-6 py-2.5 bg-white text-slate-900 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-xl hover:scale-105 active:scale-95 transition-transform">Change Photo</button>
            </div>
          </div>
          <input ref="coverInput" type="file" hidden accept="image/*" @change="e => onImageSelect('cover', e)" />
          <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{{ $t('admin.cover_note') }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useApi } from '#imports'

const props = defineProps<{
  form: any,
  restaurantId: string|number
}>()

const emit = defineEmits(['update:image'])
const api = useApi()

async function onImageSelect(type: 'logo' | 'cover', event: any) {
  const file = event.target.files[0]
  if (!file) return
  
  const formData = new FormData()
  formData.append(type, file)
  
  try {
    const endpoint = type === 'logo' ? '/restaurant/logo' : '/restaurant/cover'
    const res = await api.post(endpoint, formData, { 
      headers: { 'X-Restaurant-ID': String(props.restaurantId) } 
    }) as any
    emit('update:image', { type, url: type === 'logo' ? res.logo : res.cover_image })
  } catch (e) {
    console.error(`Failed to upload ${type}`, e)
  }
}
</script>
