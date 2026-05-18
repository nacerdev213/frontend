<template>
  <div class="animate-in fade-in slide-in-from-bottom-4 duration-700 space-y-8">
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Left: Basic Info -->
      <div class="lg:col-span-2 space-y-6">
        <div class="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm space-y-6">
          <h3 class="text-base font-black text-slate-900 tracking-tight flex items-center gap-3">
            <span class="w-7 h-7 rounded-lg bg-blue-50 text-blue-500 flex items-center justify-center text-xs">📝</span>
            {{ $t('admin.basic_info') }}
          </h3>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <!-- Name Inputs -->
            <div class="space-y-4">
              <div class="space-y-1.5">
                <label class="text-[8px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1 opacity-80">{{ $t('admin.name_en') }}</label>
                <input v-model="form.name.en" class="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-2.5 text-xs font-bold outline-none focus:border-[#05b0ac] focus:bg-white transition-all duration-300 shadow-inner" placeholder="e.g. Mediterranean Flavors" />
              </div>
              <div class="space-y-1.5">
                <label class="text-[8px] font-black text-slate-400 uppercase tracking-[0.2em] mr-1 text-right block opacity-80">{{ $t('admin.name_ar') }}</label>
                <input v-model="form.name.ar" dir="rtl" class="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-2.5 text-sm font-bold outline-none focus:border-[#05b0ac] focus:bg-white transition-all duration-300 text-right shadow-inner" placeholder="مثلاً: نكهات البحر الأبيض المتوسط" />
              </div>
              <div class="space-y-1.5">
                <label class="text-[8px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1 opacity-80">{{ $t('admin.name_fr') }}</label>
                <input v-model="form.name.fr" class="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-2.5 text-xs font-bold outline-none focus:border-[#05b0ac] focus:bg-white transition-all duration-300 shadow-inner" placeholder="Ex: Saveurs Méditerranéennes" />
              </div>
            </div>
            <!-- Description Inputs -->
            <div class="space-y-4">
              <div class="space-y-1.5">
                <label class="text-[8px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1 opacity-80">{{ $t('admin.desc_en') }}</label>
                <textarea v-model="form.description.en" rows="3" class="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-2.5 text-[11px] font-bold outline-none focus:border-[#05b0ac] focus:bg-white transition-all duration-300 resize-none shadow-inner" placeholder="Briefly describe your style..."></textarea>
              </div>
              <div class="space-y-1.5">
                <label class="text-[8px] font-black text-slate-400 uppercase tracking-[0.2em] mr-1 text-right block opacity-80">{{ $t('admin.desc_ar') }}</label>
                <textarea v-model="form.description.ar" dir="rtl" rows="3" class="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-2.5 text-[11px] font-bold outline-none focus:border-[#05b0ac] focus:bg-white transition-all duration-300 text-right resize-none shadow-inner" placeholder="وصف قصير لمطعمك..."></textarea>
              </div>
              <div class="space-y-1.5">
                <label class="text-[8px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1 opacity-80">{{ $t('admin.desc_fr') }}</label>
                <textarea v-model="form.description.fr" rows="3" class="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-2.5 text-[11px] font-bold outline-none focus:border-[#05b0ac] focus:bg-white transition-all duration-300 resize-none shadow-inner" placeholder="Description courte de votre restaurant..."></textarea>
              </div>
            </div>
          </div>

          <!-- Tagline Inputs -->
          <div class="pt-6 border-t border-slate-50">
            <h4 class="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-4 flex items-center gap-2">
               <span class="w-1.5 h-1.5 rounded-full bg-[#05b0ac]"></span>
               {{ $t('admin.tagline_title') }}
            </h4>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div class="space-y-1.5">
                <label class="text-[8px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1 opacity-80">{{ $t('admin.tagline_en') }}</label>
                <input v-model="form.tagline.en" class="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-2.5 text-[10px] font-bold outline-none focus:border-[#05b0ac] focus:bg-white transition-all duration-300 shadow-inner" placeholder="Catchy English tagline..." />
              </div>
              <div class="space-y-1.5">
                <label class="text-[8px] font-black text-slate-400 uppercase tracking-[0.2em] mr-1 text-right block opacity-80">{{ $t('admin.tagline_ar') }}</label>
                <input v-model="form.tagline.ar" dir="rtl" class="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-2.5 text-[10px] font-bold outline-none focus:border-[#05b0ac] focus:bg-white transition-all duration-300 text-right shadow-inner" placeholder="عبارة تسويقية بالعربية..." />
              </div>
              <div class="space-y-1.5">
                <label class="text-[8px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1 opacity-80">{{ $t('admin.tagline_fr') }}</label>
                <input v-model="form.tagline.fr" class="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-2.5 text-[10px] font-bold outline-none focus:border-[#05b0ac] focus:bg-white transition-all duration-300 shadow-inner" placeholder="Phrase d'accroche en français..." />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Right: Media (Logo & Cover) -->
      <div class="space-y-6">
        <!-- Logo Section -->
        <div class="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm text-center group">
          <h3 class="text-[8px] font-black text-slate-400 uppercase tracking-[0.3em] mb-4 opacity-80">{{ $t('admin.logo_avatar') }}</h3>
          <div class="relative w-20 h-20 mx-auto mb-4">
            <div class="w-full h-full rounded-xl bg-slate-50 border-2 border-dashed border-slate-200 overflow-hidden flex items-center justify-center group-hover:border-[#05b0ac] transition-all duration-500 shadow-inner">
              <img v-if="form.logo" :src="form.logo" class="w-full h-full object-cover" />
              <div v-else class="flex flex-col items-center opacity-20">
                <span class="text-2xl mb-1">🏪</span>
                <span class="text-[6px] font-black uppercase tracking-widest">No Logo</span>
              </div>
            </div>
            <button @click="$refs.logoInput.click()" class="absolute -right-1 -bottom-1 w-7 h-7 bg-[#05b0ac] text-white rounded-lg shadow-lg flex items-center justify-center hover:scale-110 transition-transform active:scale-95">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4" /></svg>
            </button>
            <button v-if="form.logo" @click="adjustExistingImage('logo', form.logo)" class="absolute -left-1 -bottom-1 w-7 h-7 bg-[#05b0ac] text-white rounded-lg shadow-lg flex items-center justify-center hover:scale-110 transition-transform active:scale-95" :title="$t('admin.adjust_position') || 'تعديل موضع الصورة'">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5v-4m0 4h-4m4 0l-5-5" />
              </svg>
            </button>
            <input ref="logoInput" type="file" hidden accept="image/*" @change="e => onImageSelect('logo', e)" />
          </div>
          <p class="text-[8px] font-bold text-slate-400 uppercase tracking-widest opacity-70">{{ $t('admin.upload_note') }}</p>
        </div>

        <!-- Cover Section -->
        <div class="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm text-center group">
          <h3 class="text-[8px] font-black text-slate-400 uppercase tracking-[0.3em] mb-4 opacity-80">{{ $t('admin.cover_image') }}</h3>
          <div class="relative w-full aspect-video rounded-xl bg-slate-50 border-2 border-dashed border-slate-200 overflow-hidden flex items-center justify-center group-hover:border-[#05b0ac] transition-all duration-500 mb-4 shadow-inner">
            <img v-if="form.cover_image" :src="form.cover_image" class="w-full h-full object-cover" />
            <div v-else class="flex flex-col items-center opacity-20">
              <span class="text-2xl mb-1">🖼️</span>
              <span class="text-[6px] font-black uppercase tracking-widest">No Cover</span>
            </div>
            <div class="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 backdrop-blur-sm">
              <button @click="$refs.coverInput.click()" class="px-4 py-2 bg-white text-slate-900 rounded-lg font-black text-[8px] uppercase tracking-widest shadow-xl hover:scale-105 active:scale-95 transition-transform">Change</button>
              <button v-if="form.cover_image" @click="adjustExistingImage('cover', form.cover_image)" class="px-4 py-2 bg-[#05b0ac] text-white rounded-lg font-black text-[8px] uppercase tracking-widest shadow-xl hover:scale-105 active:scale-95 transition-transform">{{ $t('admin.adjust_position') || 'Position' }}</button>
            </div>
          </div>
          <input ref="coverInput" type="file" hidden accept="image/*" @change="e => onImageSelect('cover', e)" />
          <p class="text-[8px] font-bold text-slate-400 uppercase tracking-widest opacity-70">{{ $t('admin.cover_note') }}</p>
        </div>
      </div>
    </div>

    <!-- Image Cropper Modal -->
    <ImageCropperModal 
      :show="showCropper" 
      :image-url="cropperImageUrl" 
      :type="cropperType" 
      @cancel="showCropper = false" 
      @confirm="handleCropConfirm" 
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useApi } from '#imports'
import ImageCropperModal from './ImageCropperModal.vue'

const props = defineProps<{
  form: any,
  restaurantId: string|number
}>()

const emit = defineEmits(['update:image'])
const api = useApi()

const showCropper = ref(false)
const cropperImageUrl = ref('')
const cropperType = ref<'logo' | 'cover'>('logo')

function adjustExistingImage(type: 'logo' | 'cover', imageUrl: string) {
  if (!imageUrl) return
  cropperImageUrl.value = imageUrl
  cropperType.value = type
  showCropper.value = true
}

function onImageSelect(type: 'logo' | 'cover', event: any) {
  const file = event.target.files[0]
  if (!file) return
  
  // Set up cropper preview
  cropperImageUrl.value = URL.createObjectURL(file)
  cropperType.value = type
  showCropper.value = true
  
  // Reset the input value so selecting the same file again triggers change event
  event.target.value = ''
}

async function handleCropConfirm(blob: Blob) {
  showCropper.value = false
  const type = cropperType.value
  
  // Convert blob to a File object
  const filename = type === 'logo' ? 'logo.webp' : 'cover.webp'
  const file = new File([blob], filename, { type: 'image/webp' })
  
  const formData = new FormData()
  formData.append(type, file)
  
  try {
    const endpoint = type === 'logo' ? '/restaurant/logo' : '/restaurant/cover'
    const res = await api.post(endpoint, formData, { 
      headers: { 'X-Restaurant-ID': String(props.restaurantId) } 
    }) as any
    emit('update:image', { type, url: type === 'logo' ? res.logo : res.cover_image })
    
    // Revoke the object URL to avoid memory leaks
    if (cropperImageUrl.value && cropperImageUrl.value.startsWith('blob:')) {
      URL.revokeObjectURL(cropperImageUrl.value)
    }
    cropperImageUrl.value = ''
  } catch (e) {
    console.error(`Failed to upload cropped ${type}`, e)
  }
}
</script>

