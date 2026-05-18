<script setup lang="ts">
import { ref, computed, onMounted, inject } from 'vue'
import { useTranslate } from '#imports'

const props = defineProps<{
    restaurant: any
    menu: any[]
    settings: any
}>()

const { t_attr } = useTranslate()
const { locale } = useI18n()
const openItemPreview = inject('openItemPreview', null) as ((item: any, catName: string) => void) | null
const cardMode = inject('cardMode', 'basic')

// Initialize Scroll Reveal
useScrollReveal()

const activeCategoryIdx = ref(0)
const scrollContainer = ref<HTMLElement | null>(null)

const activeCategory = computed(() => props.menu?.[activeCategoryIdx.value])

const formatPrice = (price: any) => {
    return Number(price).toFixed(2)
}

// Staggered animation logic - replaced by global scroll reveal
onMounted(() => {
    // Reveal handled by useScrollReveal()
})

defineEmits(['addToCart'])
</script>

<template>
    <div class="fd-luxury-wrapper" :dir="locale === 'ar' ? 'rtl' : 'ltr'">
        <!-- Aurora Background -->
        <div class="aurora-bg">
            <div class="blob blob-1"></div>
            <div class="blob blob-2"></div>
            <div class="blob blob-3"></div>
        </div>

        <!-- Progress Sidebar -->
        <nav class="fd-sidebar">
            <div class="fd-nav-inner sticky top-1/2 -translate-y-1/2">
                <button v-for="(cat, idx) in menu" :key="cat.id" @click="activeCategoryIdx = idx"
                    :class="['fd-nav-item', { active: activeCategoryIdx === idx }]">
                    <span class="nav-number">{{ (idx + 1).toString().padStart(2, '0') }}</span>
                    <span class="nav-label">{{ t_attr(cat.name) }}</span>
                </button>
            </div>
        </nav>

        <main class="fd-main-content">
            <!-- Enhanced Hero with Full Width -->
            <header class="fd-hero">
                <div class="hero-cover-bg" :style="{ backgroundImage: restaurant.cover_image ? `url(${restaurant.cover_image})` : 'none' }">
                </div>
                <div class="hero-overlay"></div>
                
                <div class="hero-content relative z-10 px-6">
                    <div v-if="restaurant.logo" class="avatar-box">
                        <img :src="restaurant.logo" :alt="t_attr(restaurant.name)" class="fd-avatar" />
                    </div>
                    
                    <div class="reveal-box">
                        <p class="fd-tagline uppercase tracking-[0.5em] text-[#d4af37] text-[10px] mb-4">
                            {{ t_attr(settings?.tagline) || 'Exquisite Culinary Journey' }}
                        </p>
                    </div>
                    <h1 class="fd-title font-serif">
                        {{ t_attr(restaurant.name) }}
                    </h1>
                    <div class="fd-divider-gold"></div>
                </div>
            </header>

            <!-- Menu Body (with Sidebar Spacing) -->
            <div class="fd-menu-body flex flex-col md:flex-row relative">
                <section class="fd-menu-section">
                <div v-if="activeCategory" class="category-header">
                    <h2 class="cat-title font-serif">{{ t_attr(activeCategory.name) }}</h2>
                    <p class="cat-count">{{ activeCategory.items?.length }} {{ $t('admin.items') }}</p>
                </div>

                <div class="fd-items-container">
                    <div v-for="(item, idx) in activeCategory?.items" :key="item.id" class="fd-item-card glass-card reveal-item"
                        :data-id="item.id" :style="{ animationDelay: `${idx * 100}ms` }"
                        @click="openItemPreview?.(item, activeCategory.name)">
                        
                        <!-- Floating Circular Visual -->
                        <div class="item-visual-box">
                            <div class="image-frame">
                                <img v-if="item.image_path" :src="item.image_path" :alt="t_attr(item.name)" class="circular-img" />
                                <div v-else class="placeholder-icon">🍽️</div>
                            </div>
                        </div>

                        <!-- Card Content -->
                        <div class="item-details">
                            <div class="title-row">
                                <h3 class="item-name font-serif">{{ t_attr(item.name) }}</h3>
                                <div class="fd-price-tag">
                                    {{ formatPrice(item.price) }} <span class="currency">{{ $t('common.currency') }}</span>
                                </div>
                            </div>
                            <p class="item-desc">{{ t_attr(item.description) }}</p>
                            
                            <!-- Diet Traits -->
                            <div class="item-meta">
                                <div v-for="trait in item.dietary_tags?.slice(0, 2)" :key="trait.id" class="mini-tag">
                                    {{ trait.icon }} {{ t_attr(trait.name) }}
                                </div>
                            </div>
                        </div>

                        <div v-if="cardMode === 'basic-pro'" class="action-btn" @click.stop="$emit('addToCart', { ...item, category_name: activeCategory.name })">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M12 4v16m8-8H4" stroke-linecap="round" />
                            </svg>
                        </div>
                    </div>
                </div>
                </section>
            </div>
        </main>
    </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,900;1,400&family=Inter:wght@300;400;700;900&display=swap');

.fd-luxury-wrapper {
    --gold: #d4af37;
    --dark-glass: rgba(10, 10, 10, 0.75);
    --border-glass: rgba(212, 175, 55, 0.2);
    background: #050505;
    color: #fff;
    min-height: 100vh;
    font-family: 'Inter', sans-serif;
    position: relative;
    overflow-x: hidden;
}

/* Aurora Background */
.aurora-bg {
    position: fixed;
    inset: 0;
    z-index: 0;
    filter: blur(100px);
    opacity: 0.3;
    pointer-events: none;
}

.blob {
    position: absolute;
    width: 60vw;
    height: 60vw;
    border-radius: 50%;
    animation: move 60s infinite alternate cubic-bezier(0.45, 0, 0.55, 1);
}

.blob-1 { background: radial-gradient(circle, #1a2a6c 0%, transparent 70%); top: -10%; left: -10%; }
.blob-2 { background: radial-gradient(circle, #b21f1f 0%, transparent 70%); bottom: -10%; right: -10%; animation-delay: -20s; }
.blob-3 { background: radial-gradient(circle, #fdbb2d 0%, transparent 70%); top: 40%; left: 30%; animation-delay: -40s; }

@keyframes move {
    0% { transform: translate(0, 0) scale(1); }
    100% { transform: translate(20%, 15%) scale(1.1); }
}

/* Sidebar Navigation */
.fd-sidebar {
    position: absolute;
    left: 40px;
    top: 0;
    bottom: 0;
    z-index: 100;
    width: 200px;
}

[dir="rtl"] .fd-sidebar { left: auto; right: 40px; }

.fd-nav-item {
    display: flex;
    align-items: center;
    gap: 15px;
    padding: 12px 0;
    background: none;
    border: none;
    color: rgba(255, 255, 255, 0.3);
    cursor: pointer;
    transition: all 0.5s ease;
    width: 100%;
}

[dir="rtl"] .fd-nav-item { flex-direction: row-reverse; text-align: right; }

.nav-number { font-size: 10px; font-weight: 900; letter-spacing: 2px; }
.nav-label {
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 3px;
    opacity: 0;
    transform: translateX(-10px);
    transition: all 0.5s ease;
}

[dir="rtl"] .nav-label { transform: translateX(10px); }

.fd-nav-item:hover .nav-label, .fd-nav-item.active .nav-label {
    opacity: 1;
    transform: translateX(0);
}

.fd-nav-item.active { color: var(--gold); }

/* Main Content */
.fd-main-content {
    position: relative;
    z-index: 1;
    width: 100%;
}

.fd-menu-section { 
    padding: 0 40px 100px 260px;
    width: 100%;
    max-width: 1600px;
}

[dir="rtl"] .fd-menu-section { padding: 0 260px 100px 40px; }

/* Hero Section */
.fd-hero {
    position: relative;
    height: 75vh;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    margin-bottom: 80px;
    overflow: hidden;
    width: 100%;
}

.hero-cover-bg {
    position: absolute;
    inset: 0;
    background-size: cover;
    background-position: center;
    background-image: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
    z-index: -1;
    transform: scale(1.1);
}

.hero-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.95));
}

.avatar-box {
    width: 120px;
    height: 120px;
    margin: 0 auto 30px;
    border-radius: 50%;
    border: 3px solid var(--gold);
    padding: 5px;
    background: rgba(0,0,0,0.5);
}

.fd-avatar {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
}

.fd-title {
    font-size: clamp(2.5rem, 6vw, 5rem);
    font-weight: 900;
    line-height: 1;
    margin: 10px 0;
}

.fd-divider-gold {
    width: 60px;
    height: 3px;
    background: var(--gold);
    margin: 30px auto 0;
}

/* Menu Items Grid */
.fd-menu-section { padding: 0 0 100px; }
.category-header { margin-bottom: 60px; }
.cat-title { font-size: 3rem; font-style: italic; color: var(--gold); }
.cat-count { font-size: 10px; font-weight: 900; text-transform: uppercase; letter-spacing: 5px; opacity: 0.4; }

.fd-items-container {
    display: grid;
    grid-template-columns: 1fr;
    gap: 80px;
    max-width: 900px;
}

/* Circular Floating Image Frame */
.fd-item-card {
    position: relative;
    padding: 40px 60px;
    padding-left: 160px;
    background: var(--dark-glass);
    border: 1px solid var(--border-glass);
    border-radius: 35px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    transition: all 0.6s cubic-bezier(0.23, 1, 0.32, 1);
    cursor: pointer;
    min-height: 200px;
    animation: fadeUp 1s ease forwards;
}

[dir="rtl"] .fd-item-card { padding-left: 60px; padding-right: 160px; }

.item-visual-box {
    position: absolute;
    left: -60px;
    top: 50%;
    transform: translateY(-50%);
    width: 180px;
    height: 180px;
    z-index: 2;
}

[dir="rtl"] .item-visual-box { left: auto; right: -60px; }

.image-frame {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    border: 4px solid var(--gold);
    padding: 3px;
    background: #000;
    box-shadow: 0 15px 35px rgba(0,0,0,0.5);
    transition: transform 0.6s ease;
    overflow: hidden;
}

.circular-img {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
}

.fd-item-card:hover .image-frame { transform: scale(1.1) rotate(5deg); }

.item-details { 
    flex: 1; 
    padding-bottom: 40px;
}
.title-row { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 10px; }
.item-name { font-size: 1.6rem; font-weight: 700; color: #fff; }
.fd-price-tag { font-size: 1.4rem; font-weight: 900; color: var(--gold); }
.currency { font-size: 10px; margin-left: 4px; }
.item-desc { font-size: 13px; color: rgba(255, 255, 255, 0.5); max-width: 90%; margin-bottom: 15px; }

.item-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 10px;
    margin-bottom: 10px;
}

[dir="rtl"] .item-meta { justify-content: flex-start; }

.mini-tag {
    font-size: 10px;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 1.5px;
    background: rgba(212, 175, 55, 0.15);
    color: var(--gold);
    padding: 5px 12px;
    border-radius: 10px;
    border: 1.5px solid rgba(212, 175, 55, 0.3);
    transition: all 0.3s ease;
}

.mini-tag:hover {
    background: var(--gold);
    color: #000;
    transform: translateY(-2px);
}

@media (max-width: 1024px) {
    .item-meta { justify-content: center; }
}

.action-btn {
    position: absolute;
    right: 25px;
    bottom: 25px;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    border: 1px solid var(--border-gold);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--gold);
    cursor: pointer;
    z-index: 10;
}

[dir="rtl"] .action-btn { right: auto; left: 25px; }

.fd-item-card:hover .action-btn { background: var(--gold); color: #000; }

@keyframes fadeUp {
    from { 
        opacity: 0; 
        transform: translateY(60px) scale(0.85) perspective(1000px) rotateX(15deg); 
    }
    to { 
        opacity: 1; 
        transform: translateY(0) scale(1) rotateX(0); 
    }
}

/* reveal-item handled globally in reveal.css */

/* Mobile Responsive */
@media (max-width: 1024px) {
    .fd-sidebar { display: none; }
    .fd-menu-section { padding: 40px 20px !important; }
    .fd-hero { height: 60vh; }
    .fd-item-card { 
        padding: 80px 25px 30px !important; 
        margin-top: 50px;
        text-align: center;
    }
    .item-visual-box {
        left: 50% !important;
        right: auto !important;
        top: 0 !important;
        transform: translate(-50%, -50%) !important;
        width: 140px;
        height: 140px;
    }
    .title-row { flex-direction: column; align-items: center; margin-bottom: 15px; }
    .item-desc { max-width: 100%; margin-bottom: 20px; }
    .action-btn { position: relative; margin: 25px auto 0; left: auto !important; right: auto !important; }
}
</style>
