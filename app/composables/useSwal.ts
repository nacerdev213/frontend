import { useI18n, useNuxtApp } from '#imports'

export const useSwal = () => {
    const { $swal } = useNuxtApp()
    const { t } = useI18n()

    const confirm = async (options: {
        title?: string
        text?: string
        icon?: 'warning' | 'error' | 'success' | 'info' | 'question'
        confirmButtonText?: string
        cancelButtonText?: string
        showCancelButton?: boolean
        danger?: boolean
    }) => {
        return $swal.fire({
            title: options.title || t('common.confirm_title') || 'Are you sure?',
            text: options.text,
            icon: options.icon || 'warning',
            showCancelButton: options.showCancelButton !== false,
            confirmButtonText: options.confirmButtonText || t('common.confirm') || 'Confirm',
            cancelButtonText: options.cancelButtonText || t('common.cancel') || 'Cancel',
            customClass: {
                confirmButton: options.danger 
                    ? 'px-8 py-3.5 rounded-2xl bg-red-500 text-white font-black text-xs uppercase tracking-widest hover:bg-red-600 transition-all shadow-lg mx-2'
                    : 'px-8 py-3.5 rounded-2xl bg-slate-900 text-white font-black text-xs uppercase tracking-widest hover:bg-slate-800 transition-all shadow-lg mx-2'
            }
        })
    }

    const toast = (ctx: {
        title: string
        icon?: 'success' | 'error' | 'warning' | 'info'
        timer?: number
    }) => {
        return $swal.fire({
            title: ctx.title,
            icon: ctx.icon || 'success',
            toast: true,
            position: 'top-end',
            showConfirmButton: false,
            timer: ctx.timer || 3000,
            timerProgressBar: true,
            customClass: {
                popup: 'rounded-2xl border-0 shadow-2xl p-4 bg-white/90 backdrop-blur-xl',
                title: 'text-sm font-bold text-slate-800 ml-2',
            }
        })
    }

    const alert = (ctx: {
        title: string
        text?: string
        icon?: 'success' | 'error' | 'warning' | 'info'
    }) => {
        return $swal.fire({
            title: ctx.title,
            text: ctx.text,
            icon: ctx.icon || 'info',
            confirmButtonText: t('common.ok') || 'OK',
            customClass: {
                confirmButton: 'px-8 py-3.5 rounded-2xl bg-[#05b0ac] text-white font-black text-xs uppercase tracking-widest hover:bg-[#049692] transition-all shadow-lg mx-2'
            }
        })
    }

    const success = (title: string, text?: string) => alert({ title, text, icon: 'success' })
    const error = (title: string, text?: string) => alert({ title, text, icon: 'error' })

    return {
        confirm,
        toast,
        alert,
        success,
        error,
        instance: $swal
    }
}
