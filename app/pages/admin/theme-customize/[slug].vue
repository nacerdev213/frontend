<template>
  <div class="max-w-7xl mx-auto pb-20 px-4 md:px-0">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 animate-in fade-in slide-in-from-top-4 duration-700">
      <div>
        <h2 class="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter mb-3">
          {{ $t('admin.design_studio.title') }} — <span class="text-[#05b0ac] capitalize">{{ slug }}</span>
        </h2>
        <p class="text-slate-500 text-base md:text-lg font-medium flex items-center gap-2">
          <span class="w-2 h-2 rounded-full bg-[#05b0ac] animate-pulse"></span>
          {{ pageDescription }}
        </p>
      </div>
      <div class="flex items-center gap-4">
        <NuxtLink :to="restaurantId ? `/admin/restaurant/${restaurantId}/manage` : '/admin/themes'" 
          class="px-8 py-4 rounded-2xl text-xs font-black uppercase tracking-widest border border-slate-200 text-slate-500 hover:bg-slate-50 transition-all flex items-center gap-2 shadow-sm bg-white">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          {{ $t('admin.back') }}
        </NuxtLink>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
      <!-- Settings Sidebar -->
      <div class="lg:col-span-8 space-y-8 animate-in fade-in slide-in-from-left-4 duration-700 delay-150">
        <!-- Tab Navigation -->
        <div class="flex p-1.5 bg-slate-100/80 backdrop-blur-md rounded-[2.5rem] w-fit mb-4 border border-slate-200/50 overflow-x-auto no-scrollbar scroll-smooth pe-10 md:pe-0">
          <button v-for="tab in tabs" :key="tab.id" @click="activeTab = tab.id"
            :class="activeTab === tab.id ? 'bg-white text-slate-900 shadow-lg scale-105' : 'text-slate-500 hover:text-slate-700'"
            class="px-8 py-3.5 text-[10px] font-black uppercase tracking-widest transition-all rounded-[2rem] flex items-center gap-2 whitespace-nowrap whitespace-nowrap">
            <span v-html="tab.icon" class="w-4 h-4"></span>
            {{ $t(`admin.design_studio.tabs.${tab.id}`) }}
          </button>
        </div>

        <!-- 🎨 Colors Tab -->
        <div v-if="activeTab === 'colors'" class="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <!-- Curated Palettes -->
          <section class="bg-white p-8 md:p-10 rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden relative group">
             <div class="absolute -right-12 -top-12 w-32 h-32 bg-[#05b0ac]/5 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-1000"></div>
            <h3 class="text-xs font-black text-slate-400 uppercase tracking-[0.25em] mb-8 relative">{{ $t('admin.design_studio.curated_palettes') }}</h3>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4 relative">
              <button v-for="palette in palettes" :key="palette.name" 
                @click="applyPalette(palette)"
                class="group p-4 rounded-[2rem] border-2 border-slate-50 hover:border-[#05b0ac]/30 hover:bg-[#05b0ac]/5 transition-all text-left bg-slate-50/30">
                <div class="flex h-12 mb-3 rounded-xl overflow-hidden shadow-md group-hover:rotate-1 transition-transform">
                  <div class="flex-1" :style="{ background: palette.colors.primary_color }"></div>
                  <div class="flex-1" :style="{ background: palette.colors.accent_color }"></div>
                  <div class="flex-1" :style="{ background: palette.colors.card_bg }"></div>
                </div>
                <span class="text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:text-slate-900 transition-colors">{{ palette.name }}</span>
              </button>
            </div>
          </section>

          <!-- Custom Colors Grid -->
          <section class="bg-white p-8 md:p-10 rounded-[3rem] border border-slate-100 shadow-sm relative overflow-hidden group">
            <div class="absolute -left-12 -bottom-12 w-32 h-32 bg-slate-50 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-1000"></div>
            <h3 class="text-xs font-black text-slate-400 uppercase tracking-[0.25em] mb-8 relative">{{ $t('admin.design_studio.custom_colors') }}</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
              <div v-for="(label, key) in colorFields" :key="key" class="group/field">
                <div class="flex items-center justify-between mb-3 px-1">
                  <span class="text-[10px] font-black uppercase tracking-widest text-slate-500 group-hover/field:text-[#05b0ac] transition-colors">{{ $t(label) }}</span>
                  <span class="text-[10px] font-mono font-bold text-slate-400 uppercase tabular-nums">{{ form[key] }}</span>
                </div>
                <div class="flex gap-3">
                  <div class="w-14 h-14 rounded-2xl relative overflow-hidden border-2 border-slate-100 shadow-sm group-hover/field:border-[#05b0ac]/20 transition-all">
                    <input type="color" v-model="form[key]" class="absolute inset-0 w-[200%] h-[200%] -translate-x-1/4 -translate-y-1/4 cursor-pointer" />
                  </div>
                  <input type="text" v-model="form[key]" class="flex-1 bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-sm font-black uppercase tabular-nums focus:bg-white focus:ring-4 focus:ring-[#05b0ac]/10 focus:border-[#05b0ac] outline-none transition-all shadow-sm" />
                </div>
              </div>
            </div>
          </section>
        </div>

        <!-- ✍️ Typography Tab -->
        <div v-if="activeTab === 'fonts'" class="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <section class="bg-white p-8 md:p-10 rounded-[3rem] border border-slate-100 shadow-sm relative group overflow-hidden">
             <div class="absolute -right-12 -bottom-12 w-32 h-32 bg-[#05b0ac]/5 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-1000"></div>
            <h3 class="text-xs font-black text-slate-400 uppercase tracking-[0.25em] mb-8 relative">{{ $t('admin.design_studio.font_selection') }}</h3>
            <div class="space-y-12 relative">
              <div v-for="type in ['font_heading', 'font_body']" :key="type" class="space-y-4">
                <label class="text-[10px] font-black uppercase tracking-widest text-slate-500 px-1">{{ $t(`admin.design_studio.${type}`) }}</label>
                <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <button v-for="font in fontLibrary" :key="font.name" 
                    @click="form[type] = font.family"
                    :class="form[type] === font.family ? 'border-[#05b0ac] bg-[#05b0ac]/5 text-[#05b0ac] ring-4 ring-[#05b0ac]/10' : 'border-slate-50 hover:border-slate-200 text-slate-500 bg-slate-50/50'"
                    class="p-6 rounded-[2.5rem] border-2 transition-all text-center">
                    <span :style="{ fontFamily: font.family }" class="text-xl block mb-2">{{ font.name }}</span>
                    <span class="text-[8px] font-black uppercase tracking-tighter opacity-50">{{ font.category }}</span>
                  </button>
                  <!-- Manual Input -->
                  <div class="md:col-span-1 border-2 border-dashed border-slate-200 rounded-[2.5rem] p-4 flex flex-col justify-center gap-2 hover:border-[#05b0ac]/50 transition-colors bg-slate-50/30">
                    <input v-model="form[type]" :placeholder="$t('admin.design_studio.custom_font')" class="w-full bg-white rounded-xl px-4 py-3 text-[10px] font-black outline-none border border-slate-100 focus:border-[#05b0ac] shadow-sm uppercase tabular-nums" />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <!-- 📱 Layout Tab -->
        <div v-if="activeTab === 'layout'" class="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <section class="bg-white p-8 md:p-10 rounded-[3rem] border border-slate-100 shadow-sm relative group overflow-hidden">
             <div class="absolute -left-12 -top-12 w-32 h-32 bg-[#05b0ac]/5 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-1000"></div>
            <h3 class="text-xs font-black text-slate-400 uppercase tracking-[0.25em] mb-8 relative">{{ $t('admin.design_studio.layout_structure') }}</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-12 relative">
              <!-- Item Display Toggle -->
              <div class="space-y-6">
                <label class="text-[10px] font-black uppercase tracking-widest text-slate-500 block px-1">{{ $t('admin.design_studio.item_view_style') }}</label>
                <div class="flex gap-4">
                  <button v-for="style in ['list', 'grid']" :key="style"
                    @click="form.item_style = style"
                    :class="form.item_style === style ? 'bg-[#05b0ac] text-white' : 'bg-slate-50 text-slate-400'"
                    class="flex-1 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all">
                    {{ $t(`admin.design_studio.${style}`) }}
                  </button>
                </div>
              </div>

               <!-- Image visibility -->
               <div class="space-y-6 flex items-center justify-between p-8 bg-slate-50/50 rounded-[2.5rem] border border-slate-100">
                 <div class="space-y-1">
                   <label class="text-[10px] font-black uppercase tracking-widest text-slate-500 block">{{ $t('admin.design_studio.show_item_images') }}</label>
                   <p class="text-[8px] font-bold text-slate-400 uppercase">{{ $t('admin.design_studio.show_images_desc') }}</p>
                 </div>
                 <button @click="form.show_images = !form.show_images" 
                    :class="form.show_images ? 'bg-[#05b0ac]' : 'bg-slate-300'" 
                    class="w-12 h-6 rounded-full relative transition-colors shadow-inner">
                    <div :class="form.show_images ? 'translate-x-6' : 'translate-x-1'" class="absolute top-1 w-4 h-4 bg-white rounded-full transition-transform"></div>
                 </button>
               </div>
            </div>
          </section>
        </div>

        <!-- 🏢 Header Tab -->
        <div v-if="activeTab === 'header'" class="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <section class="bg-white p-8 md:p-10 rounded-[3rem] border border-slate-100 shadow-sm relative group overflow-hidden">
             <div class="absolute -right-12 -top-12 w-32 h-32 bg-[#05b0ac]/5 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-1000"></div>
            <h3 class="text-xs font-black text-slate-400 uppercase tracking-[0.25em] mb-8 relative">{{ $t('admin.design_studio.header_branding') }}</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-12 relative">
              <!-- Header Alignment -->
              <div class="space-y-6">
                <label class="text-[10px] font-black uppercase tracking-widest text-slate-500 block px-1">{{ $t('admin.design_studio.header_alignment') }}</label>
                <div class="flex gap-4">
                  <button v-for="align in ['left', 'center']" :key="align"
                    @click="form.header_align = align"
                    :class="form.header_align === align ? 'bg-[#05b0ac] text-white shadow-lg' : 'bg-slate-50 text-slate-400'"
                    class="flex-1 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all">
                    {{ $t(`admin.design_studio.${align}`) }}
                  </button>
                </div>
              </div>

               <!-- Banner Toggle -->
               <div class="space-y-6 flex items-center justify-between p-8 bg-slate-50/50 rounded-[2.5rem] border border-slate-100">
                 <div class="space-y-1">
                   <label class="text-[10px] font-black uppercase tracking-widest text-slate-500 block">{{ $t('admin.design_studio.immersive_banner') }}</label>
                   <p class="text-[8px] font-bold text-slate-400 uppercase">{{ $t('admin.design_studio.banner_desc') }}</p>
                 </div>
                 <button @click="form.show_banner = !form.show_banner" 
                    :class="form.show_banner ? 'bg-[#05b0ac]' : 'bg-slate-300'" 
                    class="w-12 h-6 rounded-full relative transition-colors shadow-inner">
                    <div :class="form.show_banner ? 'translate-x-6' : 'translate-x-1'" class="absolute top-1 w-4 h-4 bg-white rounded-full transition-transform"></div>
                 </button>
               </div>
               
               <!-- Custom Multi-Lingual Tagline -->
               <div class="space-y-6 md:col-span-2 pt-8 border-t border-slate-100/50">
                 <div>
                   <label class="text-[10px] font-black uppercase tracking-widest text-slate-500 block">{{ $t('admin.design_studio.custom_tagline') }}</label>
                   <p class="text-[8px] font-bold text-slate-400 uppercase mt-1.5">{{ $t('admin.design_studio.custom_tagline_desc') }}</p>
                 </div>
                 <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                   <div class="relative group">
                      <input v-model="form.tagline.ar" type="text" class="w-full bg-slate-50/50 border border-slate-100 rounded-2xl px-5 py-4 text-xs font-bold text-slate-900 outline-none focus:bg-white focus:border-[#05b0ac] focus:ring-4 focus:ring-[#05b0ac]/10 transition-all text-right" placeholder="مثال: الإصدار التراثي" dir="rtl">
                      <div class="absolute top-0 right-4 -translate-y-1/2 bg-white px-2 py-0.5 rounded-full text-[8px] font-black text-[#05b0ac] uppercase tracking-widest border border-slate-100">AR</div>
                   </div>
                   <div class="relative group">
                      <input v-model="form.tagline.en" type="text" class="w-full bg-slate-50/50 border border-slate-100 rounded-2xl px-5 py-4 text-xs font-bold text-slate-900 outline-none focus:bg-white focus:border-[#05b0ac] focus:ring-4 focus:ring-[#05b0ac]/10 transition-all font-sans" placeholder="Ex: Heritage Edition" dir="ltr">
                      <div class="absolute top-0 right-4 -translate-y-1/2 bg-white px-2 py-0.5 rounded-full text-[8px] font-black text-[#05b0ac] uppercase tracking-widest border border-slate-100">EN</div>
                   </div>
                   <div class="relative group">
                      <input v-model="form.tagline.fr" type="text" class="w-full bg-slate-50/50 border border-slate-100 rounded-2xl px-5 py-4 text-xs font-bold text-slate-900 outline-none focus:bg-white focus:border-[#05b0ac] focus:ring-4 focus:ring-[#05b0ac]/10 transition-all font-sans" placeholder="Ex: Édition Héritage" dir="ltr">
                      <div class="absolute top-0 right-4 -translate-y-1/2 bg-white px-2 py-0.5 rounded-full text-[8px] font-black text-[#05b0ac] uppercase tracking-widest border border-slate-100">FR</div>
                   </div>
                 </div>
               </div>
            </div>
          </section>
        </div>

        <!-- 🧭 Navigation Tab -->
        <div v-if="activeTab === 'navigation'" class="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <section class="bg-white p-8 md:p-10 rounded-[3rem] border border-slate-100 shadow-sm relative group overflow-hidden">
             <div class="absolute -right-12 -bottom-12 w-32 h-32 bg-[#05b0ac]/5 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-1000"></div>
            <h3 class="text-xs font-black text-slate-400 uppercase tracking-[0.25em] mb-8 relative">{{ $t('admin.design_studio.navigation_styles') }}</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-12 relative">
              <!-- Nav Style -->
              <div class="space-y-6">
                <label class="text-[10px] font-black uppercase tracking-widest text-slate-500 block px-1">{{ $t('admin.design_studio.category_nav_style') }}</label>
                <div class="flex gap-4">
                  <button v-for="style in ['pills', 'underline', 'minimal']" :key="style"
                    @click="form.nav_style = style"
                    :class="form.nav_style === style ? 'bg-[#05b0ac] text-white' : 'bg-slate-50 text-slate-400'"
                    class="flex-1 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all">
                    {{ $t(`admin.design_studio.${style}`) }}
                  </button>
                </div>
              </div>

               <!-- Sticky effect -->
               <div class="space-y-6 flex items-center justify-between p-8 bg-slate-50/50 rounded-[2.5rem] border border-slate-100">
                 <div class="space-y-1">
                   <label class="text-[10px] font-black uppercase tracking-widest text-slate-500 block">{{ $t('admin.design_studio.sticky_navigation') }}</label>
                   <p class="text-[8px] font-bold text-slate-400 uppercase">{{ $t('admin.design_studio.sticky_desc') }}</p>
                 </div>
                 <button @click="form.sticky_nav = !form.sticky_nav" 
                    :class="form.sticky_nav ? 'bg-[#05b0ac]' : 'bg-slate-300'" 
                    class="w-12 h-6 rounded-full relative transition-colors shadow-inner">
                    <div :class="form.sticky_nav ? 'translate-x-6' : 'translate-x-1'" class="absolute top-1 w-4 h-4 bg-white rounded-full transition-transform"></div>
                 </button>
               </div>
            </div>
          </section>
        </div>

        <!-- ✨ Extra Effects Tab -->
        <div v-if="activeTab === 'effects'" class="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <section class="bg-white p-8 md:p-10 rounded-[3rem] border border-slate-100 shadow-sm relative group overflow-hidden">
             <div class="absolute -left-12 -top-12 w-32 h-32 bg-[#05b0ac]/5 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-1000"></div>
            <h3 class="text-xs font-black text-slate-400 uppercase tracking-[0.25em] mb-8 relative">{{ $t('admin.design_studio.visual_effects') }}</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-12 relative">
              <!-- Border Radius slider -->
              <div class="space-y-8">
                <div class="flex items-center justify-between px-1">
                   <label class="text-[10px] font-black uppercase tracking-widest text-slate-500">{{ $t('admin.design_studio.border_radius') }}</label>
                   <span class="px-3 py-1 bg-slate-100 rounded-full text-[10px] font-mono font-bold text-slate-600">{{ form.border_radius || 24 }}px</span>
                </div>
                <div class="relative pt-2">
                    <input type="range" min="0" max="48" step="1" v-model="form.border_radius" 
                      class="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-[#05b0ac] shadow-inner" />
                    <div class="flex justify-between mt-4 text-[8px] font-black text-slate-300 uppercase tracking-widest px-1">
                       <span>Sharp</span>
                       <span>Medium</span>
                       <span>Round</span>
                    </div>
                </div>
              </div>
              
              <!-- Glassmorphism toggle -->
              <div class="space-y-6 flex items-center justify-between p-8 bg-slate-50/50 rounded-[2.5rem] border border-slate-100 hover:bg-slate-50 transition-colors">
                 <div class="space-y-1">
                   <label class="text-[10px] font-black uppercase tracking-widest text-slate-500 block">{{ $t('admin.design_studio.glassmorphism') }}</label>
                   <p class="text-[8px] font-bold text-slate-400 uppercase leading-relaxed max-w-[140px]">{{ $t('admin.design_studio.glass_desc') }}</p>
                 </div>
                 <button @click="form.glass_effect = !form.glass_effect" 
                    :class="form.glass_effect ? 'bg-[#05b0ac] ring-4 ring-[#05b0ac]/20' : 'bg-slate-300'" 
                    class="w-14 h-7 rounded-full relative transition-all duration-300">
                    <div :class="form.glass_effect ? 'translate-x-7' : 'translate-x-1'" 
                      class="absolute top-1 w-5 h-5 bg-white rounded-full transition-transform shadow-lg"></div>
                 </button>
              </div>
            </div>
          </section>
        </div>

        <!-- Actions -->
        <div class="sticky bottom-8 z-10 flex items-center gap-4 bg-slate-900/90 backdrop-blur-2xl p-4 rounded-[3rem] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.3)] group">
          <button @click="save" :disabled="saving" 
            class="flex-1 px-10 py-5 bg-[#05b0ac] text-white rounded-[2rem] font-black uppercase text-xs tracking-[0.2em] hover:bg-[#038b88] hover:shadow-[0_0_30px_rgba(5,176,172,0.4)] transition-all disabled:opacity-50 flex items-center justify-center gap-4 active:scale-95">
            <svg v-if="!saving" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
            <span v-else class="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
             {{ saving ? $t('admin.design_studio.saving') : $t('admin.design_studio.save_design') }}
          </button>
          <button @click="resetPreview" 
            class="px-8 py-5 bg-white/10 text-white rounded-[2rem] font-black uppercase text-xs tracking-[0.2em] hover:bg-white/20 transition-all border border-white/10 active:scale-95">
            {{ $t('admin.design_studio.reset') }}
          </button>
        </div>
      </div>

      <!-- Live Preview Sticky Column -->
      <div class="lg:col-span-4 animate-in fade-in zoom-in-95 duration-700 delay-300">
        <div class="sticky top-24 space-y-6">
          <div class="bg-slate-900 p-10 rounded-[4rem] border border-slate-800 shadow-2xl relative overflow-hidden group shadow-[0_50px_100px_-20px_rgba(0,0,0,0.4)]">
            <!-- Background Decorative Blur -->
            <div class="absolute -right-20 -top-20 w-48 h-48 bg-[#05b0ac]/30 rounded-full blur-[80px] group-hover:scale-125 transition-transform duration-1000"></div>
            
            <div class="flex items-center justify-between mb-10 relative z-10">
               <div>
                  <h3 class="text-[10px] font-black text-white/50 uppercase tracking-[0.2em] mb-3">{{ $t('admin.design_studio.immersive_preview') }}</h3>
                  <div class="flex p-1 bg-slate-800/50 backdrop-blur-md rounded-full border border-slate-700/50">
                    <button v-for="mode in ['mobile', 'desktop']" :key="mode" @click="previewMode = mode"
                      :class="previewMode === mode ? 'bg-[#05b0ac] text-white shadow-lg' : 'text-slate-500 hover:text-slate-400'" 
                      class="p-2 transition-all rounded-full">
                      <span v-if="mode === 'mobile'"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg></span>
                      <span v-else><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg></span>
                    </button>
                  </div>
               </div>
                   <div class="flex items-center gap-1.5 px-3 py-1 bg-green-500/10 rounded-full border border-green-500/20">
                    <span class="text-[8px] font-black text-green-500 uppercase">{{ $t('admin.design_studio.live') }}</span>
                    <div class="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)] animate-pulse"></div>
             </div>
           </div>

            <!-- Full Preview Trigger Overlay -->
            <div class="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900/40 backdrop-blur-sm rounded-[4rem]">
              <button @click="showFullPreview = true" 
                class="px-6 py-3 bg-white text-slate-900 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-2xl hover:scale-105 transition-transform">
                {{ $t('admin.design_studio.open_full_preview') }}
              </button>
            </div>

            <!-- Device Frame Immersive -->
            <div class="transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] relative z-10" :class="previewMode === 'mobile' ? 'max-w-[280px] mx-auto' : 'w-full'">
              <div class="bg-white rounded-[3.5rem] overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] border-4 border-slate-800 flex flex-col relative" 
                :class="previewMode === 'mobile' ? 'aspect-[9/19]' : 'aspect-video'"
                :style="previewSettings">
                
                <!-- In-Preview Header -->
                <div class="p-8 pb-12 relative overflow-hidden transition-all duration-500" 
                  :class="[form.header_align === 'center' ? 'text-center' : 'text-left']"
                  :style="{ 
                    background: form.primary_color, 
                    color: getContrast(form.primary_color),
                    minHeight: form.show_banner ? '180px' : 'auto'
                  }">
                   <!-- Glass overlay if enabled -->
                   <div v-if="form.glass_effect" class="absolute inset-0 bg-white/20 backdrop-blur-lg"></div>
                   
                   <!-- Show banner background if enabled -->
                   <div v-if="form.show_banner" class="absolute inset-0 bg-gradient-to-br from-black/20 to-black/60 z-0"></div>

                   <div class="relative z-10">
                    <div class="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md mb-8 flex items-center justify-center text-2xl shadow-xl border border-white/20 group-hover:rotate-12 transition-transform duration-500 overflow-hidden"
                      :class="{'mx-auto': form.header_align === 'center'}">
                      <img v-if="themeMockData.logo" :src="getAssetUrl(themeMockData.logo)" class="w-full h-full object-contain p-2" />
                      <span v-else>🥗</span>
                    </div>
                    <h3 class="text-3xl font-black tracking-tighter mb-2 leading-none" :style="{ fontFamily: form.font_heading }">{{ themeMockData.name }}</h3>
                    <p class="text-[10px] font-black opacity-60 uppercase tracking-[0.2em]" :style="{ fontFamily: form.font_body }">{{ $t('preview.since_1994') }}</p>
                   </div>
                </div>
                
                <!-- In-Preview Body -->
                <div class="flex-1 p-6 -mt-8 bg-white rounded-t-[3.5rem] shadow-[0_-20px_40px_rgba(0,0,0,0.1)] relative z-10 overflow-y-auto custom-scrollbar">
                  <div class="grid gap-4" :class="form.item_style === 'grid' ? 'grid-cols-2' : 'grid-cols-1'">
                    <div v-for="i in (form.item_style === 'grid' ? 4 : 2)" :key="i" class="p-4 border transition-all duration-300 hover:scale-[1.02]" 
                      :style="{ 
                        background: form.card_bg, 
                        borderRadius: (form.border_radius || 24) + 'px', 
                        borderColor: form.accent_color + '15',
                        boxShadow: '0 8px 30px rgba(0,0,0,0.03)'
                      }">
                      <div class="flex flex-col gap-4" :class="form.item_style === 'list' ? 'flex-row items-center' : ''">
                        <div v-if="form.show_images" class="shrink-0 aspect-square bg-slate-100 rounded-[1.25rem] flex items-center justify-center text-3xl shadow-inner group-hover/card:scale-110 transition-transform"
                          :class="form.item_style === 'grid' ? 'w-full' : 'w-16 h-16'">
                          {{ i % 2 === 0 ? '🍔' : '🍝' }}
                        </div>
                        <div class="flex-1 min-w-0">
                          <div class="text-sm font-black text-slate-900 mb-0.5 truncate" :style="{ fontFamily: form.font_heading }">{{ i % 2 === 0 ? 'Royal Wagyu' : 'Truffle Pasta' }}</div>
                          <div v-if="form.item_style === 'list'" class="text-[10px] font-bold text-slate-400 leading-snug mb-2 line-clamp-2" :style="{ fontFamily: form.font_body }">{{ $t('preview.item_desc') }}</div>
                          <div class="text-xs font-black tracking-tighter" :style="{ color: form.accent_color }">$24.00</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- Sample Button -->
                  <div class="pt-4 px-2 pb-2">
                    <div class="w-full py-4 rounded-[1.25rem] flex items-center justify-center text-[10px] font-black uppercase tracking-[0.2em] shadow-xl transition-all active:scale-95" 
                      :style="{ 
                        background: form.accent_color, 
                        color: getContrast(form.accent_color), 
                        borderRadius: (form.border_radius || 24) + 'px',
                        boxShadow: `0 10px 25px ${form.accent_color}33`
                      }">
                      {{ $t('admin.add_to_cart') }}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <!-- Meta Overlay -->
            <div class="mt-10 pt-8 border-t border-slate-800 text-center relative z-10">
              <p class="text-[9px] font-black text-slate-500 uppercase tracking-[0.25em]">{{ $t('admin.design_studio.auto_responsive_layout') }}</p>
            </div>
          </div>
          
          <div class="bg-white p-8 rounded-[3.5rem] border border-slate-100 flex items-center gap-5 shadow-sm hover:shadow-md transition-shadow group">
             <div class="w-14 h-14 bg-[#05b0ac]/10 rounded-[1.5rem] flex items-center justify-center text-[#05b0ac] group-hover:bg-[#05b0ac] group-hover:text-white transition-all duration-500 shadow-inner">
               <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
             </div>
             <div class="flex-1">
                <p class="text-xs font-black text-slate-900 uppercase tracking-widest mb-1">{{ $t('admin.design_studio.design_ai') }}</p>
                <p class="text-[10px] font-bold text-slate-500 leading-relaxed uppercase tracking-tight">{{ $t('admin.design_studio.design_ai_desc') }}</p>
             </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 🌌 Immersive Full Preview Studio -->
    <Transition name="modal">
      <div v-if="showFullPreview" class="fixed inset-0 z-[100] bg-[#020617]/95 backdrop-blur-3xl flex flex-col overflow-hidden">
        <!-- Modern Studio Header -->
        <div class="flex items-center justify-between px-10 py-8 border-b border-white/5 relative z-20 bg-slate-950/20 backdrop-blur-xl">
          <div class="flex items-center gap-12">
            <div class="flex flex-col">
              <h3 class="text-white font-black uppercase tracking-[0.4em] text-[10px] mb-2 opacity-40">{{ $t('admin.design_studio.immersive_preview') }}</h3>
              <div class="flex items-center gap-3">
                <span class="text-white font-black text-2xl tracking-tighter">{{ slug }}</span>
                <span class="px-3 py-1 bg-[#05b0ac]/10 text-[#05b0ac] rounded-lg text-[9px] font-black uppercase tracking-widest border border-[#05b0ac]/20 shadow-[0_0_20px_rgba(5,176,172,0.1)]">Studio Mode</span>
              </div>
            </div>
            
            <div class="h-12 w-px bg-white/10 mx-2"></div>

            <!-- Enhanced Mode Switcher -->
            <div class="flex p-1.5 bg-white/5 rounded-[1.5rem] border border-white/10 shadow-2xl backdrop-blur-md">
              <button v-for="mode in ['mobile', 'desktop']" :key="mode" @click="previewMode = mode"
                :class="previewMode === mode ? 'bg-white text-slate-950 shadow-[0_10px_30px_rgba(255,255,255,0.2)] scale-105' : 'text-white/40 hover:text-white/60'" 
                class="px-8 py-3 transition-all duration-500 rounded-[1.25rem] flex items-center gap-3 text-[10px] font-black uppercase tracking-widest">
                <span v-if="mode === 'mobile'"><svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg></span>
                <span v-else><svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg></span>
                {{ mode }}
              </button>
            </div>
          </div>

          <div class="flex items-center gap-6">
            <button @click="save" class="px-10 py-4 bg-[#05b0ac] text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-[0_15px_40px_rgba(5,176,172,0.3)] hover:shadow-[0_20px_50px_rgba(5,176,172,0.5)] hover:scale-105 active:scale-95 transition-all flex items-center gap-3">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" /></svg>
              Apply Changes
            </button>
            <button @click="showFullPreview = false" class="w-14 h-14 rounded-full bg-white/5 text-white flex items-center justify-center hover:bg-white/10 transition-all border border-white/10 group shadow-2xl">
              <svg class="w-6 h-6 group-hover:rotate-90 transition-transform duration-500" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
        </div>

        <!-- Studio Workbench -->
        <div class="flex-1 flex flex-col gap-12 p-8 lg:p-12 overflow-hidden items-center justify-center relative bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat opacity-[0.98]">
          <!-- Layered Atmospheric Decoration -->
          <div class="absolute inset-0 z-0 pointer-events-none opacity-40">
            <div class="absolute -top-40 -left-40 w-[800px] h-[800px] bg-[#05b0ac]/20 rounded-full blur-[180px] animate-pulse"></div>
            <div class="absolute -bottom-40 -right-40 w-[800px] h-[800px] bg-indigo-500/20 rounded-full blur-[180px] delay-1000"></div>
          </div>

          <!-- The Real-Pro Device Stage -->
          <div class="relative z-10 transition-all duration-1000 ease-[cubic-bezier(0.23,1,0.32,1)] flex items-center justify-center w-full h-full max-h-[75vh]"
            :class="previewMode === 'mobile' ? 'max-w-[420px]' : 'max-w-[85vw]'">
            
            <!-- Professional Mockup Container -->
            <div class="relative bg-[#020617] rounded-[3.5rem] lg:rounded-[4.5rem] border-[10px] lg:border-[14px] border-slate-950 shadow-[0_60px_120px_-20px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.08)] overflow-hidden transition-all duration-700 hover:shadow-[0_80px_150px_-20px_rgba(0,0,0,1)] flex flex-col w-full h-full"
              :style="{ aspectRatio: previewMode === 'mobile' ? '393 / 852' : 'auto' }">
              
              <!-- Desktop Browser Chrome Overlay -->
              <div v-if="previewMode === 'desktop'" class="h-10 lg:h-14 bg-slate-900 border-b border-white/5 flex items-center px-4 lg:px-6 gap-4 lg:gap-6 relative z-50 shrink-0">
                <div class="flex gap-2">
                  <div class="w-2.5 lg:w-3 h-2.5 lg:h-3 rounded-full bg-[#ff5f56]"></div>
                  <div class="w-2.5 lg:w-3 h-2.5 lg:h-3 rounded-full bg-[#ffbd2e]"></div>
                  <div class="w-2.5 lg:w-3 h-2.5 lg:h-3 rounded-full bg-[#27c93f]"></div>
                </div>
                <!-- URL Bar -->
                <div class="flex-1 max-w-xl mx-auto h-6 lg:h-8 bg-black/40 rounded-lg lg:rounded-xl border border-white/5 flex items-center px-4 gap-2 lg:gap-3">
                  <svg class="w-3 h-3 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                  <span class="text-[8px] lg:text-[9px] font-bold text-slate-500 tracking-[0.1em] uppercase overflow-hidden whitespace-nowrap">https://{{ slug || 'restaurant' }}.dzqr.me/menu</span>
                </div>
              </div>

              <!-- Mobile Dynamic Island -->
               <div v-if="previewMode === 'mobile'" class="absolute top-2 left-1/2 -translate-x-1/2 w-32 h-7 lg:w-36 lg:h-8 bg-black rounded-[1rem] lg:rounded-[1.25rem] z-[100] flex items-center justify-between px-4 lg:px-6 border border-white/5 shadow-2xl group/island transition-all duration-500">
                  <div class="w-1.5 h-1.5 rounded-full bg-[#05b0ac]"></div>
                  <div class="flex gap-1.5">
                     <div class="w-1 h-1 rounded-full bg-white/20"></div>
                     <div class="w-3 h-1 bg-white/10 rounded-full"></div>
                  </div>
               </div>

              <!-- Main Content Injection -->
              <div class="flex-1 overflow-y-auto custom-scrollbar bg-white" :style="previewSettings">
                  <!-- Premium Custom Header -->
                  <div class="p-8 lg:p-16 pb-12 lg:pb-24 relative overflow-hidden flex flex-col justify-end min-h-[250px] lg:min-h-[350px] transition-all duration-1000 group/header"
                    :class="[form.header_align === 'center' ? 'text-center items-center' : 'text-left items-start']"
                    :style="{ background: form.primary_color, color: getContrast(form.primary_color) }">
                      <div v-if="form.show_banner" class="absolute inset-0 z-0">
                         <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent z-10 transition-opacity duration-1000 group-hover/header:opacity-80"></div>
                         <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=2074&auto=format&fit=crop" 
                           class="w-full h-full object-cover opacity-90 scale-100 group-hover/header:scale-110 transition-transform duration-[30s]" />
                      </div>
                      <div v-if="form.glass_effect" class="absolute inset-0 z-10 bg-white/10 backdrop-blur-2xl border-b border-white/10"></div>
                      <div class="relative z-20 animate-in fade-in slide-in-from-bottom-8 duration-1000">
                        <div class="w-20 h-20 lg:w-32 lg:h-32 rounded-[2.5rem] lg:rounded-[3.5rem] bg-white/20 backdrop-blur-3xl border border-white/20 shadow-2xl flex items-center justify-center p-4 lg:p-6 mb-6 lg:mb-10 overflow-hidden"
                           :class="{'mx-auto': form.header_align === 'center'}">
                           <img v-if="themeMockData.logo" :src="getAssetUrl(themeMockData.logo)" class="w-full h-full object-contain" />
                           <span v-else class="text-4xl">🥗</span>
                         </div>
                         <h1 class="text-3xl lg:text-5xl font-black tracking-tighter mb-2 lg:mb-4 leading-none" :style="{ fontFamily: form.font_heading }">{{ themeMockData.name }}</h1>
                         <p class="text-[10px] lg:text-[12px] font-black uppercase tracking-[0.4em] opacity-80" :style="{ fontFamily: form.font_body }">Haute Cuisine</p>
                      </div>
                  </div>

                  <!-- Unified Content Flow -->
                   <div class="px-6 lg:px-10 py-10 lg:py-16 -mt-10 bg-white rounded-t-[3.5rem] lg:rounded-t-[5rem] relative z-30 shadow-[0_-30px_60px_-15px_rgba(0,0,0,0.1)] min-h-screen">
                      <div class="flex gap-6 lg:gap-10 mb-10 lg:mb-16 overflow-x-auto no-scrollbar scroll-smooth pb-4 border-b border-slate-50 sticky top-0 bg-white/80 backdrop-blur-xl z-10">
                        <div v-for="(cat, idx) in ['Starters', 'Signatures', 'Garden', 'Sommelier', 'Patisserie']" :key="cat" 
                          class="whitespace-nowrap pb-4 text-[10px] lg:text-[12px] font-black uppercase tracking-[0.2em] relative group cursor-pointer transition-all"
                          :class="idx === 1 ? 'text-[#05b0ac]' : 'text-slate-300 hover:text-slate-500'">
                          {{ cat }}
                          <div v-if="idx === 1" class="absolute bottom-0 left-0 w-full h-1 bg-[#05b0ac] rounded-full"></div>
                        </div>
                      </div>

                      <div class="grid gap-6 lg:gap-10" :class="[
                        previewMode === 'mobile' ? (form.item_style === 'grid' ? 'grid-cols-2 gap-4' : 'grid-cols-1') : 
                        (form.item_style === 'grid' ? 'grid-cols-3 gap-8' : 'grid-cols-2')
                      ]">
                        <div v-for="(item, i) in themeMockData.items" :key="i" class="group/card flex flex-col gap-4 lg:gap-6 p-4 lg:p-6 transition-all duration-700"
                          :style="{ background: form.card_bg, borderRadius: (form.border_radius || 24) + 'px', border: '1px solid ' + form.accent_color + '10' }">
                          <div v-if="form.show_images" class="aspect-square bg-slate-50 rounded-[1.8rem] lg:rounded-[2.5rem] overflow-hidden relative shadow-inner">
                             <img :src="getAssetUrl(item.img)" class="w-full h-full object-cover transition-transform duration-1000 group-hover/card:scale-110" />
                          </div>
                          <div class="flex-1">
                             <h4 class="text-base lg:text-xl font-black text-slate-900 mb-1" :style="{ fontFamily: form.font_heading }">{{ item.name }}</h4>
                             <p class="text-[10px] lg:text-xs font-bold text-slate-400 mb-4 line-clamp-2" :style="{ fontFamily: form.font_body }">Sensory journey through crafted flavors.</p>
                             <div class="flex items-center justify-between">
                                <span class="text-sm lg:text-lg font-black tracking-tight" :style="{ color: form.accent_color }">32.00 {{ $t('common.currency') }}</span>
                                <div class="w-8 h-8 rounded-xl flex items-center justify-center text-white shadow-lg active:scale-90" :style="{ background: form.accent_color }">+</div>
                             </div>
                          </div>
                        </div>
                      </div>
                   </div>
              </div>
            </div>
          </div>

          <!-- Modern Bottom-Floating Design Intelligence HUD -->
          <div class="absolute bottom-6 lg:bottom-10 left-1/2 -translate-x-1/2 z-[150] w-[90%] max-w-4xl animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
             <div class="bg-slate-950/80 backdrop-blur-3xl border border-white/10 p-5 lg:px-12 lg:py-6 rounded-full shadow-[0_30px_100px_rgba(0,0,0,0.8)] flex items-center justify-between gap-8 lg:gap-12">
                <!-- Harmony Segment -->
                <div class="flex items-center gap-4 lg:gap-8 flex-1">
                   <div class="flex flex-col">
                      <span class="text-[7px] lg:text-[8px] font-black text-white/30 uppercase tracking-[0.3em] mb-1">UX Score</span>
                      <span class="text-xs lg:text-sm font-black" :class="accessibilityScore > 75 ? 'text-emerald-400' : 'text-amber-400'">{{ accessibilityScore }}%</span>
                   </div>
                   <div class="flex-1 h-1 lg:h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/5">
                      <div class="h-full transition-all duration-1000 ease-out" :class="accessibilityScore > 75 ? 'bg-emerald-400' : 'bg-amber-400'" :style="{ width: accessibilityScore + '%' }"></div>
                   </div>
                </div>

                <!-- Palette Segment (Desktop Only) -->
                <div class="hidden md:flex items-center gap-6 border-x border-white/5 px-10">
                   <div class="flex gap-2.5">
                      <div class="w-4 h-4 rounded-full border border-white/10 shadow-lg" :style="{ background: form.primary_color }"></div>
                      <div class="w-4 h-4 rounded-full border border-white/10 shadow-lg" :style="{ background: form.accent_color }"></div>
                      <div class="w-4 h-4 rounded-full border border-white/10 shadow-lg" :style="{ background: form.card_bg }"></div>
                   </div>
                   <span class="text-[8px] font-black text-white/20 uppercase tracking-[0.2em] pointer-events-none">Harmony Panel</span>
                </div>

                <!-- Branding Segment -->
                <div class="flex items-center gap-3 shrink-0">
                   <div class="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.8)] animate-pulse"></div>
                   <span class="text-[8px] lg:text-[9px] font-black text-white/60 uppercase tracking-[0.4em] whitespace-nowrap">DZQR Studio AI</span>
                </div>
             </div>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter, useI18n, useTheme, useApi, useHead, useRuntimeConfig } from '#imports'

definePageMeta({ layout: 'admin', middleware: ['auth'] })

const route = useRoute()
const router = useRouter()
const { t } = useI18n()
const slug = route.params.slug as string
const api = useApi()
const config = useRuntimeConfig()
const restaurantId = computed(() => route.query.restaurantId as string | undefined)
const restaurantName = ref('')

function getAssetUrl(path: string) {
  if (!path) return ''
  if (path.startsWith('http')) return path
  const base = config.public.apiBase.replace(/\/api\/?$/, '')
  return `${base}${path.startsWith('/') ? '' : '/'}${path}`
}

useHead({ title: `${t('admin.design_studio.title')}: ${slug} — DZQR` })

const activeTab = ref('colors')
const previewMode = ref('mobile')
const saving = ref(false)
const showFullPreview = ref(false)

const tabs = [
  { id: 'colors', icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"></path></svg>' },
  { id: 'fonts', icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 1.082A18.081 18.081 0 0110.12 13M9 21l3-3m0 0l3 3m-3-3V8"></path></svg>' },
  { id: 'layout', icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path></svg>' },
  { id: 'navigation', icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-7-7 7-7m8 14l7-7-7-7"></path></svg>' },
  { id: 'header', icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"></path></svg>' },
  { id: 'effects', icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a2 2 0 00-1.96 1.414l-.477 2.387a2 2 0 00.547 1.022l1.657 1.657a2 2 0 002.828 0l1.657-1.657z"></path></svg>' }
]

const palettes = [
  { name: 'Luxury Gold', colors: { primary_color: '#0a0a0a', accent_color: '#c5a059', secondary_color: '#1a1a1a', card_bg: '#141414' } },
  { name: 'Clean Mint', colors: { primary_color: '#ffffff', accent_color: '#05b0ac', secondary_color: '#f8fafc', card_bg: '#ffffff' } },
  { name: 'Royal Sunset', colors: { primary_color: '#2d1e3e', accent_color: '#fa8c16', secondary_color: '#3b2b4e', card_bg: '#332545' } },
  { name: 'Organic Fresh', colors: { primary_color: '#fdfcf0', accent_color: '#4caf50', secondary_color: '#f5f7f2', card_bg: '#ffffff' } },
  { name: 'Pop Retro', colors: { primary_color: '#fff1f2', accent_color: '#e11d48', secondary_color: '#ffe4e6', card_bg: '#ffffff' } },
  { name: 'Navy Blue', colors: { primary_color: '#0f172a', accent_color: '#38bdf8', secondary_color: '#1e293b', card_bg: '#1e293b' } },
  { name: 'Coffee Cream', colors: { primary_color: '#fdf5e6', accent_color: '#8b4513', secondary_color: '#fffaf0', card_bg: '#ffffff' } },
  { name: 'Dark Mode', colors: { primary_color: '#121212', accent_color: '#bb86fc', secondary_color: '#1e1e1e', card_bg: '#1e1e1e' } }
]

const fontLibrary = [
  { name: 'Inter', family: "'Inter', sans-serif", category: 'Modern' },
  { name: 'Playfair', family: "'Playfair Display', serif", category: 'Luxury' },
  { name: 'Montserrat', family: "'Montserrat', sans-serif", category: 'Geometric' },
  { name: 'Lora', family: "'Lora', serif", category: 'Elegant' },
  { name: 'Outfit', family: "'Outfit', sans-serif", category: 'Tech' },
  { name: 'Cinzel', family: "'Cinzel', serif", category: 'Classic' },
  { name: 'Poppins', family: "'Poppins', sans-serif", category: 'Friendly' },
  { name: 'Syne', family: "'Syne', sans-serif", category: 'Creative' }
]

// Scroll lock for modal
import { watch } from 'vue'
watch(showFullPreview, (val) => {
  if (val) document.body.style.overflow = 'hidden'
  else document.body.style.overflow = ''
})

const form = ref<any>({
  primary_color: '#ffffff',
  secondary_color: '#f8fafc',
  accent_color: '#05b0ac',
  card_bg: '#ffffff',
  font_heading: "'Inter', sans-serif",
  font_body: "'Inter', sans-serif",
  border_radius: 24,
  glass_effect: false,
  item_style: 'list',
  show_images: true,
  header_align: 'left',
  show_banner: false,
  nav_style: 'pills',
  sticky_nav: true,
  tagline: { ar: '', en: '', fr: '' }
})

const colorFields = {
  primary_color: 'admin.design_studio.color_primary',
  secondary_color: 'admin.design_studio.color_secondary',
  accent_color: 'admin.design_studio.color_accent',
  card_bg: 'admin.design_studio.color_card_bg'
}

const themeMockData = computed(() => {
  const data: Record<string, any> = {
    'traditional': {
      name: 'Al-Andalus Cuisine',
      logo: '/storage/seeders/trad_logo.webp',
      items: [
        { name: 'Couscous Royal', icon: '🍲', img: '/storage/seeders/couscous.webp' },
        { name: 'Moroccan Tea', icon: '🫖', img: '/storage/seeders/mint_tea.webp' }
      ]
    },
    'fast-food': {
      name: 'Burgers Express',
      logo: '/storage/seeders/fast_logo.webp',
      items: [
        { name: 'Double Cheese Beast', icon: '🍔', img: '/storage/seeders/burger.webp' },
        { name: 'Spicy Wings', icon: '🍗', img: '/storage/seeders/wings.webp' }
      ]
    },
    'fine-dining': {
      name: 'Le Gourmet',
      logo: '/storage/seeders/fine_logo.webp',
      items: [
        { name: 'Wagyu Beef Filet', icon: '🥩', img: '/storage/seeders/steak.webp' },
        { name: 'Lava Chocolate', icon: '🍰', img: '/storage/seeders/dessert.webp' }
      ]
    },
    'cafe-bakery': {
      name: 'Digital Hub Cafe',
      logo: '/storage/seeders/cafe_logo.webp',
      items: [
        { name: 'Signature Latte', icon: '☕', img: '/storage/seeders/latte_item.webp' },
        { name: 'Fresh Croissant', icon: '🥐', img: '/storage/seeders/croissant_item.webp' }
      ]
    },
    'pizzeria': {
      name: 'Authentic Pizza',
      logo: '/storage/seeders/pizza_logo.webp',
      items: [
        { name: 'Classic Margherita', icon: '🍕', img: '/storage/seeders/pizza_menu_1.webp' },
        { name: 'Garlic Bread', icon: '🥖', img: '/storage/seeders/pizza_menu_2.webp' }
      ]
    },
    'seafood-sushi': {
      name: 'Neon Sushi Bar',
      logo: '/storage/seeders/sushi_logo.webp',
      items: [
        { name: 'Dragon Roll', icon: '🍣', img: '/storage/seeders/dragon_roll_item.webp' },
        { name: 'Salmon Nigiri', icon: '🍚', img: '/storage/seeders/sushi_platter_item.webp' }
      ]
    }
  }
  return data[slug] || { name: 'Maison Gourmet', logo: null, items: [] }
})

const mockImages = computed(() => {
  const themeData = themeMockData.value
  if (themeData.items && themeData.items.length > 0) {
    return themeData.items.map((item: any) => item.img)
  }
  return [
    'https://images.unsplash.com/photo-1567620905732-2d1ec7bb7445?q=80&w=1380&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1473093226795-af9932fe5856?q=80&w=2094&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=2080&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=2070&auto=format&fit=crop'
  ]
})

const previewSettings = computed(() => ({
  '--primary-color': form.value.primary_color,
  '--accent-color': form.value.accent_color,
  '--card-bg': form.value.card_bg,
}))

const pageDescription = computed(() => {
  if (restaurantId.value) return t('admin.design_studio.refining_identity') ||'Refining identity for one specific outlet.'
  return t('admin.design_studio.global_theme_adjust') || 'Modifying base styles for all users of this template.'
})

function applyPalette(palette: any) {
  Object.assign(form.value, palette.colors)
}

function getContrast(hex: string) {
  if (!hex || hex === 'transparent') return '#000'
  const c = hex.replace('#', '')
  const r = parseInt(c.substring(0, 2), 16)
  const g = parseInt(c.substring(2, 4), 16)
  const b = parseInt(c.substring(4, 6), 16)
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return luminance > 0.6 ? '#000' : '#fff'
}

const accessibilityScore = computed(() => {
  const hex = form.value.accent_color.replace('#', '')
  const r = parseInt(hex.substring(0, 2), 16)
  const g = parseInt(hex.substring(2, 4), 16)
  const b = parseInt(hex.substring(4, 6), 16)
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  
  // Higher score for better contrast on white/card_bg
  const cardHex = form.value.card_bg.replace('#', '')
  const cr = parseInt(cardHex.substring(0, 2), 16)
  const cg = parseInt(cardHex.substring(2, 4), 16)
  const cb = parseInt(cardHex.substring(4, 6), 16)
  const cardLuminance = (0.299 * cr + 0.587 * cg + 0.114 * cb) / 255
  
  const diff = Math.abs(luminance - cardLuminance)
  return Math.min(100, Math.round(diff * 140))
})

function resetPreview() {
  loadThemeData()
}

// Fetch theme settings from API
const loadThemeSettings = async () => {
    try {
        const res = await api.get('/restaurant/theme-settings', {
            params: { restaurant_id: restaurantId.value, theme: slug }
        }) as any
        
        if (res.data && res.data.settings) {
            // merge settings to ensure tagline object is present if old settings are missing it
            const loaded = res.data.settings;
            if (!loaded.tagline) loaded.tagline = { ar: '', en: '', fr: '' };
            form.value = { ...form.value, ...loaded }
            savedSettingsHtml.value = JSON.stringify(form.value)
        }
    } catch(e) {
        console.warn('No custom settings found, using defaults')
    }
}

async function save() {
  saving.value = true
  try {
    const payload = { custom_styles: form.value }
    if (restaurantId.value) {
      await api.put('/restaurant/appearance', { theme_slug: slug, theme_settings: form.value }, { headers: { 'X-Restaurant-ID': restaurantId.value } })
    } else {
      await api.put(`/themes/${slug}/customize`, payload)
    }
    router.push('/admin/themes')
  } catch (e) {
    console.error(e)
  } finally {
    saving.value = false
  }
}

async function loadThemeData() {
  try {
    const res: any = await api.get(`/themes/${slug}`)
    if (res && res.custom_styles) {
      Object.assign(form.value, res.custom_styles)
    }
    
    // If customizing for a specific restaurant, load their overrides
    if (restaurantId.value) {
      const restRes: any = await api.get('/restaurant', { headers: { 'X-Restaurant-ID': restaurantId.value } })
      if (restRes && restRes.theme_settings) {
        Object.assign(form.value, restRes.theme_settings)
      }
    }
  } catch (e) {}
}

onMounted(() => {
  loadThemeData()
  if (restaurantId.value) {
     api.get('/restaurant').then((res: any) => { storeRestaurantInfo(res) }).catch(() => {})
  }
})

function storeRestaurantInfo(res: any) {
  if (res && res.name) {
    restaurantName.value = typeof res.name === 'object' ? res.name.ar || res.name.en : res.name
  }
}
</script>

<style scoped>
.modal-enter-active, .modal-leave-active {
  transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
}
.modal-enter-from, .modal-leave-to {
  opacity: 0;
  backdrop-filter: blur(0px);
  transform: scale(1.05);
}

.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(0,0,0,0.05);
  border-radius: 100px;
}
.custom-scrollbar:hover::-webkit-scrollbar-thumb {
  background: rgba(0,0,0,0.1);
}

/* Glassmorphism range slider */
input[type=range] {
  -webkit-appearance: none;
  background: transparent;
}
input[type=range]::-webkit-slider-runnable-track {
  width: 100%;
  height: 6px;
  cursor: pointer;
  background: rgba(0,0,0,0.05);
  border-radius: 100px;
  border: none;
}
input[type=range]::-webkit-slider-thumb {
  height: 24px;
  width: 24px;
  border-radius: 50%;
  background: #05b0ac;
  cursor: pointer;
  -webkit-appearance: none;
  margin-top: -9px;
  border: 4px solid white;
  box-shadow: 0 10px 25px rgba(5,176,172,0.3);
  transition: all 0.3s ease;
}
input[type=range]:active::-webkit-slider-thumb {
  transform: scale(1.2);
  box-shadow: 0 15px 35px rgba(5,176,172,0.4);
}

/* Animation for the floating HUD */
@keyframes float {
  0% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(0px); }
}

.group\/hud {
  animation: float 6s ease-in-out infinite;
}

.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
