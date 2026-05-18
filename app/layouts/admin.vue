<template>
  <div class="h-screen overflow-hidden bg-slate-50 font-sans" :dir="$i18n.locale === 'ar' ? 'rtl' : 'ltr'">
    <!-- Top Navigation -->
    <nav class="bg-white/70 backdrop-blur-md border-b border-slate-200/50 fixed top-0 left-0 right-0 z-50">
      <div class="max-w-[1600px] mx-auto flex items-center justify-between h-16 px-4 lg:px-8">
        <div class="flex items-center gap-4">
          <!-- Mobile Menu Toggle -->
          <button @click="sidebarOpen = !sidebarOpen"
            class="p-2.5 rounded-2xl hover:bg-slate-100 transition-colors lg:hidden active:scale-95">
            <svg class="w-5 h-5 text-slate-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <!-- Brand -->
          <div class="flex items-center gap-3 group cursor-pointer">
            <div
              class="w-10 h-10 bg-gradient-to-br from-[#05b0ac] to-[#048a87] rounded-xl flex items-center justify-center shadow-lg shadow-[#05b0ac]/20 group-hover:scale-105 transition-transform duration-500">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                  d="M4 4h4v4H4V4zm12 0h4v4h-4V4zM4 16h4v4H4v-4zm12 0h4v4h-4v-4zM8 8h8v8H8V8z" />
              </svg>
            </div>
            <span class="font-black text-xl text-slate-900 tracking-tighter hidden sm:block uppercase">DZQR</span>
          </div>
        </div>

        <div class="flex items-center gap-4">
          <LanguageSwitcher />

          <!-- Custom Restaurant Switcher -->
          <div class="relative group">
            <button @click="restDropdownOpen = !restDropdownOpen"
              class="flex items-center gap-3 py-2 px-4 bg-white border border-slate-100 rounded-2xl hover:border-[#05b0ac]/30 hover:shadow-xl hover:shadow-[#05b0ac]/5 transition-all duration-300 min-w-[200px] shadow-sm">
              <div
                class="w-8 h-8 bg-slate-50 text-[#05b0ac] rounded-lg flex items-center justify-center border border-[#05b0ac]/10 group-hover:scale-105 transition-transform">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <div class="flex flex-col items-start -space-y-0.5 max-w-[120px]">
                <span class="text-[9px] uppercase font-black tracking-[0.2em] text-[#05b0ac]">{{ $t('admin.restaurant') }}</span>
                <span class="text-xs font-bold text-slate-900 truncate">{{ getRestaurantName(restaurant) }}</span>
              </div>
              <svg class="w-4 h-4 text-slate-400 ml-auto transition-transform duration-300" :class="{ 'rotate-180': restDropdownOpen }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 9-7 7-7-7" />
              </svg>
            </button>

            <!-- Dropdown Menu -->
            <Transition
              enter-active-class="transition duration-300 ease-out"
              enter-from-class="transform scale-95 opacity-0 -translate-y-2"
              enter-to-class="transform scale-100 opacity-100 translate-y-0"
              leave-active-class="transition duration-200 ease-in"
              leave-from-class="transform scale-100 opacity-100 translate-y-0"
              leave-to-class="transform scale-95 opacity-0 -translate-y-2"
            >
              <div v-if="restDropdownOpen"
                class="absolute top-full mt-3 w-80 bg-white rounded-3xl shadow-2xl shadow-slate-200/60 border border-slate-100 overflow-hidden z-[60]"
              >
                <div class="p-5 bg-slate-50/50 border-b border-slate-50 flex items-center justify-between">
                  <span class="text-[10px] font-black uppercase tracking-widest text-[#05b0ac]">Switch Restaurant</span>
                  <div class="w-1.5 h-1.5 rounded-full bg-[#05b0ac] animate-pulse"></div>
                </div>
                <div class="max-h-72 overflow-y-auto p-2 scrollbar-none">
                  <button v-for="r in restaurants" :key="r.id"
                    @click="handleRestaurantSwitch(r.id)"
                    class="w-full flex items-center gap-3 p-3 rounded-2xl transition-all duration-300 hover:bg-slate-50 group relative"
                    :class="{ 'bg-slate-50 border border-[#05b0ac]/10': restaurant?.id === r.id }"
                  >
                    <div class="w-11 h-11 rounded-xl flex items-center justify-center text-lg shadow-sm" :class="restaurant?.id === r.id ? 'bg-[#05b0ac] text-white' : 'bg-white border border-slate-100 text-slate-400 group-hover:text-[#05b0ac] group-hover:border-[#05b0ac]/20 transition-all'">
                      {{ getRestaurantName(r).charAt(0) || '🏪' }}
                    </div>
                    <div class="flex flex-col items-start min-w-0">
                      <span class="text-sm font-black text-slate-900 truncate w-44">{{ getRestaurantName(r) }}</span>
                      <span class="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">{{ r.slug }}</span>
                    </div>
                    <div v-if="restaurant?.id === r.id" class="ml-auto">
                      <svg class="w-5 h-5 text-[#05b0ac]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </button>
                </div>
                <NuxtLink to="/admin/menu" class="flex items-center justify-center gap-2 p-5 text-[10px] font-black uppercase tracking-widest text-slate-900 hover:bg-[#05b0ac] hover:text-white transition-all border-t border-slate-50">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4" />
                  </svg>
                  {{ $t('admin.add_restaurant') || 'Add New Restaurant' }}
                </NuxtLink>
              </div>
            </Transition>
          </div>

          <button @click="handleLogout"
            class="group flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-slate-600 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all duration-300">
            <svg class="w-4 h-4 group-hover:-translate-x-0.5 transition-transform duration-300" fill="none"
              stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            <span class="hidden lg:inline">{{ $t('admin.logout') }}</span>
          </button>
        </div>
      </div>
    </nav>

    <!-- Sidebar -->
    <aside :class="[
      'fixed top-16 bottom-0 w-72 bg-white/80 backdrop-blur-md z-40 transition-all duration-500 cubic-bezier(0.4, 0, 0.2, 1) overflow-y-auto',
      $i18n.locale === 'ar' ? 'right-0 border-l border-slate-200/50' : 'left-0 border-r border-slate-200/50',
      sidebarOpen ? 'translate-x-0' : ($i18n.locale === 'ar' ? 'translate-x-full lg:translate-x-0' : '-translate-x-full lg:translate-x-0')
    ]">
      <!-- User Info Card Refined -->
      <div class="p-6">
        <ClientOnly>
          <div class="flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm hover:border-[#05b0ac]/20 transition-all duration-500 group">
            <div class="w-11 h-11 bg-slate-900 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-all duration-500 relative">
               <span class="text-white font-bold text-base">{{ userInitial }}</span>
               <div class="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white"></div>
            </div>
            <div class="min-w-0">
              <p class="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">{{ $t('admin.manager') || 'Manager' }}</p>
              <p class="text-xs font-bold text-slate-900 truncate tracking-tight">{{ user?.name || 'User' }}</p>
            </div>
          </div>
        </ClientOnly>
      </div>

      <!-- Navigation Refined -->
      <nav class="px-6 pb-6 space-y-1.5">
        <NuxtLink v-for="item in menuItems" :key="item.path" :to="item.path"
          class="flex items-center gap-3.5 px-4 py-3.5 rounded-xl text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-all duration-300 group relative overflow-hidden"
          active-class="!bg-[#05b0ac]/5 !text-[#05b0ac]">
          <div
            class="w-9 h-9 rounded-lg flex items-center justify-center bg-slate-50 group-hover:bg-white transition-all duration-300 shadow-sm"
            :class="{ '!bg-white !shadow-lg !shadow-[#05b0ac]/5': $route.path === item.path }">
            <span v-html="item.icon" class="w-4.5 h-4.5 transition-all duration-500 group-hover:scale-110" />
          </div>
          <span class="text-[10px] font-bold tracking-widest uppercase">{{ item.label }}</span>
          
          <div v-if="$route.path === item.path" 
            class="absolute inset-y-3 right-0 w-1 bg-[#05b0ac] rounded-l-full shadow-[0_0_10px_rgba(5,176,172,0.5)]">
          </div>
        </NuxtLink>
      </nav>

      <!-- Support Card -->
      <div class="px-6 mt-4">
         <div class="p-5 rounded-2xl bg-slate-50 border border-slate-100 relative group cursor-pointer overflow-hidden">
            <div class="absolute -right-4 -bottom-4 w-16 h-16 bg-[#05b0ac]/5 rounded-full group-hover:scale-150 transition-all duration-700"></div>
            <p class="text-[9px] font-bold text-[#05b0ac] uppercase tracking-widest mb-1.5">{{ $t('admin.need_help') || 'Need Help?' }}</p>
            <p class="text-[10px] font-bold text-slate-600 leading-relaxed">{{ $t('admin.support_desc') || 'Our support team is available 24/7' }}</p>
         </div>
      </div>

      <!-- Bottom Brand Refined -->
      <div class="p-6 mt-auto">
        <div class="p-4 rounded-2xl bg-slate-950 shadow-2xl relative group overflow-hidden">
          <div class="absolute -right-4 -top-4 w-14 h-14 bg-[#05b0ac]/10 blur-2xl rounded-full group-hover:scale-150 transition-transform duration-700"></div>
          <div class="relative flex items-center justify-between">
            <div class="flex flex-col">
              <span class="text-[7px] font-bold text-[#05b0ac] uppercase tracking-[0.3em] mb-0.5 opacity-70">{{ $t('layout.powered_by_label') }}</span>
              <span class="text-[10px] font-bold text-white tracking-tighter">DZQR {{ $t('layout.platform') }}</span>
            </div>
            <div class="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center border border-white/5 transition-all duration-500 group-hover:bg-white/10">
              <span class="text-white text-[10px]">⚡</span>
            </div>
          </div>
        </div>
      </div>
    </aside>

    <!-- Overlay for mobile sidebar -->
    <Transition enter-active-class="transition duration-300" enter-from-class="opacity-0" enter-to-class="opacity-100"
      leave-active-class="transition duration-200" leave-from-class="opacity-100" leave-to-class="opacity-0">
      <div v-if="sidebarOpen" @click="sidebarOpen = false"
        class="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-30 lg:hidden" />
    </Transition>

    <!-- Main Content -->
    <main class="mt-16 p-6 md:p-8 lg:p-10 h-[calc(100vh-4rem)] overflow-y-auto scroll-smooth bg-slate-50/50" :class="$i18n.locale === 'ar' ? 'lg:mr-72' : 'lg:ml-72'">
      <div class="max-w-[1400px] mx-auto">
        <slot />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useAuth, useI18n, useRoute } from '#imports'
const { user, restaurant, restaurants, logout, switchRestaurant } = useAuth()
const { t, locale } = useI18n()
const route = useRoute()
const sidebarOpen = ref(false)
const restDropdownOpen = ref(false)

// Helper to get name safely
function getRestaurantName(r: any) {
  const name = r?.name
  if (!name) return t('admin.restaurant_name')
  if (typeof name === 'string') {
    try {
      const parsed = JSON.parse(name)
      return parsed.ar || parsed.fr || parsed.en || name
    } catch {
      return name
    }
  }
  if (typeof name === 'object') return (name as any).ar || (name as any).fr || (name as any).en || t('admin.restaurant')
  return name
}

function handleRestaurantSwitch(id: number) {
  switchRestaurant(id)
  restDropdownOpen.value = false
}

const userInitial = computed(() => {
  return user.value?.name?.charAt(0)?.toUpperCase() || '?'
})

// Close sidebar on route change
watch(() => route.path, () => { sidebarOpen.value = false })

const menuItems = computed(() => {
  return [
    {
      label: t('admin.dashboard'),
      path: '/admin',
      icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>',
    },
    {
      label: t('admin.my_restaurants'),
      path: '/admin/menu',
      icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>',
    }
  ]
})

function handleLogout() {
  logout()
}
</script>
