<template>
  <div class="animate-in fade-in slide-in-from-bottom-4 duration-700 space-y-10 pb-20">
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-10">
      
      <!-- Theme Selection Grid -->
      <div class="lg:col-span-2 space-y-8">
        <div class="bg-white rounded-[3.5rem] border border-slate-100 p-10 shadow-sm relative overflow-hidden group/themes">
          <div class="absolute -left-20 -top-20 w-64 h-64 bg-[#05b0ac]/5 rounded-full blur-3xl group-hover/themes:bg-[#05b0ac]/10 transition-colors duration-500"></div>
          
          <div class="relative flex items-center justify-between mb-10">
            <h3 class="text-xl font-black text-slate-900 tracking-tight flex items-center gap-4">
              {{ $t('admin.choose_theme') }}
            </h3>
            <div class="flex items-center gap-2">
               <span class="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[8px] font-black uppercase tracking-widest border border-emerald-100">{{ $t('admin.templates_count', { count: 6 }) }}</span>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            <button v-for="theme in availableThemes" :key="theme.slug" @click="selectTheme(theme.slug)"
              :class="['relative rounded-[2.5rem] overflow-hidden border transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl group text-left h-full flex flex-col',
              selectedTheme === theme.slug ? 'border-[#05b0ac] shadow-2xl shadow-[#05b0ac]/10 bg-[#05b0ac]/5' : 'border-slate-100 bg-white hover:border-slate-200']">
              
              <div class="h-[240px] w-full bg-slate-50 relative overflow-hidden group/img flex items-center justify-center p-4">
                <div class="absolute inset-0 transition-opacity duration-700 opacity-20 group-hover/img:opacity-50" :style="{ background: theme.gradient || '#f3f4f6' }"></div>
                
                <!-- The "Realistic iPhone" Container -->
                <div class="relative w-[100px] h-[216px] bg-slate-900 rounded-[1.8rem] border-[3px] border-slate-700 shadow-xl overflow-hidden transition-all duration-700 group-hover/img:scale-110 group-hover/img:rotate-3 z-10">
                  <!-- Hardware Buttons -->
                  <div class="absolute top-[40px] -left-[3px] w-[2px] h-[12px] bg-slate-700 rounded-l-sm"></div>
                  <div class="absolute top-[60px] -left-[3px] w-[2px] h-[20px] bg-slate-700 rounded-l-sm"></div>
                  <div class="absolute top-[85px] -left-[3px] w-[2px] h-[20px] bg-slate-700 rounded-l-sm"></div>
                  <div class="absolute top-[65px] -right-[3px] w-[2px] h-[30px] bg-slate-700 rounded-r-sm"></div>

                  <!-- Dynamic Island -->
                  <div class="absolute top-1 left-1/2 -translate-x-1/2 w-8 h-2.5 bg-black rounded-full z-20 flex justify-end items-center pr-1">
                     <div class="w-1 h-1 rounded-full bg-slate-800/80"></div>
                  </div>
                  
                  <!-- Real HTML Component Preview -->
                  <div class="bg-white w-full h-full rounded-[1.6rem] overflow-hidden relative pointer-events-none select-none border-2 border-black" :data-theme="theme.slug">
                      <!-- Scale 390px Apple layout down to 94px viewport width (94 / 390 = ~0.241) -->
                      <div class="w-full h-full overflow-hidden" dir="ltr">
                          <div style="width: 390px; transform: scale(0.241); transform-origin: top left;" class="bg-slate-50 min-h-[900px]">
                             <div :dir="$i18n.locale === 'ar' ? 'rtl' : 'ltr'" class="w-full">
                                 <component 
                                      :is="getThemeComponent(theme.slug)"
                                      :restaurant="getMockRestaurant(theme.slug)"
                                      :menu="getMockMenu(theme.slug)"
                                      :settings="{}"
                                      :t_attr="t_attr"
                                 >
                                     <template #default="{ layoutClasses }">
                                         <InteractiveItemsTemplate 
                                             :menu="getMockMenu(theme.slug)" 
                                             :settings="{}" 
                                             :layoutClasses="layoutClasses"
                                             :t_attr="t_attr"
                                         />
                                     </template>
                                 </component>
                             </div>
                          </div>
                      </div>
                  </div>

                  <!-- Home Indicator -->
                  <div class="absolute bottom-1 left-1/2 -translate-x-1/2 w-10 h-0.5 bg-black/40 rounded-full z-20"></div>

                  <!-- Glare Overlay -->
                  <div class="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity duration-700 pointer-events-none z-30 rounded-[1.8rem]"></div>
                </div>

                <div v-if="selectedTheme === theme.slug" class="absolute top-4 left-4 w-6 h-6 bg-[#05b0ac] rounded-full flex items-center justify-center shadow-lg border-2 border-white scale-110 animate-in zoom-in duration-300 z-20">
                  <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg>
                </div>
              </div>

              <div class="p-5 relative">
                <div class="font-black text-slate-900 text-xs truncate group-hover:text-[#05b0ac] transition-colors mb-0.5">{{ $t(theme.nameKey) }}</div>
                <div class="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{{ $t(theme.styleKey) }}</div>
              </div>
            </button>
          </div>

          <!-- Bottom Action -->
          <div class="mt-12 pt-8 border-t border-slate-100 flex items-center justify-between">
            <div class="flex items-center gap-3">
              <button @click="saveTheme" :disabled="saving" class="px-8 py-4 bg-slate-900 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-slate-800 transition-all disabled:opacity-30 shadow-xl shadow-slate-200 flex items-center gap-3">
                <span v-if="saving" class="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                {{ saving ? $t('admin.saving') : $t('admin.save_changes') }}
              </button>
            </div>
            
            <NuxtLink :to="`/admin/theme-customize/${selectedTheme}`" class="flex items-center gap-3 px-6 py-4 bg-[#05b0ac]/10 text-[#05b0ac] rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-[#05b0ac] hover:text-white transition-all">
               {{ $t('admin.studio_designer') }}
            </NuxtLink>
          </div>
        </div>
      </div>

      <!-- True Live Mobile Preview -->
      <div class="lg:col-span-1">
        <div class="sticky top-10 flex flex-col items-center">
          <!-- Live Indicator label -->
          <div class="mb-5 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100/50 text-[10px] font-black uppercase tracking-widest shadow-sm z-10 relative animate-pulse">
             <div class="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
             Live True Preview
          </div>

          <div class="relative group/device w-full max-w-[320px] aspect-[1/2.16]"> <!-- Exact modern iPhone Aspect Ratio (19.5:9 rounded) -->
             <!-- External Hardware Frame -->
             <!-- Using w-[320px] means exact height corresponds to 691px via aspect ratio -->
             <!-- We give the metal edge a slate-800 color, and an inner border for the screen bezel -->
             <div class="absolute inset-0 bg-[#353b48] rounded-[3.5rem] shadow-[0_30px_60px_rgba(0,0,0,0.5),inset_0_4px_10px_rgba(255,255,255,0.15),inset_0_-2px_6px_rgba(0,0,0,0.3)] transition-transform duration-700 ease-out group-hover/device:-translate-y-2 group-hover/device:rotate-1 ring-1 ring-[#1e272e]">
                
                <!-- Physical Buttons -->
                <div class="absolute top-[110px] -left-[2px] w-[3px] h-[26px] bg-[#1e272e] rounded-l-md shadow-inner"></div> <!-- Mute/Action -->
                <div class="absolute top-[150px] -left-[2px] w-[3px] h-[55px] bg-[#1e272e] rounded-l-md shadow-inner"></div> <!-- Vol Up -->
                <div class="absolute top-[220px] -left-[2px] w-[3px] h-[55px] bg-[#1e272e] rounded-l-md shadow-inner"></div> <!-- Vol Down -->
                <div class="absolute top-[180px] -right-[2px] w-[3px] h-[85px] bg-[#1e272e] rounded-r-md shadow-inner"></div> <!-- Power -->

                <!-- Inner Bezel (Black) -->
                <div class="absolute inset-[3px] bg-black rounded-[3.35rem] shadow-[inset_0_0_8px_rgba(0,0,0,1)] flex p-[10px]">
                   
                   <!-- Dynamic Island -->
                   <div class="absolute top-[22px] left-1/2 -translate-x-1/2 w-[30%] h-[28px] bg-black rounded-full z-30 shadow-[0_2px_10px_rgba(0,0,0,0.2)] flex items-center justify-end px-2 gap-1 ring-1 ring-white/5">
                      <div class="w-2 h-2 rounded-full bg-[#0a0a0a] shadow-[inset_0_0_1px_rgba(255,255,255,0.1)] opacity-80"></div>
                      <div class="w-2.5 h-2.5 rounded-full bg-[#111] shadow-[inset_0_0_2px_rgba(255,255,255,0.1),0_0_4px_rgba(0,0,255,0.1)] flex items-center justify-center">
                          <div class="w-1.5 h-1.5 rounded-full bg-[#050510]"></div>
                      </div>
                   </div>
                   
                   <!-- The LCD Display -->
                   <!-- 
                      Bezel size logic:
                      Outer = 320px
                      Inner black bezel padding = 10px each side
                      Width logic: 320 - 6 (frame border) - 20 (padding) = 294px logical viewport width
                      If standard phone layout is 390px, scale mapping is 294 / 390 = 0.7538!
                   -->
                   <div class="bg-white w-full h-full rounded-[2.8rem] overflow-hidden relative select-none" :data-theme="selectedTheme">
                       <!-- Custom Scrollable Viewport -->
                       <div class="w-full h-full overflow-y-auto overflow-x-hidden no-scrollbar bg-slate-50" dir="ltr" style="scroll-behavior: smooth;">
                           <div style="width: 390px; transform: scale(0.7538); transform-origin: top left;" class="min-h-[850px]">
                              <div :dir="$i18n.locale === 'ar' ? 'rtl' : 'ltr'" class="w-full">
                                  <component 
                                       :is="getThemeComponent(selectedTheme)"
                                       :restaurant="getMockRestaurant(selectedTheme)"
                                       :menu="getMockMenu(selectedTheme)"
                                       :settings="{}"
                                       :t_attr="t_attr"
                                  >
                                      <template #default="{ layoutClasses }">
                                          <InteractiveItemsTemplate 
                                              :menu="getMockMenu(selectedTheme)" 
                                              :settings="{}" 
                                              :layoutClasses="layoutClasses"
                                              :t_attr="t_attr"
                                          />
                                      </template>
                                  </component>
                              </div>
                           </div>
                       </div>
                   </div>
                   
                   <!-- iPhone Home Indicator line -->
                   <div class="absolute bottom-[20px] left-1/2 -translate-x-1/2 w-1/3 h-[4px] bg-black/40 backdrop-blur-sm rounded-full z-20 pointer-events-none"></div>
                </div>

                <!-- Studio Lighting Glass Reflection over entire phone body -->
                <div class="absolute inset-0 rounded-[3.5rem] bg-gradient-to-tr from-white/0 via-white/10 to-transparent pointer-events-none z-40 Mix-blend-overlay"></div>
             </div>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useApi, useTranslate, useI18n, useTheme, useRuntimeConfig } from '#imports'

const props = defineProps<{
  restaurantId: string|number,
  logo?: string,
  restaurantName?: string
}>()

const api = useApi()
const config = useRuntimeConfig()
const { t } = useI18n()
const { setTheme, resetCustomStyles } = useTheme()

function getAssetUrl(path: string) {
  if (!path) return ''
  if (path.startsWith('http')) return path
  const base = config.public.apiBase.replace(/\/api\/?$/, '')
  return `${base}${path.startsWith('/') ? '' : '/'}${path}`
}

const saving = ref(false)
const selectedTheme = ref('traditional')
const savedTheme = ref('traditional')

const availableThemes = [
    { nameKey: 'admin.theme_traditional', slug: 'traditional', emoji: '🍷', preview_image: '/storage/seeders/trad_menu_1.webp', styleKey: 'admin.theme_style_classic', gradient: 'linear-gradient(135deg, #2c3e50, #bdc3c7)' },
    { nameKey: 'admin.theme_fast_food', slug: 'fast-food', emoji: '🍔', preview_image: '/storage/seeders/fast_menu_1.webp', styleKey: 'admin.theme_style_vibrant', gradient: 'linear-gradient(135deg, #ff4757, #ffa502)' },
    { nameKey: 'admin.theme_cafe_bakery', slug: 'cafe-bakery', emoji: '☕', preview_image: '/storage/seeders/latte_item.webp', styleKey: 'admin.theme_style_cozy', gradient: 'linear-gradient(135deg, #deb887, #8b4513)' },
    { nameKey: 'admin.theme_fine_dining', slug: 'fine-dining', emoji: '✨', preview_image: '/storage/seeders/fine_menu_1.webp', styleKey: 'admin.theme_style_elegant', gradient: 'linear-gradient(135deg, #1a1a2e, #C9A84C)' },
    { nameKey: 'admin.theme_pizzeria', slug: 'pizzeria', emoji: '🍕', preview_image: '/storage/seeders/pizza_menu_1.webp', styleKey: 'admin.theme_style_woodfired', gradient: 'linear-gradient(135deg, #ff6b6b, #c0392b)' },
    { nameKey: 'admin.theme_seafood_sushi', slug: 'seafood-sushi', emoji: '🍣', preview_image: '/storage/seeders/dragon_roll_item.webp', styleKey: 'admin.theme_style_fresh', gradient: 'linear-gradient(135deg, #0f0f1a, #0ea5e9)' },
]

const previewTheme = computed(() => availableThemes.find(t => t.slug === selectedTheme.value) || availableThemes[0])

// --- Dynamic Component Imports for True Previews ---
import ThemeTraditional from '~/components/themes/Traditional/MenuPage.vue'
import ThemeFastFood from '~/components/themes/FastFood/MenuPage.vue'
import ThemeCafeBakery from '~/components/themes/CafeBakery/MenuPage.vue'
import ThemeFineDining from '~/components/themes/FineDining/MenuPage.vue'
import ThemePizzeria from '~/components/themes/Pizzeria/MenuPage.vue'
import ThemeSeafoodSushi from '~/components/themes/SeafoodSushi/MenuPage.vue'
import InteractiveItemsTemplate from '~/components/themes/InteractiveItemsTemplate.vue'

function getThemeComponent(slug: string) {
    const components: Record<string, any> = {
        'traditional': ThemeTraditional,
        'fast-food': ThemeFastFood,
        'cafe-bakery': ThemeCafeBakery,
        'fine-dining': ThemeFineDining,
        'pizzeria': ThemePizzeria,
        'seafood-sushi': ThemeSeafoodSushi
    }
    return components[slug] || ThemeTraditional 
}

const { t_attr } = useTranslate()

function getMockRestaurant(slug: string) {
    const data: Record<string, any> = {
        'traditional': { name: 'Al-Andalus Cuisine', cover_image: '/storage/seeders/trad_cover.webp', logo: '/storage/seeders/trad_logo.webp' },
        'fast-food': { name: 'Burgers Express', cover_image: '/storage/seeders/fast_cover.webp', logo: '/storage/seeders/fast_logo.webp'},
        'fine-dining': { name: 'Le Gourmet', cover_image: '/storage/seeders/fine_cover.webp', logo: '/storage/seeders/fine_logo.webp'},
        'cafe-bakery': { name: 'Digital Hub Cafe', cover_image: '/storage/seeders/cafe_cover.webp', logo: '/storage/seeders/cafe_logo.webp'},
        'pizzeria': { name: 'Authentic Pizza', cover_image: '/storage/seeders/pizza_cover.webp', logo: '/storage/seeders/pizza_logo.webp'},
        'seafood-sushi': { name: 'Neon Sushi Bar', cover_image: '/storage/seeders/sushi_cover.webp', logo: '/storage/seeders/sushi_logo.webp'}
    }
    const themeData = data[slug] || data['traditional']
    
    return {
        name: { en: themeData.name, ar: themeData.name, fr: themeData.name },
        cover_image: getAssetUrl(themeData.cover_image),
        logo: getAssetUrl(themeData.logo),
        theme: { slug: slug }
    }
}

function getMockMenu(slug: string) {
    const defaultData = [
         { name: { en: 'Signature Dish' }, price: '15.00', image_path: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400' },
         { name: { en: 'House Special' }, price: '12.00', image_path: 'https://images.unsplash.com/photo-1567620905732-2d1ec7bb7445?w=400' }
    ]
    
    const dataMap: Record<string, any> = {
        'traditional': [
           { name: { en: 'Moroccan Tea' }, price: '4.00', image_path: getAssetUrl('/storage/seeders/mint_tea.webp') },
           { name: { en: 'Couscous' }, price: '14.00', image_path: getAssetUrl('/storage/seeders/couscous.webp') }
        ],
        'fast-food': [
           { name: { en: 'Double Cheese' }, price: '8.00', image_path: getAssetUrl('/storage/seeders/burger.webp') },
           { name: { en: 'Spicy Wings' }, price: '6.00', image_path: getAssetUrl('/storage/seeders/wings.webp') }
        ],
        'fine-dining': [
           { name: { en: 'Wagyu Filet' }, price: '45.00', image_path: getAssetUrl('/storage/seeders/steak.webp') },
           { name: { en: 'Lava Cake' }, price: '14.00', image_path: getAssetUrl('/storage/seeders/dessert.webp') }
        ]
    }
    const items = dataMap[slug] || defaultData
    return [
       {
          name: { en: 'Signatures' },
          id: 1,
          items: items.map((itm: any, i: number) => ({ id: i, ...itm, image_path_sm: itm.image_path }))
       }
    ]
}

async function loadAppearance() {
  try {
    const res = await api.get('/restaurant', { headers: { 'X-Restaurant-ID': String(props.restaurantId) } }) as any
    if (res.theme) {
      selectedTheme.value = res.theme.slug
      savedTheme.value = res.theme.slug
    }
  } catch (e) { console.error(e) }
}

function selectTheme(slug: string) {
  selectedTheme.value = slug
}

async function saveTheme() {
  saving.value = true
  try {
    await api.put('/restaurant/appearance', {
      theme_slug: selectedTheme.value,
    }, { headers: { 'X-Restaurant-ID': String(props.restaurantId) } })
    savedTheme.value = selectedTheme.value
  } catch (e) {
    console.error('Failed to save theme:', e)
  } finally {
    saving.value = false
  }
}

onMounted(loadAppearance)
</script>
