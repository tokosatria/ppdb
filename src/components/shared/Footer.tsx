import Link from 'next/link'
import Image from 'next/image'

export function Footer() {
  return (
    <footer className="footer-3d mt-auto">
      <div className="container mx-auto px-4 py-1">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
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
              <h3 className="font-bold text-lg text-green-700">PPDB PAUD/TK/RA</h3>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg text-green-700 mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
              Tautan Cepat
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/#search-school"
                  className="text-gray-600 hover:text-green-600 transition-colors flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 bg-green-300 rounded-full group-hover:bg-green-500 transition-colors"></span>
                  Cari Sekolah
                </Link>
              </li>
              <li>
                <Link
                  href="/admin-registration"
                  className="text-gray-600 hover:text-green-600 transition-colors flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 bg-green-300 rounded-full group-hover:bg-green-500 transition-colors"></span>
                  Daftar Admin Sekolah
                </Link>
              </li>
              <li>
                <Link
                  href="/login"
                  className="text-gray-600 hover:text-green-600 transition-colors flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 bg-green-300 rounded-full group-hover:bg-green-500 transition-colors"></span>
                  Login Admin
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div className="mt-4 p-3 bg-white rounded-lg border-2 border-green-200 shadow-md">
              <p className="text-xs text-green-700 font-medium text-center">
                Dibuat oleh Ade Susandi KB Melati 1 Purwaharja
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="section-divider-3d my-6 rounded-full" />

        {/* Copyright */}
        <div className="text-center text-sm text-gray-600">
          <p>© {new Date().getFullYear()} PPDB PAUD/TK/RA. Semua hak dilindungi.</p>
        </div>
      </div>
    </footer>
  )
}
