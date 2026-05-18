<template>
  <ClientOnly>
    <transition name="fade">
      <div v-if="show" class="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm" @click.self="$emit('cancel')">
        <div class="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-2xl overflow-hidden animate-in zoom-in duration-300 border border-white/20 flex flex-col max-h-[90vh]">
          <!-- Header -->
          <div class="p-6 border-b border-slate-50 flex items-center justify-between">
            <div>
              <h3 class="text-lg font-black text-slate-900 tracking-tight">{{ title }}</h3>
              <p class="text-[9px] font-bold text-[#05b0ac] uppercase tracking-widest mt-1">
                {{ $t('admin.image_adjust') || 'تعديل وتحديد موضع الصورة' }}
              </p>
            </div>
            <button @click="$emit('cancel')" class="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:text-rose-500 transition-all shadow-sm border border-slate-100 hover:scale-105 active:scale-95">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <!-- Cropper Area -->
          <div class="flex-1 p-6 sm:p-8 bg-slate-50 flex flex-col items-center justify-center min-h-[350px]">
            <div class="w-full h-[380px] relative rounded-3xl overflow-hidden shadow-inner bg-slate-200 border border-slate-100">
              <vue-cropper
                v-if="proxyImageUrl"
                ref="cropperComponent"
                :src="proxyImageUrl"
                :options="cropperOptions"
                class="w-full h-full"
              />
            </div>
            
            <!-- Controls -->
            <div class="mt-6 flex flex-wrap items-center gap-4 w-full justify-center">
              <button @click="rotateLeft" :title="$t('admin.rotate_left') || 'تدوير لليسار'" class="p-3 bg-white border border-slate-100 rounded-2xl shadow-sm text-slate-500 hover:text-[#05b0ac] hover:border-[#05b0ac]/20 transition-all hover:shadow-md active:scale-95">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12.066 11.2a1 1 0 000 1.6l5.334 4A1 1 0 0019 16V8a1 1 0 00-1.6-.8l-5.334 4z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 12a8 8 0 018-8v4" />
                </svg>
              </button>
              
              <div class="h-6 w-px bg-slate-200 hidden sm:block"></div>
              
              <button @click="zoomIn" :title="$t('admin.zoom_in') || 'تكبير'" class="p-3 bg-white border border-slate-100 rounded-2xl shadow-sm text-slate-500 hover:text-[#05b0ac] hover:border-[#05b0ac]/20 transition-all hover:shadow-md active:scale-95">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4" />
                </svg>
              </button>
              
              <button @click="zoomOut" :title="$t('admin.zoom_out') || 'تصغير'" class="p-3 bg-white border border-slate-100 rounded-2xl shadow-sm text-slate-500 hover:text-[#05b0ac] hover:border-[#05b0ac]/20 transition-all hover:shadow-md active:scale-95">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M20 12H4" />
                </svg>
              </button>
              
              <div class="h-6 w-px bg-slate-200 hidden sm:block"></div>
              
              <button @click="rotateRight" :title="$t('admin.rotate_right') || 'تدوير لليمين'" class="p-3 bg-white border border-slate-100 rounded-2xl shadow-sm text-slate-500 hover:text-[#05b0ac] hover:border-[#05b0ac]/20 transition-all hover:shadow-md active:scale-95">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.934 12.8a1 1 0 000-1.6l-5.334-4A1 1 0 005 8v8a1 1 0 001.6.8l5.334-4z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12a8 8 0 00-8-8v4" />
                </svg>
              </button>
            </div>
          </div>

          <!-- Footer -->
          <div class="p-6 border-t border-slate-50 bg-white flex gap-4 shrink-0">
            <button @click="confirm" 
              class="flex-1 h-14 bg-[#05b0ac] hover:bg-[#048a87] text-white rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl shadow-[#05b0ac]/20 transition-all hover:scale-[1.02] active:scale-95">
              {{ $t('common.confirm') || 'تأكيد' }}
            </button>
            <button @click="$emit('cancel')" 
              class="flex-1 h-14 bg-slate-50 hover:bg-slate-100 text-slate-500 rounded-2xl font-black uppercase text-[10px] tracking-widest transition-all">
              {{ $t('common.cancel') || 'إلغاء' }}
            </button>
          </div>
        </div>
      </div>
    </transition>
  </ClientOnly>
</template>

<script setup lang="ts">
import { ref, computed, defineAsyncComponent, onMounted } from 'vue'

// Import cropper CSS - handled safely in client only transition
if (import.meta.client) {
  import('cropperjs/dist/cropper.css')
}

// Client-only async registration of the Cropper component to support Nuxt SSR/SSG
const VueCropper = defineAsyncComponent(() =>
  import('vue-cropper-next').then((m) => m.VueCropper)
)

const props = defineProps<{
  show: boolean
  imageUrl: string
  type: 'logo' | 'cover' | 'category' | 'dish' | 'menu_page'
}>()

const proxyImageUrl = computed(() => {
  if (!props.imageUrl) return ''
  
  // If it's a local blob/base64 URL, return as-is
  if (props.imageUrl.startsWith('blob:') || props.imageUrl.startsWith('data:')) {
    return props.imageUrl
  }
  
  // Get backend API base url
  const config = useRuntimeConfig()
  const apiBase = (config.public.apiBase as string).replace(/\/$/, '')
  
  // Proxy URL
  return `${apiBase}/images/proxy?path=${encodeURIComponent(props.imageUrl)}`
})

const emit = defineEmits(['cancel', 'confirm'])

const cropperComponent = ref<any>(null)

const { t } = useI18n()

const title = computed(() => {
  if (props.type === 'logo') {
    return t('admin.crop_logo') || 'تعديل شعار المطعم'
  } else if (props.type === 'cover') {
    return t('admin.crop_cover') || 'تعديل غلاف الصفحة'
  } else if (props.type === 'category') {
    return t('admin.crop_category') || 'تعديل صورة صنف القائمة'
  } else if (props.type === 'menu_page') {
    return t('admin.crop_menu_page') || 'تعديل صفحة قائمة الطعام'
  } else {
    return t('admin.crop_dish') || 'تعديل صورة الطبق'
  }
})

const cropperOptions = computed(() => {
  // Ratios: cover is 16:9 (as in theme display), menu_page is 3:4.2, others are 1:1 square
  let ratio = 1
  if (props.type === 'cover') {
    ratio = 16 / 9
  } else if (props.type === 'menu_page') {
    ratio = 3 / 4.2
  }
  
  return {
    aspectRatio: ratio,
    viewMode: 1,
    dragMode: 'move',
    autoCropArea: 1,
    restore: false,
    guides: true,
    center: true,
    highlight: false,
    cropBoxMovable: true,
    cropBoxResizable: true,
    toggleDragModeOnDblclick: false,
  }
})

const rotateLeft = () => {
  if (cropperComponent.value?.cropper) {
    cropperComponent.value.cropper.rotate(-90)
  }
}

const rotateRight = () => {
  if (cropperComponent.value?.cropper) {
    cropperComponent.value.cropper.rotate(90)
  }
}

const zoomIn = () => {
  if (cropperComponent.value?.cropper) {
    cropperComponent.value.cropper.zoom(0.1)
  }
}

const zoomOut = () => {
  if (cropperComponent.value?.cropper) {
    cropperComponent.value.cropper.zoom(-0.1)
  }
}

const confirm = () => {
  const cropper = cropperComponent.value?.cropper
  if (!cropper) return

  // Standard dimensions for high-quality export
  let targetWidth = 500
  let targetHeight = 500
  
  if (props.type === 'cover') {
    targetWidth = 1200
    targetHeight = 675 // 16:9
  } else if (props.type === 'menu_page') {
    targetWidth = 900
    targetHeight = 1260 // 3:4.2
  }

  const canvas = cropper.getCroppedCanvas({
    width: targetWidth,
    height: targetHeight,
    imageSmoothingEnabled: true,
    imageSmoothingQuality: 'high',
  })

  if (canvas) {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          emit('confirm', blob)
        }
      },
      'image/webp',
      0.85
    )
  }
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
