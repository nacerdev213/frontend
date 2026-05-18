<script setup lang="ts">
const props = defineProps<{
    settings: any
}>()

const { t, locale } = useI18n()
const { t_attr } = useTranslate()

const brandingName = computed(() => {
    return t_attr(props.settings?.branding_name) || 'V-Card'
})

const brandingLink = computed(() => {
    return props.settings?.branding_link || '#'
})
</script>

<template>
    <footer class="py-16 px-6 text-center border-t border-white/5 bg-transparent" style="color: var(--color-on-surface)">
        <div class="flex flex-col items-center gap-6">
            <div class="flex items-center gap-4">
                <div class="h-px w-10 bg-current opacity-10"></div>
                <span class="text-[9px] font-black uppercase tracking-[0.4em] opacity-40">{{ $t('layout.powered_by_label') || 'Powered by' }}</span>
                <div class="h-px w-10 bg-current opacity-10"></div>
            </div>
            
            <a :href="brandingLink" target="_blank" 
                class="group flex flex-col items-center gap-1 transition-all hover:scale-105 active:scale-95">
                <span class="text-2xl font-black tracking-tight group-hover:text-[var(--color-accent)] transition-colors" 
                    :style="{ fontFamily: 'var(--font-heading)' }">
                    {{ brandingName }}
                </span>
                <div class="h-0.5 w-0 group-hover:w-full bg-[var(--color-accent)] transition-all duration-500 rounded-full"></div>
            </a>

            <p class="text-[9px] font-bold opacity-30 uppercase tracking-widest">
                &copy; {{ new Date().getFullYear() }} {{ $t('all_rights_reserved') }}
            </p>
        </div>
    </footer>
</template>
