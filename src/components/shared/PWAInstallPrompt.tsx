'use client'

import { useEffect, useState } from 'react'
import { Download, X, Smartphone } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function PWAInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null)
  const [showPrompt, setShowPrompt] = useState(false)
  const [isInstalled, setIsInstalled] = useState(false)

  useEffect(() => {
    // 1. DAFTARKAN SERVICE WORKER DI SINI (Aman dari error React)
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker
        .register('/sw.js')
        .then((registration) => {
          console.log('Service Worker berhasil didaftarkan:', registration.scope)
        })
        .catch((error) => {
          console.error('Gagal mendaftarkan Service Worker:', error)
        })
    }

    // 2. Cek jika sudah di-install
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true)
      return
    }

    // 3. Tangkap event install dari browser
      const handler = (e: any) => {
      e.preventDefault()
      setDeferredPrompt(e)
      setTimeout(() => setShowPrompt(true), 3000)
    }

    const installedHandler = () => {
      setIsInstalled(true)
      setShowPrompt(false)
    }

    window.addEventListener('beforeinstallprompt', handler)
    window.addEventListener('appinstalled', installedHandler)
    
    return () => {
      window.removeEventListener('beforeinstallprompt', handler)
      window.removeEventListener('appinstalled', installedHandler)
    }
  }, [])

  const handleInstall = async () => {
    if (!deferredPrompt) {
      alert('Browser belum siap. Coba muat ulang halaman (F5).')
      return
    }
    
    deferredPrompt.prompt()
    const { outcome } = await deferredPrompt.userChoice
    
    if (outcome === 'accepted') {
      setShowPrompt(false)
    }
    setDeferredPrompt(null)
  }

  // Jika sudah di-install, sembunyikan
  if (isInstalled) return null

  // JIKA EVENT BELUM TERSEDIA, TAMPILKAN TOMBOL KECIL (DEBUGGING)
  if (!showPrompt) return null

  // JIKA SUDAH DIKLIK, TAMPILKAN PANEL INSTALL
  return (
    <div className="fixed bottom-6 right-6 z-[100] animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border-2 border-green-200 dark:border-green-800 p-4 flex flex-col items-end gap-3 w-[calc(100vw-32px)] max-w-xs">        
        <button 
          onClick={() => setShowPrompt(false)} 
          className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="text-right w-full -mt-2">
          <p className="font-bold text-slate-900 dark:text-slate-100 text-sm">
            Install Aplikasi PPDB
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Akses lebih cepat langsung dari HP/Laptop kamu!
          </p>
        </div>

        <Button 
          onClick={handleInstall}
          className="w-full bg-green-600 hover:bg-green-700 text-white flex items-center justify-center gap-2"
        >
          <Download className="h-4 w-4" />
          Install Sekarang
        </Button>
      </div>
    </div>
  )
}