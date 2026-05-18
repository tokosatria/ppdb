'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { Menu, LogIn, UserPlus, GraduationCap } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="navbar-3d sticky top-0 z-50">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-3 group">
          {/* 3D Logo */}
          <div className="relative w-12 h-12 overflow-hidden rounded-xl border border-green-100 bg-white shadow-sm">
            <Image
              src="/logo.png"
              alt="Logo PPDB"
              fill
              sizes="48px"
              className="object-contain p-1"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-xl text-green-700 leading-tight group-hover:text-green-600 transition-colors">
              PPDB PAUD/TK/RA
            </span>
            <span className="text-xs text-gray-500">Platform Pendaftaran Online</span>
          </div>
        </Link>

        {/* 🟢 MENU DESKTOP (Hanya muncul di layar Medium ke atas) */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/#search-school">
            <Button className="btn-3d btn-3d-orange text-white font-semibold px-6 py-2 h-12">
              <GraduationCap className="h-4 w-4 mr-2" />
              Cari Sekolah
            </Button>
          </Link>
          
          {/* Login & Daftar Desktop */}
          <Link href="/login">
            <Button className="btn-3d btn-3d-blue text-white font-semibold px-4 py-2 h-12">
              <LogIn className="h-4 w-4 mr-2" />
              Login Admin
            </Button>
          </Link>
          
          <Link href="/admin-registration">
            <Button className="btn-3d btn-3d-pink text-white font-semibold px-4 py-2 h-12">
              <UserPlus className="h-4 w-4 mr-2" />
              Daftar Admin
            </Button>
          </Link>
        </div>

        {/* 🔴 MENU MOBILE (Hanya muncul di layar kecil, berupa Hamburger) */}
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="hamburger-3d h-12 w-12 border-2 border-green-300 bg-white hover:bg-green-50"
              >
                <Menu className="h-6 w-6 text-green-600" />
              </Button>
            </SheetTrigger>
            
            <SheetContent side="right" className="w-80 bg-gradient-to-br from-green-50 to-white border-l-4 border-green-300">
              <SheetHeader>
                <SheetTitle>Menu Navigasi</SheetTitle>
                {/* TAMBAHKAN BARIS INI UNTUK MENGHILANGKAN WARNING */}
                <SheetDescription className="sr-only">Menu navigasi utama website PPDB</SheetDescription>
              </SheetHeader>
              
              <div className="mt-2 mb-6 flex items-center gap-2 px-2">
              <div className="relative w-10 h-10 overflow-hidden rounded-lg border border-green-100 bg-white">
                <Image
                  src="/logo.png"
                  alt="Logo PPDB"
                  fill
                  sizes="40px"
                  className="object-contain p-1"
                />
              </div>
                <span className="font-bold text-xl text-green-700">Menu</span>
              </div>

              <div className="flex flex-col gap-3">
                {/* Cari Sekolah */}
                <Link href="/#search-school" onClick={() => setIsOpen(false)}>
                  <Button className="btn-3d btn-3d-orange text-white font-semibold w-full h-14 text-base">
                    <GraduationCap className="h-5 w-5 mr-2" />
                    Cari Sekolah
                  </Button>
                </Link>

                <div className="my-2 section-divider-3d" />

                {/* Login Admin Section */}
                <div className="bg-gradient-to-r from-blue-50 to-white p-4 rounded-xl border-2 border-blue-200 shadow-md">
                  <h3 className="font-bold text-blue-700 mb-3 flex items-center gap-2">
                    <LogIn className="h-5 w-5" />
                    Login Admin Sekolah
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Masuk untuk mengelola data pendaftaran
                  </p>
                  <Link href="/login" onClick={() => setIsOpen(false)}>
                    <Button className="btn-3d btn-3d-blue text-white font-semibold w-full h-12">
                      Login Admin
                    </Button>
                  </Link>
                  
                  <div className="mt-4 pt-4 border-t border-blue-200">
                    <p className="text-sm text-gray-600 text-center mb-3">
                      Belum punya akun admin sekolah?
                    </p>
                    <Link href="/admin-registration" onClick={() => setIsOpen(false)}>
                      <Button variant="outline" className="btn-3d btn-3d-pink text-white font-semibold w-full h-12">
                        <UserPlus className="h-4 w-4 mr-2" />
                        Daftar Admin Sekolah
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>

      </div>
    </nav>
  )
}