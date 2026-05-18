'use client'

import { useState } from 'react'
import { Navbar } from '@/components/shared/Navbar'
import { Footer } from '@/components/shared/Footer'
import { SchoolSearchBar } from '@/components/shared/SchoolSearchBar'
import { School } from '@/types'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { GraduationCap, Sparkles, ArrowRight, Heart } from 'lucide-react'

export default function HomePage() {
  const router = useRouter()
  const [selectedSchool, setSelectedSchool] = useState<School | null>(null)

  const handleSchoolSelect = (school: School) => {
    router.push(`/ppdb-registration?npsn=${school.npsn}`)
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-green-50 via-white to-yellow-50">
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-1 md:py-1 overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-40 h-40 bg-gradient-to-br from-green-200 to-green-300 rounded-full opacity-30 blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-56 h-56 bg-gradient-to-br from-yellow-200 to-orange-200 rounded-full opacity-30 blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute top-40 right-1/4 w-32 h-32 bg-gradient-to-br from-pink-200 to-pink-300 rounded-full opacity-30 blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            {/* CTA Buttons (Desktop) */}
            <div className="hidden md:flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                onClick={() => document.getElementById('search-school')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-3d btn-3d-orange text-white font-bold px-10 py-1 h-16 text-lg shadow-2xl hover:scale-105 transition-transform"
              >
                <GraduationCap className="mr-2 h-6 w-6" />
                Daftar Sekarang
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>

            {/* 🌸 CTA KHUSUS MOBILE (Emosional untuk Bunda) */}
            <div className="mt-8 block md:hidden">
              <div className="bg-white/90 backdrop-blur-sm border-2 border-pink-200 rounded-2xl p-6 shadow-xl relative overflow-hidden">
                {/* Gradient Garis Atas */}
                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-pink-400 via-yellow-400 to-green-400"></div>
                
                <div className="text-center mb-5">
                  <h3 className="text-xl font-extrabold text-gray-800 leading-snug">
                    Bunda, Segera Daftarkan Anak Tercinta 💕
                  </h3>
                  <p className="text-sm text-gray-500 mt-2">
                    ke PAUD/TK/RA Terdekat dengan Mudah & Gratis
                  </p>
                </div>

                <Button
                  size="lg"
                  onClick={() => document.getElementById('search-school')?.scrollIntoView({ behavior: 'smooth' })}
                  className="btn-3d btn-3d-pink text-white font-bold w-full h-14 text-base shadow-lg hover:scale-[1.02] transition-transform"
                >
                  <GraduationCap className="mr-2 h-5 w-5" />
                  Mulai Pendaftaran Sekarang
                </Button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Search School Section */}
      <SchoolSearchBar
        onSearch={(keyword) => console.log('Searching for:', keyword)}
        onSchoolSelect={handleSchoolSelect}
      />

      <Footer />
    </div>
  )
}