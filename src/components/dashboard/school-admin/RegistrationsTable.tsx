import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { CheckCircle, AlertCircle } from 'lucide-react'
import { Registration } from '@/lib/types'

interface RegistrationsTableProps {
  registrations: Registration[]
  isDataComplete: (reg: Registration) => boolean
  onViewDetails?: (reg: Registration) => void
}

export function RegistrationsTable({ registrations, isDataComplete, onViewDetails }: RegistrationsTableProps) {
  if (registrations.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        Belum ada data pendaftar
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>No. Pendaftaran</TableHead>
            <TableHead>Nama Lengkap</TableHead>
            <TableHead>Jenis Kelamin</TableHead>
            <TableHead>Tanggal Lahir</TableHead>
            <TableHead>Nama Ibu</TableHead>
            <TableHead>No. HP Ibu</TableHead>
            <TableHead>Status Kelengkapan</TableHead>
            <TableHead>Tanggal Daftar</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {registrations.map((reg) => (
            <TableRow key={reg.id} className={onViewDetails ? 'cursor-pointer hover:bg-gray-50' : ''}>
              <TableCell className="font-medium">
                {reg.nomor_pendaftaran}
              </TableCell>
              <TableCell>{reg.nama_lengkap}</TableCell>
              <TableCell>
                {reg.jenis_kelamin === 'L' ? 'Laki-laki' : 'Perempuan'}
              </TableCell>
              <TableCell>
                {reg.tanggal_lahir
                  ? new Date(reg.tanggal_lahir).toLocaleDateString('id-ID')
                  : '-'}
              </TableCell>
              <TableCell>{reg.nama_ibu_kandung}</TableCell>
              <TableCell>{reg.no_hp_ibu}</TableCell>
              <TableCell>
                {isDataComplete(reg) ? (
                  <Badge className="bg-green-100 text-green-800">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Lengkap
                  </Badge>
                ) : (
                  <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                    <AlertCircle className="h-3 w-3 mr-1" />
                    Belum Lengkap
                  </Badge>
                )}
              </TableCell>
              <TableCell>
                {reg.created_at
                  ? new Date(reg.created_at).toLocaleDateString('id-ID')
                  : '-'}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
