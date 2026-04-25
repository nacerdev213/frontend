import Swal from 'sweetalert2'

export default defineNuxtPlugin((nuxtApp) => {
  const swal = Swal.mixin({
    customClass: {
      confirmButton: 'px-6 py-3 rounded-2xl bg-slate-900 text-white font-bold text-sm tracking-wide hover:bg-slate-800 transition-all shadow-lg mx-2',
      cancelButton: 'px-6 py-3 rounded-2xl bg-slate-100 text-slate-500 font-bold text-sm tracking-wide hover:bg-slate-200 transition-all mx-2',
      actions: 'gap-2',
      popup: 'rounded-[2.5rem] border-0 shadow-2xl p-8',
      title: 'text-2xl font-black text-slate-900 tracking-tight mb-2',
      htmlContainer: 'text-slate-500 font-medium text-sm leading-relaxed',
    },
    buttonsStyling: false,
    confirmButtonText: 'Confirm',
    cancelButtonText: 'Cancel',
    reverseButtons: true,
  })

  return {
    provide: {
      swal
    }
  }
})
