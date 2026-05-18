<template>
  <div class="fixed inset-0 bg-slate-900/90 z-[200] flex items-center justify-center p-4 backdrop-blur-xl">
    <div class="bg-white rounded-[3rem] w-full max-w-lg overflow-hidden shadow-2xl relative animate-in zoom-in duration-300">
      
      <div class="p-8">
        <div class="flex justify-between items-center mb-6">
          <h3 class="text-xl font-black text-slate-900 uppercase tracking-tight">{{ $t('admin.scan_qr_title') || 'Scan QR Code' }}</h3>
          <button @click="$emit('close')" class="w-10 h-10 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center hover:bg-slate-200 transition-colors">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <div id="reader" class="rounded-[2rem] overflow-hidden bg-slate-100 border-2 border-slate-100 min-h-[300px]"></div>

        <div class="mt-8 text-center">
          <p class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{{ $t('admin.scan_hint') || 'Point your camera at the QR code' }}</p>
        </div>
      </div>

      <div class="p-6 bg-slate-50 flex gap-4">
         <button @click="$emit('close')" class="flex-1 py-4 text-slate-500 font-black uppercase text-[10px] tracking-widest hover:text-slate-900 transition-colors">{{ $t('admin.cancel') }}</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount } from 'vue'
import { Html5QrcodeScanner } from 'html5-qrcode'

const emit = defineEmits(['scan', 'close'])

let scanner: Html5QrcodeScanner | null = null

onMounted(() => {
  scanner = new Html5QrcodeScanner("reader", { 
    fps: 10, 
    qrbox: { width: 250, height: 250 },
    aspectRatio: 1.0
  }, /* verbose= */ false)

  scanner.render((decodedText) => {
    // We expect a URL like https://be.menuo.net/view/UUID
    // or just the UUID
    let uuid = decodedText
    if (decodedText.includes('/view/')) {
        uuid = decodedText.split('/view/').pop() || decodedText
    }
    
    emit('scan', uuid)
    stopScanner()
  }, (error) => {
    // Scan error is normal during search
  })
})

function stopScanner() {
  if (scanner) {
    scanner.clear().catch(err => console.error("Failed to clear scanner", err))
  }
}

onBeforeUnmount(() => {
  stopScanner()
})
</script>

<style>
#reader {
  border: none !important;
}
#reader __dashboard_section_csr__ {
  display: flex !important;
  flex-direction: column !important;
  align-items: center !important;
  gap: 1rem !important;
}
#reader button {
  background: #05b0ac !important;
  color: white !important;
  border: none !important;
  padding: 0.75rem 1.5rem !important;
  border-radius: 1rem !important;
  font-weight: 800 !important;
  text-transform: uppercase !important;
  font-size: 10px !important;
  letter-spacing: 0.1em !important;
  cursor: pointer !important;
  transition: all 0.3s !important;
}
#reader button:hover {
  background: #049692 !important;
  transform: translateY(-2px) !important;
  box-shadow: 0 10px 20px -5px rgba(5, 176, 172, 0.3) !important;
}
#reader select {
  background: #f8fafc !important;
  border: 1px solid #f1f5f9 !important;
  padding: 0.5rem !important;
  border-radius: 0.75rem !important;
  font-size: 12px !important;
}
</style>
