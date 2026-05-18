import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { AdminRequest } from '@/lib/types'
import { CheckCircle2, XCircle, Clock } from 'lucide-react'

interface RequestDetailsModalProps {
  request: AdminRequest | null
  open: boolean
  onClose: () => void
}

export function RequestDetailsModal({ request, open, onClose }: RequestDetailsModalProps) {
  if (!request) return null

  const getStatusBadge = () => {
    const statusConfig = {
      APPROVED: {
        variant: 'default' as const,
        icon: <CheckCircle2 className="h-3 w-3 mr-1" />,
      },
      REJECTED: {
        variant: 'destructive' as const,
        icon: <XCircle className="h-3 w-3 mr-1" />,
      },
      PENDING: {
        variant: 'secondary' as const,
        icon: <Clock className="h-3 w-3 mr-1" />,
      },
    }

    const config = statusConfig[request.status]
    return (
      <Badge variant={config.variant}>
        {config.icon}
        {request.status}
      </Badge>
    )
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl">Detail Permintaan Admin</DialogTitle>
          <DialogDescription>
            Informasi lengkap mengenai permintaan akses admin sekolah
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* Status Badge */}
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Status:
            </span>
            {getStatusBadge()}
          </div>

          {/* School Information */}
          <div className="space-y-3">
            <h3 className="font-semibold text-slate-900 dark:text-slate-100 border-b pb-2">
              Informasi Sekolah
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Nama Sekolah</p>
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                  {request.nama_sekolah}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">NPSN</p>
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                  {request.npsn}
                </p>
              </div>
            </div>
          </div>

          {/* Admin Information */}
          <div className="space-y-3">
            <h3 className="font-semibold text-slate-900 dark:text-slate-100 border-b pb-2">
              Informasi Admin
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Nama Lengkap</p>
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                  {request.nama_lengkap}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Email</p>
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                  {request.email}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">No. HP</p>
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                  {request.no_hp}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Username Diminta</p>
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                  {request.username_desired}
                </p>
              </div>
            </div>
          </div>

          {/* Timestamps */}
          <div className="space-y-3">
            <h3 className="font-semibold text-slate-900 dark:text-slate-100 border-b pb-2">
              Informasi Waktu
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Diajukan Pada</p>
                <p className="text-sm text-slate-700 dark:text-slate-300">
                  {new Date(request.created_at).toLocaleDateString('id-ID', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
              {request.reviewed_at && (
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Direview Pada</p>
                  <p className="text-sm text-slate-700 dark:text-slate-300">
                    {new Date(request.reviewed_at).toLocaleDateString('id-ID', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Rejection Reason */}
          {request.status === 'REJECTED' && request.rejection_reason && (
            <div className="space-y-2">
              <h3 className="font-semibold text-slate-900 dark:text-slate-100 border-b pb-2">
                Alasan Penolakan
              </h3>
              <p className="text-sm text-slate-700 dark:text-slate-300 bg-red-50 dark:bg-red-950/20 p-3 rounded-md">
                {request.rejection_reason}
              </p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
