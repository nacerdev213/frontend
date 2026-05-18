<template>
    <div class="image-flipbook bg-[#0a0a0c] min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
        <!-- Abstract Background Glow -->
        <div class="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#05b0ac]/10 blur-[120px] rounded-full"></div>
        <div class="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#05b0ac]/5 blur-[120px] rounded-full"></div>

        <!-- Header -->
        <div class="absolute top-0 left-0 right-0 p-8 flex items-center justify-between z-20 pointer-events-none">
            <div class="flex items-center gap-3">
                <div class="w-10 h-10 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 flex items-center justify-center">
                    <svg class="w-5 h-5 text-[#05b0ac]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                </div>
                <h1 class="text-white font-black tracking-tighter text-xl lowercase opacity-80">Catalog</h1>
            </div>
            <div v-if="images.length > 0" class="px-5 py-2 bg-white/5 backdrop-blur-md rounded-full border border-white/10 text-white/50 font-bold text-xs tracking-widest uppercase">
                {{ currentIndex + 1 }} / {{ images.length }}
            </div>
        </div>

        <!-- Flipbook Swiper -->
        <div v-if="images.length > 0" class="w-full max-w-xl px-6 py-20 z-10">
            <swiper
                :effect="'flip'"
                :grabCursor="true"
                :pagination="{ clickable: true }"
                :navigation="true"
                :modules="modules"
                class="menuFlipbook active:scale-[0.98] transition-transform duration-500"
                @slideChange="onSlideChange"
            >
                <swiper-slide v-for="(img, index) in images" :key="index" class="rounded-[2.5rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.8)] border border-white/5">
                    <div class="relative w-full h-full group cursor-pointer" @click="openViewer(index)">
                        <img :src="img.image_path" :alt="img.description"
                            class="w-full h-auto min-h-[60vh] object-cover" />

                        <div v-if="img.description"
                            class="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black via-black/80 to-transparent pt-20">
                            <p class="text-white/80 font-medium text-sm leading-relaxed italic text-center">
                                {{ img.description }}
                            </p>
                        </div>
                    </div>
                </swiper-slide>
            </swiper>
        </div>

        <div v-else class="flex flex-col items-center justify-center p-8 text-center text-white/20">
            <svg class="w-20 h-20 mb-6 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <h3 class="text-xl font-black tracking-tight mb-2">{{ $t('no_images_uploaded') }}</h3>
            <p class="text-xs max-w-xs opacity-60">This restaurant hasn't uploaded their menu images yet.</p>
        </div>

        <!-- Hint -->
        <div class="absolute bottom-10 left-0 right-0 flex flex-col items-center gap-4 opacity-30 animate-pulse pointer-events-none">
            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16l-4-4m0 0l4-4m-4 4h18" />
            </svg>
            <span class="text-[10px] text-white uppercase font-black tracking-[0.2em]">Swipe to Turn Page</span>
        </div>

        <!-- Image Viewer Modal with vue-cropper-next -->
        <Transition name="fade">
            <div v-if="viewerIndex !== null"
                class="fixed inset-0 z-[200] bg-black/98 backdrop-blur-3xl flex flex-col items-center justify-center p-4 sm:p-10"
                @click.self="closeViewer"
            >
                <div class="relative w-full max-w-6xl h-full flex flex-col items-center justify-center">
                    <!-- Toolbar -->
                    <div class="absolute top-0 inset-x-0 z-30 flex items-center justify-between p-4 pointer-events-none">
                        <div class="flex items-center gap-2 pointer-events-auto">
                            <button @click="zoomOut"
                                class="w-12 h-12 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center backdrop-blur-md transition-all border border-white/10"
                                title="تصغير">
                                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4" />
                                </svg>
                            </button>
                            <span class="px-3 py-1 bg-white/5 text-white/70 text-xs font-bold rounded-lg backdrop-blur-md border border-white/10 min-w-[4rem] text-center">
                                {{ Math.round(zoomLevel * 100) }}%
                            </span>
                            <button @click="zoomIn"
                                class="w-12 h-12 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center backdrop-blur-md transition-all border border-white/10"
                                title="تكبير">
                                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                                </svg>
                            </button>
                            <button @click="resetZoom"
                                class="w-12 h-12 bg-white/10 hover:bg-white/20 text-white/60 rounded-full flex items-center justify-center backdrop-blur-md transition-all border border-white/10 ml-2"
                                title="إعادة تعيين">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                </svg>
                            </button>
                        </div>
                        <div class="flex items-center gap-2 pointer-events-auto">
                            <span class="text-white/40 text-xs font-bold tracking-widest uppercase hidden sm:block">
                                {{ viewerIndex + 1 }} / {{ images.length }}
                            </span>
                            <button @click="closeViewer"
                                class="w-12 h-12 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center backdrop-blur-md transition-all border border-white/10 ml-2">
                                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    <!-- Cropper Container -->
                    <div class="w-full h-full flex items-center justify-center">
                        <VueCropper
                            ref="cropperRef"
                            :src="currentImage?.image_path || ''"
                            :options="cropperOptions"
                        />
                    </div>

                    <!-- Bottom hint -->
                    <div class="absolute bottom-4 inset-x-0 text-center pointer-events-none">
                        <p class="text-white/20 text-[10px] font-bold uppercase tracking-widest">
                            اسحب لتحريك · عجلة الفأرة للتكبير والتصغير
                        </p>
                    </div>
                </div>
            </div>
        </Transition>
    </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { EffectFlip, Pagination, Navigation } from 'swiper/modules'
import VueCropper from 'vue-cropper-next'

import 'swiper/css'
import 'swiper/css/effect-flip'
import 'swiper/css/pagination'
import 'swiper/css/navigation'

const props = defineProps<{
    images: Array<{ image_path: string, description?: string }>
}>()

const modules = [EffectFlip, Pagination, Navigation]
const currentIndex = ref(0)
const viewerIndex = ref<number | null>(null)
const cropperRef = ref<any>(null)
const zoomLevel = ref(1)

const currentImage = computed(() => {
    if (viewerIndex.value === null) return null
    return props.images[viewerIndex.value] || null
})

const cropperOptions = {
    viewMode: 1,
    dragMode: 'move' as const,
    autoCrop: false,
    movable: true,
    zoomable: true,
    zoomOnWheel: true,
    rotatable: false,
    scalable: false,
    minCropBoxWidth: 0,
    minContainerWidth: 100,
    minContainerHeight: 100,
    background: false,
    center: false,
}

const onSlideChange = (swiper: any) => {
    currentIndex.value = swiper.activeIndex
}

const openViewer = (index: number) => {
    viewerIndex.value = index
    zoomLevel.value = 1
    document.body.style.overflow = 'hidden'
}

const closeViewer = () => {
    viewerIndex.value = null
    document.body.style.overflow = 'auto'
}

const zoomIn = () => {
    const cropper = cropperRef.value?.cropper
    if (cropper) {
        cropper.zoom(0.1)
        zoomLevel.value = Math.min(zoomLevel.value + 0.1, 5)
    }
}

const zoomOut = () => {
    const cropper = cropperRef.value?.cropper
    if (cropper) {
        cropper.zoom(-0.1)
        zoomLevel.value = Math.max(zoomLevel.value - 0.1, 0.1)
    }
}

const resetZoom = () => {
    const cropper = cropperRef.value?.cropper
    if (cropper) cropper.reset()
    zoomLevel.value = 1
}
</script>

<style>
.menuFlipbook {
    --swiper-theme-color: #05b0ac;
    --swiper-navigation-color: #fff;
    --swiper-pagination-bullet-inactive-color: #ffffff33;
    --swiper-pagination-bullet-size: 8px;
    --swiper-navigation-size: 24px;
}

.swiper-button-next, .swiper-button-prev {
    background: rgba(255,255,255,0.05);
    width: 64px !important;
    height: 64px !important;
    border-radius: 99px;
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255,255,255,0.1);
    transition: all 0.3s ease;
}

.swiper-button-next:after, .swiper-button-prev:after {
    font-size: 16px !important;
    font-weight: 900;
}

.swiper-button-next:hover, .swiper-button-prev:hover {
    background: rgba(255,255,255,0.1);
    transform: scale(1.1);
}

.image-flipbook .swiper-pagination-bullet-active {
    background: #05b0ac;
    box-shadow: 0 0 15px rgba(5, 176, 172, 0.4);
}

.fade-enter-active, .fade-leave-active {
    transition: opacity 0.3s ease;
}
.fade-enter-from, .fade-leave-to {
    opacity: 0;
}

/* VueCropper overrides for full-screen viewer */
.vue-cropper {
    max-width: 100%;
    max-height: 100%;
}

.vue-cropper img {
    max-width: none !important;
}
</style>
