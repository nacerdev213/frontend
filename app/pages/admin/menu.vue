<template>
  <div class="max-w-[1400px] mx-auto py-12">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16 group">
      <div>
        <h2 class="text-4xl font-extrabold text-slate-900 tracking-tight mb-2 transition-colors duration-500">
          {{ $t('admin.my_restaurants') }}
        </h2>
        <p class="text-[11px] text-slate-400 font-bold uppercase tracking-[0.25em] opacity-80">{{ $t('admin.manage_portfolio_subtitle') || 'Organize and grow your restaurant network' }}</p>
      </div>
      <button @click="showCreateRestaurantModal = true"
        class="inline-flex items-center gap-4 bg-slate-900 text-white px-10 py-4.5 rounded-2xl font-bold uppercase text-[10px] tracking-widest hover:bg-[#05b0ac] transition-all duration-500 shadow-2xl shadow-slate-200 group/add">
        <span class="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center group-hover/add:rotate-12 transition-all duration-500">
          <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4" /></svg>
        </span>
        <span>{{ $t('admin.create_restaurant_title') }}</span>
      </button>
    </div>


    <!-- Restaurants List -->
    <div v-if="loading" class="flex justify-center p-32">
      <div class="relative w-12 h-12">
        <div class="absolute inset-0 border-4 border-slate-100 rounded-full"></div>
        <div class="absolute inset-0 border-4 border-[#05b0ac] border-t-transparent rounded-full animate-spin"></div>
      </div>
    </div>

    <div v-else-if="allRestaurants.length === 0" class="bg-white rounded-2xl border border-slate-100 p-12 text-center shadow-xl shadow-slate-200/40 max-w-xl mx-auto">
      <div class="w-20 h-20 rounded-xl bg-slate-50 flex items-center justify-center mx-auto mb-6 shadow-inner group">
        <svg class="w-8 h-8 text-slate-200 group-hover:text-[#05b0ac] transition-colors duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      </div>
      <h3 class="text-xl font-extrabold text-slate-900 mb-3 tracking-tight">{{ $t('admin.no_restaurants_yet') }}</h3>
      <p class="text-slate-400 font-bold mb-8 max-w-xs mx-auto uppercase text-[8px] tracking-widest leading-loose opacity-80">{{ $t('admin.create_first_restaurant_desc') || 'Your portfolio is empty. Start by creating your first restaurant brand today.' }}</p>
      <button @click="showCreateRestaurantModal = true"
        class="px-8 py-3.5 bg-[#05b0ac] text-white rounded-xl font-bold uppercase text-[9px] tracking-widest hover:bg-[#049692] transition-all duration-500 shadow-2xl shadow-[#05b0ac]/20">
        {{ $t('admin.setup_now') || 'Setup First Restaurant' }}
      </button>
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
      <div v-for="rest in allRestaurants" :key="rest.id" class="group relative bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-slate-200/60 hover:-translate-y-1.5 transition-all duration-700 overflow-hidden">
        
        <!-- Premium Hero Header -->
        <div class="h-32 bg-slate-50 relative overflow-hidden">
           <div class="absolute inset-0 opacity-[0.03] scale-125 rotate-12">
              <svg class="w-full h-full" fill="currentColor" viewBox="0 0 100 100"><rect width="100" height="100" fill="url(#grid2)" /><defs><pattern id="grid2" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" stroke-width="0.5"/></pattern></defs></svg>
           </div>
           
           <NuxtLink :to="`/admin/restaurant/${rest.id}/manage`" 
             class="absolute top-4 end-4 w-9 h-9 bg-white/90 backdrop-blur-xl rounded-xl border border-slate-100 shadow-sm flex items-center justify-center text-slate-400 hover:text-[#05b0ac] hover:rotate-90 transition-all duration-500 z-10">
             <svg class="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
               <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
             </svg>
           </NuxtLink>

           <!-- Logo Container -->
           <div class="absolute -bottom-8 inset-x-0 flex justify-center">
              <div class="w-20 h-20 rounded-xl bg-white border-[4px] border-white overflow-hidden shadow-xl group-hover:scale-105 transition-transform duration-700 relative">
                  <img v-if="rest.logo" :src="rest.logo" class="w-full h-full object-cover" />
                  <div v-else class="w-full h-full bg-slate-50 flex items-center justify-center">
                      <svg class="w-8 h-8 text-slate-100" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9s2.015-9 4.5-9m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" /></svg>
                  </div>
                  <div class="absolute top-1 right-1 w-2 h-2 bg-green-500 rounded-full border-[2px] border-white animate-pulse"></div>
              </div>
           </div>
        </div>

        <div class="pt-12 px-8 pb-6 text-center border-b border-slate-50">
          <h4 class="text-lg font-extrabold text-slate-900 tracking-tight truncate mb-1">{{ t_attr(rest.name) }}</h4>
          <div class="flex items-center justify-center gap-2">
             <span class="px-2 py-0.5 bg-slate-100 text-slate-700 rounded-full text-[7px] font-bold uppercase tracking-widest">{{ rest.slug }}</span>
             <span v-if="rest.theme" class="text-[7px] font-bold text-[#05b0ac] uppercase tracking-widest opacity-80 italic">#{{ rest.theme.name }}</span>
          </div>
        </div>

        <div class="px-8 py-5 grid gap-3.5 bg-slate-50/30" :class="rest.has_basic_pro ? 'grid-cols-3' : 'grid-cols-2'">
           <div class="bg-white p-3.5 rounded-xl border border-slate-100 shadow-sm hover:border-[#05b0ac] transition-colors group/stat cursor-default">
              <div class="flex items-center justify-between mb-1.5">
                 <div class="w-7 h-7 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 group-hover/stat:text-[#05b0ac] transition-colors">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
                 </div>
                 <span class="text-base font-extrabold text-slate-900">{{ rest.menus_count || 0 }}</span>
              </div>
              <p class="text-[7px] font-bold text-slate-400 uppercase tracking-widest">{{ $t('admin.menus') }}</p>
           </div>
           
           <div class="bg-white p-3.5 rounded-xl border border-slate-100 shadow-sm hover:border-[#05b0ac] transition-colors group/stat cursor-default">
              <div class="flex items-center justify-between mb-1.5">
                 <div class="w-7 h-7 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 group-hover/stat:text-[#05b0ac] transition-colors">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                 </div>
                 <span class="text-base font-extrabold text-slate-900">{{ rest.cards_count || 0 }}</span>
              </div>
              <p class="text-[7px] font-bold text-slate-400 uppercase tracking-widest">{{ $t('admin.qr_cards') || 'QR Cards' }}</p>
           </div>
           
           <div v-if="rest.has_basic_pro" class="bg-white p-3.5 rounded-xl border border-slate-100 shadow-sm hover:border-[#05b0ac] transition-colors group/stat cursor-default">
              <div class="flex items-center justify-between mb-1.5">
                 <div class="w-7 h-7 rounded-lg bg-orange-50 flex items-center justify-center text-orange-500 group-hover/stat:text-orange-600 transition-colors">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                 </div>
                 <span class="text-base font-extrabold text-slate-900">{{ rest.tables_count || 0 }}</span>
              </div>
              <p class="text-[7px] font-bold text-slate-400 uppercase tracking-widest">{{ $t('admin.tables') }}</p>
           </div>
        </div>

        <div class="px-8 py-3.5 border-t border-slate-50 flex items-center gap-3.5 bg-white">
           <button @click="previewUrl(`/${rest.slug}`)" class="flex-[3] flex items-center justify-center gap-2 px-4 py-3 bg-[#05b0ac] text-white rounded-xl font-bold text-[8px] uppercase tracking-widest transition-all duration-500 shadow-lg shadow-[#05b0ac]/10 hover:bg-[#049692] hover:shadow-xl group/preview">
              <svg class="w-3.5 h-3.5 text-white/70 group-hover/preview:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>{{ $t('admin.live_view') }}</span>
           </button>
           
           <NuxtLink :to="`/admin/restaurant/${rest.id}/manage`" class="flex-1 flex items-center justify-center w-11 h-11 bg-slate-950 text-white rounded-xl hover:bg-[#05b0ac] transition-all shadow-xl hover:shadow-[#05b0ac]/20 group/manage">
              <svg class="w-4.5 h-4.5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" /></svg>
           </NuxtLink>
        </div>
      </div>
    </div>

    <!-- Create Restaurant Professional Wizard Refined -->
    <div v-if="showCreateRestaurantModal" class="fixed inset-0 bg-slate-900/90 z-[100] flex items-center justify-center p-4 backdrop-blur-md transition-all duration-500">
      <div class="bg-white rounded-2xl w-full max-w-xl overflow-hidden shadow-2xl animate-in zoom-in duration-500 relative">
        
        <!-- Progress Bar -->
        <div class="absolute top-0 left-0 right-0 h-1 flex gap-1 px-8 pt-8">
           <div v-for="s in 5" :key="s" class="h-full flex-1 rounded-full transition-all duration-700" 
             :class="currentStep >= s ? 'bg-[#05b0ac]' : 'bg-slate-100'"></div>
        </div>

        <div class="p-8 md:p-12 pt-20">
          
          <!-- Step 1: QR Card Claims -->
          <div v-if="currentStep === 1" class="animate-in slide-in-from-right duration-700">
            <div class="w-16 h-16 rounded-2xl bg-slate-900 text-white flex items-center justify-center shadow-2xl mx-auto mb-8 group cursor-pointer hover:bg-[#05b0ac] transition-colors duration-500">
                <svg class="w-8 h-8 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1l-3 3m3-3l3 3m-9-4v10c0 1.1.9 2 2 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" /></svg>
            </div>
            <h3 class="text-2xl font-extrabold text-slate-900 mb-2 text-center tracking-tight">{{ $t('admin.activate_qr_title') }}</h3>
            <p class="text-[9px] text-slate-400 text-center mb-8 font-bold uppercase tracking-[0.2em] opacity-80">{{ $t('admin.activate_qr_subtitle') }}</p>
            
            <div class="space-y-3.5 max-h-[280px] overflow-y-auto px-1 custom-scrollbar">
               <div v-for="(qr, idx) in newRestaurant.qr_uuids" :key="idx" class="flex gap-3 items-center">
                  <div class="flex-1 relative group">
                    <input v-model="newRestaurant.qr_uuids[idx]" class="form-input pr-12 text-xs py-3 rounded-xl" :placeholder="$t('admin.uuid_placeholder')" />
                    <button @click="openScanner(idx)" class="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-[#05b0ac] transition-colors">
                       <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    </button>
                  </div>
                  <button v-if="newRestaurant.qr_uuids.length > 1" @click="removeQrInput(idx)" class="w-10 h-10 rounded-xl bg-red-50 text-red-400 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all duration-300">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
               </div>
               <button @click="addQrInput" class="w-full py-4 border-2 border-dashed border-slate-100 rounded-xl text-slate-300 text-[9px] font-bold uppercase tracking-widest hover:border-[#05b0ac] hover:text-[#05b0ac] transition-all">
                 + {{ $t('admin.add_qr_code') }}
               </button>
            </div>
          </div>

          <!-- Step 2: Brand Identity -->
          <div v-if="currentStep === 2" class="animate-in slide-in-from-right duration-700">
            <div class="w-16 h-16 rounded-2xl bg-slate-900 text-white flex items-center justify-center shadow-2xl mx-auto mb-8">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" /></svg>
            </div>
            <h3 class="text-2xl font-extrabold text-slate-900 mb-2 text-center tracking-tight">{{ $t('admin.restaurant_name') }}</h3>
            <p class="text-[9px] text-slate-400 text-center mb-10 font-bold uppercase tracking-[0.2em] opacity-80">{{ $t('admin.all_languages') }}</p>
            
            <div class="space-y-4">
               <div class="space-y-1.5">
                 <label class="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1">{{ $t('admin.name_en') }}</label>
                 <input v-model="newRestaurant.name_en" class="form-input text-xs py-3 rounded-xl" placeholder="e.g. Luna Mediterranean" />
               </div>
               <div class="space-y-1.5 text-end">
                 <label class="text-[8px] font-black text-slate-400 uppercase tracking-widest mr-1 ml-0">{{ $t('admin.name_ar') }}</label>
                 <input v-model="newRestaurant.name_ar" dir="rtl" class="form-input text-end text-sm py-3 rounded-xl" placeholder="مثلاً: مطعم القمر" />
               </div>
               <div class="space-y-1.5">
                 <label class="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1">{{ $t('admin.name_fr') }}</label>
                 <input v-model="newRestaurant.name_fr" class="form-input text-xs py-3 rounded-xl" placeholder="ex: Luna Méditerranée" />
               </div>
            </div>
          </div>

          <!-- Step 3: Initial Menu Creation -->
          <div v-if="currentStep === 3" class="animate-in slide-in-from-right duration-700">
            <div class="w-16 h-16 rounded-2xl bg-[#05b0ac] text-white flex items-center justify-center shadow-2xl mx-auto mb-8 shadow-[#05b0ac]/20">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
            </div>
            <h3 class="text-2xl font-extrabold text-slate-900 mb-2 text-center tracking-tight">{{ $t('admin.create_menu_btn') }}</h3>
            <p class="text-[9px] text-slate-400 text-center mb-10 font-bold uppercase tracking-[0.2em] opacity-80">{{ $t('admin.manage_items_categories') }}</p>
            
            <div class="space-y-3.5">
               <label class="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1 opacity-80">{{ $t('admin.menu_management') }}</label>
               <input v-model="newRestaurant.menu_name" class="w-full bg-slate-50 border border-slate-100 rounded-xl px-6 py-4 text-base font-bold outline-none focus:border-[#05b0ac] focus:bg-white transition-all shadow-inner" placeholder="e.g. Main Dinner Menu" />
               <p class="text-[10px] text-slate-400 font-bold px-2 leading-relaxed italic">💡 {{ $t('admin.pro_tip_desc') }}</p>
            </div>
          </div>

          <!-- Step 4: Theme Selection -->
          <div v-if="currentStep === 4" class="animate-in slide-in-from-right duration-700">
            <div class="w-16 h-16 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-2xl mx-auto mb-8 shadow-indigo-100">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" /></svg>
            </div>
            <h3 class="text-2xl font-extrabold text-slate-900 mb-2 text-center tracking-tight">{{ $t('admin.choose_theme') }}</h3>
            <p class="text-[9px] text-slate-400 text-center mb-10 font-bold uppercase tracking-[0.2em] opacity-80">{{ $t('admin.customize_look') }}</p>
            
            <div class="grid grid-cols-2 gap-4 max-h-[260px] overflow-y-auto px-1 custom-scrollbar">
               <button v-for="theme in allThemes" :key="theme.id" 
                 @click="newRestaurant.theme_id = theme.id"
                 class="group relative rounded-xl overflow-hidden border-[3px] transition-all duration-500"
                 :class="newRestaurant.theme_id === theme.id ? 'border-[#05b0ac] scale-95 shadow-2xl shadow-[#05b0ac]/10' : 'border-slate-50 hover:border-slate-100'">
                 <img :src="theme.preview_image" class="w-full h-24 object-cover group-hover:scale-110 transition-transform duration-700" />
                 <div class="p-3 bg-white text-center">
                    <p class="text-[9px] font-bold uppercase tracking-widest text-slate-900">{{ theme.name }}</p>
                 </div>
                 <div v-if="newRestaurant.theme_id === theme.id" class="absolute top-3 right-3 w-6 h-6 bg-[#05b0ac] text-white rounded-full flex items-center justify-center shadow-lg animate-in zoom-in">
                    <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" /></svg>
                 </div>
               </button>
            </div>
          </div>

          <!-- Step 5: Final Confirmation -->
          <div v-if="currentStep === 5" class="animate-in slide-in-from-right duration-700">
            <div class="w-16 h-16 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shadow-2xl mx-auto mb-8 shadow-emerald-100">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
            </div>
            <h3 class="text-2xl font-extrabold text-slate-900 mb-2 text-center tracking-tight">{{ $t('admin.finish') }}</h3>
            <p class="text-[9px] text-slate-400 text-center mb-8 font-bold uppercase tracking-[0.2em] opacity-80">{{ $t('admin.finish_and_setup') }}</p>
            
            <div class="bg-slate-50 rounded-2xl p-6 space-y-3.5 border border-slate-100">
               <div class="flex justify-between items-center pb-2.5 border-b border-slate-200/50">
                  <span class="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Brand</span>
                  <span class="text-xs font-bold text-slate-900">{{ newRestaurant.name_en }}</span>
               </div>
               <div class="flex justify-between items-center pb-2.5 border-b border-slate-200/50">
                  <span class="text-[9px] font-bold text-slate-400 uppercase tracking-widest">QR Cards</span>
                  <span class="text-xs font-bold text-slate-900">{{ newRestaurant.qr_uuids.filter(u => u).length }} connected</span>
               </div>
               <div class="flex justify-between items-center pb-2.5 border-b border-slate-200/50">
                  <span class="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Initial Menu</span>
                  <span class="text-xs font-bold text-slate-900">{{ newRestaurant.menu_name || 'N/A' }}</span>
               </div>
               <div class="flex justify-between items-center">
                  <span class="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Theme</span>
                  <span class="text-xs font-bold text-[#05b0ac]">{{ allThemes.find(t => t.id === newRestaurant.theme_id)?.name }}</span>
               </div>
            </div>
          </div>

          <!-- Navigation -->
          <div class="flex gap-5 mt-12">
             <button v-if="currentStep === 1" @click="showCreateRestaurantModal = false" class="flex-1 py-4 text-slate-400 font-bold uppercase text-[9px] tracking-widest hover:text-slate-900 transition-colors">{{ $t('admin.cancel') }}</button>
             <button v-else @click="currentStep--" class="flex-1 py-4 text-slate-400 font-bold uppercase text-[9px] tracking-widest hover:text-slate-900 transition-colors">{{ $t('admin.back') }}</button>
             
             <button v-if="currentStep < 5" @click="currentStep++" 
               :disabled="(currentStep === 1 && !newRestaurant.qr_uuids.some(u => u)) || (currentStep === 2 && (!newRestaurant.name_en || !newRestaurant.name_ar)) || (currentStep === 3 && !newRestaurant.menu_name)" 
               class="flex-[2] py-4 bg-slate-950 text-white rounded-xl font-bold uppercase text-[10px] tracking-widest hover:bg-[#05b0ac] hover:shadow-2xl hover:shadow-[#05b0ac]/20 transition-all duration-500 disabled:opacity-20">
                {{ $t('admin.next_step') }}
              </button>
             
             <button v-else @click="handleCreate" :disabled="submitting" class="flex-[2] py-4 bg-[#05b0ac] text-white rounded-xl font-bold uppercase text-[10px] tracking-widest hover:bg-[#049692] shadow-2xl shadow-[#05b0ac]/20 transition-all duration-500 disabled:opacity-30 flex items-center justify-center gap-3">
                <span v-if="submitting" class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                <span>{{ submitting ? $t('admin.creating') : $t('admin.finish') }}</span>
             </button>
          </div>
        </div>
      </div>
      <!-- Camera Scanner Overlay -->
      <QrScanner v-if="showScanner" @scan="handleScan" @close="showScanner = false" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useApi, useTranslate, useI18n, useSwal } from '#imports'

definePageMeta({ layout: 'admin' })

const api = useApi()
const { t } = useI18n()
const { t_attr } = useTranslate()
const { error: swalError } = useSwal()

const allRestaurants = ref<any[]>([])
const allThemes = ref<any[]>([])
const loading = ref(true)
const submitting = ref(false)
const showCreateRestaurantModal = ref(false)
const showScanner = ref(false)
const scanningIndex = ref(-1)
const currentStep = ref(1)

const newRestaurant = ref({ 
  name_en: '', 
  name_ar: '', 
  name_fr: '', 
  qr_uuids: [''], 
  menu_name: '', 
  theme_id: null as number | null 
})

// Reset step when modal is opened
watch(showCreateRestaurantModal, (val) => {
  if (val) {
    currentStep.value = 1
    newRestaurant.value = { name_en: '', name_ar: '', name_fr: '', qr_uuids: [''], menu_name: '', theme_id: allThemes.value[0]?.id || null }
  }
})

function openScanner(index: number) {
  scanningIndex.value = index
  showScanner.value = true
}

function handleScan(uuid: string) {
  if (scanningIndex.value !== -1) {
    newRestaurant.value.qr_uuids[scanningIndex.value] = uuid
  }
  showScanner.value = false
  scanningIndex.value = -1
}

async function fetchInitialData() {
  loading.value = true
  try {
    const [restaurants, themes] = await Promise.all([
      api.get('/restaurants'),
      api.get('/themes')
    ])
    allRestaurants.value = restaurants
    allThemes.value = themes
    if (themes.length > 0) newRestaurant.value.theme_id = themes[0].id
  } catch (e) {
    console.error('Failed to fetch initial data', e)
  } finally {
    loading.value = false
  }
}

function addQrInput() {
  newRestaurant.value.qr_uuids.push('')
}

function removeQrInput(index: number) {
  if (newRestaurant.value.qr_uuids.length > 1) {
    newRestaurant.value.qr_uuids.splice(index, 1)
  }
}

async function handleCreate() {
  submitting.value = true
  try {
    const payload = {
      restaurant_name: { 
        en: newRestaurant.value.name_en, 
        ar: newRestaurant.value.name_ar, 
        fr: newRestaurant.value.name_fr 
      },
      qr_code_uuids: newRestaurant.value.qr_uuids.filter(u => u.trim() !== ''),
      menu_name: newRestaurant.value.menu_name,
      theme_id: newRestaurant.value.theme_id
    }
    
    const res = await api.post('/restaurant/create', payload) as any
    showCreateRestaurantModal.value = false
    currentStep.value = 1
    // Refresh list
    fetchInitialData()
    // Redirect to the new manage hub for this restaurant
    navigateTo(`/admin/restaurant/${res.restaurant?.id || res.id}/manage`)
  } catch (e: any) {
    swalError(e.response?.data?.message || 'Failed to create')
  } finally {
    submitting.value = false
  }
}

function previewUrl(url: string) {
  window.open(url, '_blank')
}

onMounted(fetchInitialData)
</script>

<style scoped>
.animate-shine {
  animation: shine 2s infinite;
}
@keyframes shine {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}
</style>
