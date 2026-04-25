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
                    <div class="relative w-full h-full group">
                        <img :src="img.image_path" :alt="img.description" 
                            class="w-full h-auto min-h-[60vh] object-cover" 
                            @click="openLightbox(index)" />
                        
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

        <!-- Lightbox Modal (Copied from previous version for convenience) -->
        <Transition name="fade">
            <div v-if="selectedIndex !== null" 
                class="fixed inset-0 z-[200] bg-black/98 backdrop-blur-3xl flex items-center justify-center p-4 sm:p-10"
                @click="closeLightbox"
            >
                <div class="relative max-w-5xl w-full h-full flex items-center justify-center pointer-events-none">
                    <img :src="images[selectedIndex].image_path" 
                        class="max-w-full max-h-full object-contain pointer-events-auto rounded-lg shadow-2xl animate-in zoom-in-75 duration-300" 
                        @click.stop />
                    
                    <button @click="closeLightbox" 
                        class="fixed top-8 right-8 w-14 h-14 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center backdrop-blur-md transition-all pointer-events-auto border border-white/10">
                        <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
            </div>
        </Transition>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { EffectFlip, Pagination, Navigation } from 'swiper/modules'

// Swiper Styles
import 'swiper/css'
import 'swiper/css/effect-flip'
import 'swiper/css/pagination'
import 'swiper/css/navigation'

const props = defineProps<{
    images: Array<{ image_path: string, description?: string }>
}>()

const modules = [EffectFlip, Pagination, Navigation]
const currentIndex = ref(0)
const selectedIndex = ref<number | null>(null)

const onSlideChange = (swiper: any) => {
    currentIndex.value = swiper.activeIndex
}

const openLightbox = (index: number) => {
    selectedIndex.value = index
    document.body.style.overflow = 'hidden'
}

const closeLightbox = () => {
    selectedIndex.value = null
    document.body.style.overflow = 'auto'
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
</style>
