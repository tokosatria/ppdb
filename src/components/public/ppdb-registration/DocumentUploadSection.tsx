import { Paperclip, FileText, ScrollText, Upload, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'

interface DocumentUploadSectionProps {
  previews: { kk: string; akta: string }
  onFileSelect: (type: 'kk' | 'akta', file: File) => void
  onRemoveFile: (type: 'kk' | 'akta') => void
}

export function DocumentUploadSection({ previews, onFileSelect, onRemoveFile }: DocumentUploadSectionProps) {
  return (
    <div className="mb-8 p-6 bg-gradient-to-r from-orange-50 to-white rounded-xl border border-orange-200">
      <h3 className="text-lg font-bold text-orange-700 mb-6 flex items-center gap-2">
        <span className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm">6</span>
        <Paperclip className="h-5 w-5" />
        Upload Dokumen
      </h3>

      <div className="space-y-6">
        <div>
          <h4 className="font-semibold text-orange-700 mb-3 flex items-center gap-2">
            <Paperclip className="h-5 w-5" />
            Unggah Dokumen Pendukung
          </h4>
          <p className="text-sm text-gray-600 mb-4">
            Format: JPG, PNG, WebP (Maks 5MB asli, akan di-compress otomatis)
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Upload KK */}
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-green-400 transition-colors">
              {!previews.kk ? (
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FileText className="h-8 w-8 text-green-600" />
                  </div>
                  <h5 className="font-semibold text-gray-700 mb-2">Kartu Keluarga (KK)</h5>
                  <p className="text-sm text-gray-500 mb-4">Klik untuk unggah foto KK</p>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={(e) => e.target.files && onFileSelect('kk', e.target.files[0])}
                    className="hidden"
                    id="inputKK"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => document.getElementById('inputKK')?.click()}
                    className="w-full"
                  >
                    <Upload className="h-4 w-4 mr-2" />
                    Pilih File
                  </Button>
                </div>
              ) : (
                <div className="relative">
                  <img
                    src={previews.kk}
                    alt="Preview KK"
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    onClick={() => onRemoveFile('kk')}
                    className="absolute top-2 right-2"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>

            {/* Upload Akta */}
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-green-400 transition-colors">
              {!previews.akta ? (
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <ScrollText className="h-8 w-8 text-blue-600" />
                  </div>
                  <h5 className="font-semibold text-gray-700 mb-2">Akta Kelahiran</h5>
                  <p className="text-sm text-gray-500 mb-4">Klik untuk unggah foto Akta</p>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={(e) => e.target.files && onFileSelect('akta', e.target.files[0])}
                    className="hidden"
                    id="inputAkta"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => document.getElementById('inputAkta')?.click()}
                    className="w-full"
                  >
                    <Upload className="h-4 w-4 mr-2" />
                    Pilih File
                  </Button>
                </div>
              ) : (
                <div className="relative">
                  <img
                    src={previews.akta}
                    alt="Preview Akta"
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    onClick={() => onRemoveFile('akta')}
                    className="absolute top-2 right-2"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
