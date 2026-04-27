<template>
  <div class="animate-in fade-in slide-in-from-bottom-4 duration-700 space-y-10 pb-20">
    
    <!-- Section Title -->
    <div class="px-4">
      <h2 class="text-3xl font-black text-slate-900 tracking-tighter uppercase mb-1">{{ $t('admin.menu_management') }}</h2>
      <div class="flex items-center gap-2">
        <div class="w-2 h-2 rounded-full bg-[#05b0ac]"></div>
        <p class="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">{{ menus.length }} {{ $t('admin.menus_available') }}</p>
      </div>
    </div>

    <!-- The Menu Vault Explorer (New Switcher) -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
       <div v-for="menu in menus" :key="menu.id" 
          @click="selectMenu(menu.id)"
          :class="['group cursor-pointer relative overflow-hidden rounded-[2.5rem] p-6 transition-all duration-700 h-44 flex flex-col justify-between border-2', 
          selectedMenuId === menu.id ? 'bg-slate-900 border-slate-900 shadow-2xl shadow-slate-200 scale-105 z-10' : 'bg-white border-slate-100 hover:border-[#05b0ac]/30 shadow-sm hover:shadow-xl hover:-translate-y-2']">
          
          <!-- Background Pattern -->
          <div v-if="selectedMenuId === menu.id" class="absolute -right-12 -top-12 w-32 h-32 bg-[#05b0ac]/20 blur-3xl rounded-full"></div>
          
          <div class="flex items-start justify-between relative z-10">
             <div :class="['w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500', 
                selectedMenuId === menu.id ? 'bg-[#05b0ac] text-white shadow-lg shadow-[#05b0ac]/40' : 'bg-slate-50 text-slate-400 group-hover:bg-[#05b0ac]/10 group-hover:text-[#05b0ac]']">
                <svg v-if="menu.type === 'digital'" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
                <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
             </div>
             <div v-if="menu.is_active" class="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#05b0ac]/10 border border-[#05b0ac]/20">
                <span class="w-1.5 h-1.5 rounded-full bg-[#05b0ac] animate-pulse"></span>
                <span class="text-[8px] font-black uppercase text-[#05b0ac] tracking-widest">Live</span>
             </div>
          </div>

          <div class="relative z-10">
             <h4 :class="['text-lg font-black tracking-tight truncate mb-1 transition-colors', selectedMenuId === menu.id ? 'text-white' : 'text-slate-900']">{{ t_attr(menu.name) }}</h4>
             <p :class="['text-[9px] font-black uppercase tracking-[0.2em] opacity-50', selectedMenuId === menu.id ? 'text-[#05b0ac]' : 'text-slate-400']">{{ menu.type }} {{ $t('admin.menu_engine') }}</p>
          </div>
          
          <!-- Bottom Action (Edit) -->
          <button @click.stop="editingId = menu.id; menuForm = { ...menu }; editMode = true; showMenuModal = true" 
             class="absolute bottom-6 right-6 w-8 h-8 rounded-xl bg-white/5 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white hover:bg-[#05b0ac] transition-all">
             <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
          </button>
       </div>

       <!-- Add Menu Tile -->
       <button @click="openAddMenu" 
          class="group border-2 border-dashed border-slate-200 rounded-[2.5rem] p-6 h-44 flex flex-col items-center justify-center gap-4 hover:border-[#05b0ac] hover:bg-[#05b0ac]/5 transition-all duration-500 active:scale-95">
          <div class="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-[#05b0ac] group-hover:text-white transition-all">
             <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4" /></svg>
          </div>
          <span class="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 group-hover:text-[#05b0ac]">{{ $t('admin.add_menu') }}</span>
       </button>
    </div>

    <!-- Active Content Area -->
    <!-- The Explorer Modal (New Focused View) -->
    <div v-if="showExploreModal && selectedMenu" class="fixed inset-0 z-[100] flex items-center justify-center p-0 md:p-10 select-none">
       <!-- Backdrop with intense blur -->
       <div class="absolute inset-0 bg-slate-900/40 backdrop-blur-3xl animate-in fade-in duration-700" @click="showExploreModal = false"></div>
       
       <!-- Modal Container -->
       <div class="bg-slate-50/50 w-full h-full rounded-none md:rounded-[4rem] shadow-2xl relative z-10 overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-20 duration-700 border border-white/20 flex flex-col">
          
          <!-- Modal Toolbar -->
          <div class="px-12 py-8 bg-white/40 backdrop-blur-md border-b border-white/20 flex items-center justify-between shrink-0">
             <div class="flex items-center gap-6">
                <div class="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center text-white shadow-xl">
                   <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.168.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                </div>
                <div>
                   <h3 class="text-xl font-black text-slate-900 tracking-tighter uppercase">{{ $t('admin.menu_management') }}</h3>
                   <p class="text-[10px] font-black text-[#05b0ac] uppercase tracking-[0.2em]">{{ t_attr(selectedMenu.name) }}</p>
                </div>
             </div>
             <button @click="showExploreModal = false" class="px-8 py-4 bg-white text-slate-900 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl shadow-slate-900/5 hover:bg-slate-900 hover:text-white transition-all transform active:scale-90">
                Exit Explorer ✕
             </button>
          </div>

          <!-- Scrollable Content Area -->
          <div class="flex-1 overflow-y-auto p-12 custom-scrollbar">
            <!-- Digital Content Grid -->
            <div v-if="selectedMenu.type === 'digital'" class="grid grid-cols-1 lg:grid-cols-12 gap-10 px-4 items-start max-w-7xl mx-auto w-full">
        
        <!-- Smart Index Sidebar (Vertical Numbered Index) -->
        <div class="lg:col-span-3 space-y-6 lg:sticky lg:top-24">
          <div class="bg-white rounded-[3.5rem] border border-slate-100 p-8 shadow-sm relative overflow-hidden">
            <div class="bg-slate-50 absolute left-8 top-24 bottom-24 w-[2px] opacity-50"></div> <!-- Vertical Spine -->
            
            <div class="flex items-center justify-between mb-10 relative z-10">
              <h4 class="text-[11px] font-black text-slate-900 uppercase tracking-[0.3em] ml-1">{{ $t('admin.categories') }}</h4>
              <button @click="openAddCategory" class="w-8 h-8 flex items-center justify-center bg-[#05b0ac] text-white rounded-xl hover:scale-110 transition-all shadow-lg shadow-[#05b0ac]/20 active:scale-90">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4" /></svg>
              </button>
            </div>
            
            <div class="space-y-6 relative z-10">
              <div v-for="(cat, idx) in categories" :key="cat.id" class="group/cat relative pl-4">
                <button @click="activeCategoryIdx = idx"
                  :class="['w-full flex items-center transition-all duration-500 text-left relative py-2', 
                  activeCategoryIdx === idx ? 'scale-105' : 'opacity-40 hover:opacity-80']">
                  
                  <div :class="['w-8 h-8 rounded-xl flex items-center justify-center text-[10px] font-black transition-all duration-500 mr-4 shrink-0 shadow-sm border', 
                     activeCategoryIdx === idx ? 'bg-[#05b0ac] text-white border-[#05b0ac]' : 'bg-white text-slate-400 border-slate-100 group-hover/cat:border-[#05b0ac]']">
                     {{ (idx + 1).toString().padStart(2, '0') }}
                  </div>

                  <div class="flex flex-col min-w-0">
                     <span :class="['text-xs font-black truncate tracking-tight transition-colors', activeCategoryIdx === idx ? 'text-slate-900' : 'text-slate-500']">{{ t_attr(cat.name) }}</span>
                     <span class="text-[8px] font-bold uppercase tracking-widest text-[#05b0ac] mt-0.5">{{ cat.items?.length || 0 }} {{ $t('admin.items') }}</span>
                  </div>
                  
                    <!-- Floating Quick Actions -->
                    <div class="ml-auto flex items-center gap-1 opacity-0 group-hover/cat:opacity-100 transition-all">
                       <button @click.stop="openEditCategory(cat)" class="w-7 h-7 rounded-lg bg-slate-50 text-slate-400 flex items-center justify-center hover:bg-[#05b0ac] hover:text-white transition-all">
                          <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                       </button>
                       <button @click.stop="handleDeleteCategory(cat.id)" class="w-7 h-7 rounded-lg bg-red-50 text-red-400 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all">
                          <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                       </button>
                    </div>
                  </button>
              </div>
              <div v-if="categories.length === 0" class="text-center py-10 opacity-30 italic text-xs font-black uppercase tracking-widest leading-relaxed">{{ $t('admin.no_categories_yet') }}</div>
            </div>
          </div>
        </div>

        <!-- Content Feed (Main Area) -->
        <div class="lg:col-span-9 space-y-8">
          <div v-if="activeCategory" class="bg-white rounded-[4.5rem] border border-slate-100 p-12 shadow-sm relative overflow-hidden min-h-[700px]">
             <!-- Abstract Shapes -->
             <div class="absolute -top-12 -right-12 w-48 h-48 bg-[#05b0ac]/5 blur-3xl rounded-full"></div>
             <div class="absolute -bottom-24 -left-24 w-72 h-72 bg-slate-50 blur-3xl rounded-full opacity-50"></div>

            <!-- Page Title -->
            <div class="flex items-center justify-between mb-16 relative z-10">
              <div class="flex items-center gap-8">
                <div class="relative">
                   <div class="w-20 h-20 rounded-[2.5rem] bg-slate-900 flex items-center justify-center text-white shadow-2xl">
                      <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.168.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                   </div>
                   <div class="absolute -top-1 -right-1 w-8 h-8 rounded-xl bg-[#05b0ac] text-white flex items-center justify-center text-[10px] font-black border-4 border-white">
                      {{ (activeCategoryIdx + 1).toString().padStart(2, '0') }}
                   </div>
                </div>
                <div>
                  <h4 class="text-4xl font-black text-slate-900 tracking-tighter">{{ t_attr(activeCategory.name) }}</h4>
                  <div class="flex items-center gap-3 mt-1.5">
                     <span class="text-[10px] font-black text-[#05b0ac] uppercase tracking-widest">{{ activeCategory.items?.length || 0 }} {{ $t('admin.items') }}</span>
                     <span class="w-1 h-1 rounded-full bg-slate-300"></span>
                     <span class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{{ selectedMenu.slug }}</span>
                  </div>
                </div>
              </div>
              <button @click="openAddItem" class="px-10 py-5 bg-[#05b0ac] text-white rounded-[2rem] font-black uppercase text-[11px] tracking-[0.2em] hover:bg-[#048a87] hover:scale-105 transition-all shadow-xl shadow-[#05b0ac]/20 active:scale-95 flex items-center gap-4">
                 <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4" /></svg>
                 {{ $t('admin.add_item_btn') }}
              </button>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
              <div v-for="(item, idx) in activeCategory.items" :key="item.id" 
                class="group flex flex-col p-6 rounded-[3rem] bg-white hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.08)] border border-slate-50 hover:border-slate-100 transition-all duration-700 relative overflow-hidden">
                
                <div class="flex items-start gap-5 mb-6">
                  <div class="w-24 h-24 rounded-[2.2rem] bg-slate-50 border border-slate-100 overflow-hidden shadow-inner shrink-0 relative group/img cursor-pointer" @click="triggerItemImageUpload(item.id)">
                    <img v-if="item.image_path" :src="item.image_path" class="w-full h-full object-cover group-hover/img:scale-110 transition-transform duration-700" />
                    <div v-else class="w-full h-full flex items-center justify-center text-3xl opacity-20 bg-white">
                       <svg class="w-10 h-10 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    </div>
                    <div class="absolute inset-0 bg-[#05b0ac]/60 opacity-0 group-hover/img:opacity-100 flex items-center justify-center transition-all duration-500">
                       <svg class="w-8 h-8 text-white scale-50 group-hover/img:scale-100 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    </div>
                  </div>
                  <div class="flex-1 min-w-0 pt-2">
                    <div class="flex items-center justify-between gap-3 mb-2">
                      <h5 class="text-base font-black text-slate-900 truncate tracking-tight">{{ t_attr(item.name) }}</h5>
                      <span class="text-sm font-black text-[#05b0ac] shrink-0 font-mono tracking-tighter">${{ item.price }}</span>
                    </div>
                    <p class="text-[11px] text-slate-400 font-bold line-clamp-2 leading-relaxed">{{ t_attr(item.description) }}</p>
                  </div>
                </div>

                <div class="flex items-center justify-end gap-3 pt-4 border-t border-slate-50">
                   <button @click="openEditItem(item)" class="px-5 py-2.5 rounded-xl bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-500 hover:bg-slate-900 hover:text-white transition-all">{{ $t('admin.edit') }}</button>
                   <button @click="handleDeleteItem(item.id, idx)" class="px-5 py-2.5 rounded-xl bg-red-50 text-[10px] font-black uppercase tracking-widest text-red-400 hover:bg-red-500 hover:text-white transition-all">{{ $t('admin.delete') }}</button>
                </div>
              </div>
            </div>

            <div v-if="!activeCategory.items?.length" class="flex flex-col items-center justify-center py-32 opacity-20 relative z-10">
               <svg class="w-24 h-24 mb-6 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.168.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
               <p class="font-black uppercase tracking-[0.4em] text-xs">{{ $t('admin.hungry_for_items') }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- If Image Menu -->
      <div v-else class="bg-white rounded-[4rem] border border-slate-100 p-12 shadow-sm animate-in zoom-in-95 duration-500">
         <div class="flex flex-col items-center justify-center py-20">
            <div class="w-24 h-24 rounded-full bg-[#05b0ac]/10 flex items-center justify-center text-[#05b0ac] mb-8">
               <svg class="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            </div>
            <h4 class="text-3xl font-black text-slate-900 mb-2 tracking-tight">{{ $t('admin.image_menu_gallery') }}</h4>
            <p class="text-slate-400 mb-12 max-w-md text-center font-medium leading-relaxed">{{ $t('admin.image_menu_desc') }}</p>
            
            <div class="flex flex-wrap items-center justify-center gap-10">
               <div v-for="img in selectedMenu.images" :key="img.id" class="w-52 aspect-[3/4.2] rounded-[2.5rem] bg-slate-100 border-[6px] border-white overflow-hidden relative group shadow-2xl hover:-translate-y-4 transition-all duration-700">
                  <img :src="img.image_path" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                  <div class="absolute inset-0 bg-red-600/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                     <button @click="removeImage(img.id)" class="w-14 h-14 bg-white text-red-600 rounded-2xl flex items-center justify-center shadow-2xl transform scale-50 group-hover:scale-100 transition-all duration-500 hover:rotate-12">
                       <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                     </button>
                  </div>
               </div>
               <button @click="triggerGalleryUpload" class="w-52 aspect-[3/4.2] rounded-[2.5rem] border-4 border-dashed border-slate-200 flex flex-col items-center justify-center gap-5 text-slate-400 hover:border-[#05b0ac] hover:text-[#05b0ac] hover:bg-[#05b0ac]/5 hover:shadow-2xl transition-all duration-500 active:scale-95">
                  <div class="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center">
                     <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4" /></svg>
                  </div>
                  <span class="text-xs font-black uppercase tracking-[0.3em] ml-1">{{ $t('admin.add_page') }}</span>
               </button>
            </div>
         </div>
      </div>

          </div>
       </div>
    </div>

    <!-- Modals System -->
    <!-- 1. Menu Modal -->
    <div v-if="showMenuModal" class="fixed inset-0 z-[100] flex items-center justify-center p-6">
       <div class="absolute inset-0 bg-slate-900/60 backdrop-blur-xl animate-in fade-in duration-500" @click="showMenuModal = false"></div>
       <div class="bg-white w-full max-w-xl rounded-[3.5rem] shadow-2xl relative z-10 overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-10 duration-500 border border-white">
          <div class="p-10 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
             <h4 class="text-2xl font-black text-slate-900 tracking-tight">{{ editMode ? $t('admin.edit_menu') : $t('admin.add_menu') }}</h4>
             <button @click="showMenuModal = false" class="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-slate-400 hover:text-slate-900 transition-colors shadow-sm">✕</button>
          </div>
          <div class="p-10 space-y-8">
             <div class="space-y-6">
                <div>
                  <label class="block text-[10px] font-black uppercase tracking-widest text-[#05b0ac] mb-3 ml-1">{{ t('admin.name_ar') }}</label>
                  <input v-model="menuForm.name.ar" class="w-full h-16 px-6 bg-slate-50 rounded-2xl border border-slate-100 focus:border-[#05b0ac] focus:bg-white outline-none transition-all font-bold" dir="rtl" />
                </div>
                <div>
                  <label class="block text-[10px] font-black uppercase tracking-widest text-[#05b0ac] mb-3 ml-1">{{ t('admin.name_en') }}</label>
                  <input v-model="menuForm.name.en" class="w-full h-16 px-6 bg-slate-50 rounded-2xl border border-slate-100 focus:border-[#05b0ac] focus:bg-white outline-none transition-all font-bold" />
                </div>
                <div>
                  <label class="block text-[10px] font-black uppercase tracking-widest text-[#05b0ac] mb-3 ml-1">Nom du Menu (FR)</label>
                  <input v-model="menuForm.name.fr" class="w-full h-16 px-6 bg-slate-50 rounded-2xl border border-slate-100 focus:border-[#05b0ac] focus:bg-white outline-none transition-all font-bold" />
                </div>
             </div>
             <div>
                <label class="block text-[10px] font-black uppercase tracking-widest text-[#05b0ac] mb-4 ml-1">Menu Engine</label>
                <div class="grid grid-cols-2 gap-4">
                   <button @click="menuForm.type = 'digital'" :class="['h-16 rounded-2xl border-2 transition-all font-black uppercase text-[10px] tracking-widest', menuForm.type === 'digital' ? 'border-[#05b0ac] bg-[#05b0ac]/5 text-[#05b0ac]' : 'border-slate-100 text-slate-400']">Digital</button>
                   <button @click="menuForm.type = 'image'" :class="['h-16 rounded-2xl border-2 transition-all font-black uppercase text-[10px] tracking-widest', menuForm.type === 'image' ? 'border-[#05b0ac] bg-[#05b0ac]/5 text-[#05b0ac]' : 'border-slate-100 text-slate-400']">Image Gallery</button>
                </div>
             </div>
          </div>
          <div class="p-10 bg-slate-50/50 border-t border-slate-50 flex justify-end">
             <button @click="handleSaveMenu" class="px-12 py-5 bg-[#05b0ac] text-white rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl shadow-[#05b0ac]/20 hover:scale-105 active:scale-95 transition-all">{{ $t('admin.save_context') }}</button>
          </div>
       </div>
    </div>

    <!-- 2. Category Modal -->
     <div v-if="showCategoryModal" class="fixed inset-0 z-[100] flex items-center justify-center p-6">
        <div class="absolute inset-0 bg-slate-900/60 backdrop-blur-xl animate-in fade-in" @click="showCategoryModal = false"></div>
        <div class="bg-white w-full max-w-lg rounded-[3rem] shadow-2xl relative z-10 overflow-hidden animate-in zoom-in-95">
           <div class="p-8 border-b border-slate-50 flex items-center justify-between">
              <h4 class="text-xl font-black text-slate-900 tracking-tight">{{ editMode ? $t('admin.edit_category') : $t('admin.new_category') }}</h4>
              <button @click="showCategoryModal = false" class="text-slate-400 hover:text-slate-900">✕</button>
           </div>
           
           <div class="p-10 space-y-6">
              <!-- Category Visual -->
              <div class="flex flex-col items-center mb-6">
                 <div class="w-24 h-24 rounded-3xl bg-slate-50 border-2 border-dashed border-slate-200 overflow-hidden relative group cursor-pointer" @click="$refs.catImageInput.click()">
                    <img v-if="catImagePreview" :src="catImagePreview" class="w-full h-full object-cover" />
                    <img v-else-if="categoryForm.image_path" :src="categoryForm.image_path" class="w-full h-full object-cover" />
                    <div v-else class="w-full h-full flex items-center justify-center text-slate-300">
                       <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    </div>
                    <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all">
                       <span class="text-[8px] font-black text-white uppercase tracking-widest">{{ $t('admin.upload_visual') }}</span>
                    </div>
                 </div>
                 <input type="file" ref="catImageInput" hidden accept="image/*" @change="onCatImageSelected" />
                 <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-3">{{ $t('admin.category_image') }}</span>
              </div>

              <input v-model="categoryForm.name.ar" :placeholder="$t('admin.arabic_name')" class="w-full h-16 px-6 bg-slate-50 rounded-2xl border border-slate-100 focus:border-[#05b0ac] focus:bg-white outline-none transition-all font-black text-lg" dir="rtl" />
              <input v-model="categoryForm.name.en" :placeholder="$t('admin.english_name')" class="w-full h-16 px-6 bg-slate-50 rounded-2xl border border-slate-100 focus:border-[#05b0ac] focus:bg-white outline-none transition-all font-black text-lg" />
              <input v-model="categoryForm.name.fr" :placeholder="$t('admin.french_name')" class="w-full h-16 px-6 bg-slate-50 rounded-2xl border border-slate-100 focus:border-[#05b0ac] focus:bg-white outline-none transition-all font-black text-lg" />
           </div>
           
           <div class="px-10 pb-10">
              <button @click="handleSaveCategory" class="w-full h-16 bg-slate-900 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-2xl hover:bg-slate-800 transition-all">
                 {{ editMode ? $t('admin.save_changes') : $t('admin.deploy_category') }}
              </button>
           </div>
        </div>
     </div>

    <!-- 3. Item Modal -->
     <div v-if="showItemModal" class="fixed inset-0 z-[100] flex items-center justify-center p-6">
        <div class="absolute inset-0 bg-slate-900/65 backdrop-blur-2xl animate-in fade-in" @click="showItemModal = false"></div>
        <div class="bg-white w-full max-w-3xl rounded-[4rem] shadow-2xl relative z-10 overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-12 duration-700 border border-white/50">
           <div class="p-10 border-b border-slate-50 bg-slate-50/40 flex items-center justify-between">
              <h4 class="text-2xl font-black text-slate-900 tracking-tight">{{ editMode ? $t('admin.edit_food_item') : $t('admin.new_culinary_entry') }}</h4>
              <button @click="showItemModal = false" class="w-10 h-10 flex items-center justify-center rounded-xl bg-white shadow-sm text-slate-400">✕</button>
           </div>
           
           <div class="p-10 grid grid-cols-12 gap-10">
              <!-- Left Sidebar: Image -->
              <div class="col-span-4 flex flex-col items-center">
                 <div class="w-full aspect-square rounded-[2.5rem] bg-slate-50 border-2 border-dashed border-slate-200 overflow-hidden relative group cursor-pointer shadow-inner" @click="$refs.itemImageInputInModal.click()">
                    <img v-if="itemImagePreview" :src="itemImagePreview" class="w-full h-full object-cover" />
                    <img v-else-if="itemForm.image_path" :src="itemForm.image_path" class="w-full h-full object-cover" />
                    <div v-else class="w-full h-full flex flex-col items-center justify-center text-slate-300 gap-3">
                       <svg class="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                       <span class="text-[9px] font-black uppercase tracking-widest">{{ $t('admin.upload_visual') }}</span>
                    </div>
                    <div class="absolute inset-0 bg-[#05b0ac]/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300">
                       <div class="w-12 h-12 rounded-2xl bg-white text-[#05b0ac] flex items-center justify-center shadow-2xl">
                          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                       </div>
                    </div>
                 </div>
                 <input type="file" ref="itemImageInputInModal" hidden accept="image/*" @change="onItemImageSelectedInModal" />
                 <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-6 text-center leading-relaxed">
                    {{ $t('admin.item_image') }}<br/>
                    <span class="opacity-50 text-[8px] tracking-normal font-bold">Recommended: 800x800px</span>
                 </p>
              </div>

              <!-- Right Area: Details -->
              <div class="col-span-8 grid grid-cols-2 gap-8">
                 <div class="space-y-6">
                    <div>
                       <label class="block text-[10px] font-black uppercase tracking-widest text-[#05b0ac] mb-3">{{ $t('admin.item_nomenclature_en') }}</label>
                       <input v-model="itemForm.name.en" class="w-full h-14 px-5 bg-slate-50 rounded-xl border border-slate-100 outline-none focus:bg-white focus:border-[#05b0ac] transition-all font-bold" />
                    </div>
                    <div>
                       <label class="block text-[10px] font-black uppercase tracking-widest text-[#05b0ac] mb-3">{{ $t('admin.item_nomenclature_ar') }}</label>
                       <input v-model="itemForm.name.ar" class="w-full h-14 px-5 bg-slate-50 rounded-xl border border-slate-100 outline-none focus:bg-white focus:border-[#05b0ac] transition-all font-bold text-lg" dir="rtl" />
                    </div>
                    <div>
                       <label class="block text-[10px] font-black uppercase tracking-widest text-[#05b0ac] mb-3">{{ $t('admin.item_nomenclature_fr') }}</label>
                       <input v-model="itemForm.name.fr" class="w-full h-14 px-5 bg-slate-50 rounded-xl border border-slate-100 outline-none focus:bg-white focus:border-[#05b0ac] transition-all font-bold" />
                    </div>
                    <div>
                       <label class="block text-[10px] font-black uppercase tracking-widest text-slate-900 mb-3 ml-1">{{ $t('admin.price_architecture') }}</label>
                       <div class="relative">
                          <span class="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 font-black">$</span>
                          <input v-model="itemForm.price" type="number" step="0.01" class="w-full h-14 pl-10 pr-5 bg-slate-900 text-white rounded-xl outline-none focus:ring-4 focus:ring-[#05b0ac]/20 transition-all font-black text-xl font-mono shadow-xl shadow-slate-900/10" />
                       </div>
                    </div>
                 </div>

                 <div class="space-y-6">
                    <div>
                       <label class="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3">{{ $t('admin.chef_notes_en') }}</label>
                       <textarea v-model="itemForm.description.en" class="w-full h-24 p-5 bg-slate-50 rounded-xl border border-slate-100 outline-none focus:bg-white focus:border-[#05b0ac] transition-all font-bold text-xs resize-none"></textarea>
                    </div>
                    <div>
                       <label class="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3">{{ $t('admin.chef_notes_ar') }}</label>
                       <textarea v-model="itemForm.description.ar" class="w-full h-24 p-5 bg-slate-50 rounded-xl border border-slate-100 outline-none focus:bg-white focus:border-[#05b0ac] transition-all font-bold text-xs resize-none" dir="rtl"></textarea>
                    </div>
                    <div>
                       <label class="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3">{{ $t('admin.chef_notes_fr') }}</label>
                       <textarea v-model="itemForm.description.fr" class="w-full h-24 p-5 bg-slate-50 rounded-xl border border-slate-100 outline-none focus:bg-white focus:border-[#05b0ac] transition-all font-bold text-xs resize-none"></textarea>
                    </div>
                 </div>
              </div>
           </div>

           <div class="p-10 bg-slate-50/50 border-t border-slate-50 flex justify-end gap-4">
              <button @click="showItemModal = false" class="px-8 py-4 rounded-xl font-black uppercase text-[10px] tracking-widest text-slate-500 hover:bg-slate-100 transition-all">{{ $t('admin.cancel') }}</button>
              <button @click="handleSaveItem" class="px-12 py-5 bg-[#05b0ac] text-white rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl shadow-[#05b0ac]/20 hover:scale-105 active:scale-95 transition-all">
                 {{ $t('admin.save_dish') }}
              </button>
           </div>
        </div>
     </div>

    <!-- Hidden Inputs -->
    <input ref="itemImageFile" type="file" hidden accept="image/*" @change="onItemImageSelected" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useApi, useTranslate, useI18n, useSwal } from '#imports'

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

// Modals State
const showMenuModal = ref(false)
const showCategoryModal = ref(false)
const showItemModal = ref(false)
const showExploreModal = ref(false)
const editMode = ref(false)
const editingId = ref<number|null>(null)

// Form Objects & Previews
const menuForm = ref<any>({ name: { en: '', ar: '', fr: '' }, type: 'digital', is_active: false })
const categoryForm = ref<any>({ name: { en: '', ar: '', fr: '' }, image_path: '' })
const itemForm = ref<any>({ 
  name: { en: '', ar: '', fr: '' }, 
  description: { en: '', ar: '', fr: '' }, 
  price: 0,
  ingredients: [],
  image_path: ''
})

const catImagePreview = ref('')
const selectedCatFile = ref<File|null>(null)
const itemImagePreview = ref('')
const selectedItemFile = ref<File|null>(null)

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
  } catch (e) { console.error(e) }
  finally { loading.value = false }
}

async function loadCategories(menuId: number) {
  try {
    categories.value = await api.get(`/menu/categories?menu_id=${menuId}`, { headers: { 'X-Restaurant-ID': String(props.restaurantId) } }) as any[]
    if (categories.value.length > 0) activeCategoryIdx.value = 0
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
  menuForm.value = { name: { en: '', ar: '', fr: '' }, type: 'digital', is_active: false }
  showMenuModal.value = true
}

async function handleSaveMenu() {
  try {
    if (editMode.value && editingId.value) {
      await api.put(`/menus/${editingId.value}`, menuForm.value, { headers: { 'X-Restaurant-ID': String(props.restaurantId) } })
      toast({ title: t('admin.settings_saved'), icon: 'success' })
    } else {
      const res = await api.post('/menus', menuForm.value, { headers: { 'X-Restaurant-ID': String(props.restaurantId) } }) as any
      menus.value.push(res)
      selectedMenuId.value = res.id
      toast({ title: t('admin.setup_now'), icon: 'success' })
    }
    showMenuModal.value = false
    loadMenus()
  } catch (e) { console.error(e) }
}

async function handleDeleteMenu() {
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
  selectedCatFile.value = file
  catImagePreview.value = URL.createObjectURL(file)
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
  itemForm.value = { name: { en: '', ar: '', fr: '' }, description: { en: '', ar: '', fr: '' }, price: 0, ingredients: [], image_path: '' }
  itemImagePreview.value = ''
  selectedItemFile.value = null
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
    image_path: item.image_path
  }
  itemImagePreview.value = ''
  selectedItemFile.value = null
  showItemModal.value = true
}

function onItemImageSelectedInModal(e: any) {
  const file = e.target.files[0]
  if (!file) return
  selectedItemFile.value = file
  itemImagePreview.value = URL.createObjectURL(file)
}

async function handleSaveItem() {
  if (!activeCategory.value) return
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

async function onItemImageSelected(e: any) {
  const file = e.target.files[0]
  if (!file || !uploadingItemId.value) return
  const formData = new FormData()
  formData.append('image', file)
  try {
    const res = await api.post(`/menu/items/${uploadingItemId.value}/image`, formData, { headers: { 'X-Restaurant-ID': String(props.restaurantId) } }) as any
    if (activeCategory.value) {
      const item = activeCategory.value.items.find((i:any) => i.id === uploadingItemId.value)
      if (item) item.image_path = res.image
    }
  } catch (e) { console.error(e) }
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
