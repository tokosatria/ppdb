'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Coffee, Heart, Copy, CheckCircle } from 'lucide-react'
import { useState } from 'react'

export function QRDonationCard() {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    // Copy donation info if needed
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Card className="shadow-2xl border-2 border-green-300 bg-gradient-to-br from-green-50 to-white overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-green-200 rounded-full opacity-20 blur-2xl -mr-16 -mt-16" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-yellow-200 rounded-full opacity-20 blur-2xl -ml-12 -mb-12" />

      <CardHeader className="relative">
        <CardTitle className="text-2xl font-bold text-green-700 flex items-center gap-2">
          <Heart className="h-6 w-6 text-pink-500 animate-pulse" />
          Dukung Pengembang
        </CardTitle>
        <CardDescription>
          Scan QR untuk sawer/traktir pengembang aplikasi PPDB ini ☕
        </CardDescription>
      </CardHeader>
      <CardContent className="relative">
        <div className="flex flex-col items-center gap-4">
          {/* QR Code Image */}
          <div className="relative group">
            <div className="absolute -inset-2 bg-gradient-to-r from-green-400 to-yellow-400 rounded-2xl blur opacity-40 group-hover:opacity-60 transition-opacity" />
            <div className="relative bg-white p-4 rounded-xl shadow-lg border-4 border-green-200">
              <img
                src="/QR-PPDB-PAUD.png"
                alt="QR Code Donasi"
                className="w-48 h-48 object-contain"
                onError={(e) => {
                  // Fallback if image not found
                  e.currentTarget.style.display = 'none'
                }}
              />
            </div>
          </div>

          {/* Donation Info */}
          <div className="text-center space-y-2">
            <p className="text-sm text-gray-600">
              Terima kasih sudah mendukung pengembangan aplikasi ini! 🙏
            </p>
            <div className="flex items-center justify-center gap-2 text-sm text-green-700">
              <Coffee className="h-4 w-4" />
              <span>Sebiji kopi untuk semangat coding! ☕</span>
            </div>
          </div>

          {/* Copy Button */}
          <Button
            onClick={handleCopy}
            variant="outline"
            className="w-full border-2 border-green-300 text-green-700 hover:bg-green-50 hover:border-green-400 transition-all shadow-md hover:shadow-lg"
          >
            {copied ? (
              <>
                <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                Tersalin!
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 mr-2" />
                Salin Info
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
