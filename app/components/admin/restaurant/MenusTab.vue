<template>
  <div class="animate-in fade-in slide-in-from-bottom-4 duration-700 space-y-10 pb-20">
    
    <!-- Section Title -->
    <div class="px-4">
      <h2 class="text-xl font-black text-slate-900 tracking-tight uppercase mb-0.5">{{ $t('admin.menu_management') }}</h2>
      <div class="flex items-center gap-2">
        <div class="w-1.5 h-1.5 rounded-full bg-[#05b0ac]"></div>
        <p class="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">{{ menus.length }} {{ $t('admin.menus_available') }}</p>
      </div>
    </div>

    <!-- The Menu Vault Explorer (New Switcher) -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 px-4">
       <div v-for="menu in menus" :key="menu.id" 
          @click="selectMenu(menu.id)"
          :class="['group cursor-pointer relative overflow-hidden rounded-3xl p-5 transition-all duration-700 h-32 flex flex-col justify-between border-2', 
          selectedMenuId === menu.id ? 'bg-slate-950 border-slate-950 shadow-xl shadow-slate-200 scale-105 z-10' : 'bg-white border-slate-100 hover:border-[#05b0ac]/30 shadow-sm hover:shadow-lg hover:-translate-y-1.5']">
          
          <!-- Background Pattern -->
          <div v-if="selectedMenuId === menu.id" class="absolute -right-12 -top-12 w-32 h-32 bg-[#05b0ac]/20 blur-3xl rounded-full"></div>
          
          <div class="flex items-start justify-between relative z-10">
             <div :class="['w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-500', 
                selectedMenuId === menu.id ? 'bg-[#05b0ac] text-white shadow-lg shadow-[#05b0ac]/40' : 'bg-slate-50 text-slate-400 group-hover:bg-[#05b0ac]/10 group-hover:text-[#05b0ac]']">
                <svg v-if="menu.type === 'digital'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2-2v14a2 2 0 002 2z" /></svg>
                <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
             </div>
             <div v-if="menu.is_active" class="flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#05b0ac]/10 border border-[#05b0ac]/20">
                <span class="w-1 h-1 rounded-full bg-[#05b0ac] animate-pulse"></span>
                <span class="text-[7px] font-black uppercase text-[#05b0ac] tracking-widest">Live</span>
             </div>
          </div>

          <div class="relative z-10">
             <h4 :class="['text-base font-black tracking-tight truncate mb-0.5 transition-colors', selectedMenuId === menu.id ? 'text-white' : 'text-slate-900']">{{ t_attr(menu.name) }}</h4>
             <p :class="['text-[8px] font-black uppercase tracking-[0.15em] opacity-60', selectedMenuId === menu.id ? 'text-[#05b0ac]' : 'text-slate-400']">{{ menu.type }} {{ $t('admin.menu_engine') }}</p>
          </div>
          
           <div @click.stop class="absolute bottom-5 right-5 flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-all z-20">
              <button @click="handleDeleteMenu(menu)" v-if="!menu.is_active"
                 class="w-8 h-8 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all flex items-center justify-center shadow-sm"
                 title="Delete">
                 <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
              </button>
              
              <button @click="handleToggleActive(menu)" v-if="!menu.is_active"
                 class="w-8 h-8 rounded-xl bg-[#05b0ac]/10 text-[#05b0ac] hover:bg-[#05b0ac] hover:text-white transition-all flex items-center justify-center shadow-sm"
                 title="Activate">
                 <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
              </button>

              <button @click="openEditMenu(menu)" 
                 :class="['w-8 h-8 rounded-xl transition-all flex items-center justify-center shadow-sm', selectedMenuId === menu.id ? 'bg-[#05b0ac] text-white' : 'bg-white text-slate-400 hover:bg-[#05b0ac] hover:text-white border border-slate-100']"
                 title="Edit">
                 <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
              </button>
           </div>
       </div>

       <!-- Add Menu Tile -->
       <button @click="openAddMenu" 
          class="group border-2 border-dashed border-slate-200 rounded-3xl p-5 h-32 flex flex-col items-center justify-center gap-3 hover:border-[#05b0ac] hover:bg-[#05b0ac]/5 transition-all duration-500 active:scale-95">
          <div class="w-9 h-9 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-[#05b0ac] group-hover:text-white transition-all">
             <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4" /></svg>
          </div>
          <span class="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 group-hover:text-[#05b0ac]">{{ $t('admin.add_menu') }}</span>
       </button>
    </div>

    <!-- Active Content Area -->
    <!-- The Explorer Modal (New Focused View) -->
    <div v-if="showExploreModal && selectedMenu" class="fixed inset-0 z-[100] flex items-center justify-center p-0 md:p-10 select-none">
       <!-- Backdrop with intense blur -->
       <div class="absolute inset-0 bg-slate-900/40 backdrop-blur-3xl animate-in fade-in duration-700" @click="showExploreModal = false"></div>
       
       <!-- Modal Container -->
       <div class="bg-slate-50 w-full h-full rounded-none md:rounded-3xl shadow-2xl relative z-10 overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-10 duration-500 border border-white/20 flex flex-col">
          
          <!-- Modal Toolbar -->
          <div class="px-6 py-4 bg-white/80 backdrop-blur-md border-b border-slate-100 flex items-center justify-between shrink-0">
             <div class="flex items-center gap-3">
                <div class="w-9 h-9 rounded-xl bg-slate-950 flex items-center justify-center text-white shadow-lg">
                   <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.168.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                </div>
                <div>
                   <h3 class="text-sm font-black text-slate-900 tracking-tight uppercase">{{ $t('admin.menu_management') }}</h3>
                   <p class="text-[8px] font-black text-[#05b0ac] uppercase tracking-[0.15em] opacity-80">{{ t_attr(selectedMenu.name) }}</p>
                </div>
             </div>
             <button @click="showExploreModal = false" class="px-5 py-2 bg-white text-slate-900 rounded-xl font-black uppercase text-[8px] tracking-widest shadow-sm border border-slate-100 hover:bg-slate-950 hover:text-white transition-all transform active:scale-95">
                Close ✕
             </button>
          </div>

          <!-- Scrollable Content Area -->
          <div class="flex-1 overflow-y-auto custom-scrollbar">
            <!-- Digital Content Grid -->
            <div v-if="selectedMenu.type === 'digital'" class="grid grid-cols-1 lg:grid-cols-12 gap-10 px-4 items-start max-w-7xl mx-auto w-full">
        
        <!-- Smart Index Sidebar (Vertical Numbered Index) -->
        <div class="lg:col-span-3 space-y-4 lg:sticky lg:top-8">
          <div class="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm relative overflow-hidden">
            <div class="bg-slate-50 absolute left-8 top-16 bottom-16 w-[1.5px] opacity-50"></div> <!-- Vertical Spine -->
            
            <div class="flex items-center justify-between mb-8 relative z-10">
              <h4 class="text-[10px] font-black text-slate-900 uppercase tracking-[0.2em] ml-1">{{ $t('admin.categories') }}</h4>
              <button @click="openAddCategory" class="w-7 h-7 flex items-center justify-center bg-[#05b0ac] text-white rounded-lg hover:scale-110 transition-all shadow-lg shadow-[#05b0ac]/20 active:scale-90">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4" /></svg>
              </button>
            </div>
            
            <div class="space-y-4 relative z-10">
              <div v-for="(cat, idx) in categories" :key="cat.id" class="group/cat relative pl-4">
                <button @click="activeCategoryIdx = idx"
                  :class="['w-full flex items-center transition-all duration-500 text-left relative py-1.5', 
                  activeCategoryIdx === idx ? 'translate-x-1' : 'opacity-50 hover:opacity-100']">
                  
                  <div :class="['w-6 h-6 rounded-lg flex items-center justify-center text-[8px] font-black transition-all duration-500 mr-2 shrink-0 shadow-sm border', 
                     activeCategoryIdx === idx ? 'bg-[#05b0ac] text-white border-[#05b0ac]' : 'bg-white text-slate-400 border-slate-100 group-hover/cat:border-[#05b0ac]']">
                     {{ (idx + 1).toString().padStart(2, '0') }}
                  </div>

                  <div class="flex flex-col min-w-0">
                     <span :class="['text-[11px] font-black truncate tracking-tight transition-colors', activeCategoryIdx === idx ? 'text-slate-900' : 'text-slate-500']">{{ t_attr(cat.name) }}</span>
                     <span class="text-[7px] font-bold uppercase tracking-widest text-[#05b0ac] mt-0.5">{{ cat.items?.length || 0 }} {{ $t('admin.items') }}</span>
                  </div>
                  
                    <!-- Floating Quick Actions -->
                    <div class="ml-auto flex items-center gap-1 opacity-0 group-hover/cat:opacity-100 transition-all">
                       <button @click.stop="openEditCategory(cat)" class="w-6 h-6 rounded-lg bg-slate-50 text-slate-400 flex items-center justify-center hover:bg-[#05b0ac] hover:text-white transition-all">
                          <svg class="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                       </button>
                       <button @click.stop="handleDeleteCategory(cat.id)" class="w-6 h-6 rounded-lg bg-red-50 text-red-400 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all">
                          <svg class="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                       </button>
                    </div>
                  </button>
              </div>
              <div v-if="categories.length === 0" class="text-center py-10 opacity-30 italic text-xs font-black uppercase tracking-widest leading-relaxed">{{ $t('admin.no_categories_yet') }}</div>
            </div>
          </div>
        </div>

        <!-- Content Feed (Main Area) -->
        <div class="lg:col-span-9 space-y-6">
          <div v-if="activeCategory" class="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm relative overflow-hidden min-h-[600px]">
             <!-- Abstract Shapes -->
             <div class="absolute -top-12 -right-12 w-32 h-32 bg-[#05b0ac]/5 blur-3xl rounded-full"></div>
             <div class="absolute -bottom-16 -left-16 w-48 h-48 bg-slate-50 blur-2xl rounded-full opacity-50"></div>
 
            <!-- Page Title -->
            <div class="flex items-center justify-between mb-8 relative z-10">
              <div class="flex items-center gap-5">
                <div class="relative">
                   <div class="w-12 h-12 rounded-2xl bg-slate-950 flex items-center justify-center text-white shadow-lg">
                      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.168.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                   </div>
                </div>
                <div>
                  <h4 class="text-xl font-black text-slate-900 tracking-tight">{{ t_attr(activeCategory.name) }}</h4>
                  <div class="flex items-center gap-2 mt-0.5">
                     <span class="text-[8px] font-black text-[#05b0ac] uppercase tracking-widest">{{ activeCategory.items?.length || 0 }} {{ $t('admin.items') }}</span>
                  </div>
                </div>
              </div>
              <button @click="openAddItem" class="px-6 py-3 bg-[#05b0ac] text-white rounded-xl font-black uppercase text-[9px] tracking-widest hover:bg-[#048a87] hover:shadow-lg transition-all shadow-md active:scale-95 flex items-center gap-2">
                 <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4" /></svg>
                 {{ $t('admin.add_item_btn') }}
              </button>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-3 relative z-10">
              <div v-for="(item, idx) in activeCategory.items" :key="item.id" 
                class="group flex flex-col p-3 rounded-xl bg-white hover:shadow-lg border border-slate-50 hover:border-slate-100 transition-all duration-500 relative overflow-hidden">
                
                <div class="flex items-start gap-3 mb-3">
                  <div class="w-14 h-14 rounded-lg bg-slate-50 border border-slate-100 overflow-hidden shadow-inner shrink-0 relative group/img cursor-pointer" @click="!item.image_path ? triggerItemImageUpload(item.id) : null">
                    <img v-if="item.image_path" :src="item.image_path" class="w-full h-full object-cover group-hover/img:scale-110 transition-transform duration-700" />
                    <div v-else class="w-full h-full flex items-center justify-center text-xl opacity-20 bg-white">
                       <svg class="w-5 h-5 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    </div>
                    <div v-if="item.image_path" class="absolute inset-0 bg-[#05b0ac]/60 opacity-0 group-hover/img:opacity-100 flex items-center justify-center gap-1.5 transition-all duration-500" @click.stop>
                       <button type="button" @click="triggerItemImageUpload(item.id)" class="w-6 h-6 rounded-md bg-white text-[#05b0ac] flex items-center justify-center hover:scale-110 active:scale-95 transition-transform" :title="$t('admin.upload_visual') || 'Change'">
                          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                       </button>
                       <button type="button" @click="adjustExistingImage('dish_quick', item.image_path, item.id)" class="w-6 h-6 rounded-md bg-white text-[#05b0ac] flex items-center justify-center hover:scale-110 active:scale-95 transition-transform" :title="$t('admin.adjust_position') || 'Position'">
                          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                             <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5v-4m0 4h-4m4 0l-5-5" />
                          </svg>
                       </button>
                    </div>
                    <div v-else class="absolute inset-0 bg-[#05b0ac]/60 opacity-0 group-hover/img:opacity-100 flex items-center justify-center transition-all duration-500">
                       <svg class="w-5 h-5 text-white scale-50 group-hover/img:scale-100 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    </div>
                  </div>
                  <div class="flex-1 min-w-0 pt-0.5">
                    <div class="flex items-center justify-between gap-3 mb-0.5">
                      <h5 class="text-sm font-black text-slate-900 truncate tracking-tight">{{ t_attr(item.name) }}</h5>
                      <span class="text-xs font-black text-[#05b0ac] shrink-0 font-mono tracking-tighter">{{ item.price }} {{ $t('common.currency') }}</span>
                    </div>
                    <p class="text-[9px] text-slate-400 font-bold line-clamp-1 leading-snug">{{ t_attr(item.description) }}</p>
                  </div>
                </div>
 
                <div class="flex items-center justify-end gap-2 pt-3 border-t border-slate-50">
                   <button @click="openEditItem(item)" class="px-3.5 py-1.5 rounded-lg bg-slate-50 text-[8px] font-black uppercase tracking-widest text-slate-500 hover:bg-slate-950 hover:text-white transition-all">{{ $t('admin.edit') }}</button>
                   <button @click="handleDeleteItem(item.id, idx)" class="px-3.5 py-1.5 rounded-lg bg-red-50 text-[8px] font-black uppercase tracking-widest text-red-400 hover:bg-red-500 hover:text-white transition-all">{{ $t('admin.delete') }}</button>
                </div>
              </div>
            </div>

            <div v-if="!activeCategory.items?.length" class="flex flex-col items-center justify-center py-20 opacity-20 relative z-10">
               <svg class="w-16 h-16 mb-4 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.168.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
               <p class="font-black uppercase tracking-[0.4em] text-[10px]">{{ $t('admin.hungry_for_items') }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- If Image Menu -->
      <div v-else class="bg-white rounded-3xl border border-slate-100 p-10 shadow-sm animate-in zoom-in-95 duration-500">
         <div class="flex flex-col items-center justify-center py-12">
            <div class="w-20 h-20 rounded-2xl bg-[#05b0ac]/10 flex items-center justify-center text-[#05b0ac] mb-6">
               <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            </div>
            <h4 class="text-2xl font-black text-slate-900 mb-2 tracking-tight">{{ $t('admin.image_menu_gallery') }}</h4>
            <p class="text-slate-400 mb-10 max-w-md text-center font-medium leading-relaxed text-sm">{{ $t('admin.image_menu_desc') }}</p>
            
            <div class="flex flex-wrap items-center justify-center gap-8">
               <div v-for="img in selectedMenu.images" :key="img.id" class="w-44 aspect-[3/4.2] rounded-2xl bg-slate-100 border-4 border-white overflow-hidden relative group shadow-xl hover:-translate-y-2 transition-all duration-700">
                  <img :src="img.image_path" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                  <div class="absolute inset-0 bg-red-600/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                     <button @click="removeImage(img.id)" class="w-12 h-12 bg-white text-red-600 rounded-xl flex items-center justify-center shadow-2xl transform scale-50 group-hover:scale-100 transition-all duration-500 hover:rotate-12">
                       <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                     </button>
                  </div>
               </div>
            </div>

            <button @click="triggerGalleryUpload" class="w-44 aspect-[3/4.2] rounded-2xl border-4 border-dashed border-slate-200 flex flex-col items-center justify-center gap-4 text-slate-400 hover:border-[#05b0ac] hover:text-[#05b0ac] hover:bg-[#05b0ac]/5 hover:shadow-2xl transition-all duration-500 active:scale-95">
               <div class="w-11 h-11 rounded-xl bg-slate-50 flex items-center justify-center">
                  <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4" /></svg>
               </div>
               <span class="text-[9px] font-black uppercase tracking-[0.3em] ml-1">{{ $t('admin.add_page') }}</span>
            </button>
         </div>
      </div>

          </div>
       </div>
    </div>

    <!-- Modals System -->
    <!-- 1. Menu Modal -->
    <div v-if="showMenuModal" class="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
       <div class="absolute inset-0 bg-slate-900/60 backdrop-blur-xl animate-in fade-in duration-500" @click="showMenuModal = false"></div>
       <div class="bg-white w-full max-w-2xl max-h-[90vh] rounded-3xl shadow-2xl relative z-10 overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-10 duration-500 border border-white flex flex-col">
          <div class="px-6 py-4 border-b border-slate-50 flex items-center justify-between bg-slate-50/50 shrink-0">
             <h4 class="text-base font-black text-slate-900 tracking-tight">{{ editMode ? $t('admin.edit_menu') : $t('admin.add_menu') }}</h4>
             <button @click="showMenuModal = false" class="w-8 h-8 rounded-xl bg-white flex items-center justify-center text-slate-400 hover:text-slate-900 transition-colors shadow-sm text-xs">✕</button>
          </div>
          
          <div class="p-6 space-y-6 overflow-y-auto custom-scrollbar flex-1">
             <!-- Name Fields in Grid -->
             <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label class="block text-[10px] font-black uppercase tracking-widest text-[#05b0ac] mb-2 ml-1">{{ t('admin.menu_name_ar') }}</label>
                  <input v-model="menuForm.name.ar" class="form-input text-base py-2" dir="rtl" :placeholder="t('admin.arabic_name')" />
                </div>
                <div>
                  <label class="block text-[10px] font-black uppercase tracking-widest text-[#05b0ac] mb-2 ml-1">{{ t('admin.menu_name_en') }}</label>
                  <input v-model="menuForm.name.en" class="form-input text-base py-2" :placeholder="t('admin.english_name')" />
                </div>
                <div>
                  <label class="block text-[10px] font-black uppercase tracking-widest text-[#05b0ac] mb-2 ml-1">{{ t('admin.menu_name_fr') }}</label>
                  <input v-model="menuForm.name.fr" class="form-input text-base py-2" :placeholder="t('admin.french_name')" />
                </div>
             </div>

             <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
               <div>
                  <label class="block text-[10px] font-black uppercase tracking-widest text-[#05b0ac] mb-3 ml-1">Menu Engine</label>
                  <div class="grid grid-cols-2 gap-3">
                     <button @click="menuForm.type = 'digital'" :class="['h-12 rounded-xl border-2 transition-all font-black uppercase text-[9px] tracking-widest', menuForm.type === 'digital' ? 'border-[#05b0ac] bg-[#05b0ac]/5 text-[#05b0ac]' : 'border-slate-100 text-slate-400']">Digital</button>
                     <button @click="menuForm.type = 'image'" :class="['h-12 rounded-xl border-2 transition-all font-black uppercase text-[9px] tracking-widest', menuForm.type === 'image' ? 'border-[#05b0ac] bg-[#05b0ac]/5 text-[#05b0ac]' : 'border-slate-100 text-slate-400']">Image Gallery</button>
                  </div>
                  <p class="mt-2 text-[8px] font-bold text-slate-400 leading-relaxed">
                    {{ menuForm.type === 'digital' ? t('admin.digital_mode_hint') || 'Create dynamic categories and items' : t('admin.image_mode_hint') || 'Upload high-quality images of your menu' }}
                  </p>
               </div>
               
               <div class="flex flex-col justify-end pb-1">
                  <label class="flex items-center gap-3 cursor-pointer group">
                    <div class="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" v-model="menuForm.is_active" class="sr-only peer">
                      <div class="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#05b0ac]"></div>
                    </div>
                    <span class="text-[10px] font-black uppercase tracking-widest text-slate-500 group-hover:text-slate-900 transition-colors">{{ $t('admin.active_menu') }}</span>
                  </label>
                  <p class="mt-2 text-[8px] font-bold text-[#05b0ac] opacity-70">
                    {{ $t('admin.single_active_hint') || 'Only one menu can be active at a time for your restaurant.' }}
                  </p>
               </div>
             </div>

             <!-- Image Gallery Management Inside Modal -->
             <div v-if="menuForm.type === 'image'" class="animate-in slide-in-from-top-2 duration-300 space-y-4">
                <div class="flex items-center justify-between">
                  <label class="block text-[10px] font-black uppercase tracking-widest text-[#05b0ac] ml-1">{{ $t('admin.menu_images') || 'Menu Pages / Gallery' }}</label>
                  <span class="text-[9px] font-bold text-slate-400">{{ (menuForm.images?.length || 0) + modalMenuImageFiles.length }} {{ $t('admin.total_pages') || 'Pages' }}</span>
                </div>

                <!-- Existing Images for reordering -->
                <div v-if="editMode && menuForm.images?.length > 0" class="space-y-3">
                   <p class="text-[8px] font-black uppercase tracking-widest text-slate-400">{{ $t('admin.existing_pages') || 'Current Pages (Drag to reorder functionality coming soon, use buttons for now)' }}</p>
                   <div class="flex flex-wrap gap-3">
                      <div v-for="(img, idx) in menuForm.images" :key="img.id" class="relative group w-24 aspect-[3/4] rounded-lg overflow-hidden border-2 border-slate-100 shadow-sm bg-slate-50">
                         <img :src="img.image_path" class="w-full h-full object-cover" />
                         <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1.5 p-1">
                            <div class="flex gap-1">
                               <button type="button" @click="moveImage(idx, -1)" :disabled="idx === 0" class="w-6 h-6 bg-white text-slate-900 rounded-md flex items-center justify-center hover:bg-[#05b0ac] hover:text-white transition-all disabled:opacity-30 disabled:pointer-events-none">
                                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" /></svg>
                               </button>
                               <button type="button" @click="moveImage(idx, 1)" :disabled="idx === menuForm.images.length - 1" class="w-6 h-6 bg-white text-slate-900 rounded-md flex items-center justify-center hover:bg-[#05b0ac] hover:text-white transition-all disabled:opacity-30 disabled:pointer-events-none">
                                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>
                               </button>
                            </div>
                            <div class="flex gap-1 w-full mt-auto">
                               <button type="button" @click="adjustExistingImage('menu_page_modal', img.image_path, img.id)" class="flex-1 py-1 bg-[#05b0ac] text-white rounded-md text-[7px] font-black uppercase tracking-widest hover:bg-[#048a87] transition-colors">
                                  {{ $t('admin.crop') || 'Crop' }}
                               </button>
                               <button type="button" @click="removeExistingImage(img.id)" class="flex-1 py-1 bg-red-500 text-white rounded-md text-[7px] font-black uppercase tracking-widest hover:bg-red-600 transition-colors">
                                  {{ $t('admin.delete') }}
                               </button>
                            </div>
                         </div>
                      </div>
                   </div>
                </div>

                <!-- New Uploads -->
                <div v-if="modalMenuImagePreviews.length > 0" class="space-y-3">
                   <p class="text-[8px] font-black uppercase tracking-widest text-[#05b0ac]">{{ $t('admin.new_pages_to_upload') || 'New Pages to Upload' }}</p>
                   <div class="flex flex-wrap gap-3">
                      <div v-for="(src, idx) in modalMenuImagePreviews" :key="idx" class="relative group w-24 aspect-[3/4] rounded-lg overflow-hidden border-2 border-[#05b0ac]/20 shadow-sm bg-slate-50">
                         <img :src="src" class="w-full h-full object-cover" />
                         <div class="absolute inset-0 bg-[#05b0ac]/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1.5 p-1">
                            <div class="flex gap-1">
                               <button @click="moveLocalImage(idx, -1)" :disabled="idx === 0" class="w-6 h-6 bg-white text-slate-900 rounded-md flex items-center justify-center hover:bg-[#05b0ac] hover:text-white transition-all disabled:opacity-30 disabled:pointer-events-none">
                                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" /></svg>
                               </button>
                               <button @click="moveLocalImage(idx, 1)" :disabled="idx === modalMenuImagePreviews.length - 1" class="w-6 h-6 bg-white text-slate-900 rounded-md flex items-center justify-center hover:bg-[#05b0ac] hover:text-white transition-all disabled:opacity-30 disabled:pointer-events-none">
                                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>
                               </button>
                            </div>
                             <div class="flex gap-1 w-full mt-auto">
                                <button @click="openLocalCropper(idx)" class="flex-1 py-1 bg-[#05b0ac] text-white rounded-md text-[7px] font-black uppercase tracking-widest hover:bg-[#048a87] transition-colors">
                                   {{ $t('admin.crop') || 'Crop' }}
                                </button>
                                <button @click="removeLocalImage(idx)" class="flex-1 py-1 bg-red-500 text-white rounded-md text-[7px] font-black uppercase tracking-widest hover:bg-red-600 transition-colors">
                                   {{ $t('admin.cancel') }}
                                </button>
                             </div>
                         </div>
                         <div class="absolute top-1 left-1 bg-[#05b0ac] text-white text-[7px] font-black px-1.5 py-0.5 rounded shadow-sm">
                            #{{ (menuForm.images?.length || 0) + idx + 1 }}
                         </div>
                      </div>
                   </div>
                </div>

                <div @click="$refs.modalMenuImageInput.click()" 
                   class="group border-2 border-dashed border-slate-100 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 cursor-pointer hover:border-[#05b0ac] hover:bg-[#05b0ac]/5 transition-all bg-slate-50/30">
                    <div class="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-slate-300 group-hover:text-[#05b0ac] transition-colors border border-slate-100">
                       <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4" /></svg>
                    </div>
                    <span class="text-[9px] font-black uppercase tracking-widest text-slate-400">{{ $t('admin.add_images_to_gallery') || 'Click to add pages' }}</span>
                </div>
                <input type="file" ref="modalMenuImageInput" hidden accept="image/*" multiple @change="onModalMenuImageSelected" />
             </div>
          </div>
          <div class="p-6 bg-slate-50/50 border-t border-slate-50 flex justify-end shrink-0">
             <button @click="handleSaveMenu" :disabled="saving" class="px-10 py-3 bg-[#05b0ac] text-white rounded-xl font-black uppercase text-[10px] tracking-widest shadow-xl shadow-[#05b0ac]/20 hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:pointer-events-none flex items-center gap-3">
                <span v-if="saving" class="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                {{ saving ? $t('admin.saving') : (editMode ? $t('admin.save_menu_config') : $t('admin.save_and_continue')) }}
             </button>
          </div>
       </div>
    </div>

    <!-- 2. Category Modal -->
    <div v-if="showCategoryModal" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
       <div class="absolute inset-0 bg-slate-900/60 backdrop-blur-xl animate-in fade-in" @click="showCategoryModal = false"></div>
       <div class="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl relative z-10 overflow-hidden animate-in zoom-in-95 border border-white/20 flex flex-col max-h-[90vh]">
          <!-- Header -->
          <div class="px-6 py-4 border-b border-slate-50 flex items-center justify-between shrink-0">
             <div>
                <h4 class="text-base font-black text-slate-900 tracking-tight leading-none">{{ editMode ? $t('admin.edit_category') : $t('admin.new_category') }}</h4>
                <p class="text-[8px] font-bold text-[#05b0ac] uppercase tracking-widest mt-1">{{ $t('admin.category_config') || 'Classification Details' }}</p>
             </div>
             <button @click="showCategoryModal = false" class="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-50 text-slate-400 hover:bg-slate-900 hover:text-white transition-all text-xs">✕</button>
          </div>
          
          <!-- Body -->
          <div class="p-6 overflow-y-auto custom-scrollbar space-y-6">
             <div class="flex items-center gap-4 p-3 bg-slate-50/50 rounded-2xl border border-slate-100">
                <div class="relative group cursor-pointer shrink-0">
                   <div class="w-16 h-16 rounded-xl bg-white border-2 border-dashed border-slate-200 overflow-hidden shadow-sm transition-all group-hover:border-[#05b0ac]" @click="$refs.catImageInput.click()">
                      <img v-if="catImagePreview" :src="catImagePreview" class="w-full h-full object-cover" />
                      <img v-else-if="categoryForm.image_path" :src="categoryForm.image_path" class="w-full h-full object-cover" />
                      <div v-else class="w-full h-full flex items-center justify-center text-slate-300">
                         <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                      </div>
                   </div>
                   <button type="button" @click="$refs.catImageInput.click()" class="absolute -bottom-2 -right-2 w-8 h-8 rounded-lg bg-white shadow-lg flex items-center justify-center text-[#05b0ac] border border-slate-100 hover:scale-110 transition-transform active:scale-95">
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                   </button>
                   <button type="button" v-if="catImagePreview || categoryForm.image_path" @click="adjustExistingImage('category', catImagePreview || categoryForm.image_path)" class="absolute -left-2 -bottom-2 w-8 h-8 rounded-lg bg-[#05b0ac] text-white shadow-lg flex items-center justify-center hover:scale-110 transition-transform active:scale-95" :title="$t('admin.adjust_position') || 'Crop'">
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                         <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5v-4m0 4h-4m4 0l-5-5" />
                      </svg>
                   </button>
                </div>
                <div class="flex-1">
                   <p class="text-[10px] font-black uppercase tracking-widest text-slate-900 mb-1">{{ $t('admin.category_visual') }}</p>
                   <p class="text-[9px] font-bold text-slate-400 leading-relaxed">{{ $t('admin.category_image_desc') || 'Icons or photos to help customers navigate.' }}</p>
                </div>
                <input type="file" ref="catImageInput" hidden accept="image/*" @change="onCatImageSelected" />
             </div>

             <div class="space-y-4">
                <div class="flex p-1 bg-slate-100 rounded-xl">
                   <button v-for="lang in ['ar', 'en', 'fr']" :key="lang"
                      @click="modalLang = lang"
                      :class="['flex-1 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all', 
                      modalLang === lang ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600']">
                      {{ lang }}
                   </button>
                </div>

                <div class="animate-in fade-in slide-in-from-top-1 duration-300">
                   <label class="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 ml-1">
                      {{ $t('admin.category_name') }} ({{ modalLang.toUpperCase() }})
                   </label>
                   <input v-if="modalLang === 'ar'" v-model="categoryForm.name.ar" :placeholder="$t('admin.arabic_name')" class="form-input text-lg font-black" dir="rtl" />
                   <input v-if="modalLang === 'en'" v-model="categoryForm.name.en" :placeholder="$t('admin.english_name')" class="form-input font-black" />
                   <input v-if="modalLang === 'fr'" v-model="categoryForm.name.fr" :placeholder="$t('admin.french_name')" class="form-input font-black" />
                </div>
             </div>
          </div>
          
          <!-- Footer -->
          <div class="px-8 pb-8 pt-4 shrink-0">
             <button @click="handleSaveCategory" class="w-full h-14 bg-slate-900 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl shadow-slate-900/20 hover:bg-slate-800 transition-all hover:scale-[1.02] active:scale-95">
                {{ editMode ? $t('admin.save_changes') : $t('admin.deploy_category') }}
             </button>
          </div>
       </div>
    </div>

    <!-- 3. Item Modal -->
    <div v-if="showItemModal" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
       <div class="absolute inset-0 bg-slate-900/65 backdrop-blur-xl animate-in fade-in" @click="showItemModal = false"></div>
       <div class="bg-white w-full max-w-3xl rounded-3xl shadow-2xl relative z-10 overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-12 duration-700 border border-white/50 flex flex-col max-h-[90vh]">
          <!-- Header -->
          <div class="px-8 py-5 border-b border-slate-50 bg-slate-50/40 flex items-center justify-between shrink-0">
             <div>
                <h4 class="text-lg font-black text-slate-900 tracking-tight leading-none">{{ editMode ? $t('admin.edit_food_item') : $t('admin.new_culinary_entry') }}</h4>
                <p class="text-[9px] font-bold text-[#05b0ac] uppercase tracking-[0.2em] mt-2">{{ $t('admin.item_details_desc') || 'Define flavors, pricing and dietary profile' }}</p>
             </div>
             <button @click="showItemModal = false" class="w-10 h-10 flex items-center justify-center rounded-xl bg-white shadow-sm text-slate-400 hover:bg-slate-900 hover:text-white transition-all">✕</button>
          </div>
          
          <!-- Body -->
          <div class="flex-1 overflow-y-auto custom-scrollbar">
             <div class="p-8 space-y-8">
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
                   <!-- Left Sidebar: Visual -->
                   <div class="lg:col-span-4 flex flex-col items-center">
                      <div class="w-48 aspect-square rounded-2xl bg-slate-50 border-2 border-dashed border-slate-200 overflow-hidden relative group cursor-pointer shadow-inner transition-all hover:border-[#05b0ac]" @click="$refs.itemImageInputInModal.click()">
                         <img v-if="itemImagePreview" :src="itemImagePreview" class="w-full h-full object-cover" />
                         <img v-else-if="itemForm.image_path" :src="itemForm.image_path" class="w-full h-full object-cover" />
                         <div v-else class="w-full h-full flex flex-col items-center justify-center text-slate-300 gap-2">
                            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                            <span class="text-[9px] font-black uppercase tracking-widest">{{ $t('admin.upload_visual') }}</span>
                         </div>
                         <div class="absolute inset-0 bg-[#05b0ac]/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-500 backdrop-blur-sm">
                            <div class="w-10 h-10 rounded-xl bg-white text-[#05b0ac] flex items-center justify-center shadow-2xl transform scale-50 group-hover:scale-100 transition-all duration-500">
                               <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                            </div>
                         </div>
                      </div>
                      <input type="file" ref="itemImageInputInModal" hidden accept="image/*" @change="onItemImageSelectedInModal" />
                      <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-4 text-center leading-relaxed">
                         {{ $t('admin.item_image') }}
                      </p>
                   </div>

                   <!-- Right Area: Details & Price -->
                   <div class="lg:col-span-8 space-y-6">
                      <!-- Price Field -->
                      <div class="bg-slate-950 p-6 rounded-2xl shadow-xl shadow-slate-900/10 border border-slate-800">
                         <label class="block text-[9px] font-black uppercase tracking-widest text-[#05b0ac] mb-2 ml-1">{{ $t('admin.price_architecture') }}</label>
                         <div class="relative flex items-center">
                            <span class="absolute left-4 text-[#05b0ac] font-black text-lg font-mono">DZD</span>
                            <input v-model="itemForm.price" type="number" step="0.01" class="w-full h-12 bg-transparent border-none text-white text-3xl font-black font-mono focus:ring-0 pl-16 placeholder:text-slate-700" placeholder="0.00" />
                         </div>
                      </div>

                      <!-- Language Tabs for Name & Description -->
                      <div class="space-y-6">
                         <div class="flex p-1 bg-slate-50 border border-slate-100 rounded-xl w-fit">
                            <button v-for="lang in ['ar', 'en', 'fr']" :key="lang"
                               @click="modalLang = lang"
                               :class="['px-5 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2', 
                               modalLang === lang ? 'bg-white text-slate-900 shadow-sm border border-slate-100' : 'text-slate-400 hover:text-slate-600']">
                               {{ lang }}
                            </button>
                         </div>

                         <div class="space-y-4 animate-in fade-in slide-in-from-top-2 duration-500">
                            <div>
                               <label class="block text-[9px] font-black uppercase tracking-widest text-slate-400 mb-2 ml-1">{{ $t('admin.item_name') }}</label>
                               <input v-if="modalLang === 'ar'" v-model="itemForm.name.ar" class="form-input text-xl font-black h-12" dir="rtl" />
                               <input v-if="modalLang === 'en'" v-model="itemForm.name.en" class="form-input text-lg font-black h-12" />
                               <input v-if="modalLang === 'fr'" v-model="itemForm.name.fr" class="form-input text-lg font-black h-12" />
                            </div>
                            <div>
                               <label class="block text-[9px] font-black uppercase tracking-widest text-slate-400 mb-2 ml-1">{{ $t('admin.chef_notes') }}</label>
                               <textarea v-if="modalLang === 'ar'" v-model="itemForm.description.ar" class="form-input h-32 resize-none text-sm font-bold leading-relaxed p-4" dir="rtl"></textarea>
                               <textarea v-if="modalLang === 'en'" v-model="itemForm.description.en" class="form-input h-32 resize-none text-sm font-bold leading-relaxed p-4"></textarea>
                               <textarea v-if="modalLang === 'fr'" v-model="itemForm.description.fr" class="form-input h-32 resize-none text-sm font-bold leading-relaxed p-4"></textarea>
                            </div>
                         </div>
                      </div>
                   </div>
                </div>

                <!-- Dietary Tags Section -->
                <div class="pt-8 border-t border-slate-100">
                   <div class="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
                      <div class="flex items-center gap-4">
                         <div class="w-10 h-10 rounded-xl bg-[#05b0ac]/10 flex items-center justify-center text-[#05b0ac]">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" /></svg>
                         </div>
                         <h5 class="text-sm font-black text-slate-900 uppercase tracking-widest">{{ $t('traits.title') }}</h5>
                      </div>
                      
                      <!-- Trait Category Tabs -->
                      <div class="flex p-1 bg-slate-100 rounded-xl overflow-x-auto no-scrollbar whitespace-nowrap">
                         <button v-for="type in ['dietary', 'allergy', 'preference']" :key="type"
                            @click="activeTraitType = type"
                            :class="['px-5 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all', 
                            activeTraitType === type ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600']">
                            {{ $t('traits.types.' + type) }}
                         </button>
                      </div>

                      <span class="text-[8px] font-black text-slate-400 uppercase tracking-widest bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100 shrink-0">{{ itemForm.dietary_tags?.length || 0 }} Selected</span>
                   </div>
                   
                   <div class="animate-in fade-in slide-in-from-top-2 duration-500">
                      <div class="flex flex-wrap gap-2 min-h-[60px]">
                         <button v-for="tag in [...allDietaryTags.global, ...allDietaryTags.custom].filter(t => t.type === activeTraitType)" 
                            :key="tag.id"
                            @click="toggleDietaryTag(tag.id)"
                            :class="['px-3 py-2 rounded-xl text-[9px] font-black uppercase tracking-wider transition-all border-2 flex items-center gap-2 group/tag', 
                            itemForm.dietary_tags?.includes(tag.id) ? 'bg-[#05b0ac] border-[#05b0ac] text-white shadow-lg shadow-[#05b0ac]/20' : 'bg-white border-slate-50 text-slate-400 hover:border-[#05b0ac]/30 hover:bg-[#05b0ac]/5']">
                            <span class="text-base transform transition-transform group-hover/tag:scale-110">{{ tag.icon }}</span>
                            {{ t_attr(tag.name) }}
                         </button>
                         <div v-if="[...allDietaryTags.global, ...allDietaryTags.custom].filter(t => t.type === activeTraitType).length === 0" class="w-full text-center py-6 text-[9px] font-bold text-slate-300 uppercase tracking-widest italic">
                            No tags in this category
                         </div>
                      </div>
                   </div>
                </div>
             </div>
          </div>

          <!-- Footer -->
          <div class="px-8 py-5 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between shrink-0">
             <button @click="showItemModal = false" class="px-6 py-3 rounded-xl font-black uppercase text-[9px] tracking-widest text-slate-500 hover:bg-slate-100 transition-all active:scale-95">{{ $t('admin.cancel') }}</button>
             <button @click="handleSaveItem" :disabled="saving" class="px-10 py-4 bg-[#05b0ac] text-white rounded-xl font-black uppercase text-[10px] tracking-widest shadow-xl shadow-[#05b0ac]/30 hover:scale-[1.02] active:scale-95 transition-all flex items-center gap-3">
                <span v-if="saving" class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                {{ saving ? $t('admin.saving') : $t('admin.save_dish') }}
             </button>
          </div>
       </div>
    </div>

    <!-- Hidden Inputs -->
    <input ref="itemImageFile" type="file" hidden accept="image/*" @change="onItemImageSelected" />

    <!-- Image Cropper Modal -->
    <ImageCropperModal 
      :show="showCropper" 
      :image-url="cropperImageUrl" 
      :type="cropperType" 
      @cancel="showCropper = false" 
      @confirm="handleCropConfirm" 
    />

    <!-- Local Image Cropper (pre-upload) -->
    <ImageCropperModal 
      :show="showLocalCropper" 
      :image-url="localCropperImageUrl" 
      type="menu_page"
      @cancel="showLocalCropper = false" 
      @confirm="handleLocalCropConfirm" 
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useApi, useTranslate, useI18n, useSwal } from '#imports'
import ImageCropperModal from './ImageCropperModal.vue'

const props = defineProps<{
  restaurantId: string|number
}>()

const { t } = useI18n()
const { t_attr } = useTranslate()
const api = useApi()
const { toast, confirm } = useSwal()

const menus = ref<any[]>([])
const selectedMenuId = ref<number|null>(null)
const categories = ref<any[]>([])
const activeCategoryIdx = ref(0)
const uploadingItemId = ref<number|null>(null)
const loading = ref(false)
const saving = ref(false)

// Modals State
const showMenuModal = ref(false)
const showCategoryModal = ref(false)
const showItemModal = ref(false)
const showExploreModal = ref(false)
const editMode = ref(false)
const editingId = ref<number|null>(null)
const modalLang = ref('ar')
const activeTraitType = ref('dietary')

// Form Objects & Previews
const menuForm = ref<any>({ name: { en: '', ar: '', fr: '' }, type: 'digital', is_active: false, images: [] })
const modalMenuImageFiles = ref<File[]>([])
const modalMenuImagePreviews = ref<string[]>([])
const categoryForm = ref<any>({ name: { en: '', ar: '', fr: '' }, image_path: '' })
const itemForm = ref<any>({ 
  name: { en: '', ar: '', fr: '' }, 
  description: { en: '', ar: '', fr: '' }, 
  price: 0,
  ingredients: [],
  image_path: '',
  dietary_tags: []
})

const catImagePreview = ref('')
const selectedCatFile = ref<File|null>(null)
const itemImagePreview = ref('')
const selectedItemFile = ref<File|null>(null)
const allDietaryTags = ref<{ global: any[], custom: any[] }>({ global: [], custom: [] })

const selectedMenu = computed(() => menus.value.find(m => m.id === selectedMenuId.value))
const activeCategory = computed(() => categories.value[activeCategoryIdx.value])

async function loadMenus() {
  loading.value = true
  try {
    const res = await api.get('/menus', { headers: { 'X-Restaurant-ID': String(props.restaurantId) } }) as any[]
    menus.value = res
    if (res.length > 0 && !selectedMenuId.value) {
      const active = res.find(m => m.is_active)
      selectedMenuId.value = active ? active.id : res[0].id
    }
    
    // Update menuForm if currently editing
    if (showMenuModal.value && editMode.value && editingId.value) {
       const current = res.find(m => m.id === editingId.value)
       if (current) menuForm.value = JSON.parse(JSON.stringify(current))
    }
  } catch (e) { console.error(e) }
  finally { loading.value = false }
}

async function loadCategories(menuId: number) {
  try {
    categories.value = await api.get(`/menu/categories?menu_id=${menuId}`, { headers: { 'X-Restaurant-ID': String(props.restaurantId) } }) as any[]
    if (categories.value.length > 0) activeCategoryIdx.value = 0
  } catch (e) { console.error(e) }
}

async function fetchDietaryTags() {
  try {
    const res = await api.get('/dietary-tags') as any
    allDietaryTags.value = res
  } catch (e) { console.error(e) }
}

function selectMenu(id: number) {
  selectedMenuId.value = id
  showExploreModal.value = true
}

watch(selectedMenuId, (newId) => {
  if (newId) loadCategories(newId)
})

// --- Menu CRUD ---
function openAddMenu() {
  editMode.value = false
  menuForm.value = { name: { en: '', ar: '', fr: '' }, type: 'digital', is_active: false, images: [] }
  modalMenuImageFiles.value = []
  modalMenuImagePreviews.value = []
  showMenuModal.value = true
}

function openEditMenu(menu: any) {
  editMode.value = true
  editingId.value = menu.id
  menuForm.value = JSON.parse(JSON.stringify(menu))
  modalMenuImageFiles.value = []
  modalMenuImagePreviews.value = []
  showMenuModal.value = true
}

function onModalMenuImageSelected(e: any) {
  const files = Array.from(e.target.files) as File[]
  if (!files.length) return
  
  files.forEach(file => {
    modalMenuImageFiles.value.push(file)
    modalMenuImagePreviews.value.push(URL.createObjectURL(file))
  })
}

function moveLocalImage(idx: number, direction: number) {
  const newIdx = idx + direction
  if (newIdx < 0 || newIdx >= modalMenuImageFiles.value.length) return
  
  const files = [...modalMenuImageFiles.value]
  const previews = [...modalMenuImagePreviews.value]
  
  // Swap
  const tempFile = files[idx]
  files[idx] = files[newIdx]
  files[newIdx] = tempFile
  
  const tempPrev = previews[idx]
  previews[idx] = previews[newIdx]
  previews[newIdx] = tempPrev
  
  modalMenuImageFiles.value = files
  modalMenuImagePreviews.value = previews
}

function removeLocalImage(idx: number) {
  modalMenuImageFiles.value.splice(idx, 1)
  modalMenuImagePreviews.value.splice(idx, 1)
}

function moveImage(idx: number, direction: number) {
  const newIdx = idx + direction
  if (newIdx < 0 || newIdx >= menuForm.value.images.length) return
  
  const images = [...menuForm.value.images]
  const temp = images[idx]
  images[idx] = images[newIdx]
  images[newIdx] = temp
  
  menuForm.value.images = images
}

async function removeExistingImage(id: number) {
  const res = await confirm({ title: t('admin.delete_image_confirm') || 'Delete this page?', danger: true })
  if (!res.isConfirmed) return
  
  try {
    await api.delete(`/menus/${editingId.value}/image/${id}`, { headers: { 'X-Restaurant-ID': String(props.restaurantId) } })
    menuForm.value.images = menuForm.value.images.filter((img: any) => img.id !== id)
    loadMenus()
  } catch (e) { console.error(e) }
}

async function handleSaveMenu() {
  saving.value = true
  try {
    let menuId = editingId.value
    if (editMode.value && menuId) {
      await api.put(`/menus/${menuId}`, menuForm.value, { headers: { 'X-Restaurant-ID': String(props.restaurantId) } })
      
      // Save Reorder if changed
      const imageIds = menuForm.value.images.map((img: any) => img.id)
      await api.post(`/menus/${menuId}/images/reorder`, { image_ids: imageIds }, { headers: { 'X-Restaurant-ID': String(props.restaurantId) } })
      
      toast({ title: t('admin.settings_saved'), icon: 'success' })
    } else {
      const res = await api.post('/menus', menuForm.value, { headers: { 'X-Restaurant-ID': String(props.restaurantId) } }) as any
      menuId = res.id
      selectedMenuId.value = res.id
      toast({ title: t('admin.menu_created') || 'Menu created successfully', icon: 'success' })
    }

    // Upload New Images in sequence
    if (modalMenuImageFiles.value.length > 0 && menuId) {
       for (const file of modalMenuImageFiles.value) {
          const formData = new FormData()
          formData.append('image', file)
          await api.post(`/menus/${menuId}/image`, formData, { headers: { 'X-Restaurant-ID': String(props.restaurantId) } })
       }
    }

    showMenuModal.value = false
    await loadMenus()
    
    // Auto-open explore modal after creation
    if (!editMode.value && menuId) {
       selectedMenuId.value = menuId
       showExploreModal.value = true
    }
  } catch (e) { console.error(e) }
  finally { saving.value = false }
}

async function handleToggleActive(menu: any) {
   if (menu.is_active) return
   
   try {
      await api.put(`/menus/${menu.id}`, { is_active: true })
      toast({ title: t('admin.menu_activated') || 'Menu Activated', icon: 'success' })
      loadMenus()
   } catch (e) {
      console.error('Failed to activate menu', e)
   }
}

async function handleDeleteMenu(menu: any) {
  if (!selectedMenu.value) return
  const res = await confirm({ title: t('admin.delete_menu_confirm'), danger: true })
  if (!res.isConfirmed) return
  try {
    await api.delete(`/menus/${selectedMenu.value.id}`, { headers: { 'X-Restaurant-ID': String(props.restaurantId) } })
    menus.value = menus.value.filter(m => m.id !== selectedMenuId.value)
    selectedMenuId.value = menus.value[0]?.id || null
    toast({ title: t('admin.delete'), icon: 'success' })
  } catch (e: any) {
    if (e.response?.status === 422) toast({ title: e.response.data.message, icon: 'error' })
  }
}

// --- Category CRUD ---
function openAddCategory() {
  editMode.value = false
  categoryForm.value = { name: { en: '', ar: '', fr: '' }, image_path: '' }
  catImagePreview.value = ''
  selectedCatFile.value = null
  showCategoryModal.value = true
}

function openEditCategory(cat: any) {
  editMode.value = true
  editingId.value = cat.id
  categoryForm.value = { name: { ...cat.name }, image_path: cat.image_path }
  catImagePreview.value = ''
  selectedCatFile.value = null
  showCategoryModal.value = true
}

function onCatImageSelected(e: any) {
  const file = e.target.files[0]
  if (!file) return
  
  // Set up cropper preview
  cropperImageUrl.value = URL.createObjectURL(file)
  cropperType.value = 'category'
  cropperContext.value = 'category'
  showCropper.value = true
  
  // Reset input
  e.target.value = ''
}

async function handleSaveCategory() {
  if (!selectedMenuId.value) return
  try {
    let catId = editingId.value
    if (editMode.value && catId) {
      await api.put(`/menu/categories/${catId}`, categoryForm.value, { headers: { 'X-Restaurant-ID': String(props.restaurantId) } })
    } else {
      const res = await api.post('/menu/categories', { ...categoryForm.value, menu_id: selectedMenuId.value }, { headers: { 'X-Restaurant-ID': String(props.restaurantId) } }) as any
      catId = res.id
    }

    if (selectedCatFile.value && catId) {
       const formData = new FormData()
       formData.append('image', selectedCatFile.value)
       await api.post(`/menu/categories/${catId}/image`, formData, { headers: { 'X-Restaurant-ID': String(props.restaurantId) } })
    }

    showCategoryModal.value = false
    loadCategories(selectedMenuId.value)
  } catch (e) { console.error(e) }
}

async function handleDeleteCategory(id: number) {
  const res = await confirm({ title: t('admin.delete_category_confirm'), danger: true })
  if (!res.isConfirmed) return
  try {
    await api.delete(`/menu/categories/${id}`, { headers: { 'X-Restaurant-ID': String(props.restaurantId) } })
    loadCategories(selectedMenuId.value!)
  } catch (e) { console.error(e) }
}

// --- Item CRUD ---
function openAddItem() {
  editMode.value = false
  itemForm.value = { name: { en: '', ar: '', fr: '' }, description: { en: '', ar: '', fr: '' }, price: 0, ingredients: [], image_path: '', dietary_tags: [] }
  itemImagePreview.value = ''
  selectedItemFile.value = null
  fetchDietaryTags()
  showItemModal.value = true
}

function openEditItem(item: any) {
  editMode.value = true
  editingId.value = item.id
  itemForm.value = { 
    name: { ...item.name }, 
    description: { ...item.description }, 
    price: item.price,
    ingredients: item.ingredients || [],
    image_path: item.image_path,
    dietary_tags: item.dietary_tags ? item.dietary_tags.map((t: any) => t.id) : []
  }
  itemImagePreview.value = ''
  selectedItemFile.value = null
  fetchDietaryTags()
  showItemModal.value = true
}

function toggleDietaryTag(id: number) {
  const index = itemForm.value.dietary_tags.indexOf(id)
  if (index === -1) {
    itemForm.value.dietary_tags.push(id)
  } else {
    itemForm.value.dietary_tags.splice(index, 1)
  }
}

function onItemImageSelectedInModal(e: any) {
  const file = e.target.files[0]
  if (!file) return
  
  // Set up cropper preview
  cropperImageUrl.value = URL.createObjectURL(file)
  cropperType.value = 'dish'
  cropperContext.value = 'dish'
  showCropper.value = true
  
  // Reset input
  e.target.value = ''
}

async function handleSaveItem() {
  if (!activeCategory.value) return
  saving.value = true
  try {
    let itemId = editingId.value
    if (editMode.value && itemId) {
      await api.put(`/menu/items/${itemId}`, itemForm.value, { headers: { 'X-Restaurant-ID': String(props.restaurantId) } })
    } else {
      const res = await api.post(`/menu/categories/${activeCategory.value.id}/items`, itemForm.value, { headers: { 'X-Restaurant-ID': String(props.restaurantId) } }) as any
      itemId = res.id
    }

    if (selectedItemFile.value && itemId) {
       const formData = new FormData()
       formData.append('image', selectedItemFile.value)
       await api.post(`/menu/items/${itemId}/image`, formData, { headers: { 'X-Restaurant-ID': String(props.restaurantId) } })
    }

    showItemModal.value = false
    loadCategories(selectedMenuId.value!)
  } catch (e) { console.error(e) }
  finally { saving.value = false }
}

async function handleDeleteItem(id: number, idx: number) {
  const res = await confirm({ title: t('admin.delete_item_confirm'), danger: true })
  if (!res.isConfirmed) return
  try {
    await api.delete(`/menu/items/${id}`, { headers: { 'X-Restaurant-ID': String(props.restaurantId) } })
    activeCategory.value.items.splice(idx, 1)
  } catch (e) { console.error(e) }
}

const itemImageFile = ref<HTMLInputElement>()
function triggerItemImageUpload(itemId: number) {
  uploadingItemId.value = itemId
  itemImageFile.value?.click()
}

const showCropper = ref(false)
const cropperImageUrl = ref('')
const cropperType = ref<'category' | 'dish' | 'menu_page'>('dish')
const cropperContext = ref<'category' | 'dish' | 'dish_quick' | 'menu_page' | 'menu_page_modal'>('dish')

const showLocalCropper = ref(false)
const localCropperImageUrl = ref('')
const localCropperIndex = ref(0)

function adjustExistingImage(context: 'category' | 'dish' | 'dish_quick' | 'menu_page' | 'menu_page_modal', imageUrl: string, itemId?: number) {
  if (!imageUrl) return
  cropperImageUrl.value = imageUrl
  
  if (context === 'category') {
    cropperType.value = 'category'
  } else if (context === 'menu_page' || context === 'menu_page_modal') {
    cropperType.value = 'menu_page'
  } else {
    cropperType.value = 'dish'
  }
  
  cropperContext.value = context
  if (itemId) {
    uploadingItemId.value = itemId
  }
  showCropper.value = true
}

async function onItemImageSelected(e: any) {
  const file = e.target.files[0]
  if (!file || !uploadingItemId.value) return
  
  // Intercept and open cropper for quick uploads
  cropperImageUrl.value = URL.createObjectURL(file)
  cropperType.value = 'dish'
  cropperContext.value = 'dish_quick'
  showCropper.value = true
  
  // Reset the input value
  e.target.value = ''
}

async function handleCropConfirm(blob: Blob) {
  showCropper.value = false
  const context = cropperContext.value
  
  // Convert blob to File
  const filename = context === 'category' ? 'category.webp' : (context === 'menu_page' || context === 'menu_page_modal' ? 'page.webp' : 'dish.webp')
  const file = new File([blob], filename, { type: 'image/webp' })
  
  if (context === 'category') {
     selectedCatFile.value = file
     catImagePreview.value = URL.createObjectURL(blob)
  } else if (context === 'dish') {
     selectedItemFile.value = file
     itemImagePreview.value = URL.createObjectURL(blob)
  } else if (context === 'dish_quick') {
     const formData = new FormData()
     formData.append('image', file)
     try {
       const res = await api.post(`/menu/items/${uploadingItemId.value}/image`, formData, { headers: { 'X-Restaurant-ID': String(props.restaurantId) } }) as any
       if (activeCategory.value) {
         const item = activeCategory.value.items.find((i:any) => i.id === uploadingItemId.value)
         if (item) item.image_path = res.image
       }
       toast({ title: t('admin.settings_saved'), icon: 'success' })
     } catch (e) {
       console.error('Failed to upload quick dish image', e)
     }
  } else if (context === 'menu_page') {
     const formData = new FormData()
     formData.append('image', file)
     try {
       await api.post(`/menus/${selectedMenuId.value}/image/${uploadingItemId.value}`, formData, { headers: { 'X-Restaurant-ID': String(props.restaurantId) } })
       await loadMenus()
       toast({ title: t('admin.settings_saved'), icon: 'success' })
     } catch (e) {
       console.error('Failed to upload menu page image', e)
     }
  } else if (context === 'menu_page_modal') {
     const formData = new FormData()
     formData.append('image', file)
     try {
       const res = await api.post(`/menus/${editingId.value}/image/${uploadingItemId.value}`, formData, { headers: { 'X-Restaurant-ID': String(props.restaurantId) } }) as any
       const imgIndex = menuForm.value.images.findIndex((img: any) => img.id === uploadingItemId.value)
       if (imgIndex !== -1) {
         menuForm.value.images[imgIndex].image_path = res.image
       }
       await loadMenus()
       toast({ title: t('admin.settings_saved'), icon: 'success' })
     } catch (e) {
       console.error('Failed to upload menu page image from modal', e)
     }
  }
  
  // Revoke object URL
  if (cropperImageUrl.value && cropperImageUrl.value.startsWith('blob:')) {
    URL.revokeObjectURL(cropperImageUrl.value)
  }
  cropperImageUrl.value = ''
}

function openLocalCropper(idx: number) {
  localCropperIndex.value = idx
  localCropperImageUrl.value = modalMenuImagePreviews.value[idx]
  showLocalCropper.value = true
}

function handleLocalCropConfirm(blob: Blob) {
  showLocalCropper.value = false
  const idx = localCropperIndex.value
  const file = new File([blob], `page_${idx}.webp`, { type: 'image/webp' })
  modalMenuImageFiles.value[idx] = file
  modalMenuImagePreviews.value[idx] = URL.createObjectURL(blob)
  localCropperImageUrl.value = ''
}

async function triggerGalleryUpload() {
  const fileInput = document.createElement('input')
  fileInput.type = 'file'
  fileInput.multiple = true
  fileInput.accept = 'image/*'
  fileInput.onchange = async (e: any) => {
    const files = Array.from(e.target.files)
    for (const file of files) {
      const formData = new FormData()
      formData.append('image', file as Blob)
      try {
        await api.post(`/menus/${selectedMenuId.value}/image`, formData, { headers: { 'X-Restaurant-ID': String(props.restaurantId) } })
      } catch (e) { console.error(e) }
    }
    loadMenus()
  }
  fileInput.click()
}

async function removeImage(imgId: number) {
  try {
    await api.delete(`/menus/${selectedMenuId.value}/image/${imgId}`, { headers: { 'X-Restaurant-ID': String(props.restaurantId) } })
    loadMenus()
  } catch (e) { console.error(e) }
}

onMounted(loadMenus)
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #e2e8f0;
  border-radius: 10px;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: #cbd5e1;
}
</style>