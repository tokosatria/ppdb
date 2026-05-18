'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Search, GraduationCap, List, X } from 'lucide-react'
import { School } from '@/types'

interface SchoolSearchBarProps {
  onSearch: (keyword: string) => void
  onSchoolSelect: (school: School) => void
}

export function SchoolSearchBar({ onSearch, onSchoolSelect }: SchoolSearchBarProps) {
  const [keyword, setKeyword] = useState('')
  const [schools, setSchools] = useState<School[]>([])
  const [allSchools, setAllSchools] = useState<School[]>([])
  const [loading, setLoading] = useState(false)
  const [showAllSchools, setShowAllSchools] = useState(false)

  const handleSearch = async () => {
    if (!keyword.trim()) return

    setLoading(true)
    setShowAllSchools(false)
    try {
      const response = await fetch(`/api/schools/search?keyword=${encodeURIComponent(keyword)}`)
      if (response.ok) {
        const data = await response.json()
        setSchools(data.schools || [])
      }
    } catch (error) {
      console.error('Error searching schools:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleShowAllSchools = async () => {
    setLoading(true)
    setShowAllSchools(true)
    try {
      const response = await fetch('/api/schools/all')
      if (response.ok) {
        const data = await response.json()
        setAllSchools(data.schools || [])
      }
    } catch (error) {
      console.error('Error fetching all schools:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    handleSearch()
  }

  const displayedSchools = showAllSchools ? allSchools : schools

  return (
    <div id="search-school" className="py-16 bg-gradient-to-b from-green-50 to-white relative">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 right-10 w-40 h-40 bg-yellow-200 rounded-full opacity-20 blur-3xl" />
        <div className="absolute bottom-10 left-10 w-32 h-32 bg-green-200 rounded-full opacity-20 blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Cari Sekolah Terdekat
          </h2>
          <p className="text-gray-600 text-lg">
            Masukkan nama atau NPSN sekolah yang ingin Anda tuju
          </p>
        </div>

        {/* Search Form */}
        <div className="max-w-3xl mx-auto mb-8">
          <form onSubmit={handleSubmit} className="search-box-3d p-2">
            <div className="flex flex-col sm:flex-row gap-3">
              {/* List Schools Button - Left side */}
              <Button
                type="button"
                onClick={handleShowAllSchools}
                className="btn-3d btn-3d-green text-white font-semibold h-14 px-6 shrink-0 flex items-center gap-2"
              >
                <List className="h-5 w-5" />
                <span className="hidden sm:inline">List Sekolah</span>
                <span className="sm:hidden">List</span>
              </Button>

              {/* Search Input */}
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Cari nama sekolah atau NPSN..."
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  className="input-3d pl-12 h-14 text-lg border-2"
                />
              </div>

              {/* Search Button */}
              <Button
                type="submit"
                size="lg"
                disabled={loading}
                className="btn-3d btn-3d-orange text-white font-bold h-14 px-8 shrink-0"
              >
                {loading ? (
                  <>
                    <span className="animate-spin mr-2">⏳</span>
                    Mencari...
                  </>
                ) : (
                  <>
                    <Search className="h-5 w-5 mr-2" />
                    Cari Sekolah
                  </>
                )}
              </Button>
            </div>
          </form>
        </div>

        {/* Active Filter Indicator */}
        {showAllSchools && (
          <div className="max-w-3xl mx-auto mb-6">
            <div className="flex items-center justify-between bg-blue-50 border-2 border-blue-200 rounded-xl p-4">
              <div className="flex items-center gap-2 text-blue-700">
                <List className="h-5 w-5" />
                <span className="font-semibold">Menampilkan semua sekolah</span>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  setShowAllSchools(false)
                  setAllSchools([])
                }}
                className="text-blue-600 hover:text-blue-800 hover:bg-blue-100"
              >
                <X className="h-4 w-4 mr-1" />
                Tutup
              </Button>
            </div>
          </div>
        )}

        {/* Search Results */}
        {displayedSchools.length > 0 && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl p-6 shadow-2xl border-2 border-green-200">
              <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <GraduationCap className="h-6 w-6 text-green-600" />
                {showAllSchools ? 'Semua Sekolah' : 'Hasil Pencarian'}
                <span className="ml-2 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                  {displayedSchools.length} sekolah
                </span>
              </h3>
              <div className="grid gap-4">
                {displayedSchools.map((school) => (
                  <div
                    key={school.id}
                    className="school-card-3d p-5"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl flex items-center justify-center shadow-lg">
                        <GraduationCap className="h-8 w-8 text-white" />
                      </div>
                      <div className="flex-1 text-left">
                        <h4 className="font-bold text-lg text-gray-800 mb-1">
                          {school.nama_sekolah}
                        </h4>
                        <p className="text-sm text-gray-600">
                          NPSN: <span className="font-mono font-semibold text-green-700">{school.npsn}</span>
                        </p>
                      </div>
                      <Button
                        onClick={() => onSchoolSelect(school)}
                        className="btn-3d btn-3d-green text-white font-semibold px-6 h-12 shrink-0"
                      >
                        Daftar
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {displayedSchools.length === 0 && keyword && !loading && !showAllSchools && (
          <div className="max-w-3xl mx-auto text-center">
            <div className="bg-yellow-50 border-2 border-yellow-200 rounded-2xl p-8">
              <p className="text-gray-600 text-lg">
                Tidak ada sekolah yang ditemukan. Coba kata kunci lain atau klik tombol <strong className="text-green-700">List Sekolah</strong> untuk melihat semua sekolah.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}