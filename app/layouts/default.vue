<template>
  <div class="min-h-screen flex flex-col bg-white" :dir="$i18n.locale === 'ar' ? 'rtl' : 'ltr'">
    <!-- Minimal Header -->
    <header class="bg-white/80 backdrop-blur-xl border-b border-slate-100 sticky top-0 z-50">
      <div class="max-w-7xl mx-auto flex items-center justify-between h-14 px-4 md:px-8">
        <NuxtLink to="/" class="flex items-center gap-2.5">
          <div
            class="w-8 h-8 bg-gradient-to-br from-[#05b0ac] to-[#048a87] rounded-xl flex items-center justify-center shadow-md shadow-[#05b0ac]/20">
            <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M3 10h18M3 6h18M3 14h18M3 18h18" />
            </svg>
          </div>
          <span class="font-black text-lg text-slate-800 tracking-tight">DZQR</span>
        </NuxtLink>
        <div class="flex items-center gap-3">
          <LanguageSwitcher />
          <NuxtLink to="/admin/login"
            class="text-sm font-bold text-slate-500 hover:text-[#05b0ac] transition-colors px-3 py-2 rounded-xl hover:bg-[#05b0ac]/5">
            {{ $t('layout.sign_in') }}
          </NuxtLink>
          <NuxtLink to="/admin/register"
            class="text-sm font-bold text-white bg-gradient-to-l from-[#05b0ac] to-[#048a87] px-5 py-2.5 rounded-2xl hover:shadow-lg hover:shadow-[#05b0ac]/25 transition-all duration-300 hover:-translate-y-0.5">
            {{ $t('layout.start_now') }}
          </NuxtLink>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="flex-1">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="bg-slate-900 text-white mt-auto">
      <div class="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <!-- Brand -->
          <div>
            <div class="flex items-center gap-2.5 mb-4">
              <div
                class="w-9 h-9 bg-gradient-to-br from-[#05b0ac] to-[#048a87] rounded-xl flex items-center justify-center">
                <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M3 10h18M3 6h18M3 14h18M3 18h18" />
                </svg>
              </div>
              <span class="font-black text-lg">DZQR</span>
            </div>
            <p class="text-sm text-slate-400 leading-relaxed">
              منصة متكاملة للمطاعم — قوائم رقمية، طلبات عبر QR، وإدارة ذكية.
            </p>
          </div>

          <!-- Links -->
          <div>
            <h4 class="font-black text-sm mb-4 text-[#05b0ac]">{{ $t('layout.quick_links') }}</h4>
            <ul class="space-y-2">
              <li>
                <NuxtLink to="/admin/register" class="text-sm text-slate-400 hover:text-white transition-colors">{{ $t('create_account') }}</NuxtLink>
              </li>
              <li>
                <NuxtLink to="/admin/login" class="text-sm text-slate-400 hover:text-white transition-colors">{{ $t('layout.sign_in') }}</NuxtLink>
              </li>
            </ul>
          </div>

          <!-- Features -->
          <div>
            <h4 class="font-black text-sm mb-4 text-[#05b0ac]">{{ $t('layout.features') }}</h4>
            <ul class="space-y-2">
              <li class="text-sm text-slate-400">{{ $t('layout.digital_menu') }}</li>
              <li class="text-sm text-slate-400">{{ $t('layout.orders_via_qr') }}</li>
              <li class="text-sm text-slate-400">{{ $t('layout.kitchen_display_system') }}</li>
              <li class="text-sm text-slate-400">{{ $t('layout.multiple_themes') }}</li>
            </ul>
          </div>
        </div>

        <div class="border-t border-slate-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <span class="text-xs text-slate-500">© {{ new Date().getFullYear() }} DZQR. {{ $t('layout.all_rights_reserved') }}</span>
          <div class="flex items-center gap-1">
            <span class="text-xs text-slate-500">{{ $t('layout.made_with') }}</span>
            <span class="text-red-400 text-sm">❤</span>
            <span class="text-xs text-slate-500">{{ $t('layout.in_algeria') }}</span>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>
