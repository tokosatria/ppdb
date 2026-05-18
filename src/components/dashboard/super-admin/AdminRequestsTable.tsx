import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { AdminRequest } from '@/lib/types'
import { CheckCircle2, XCircle, Clock } from 'lucide-react'
import { RequestActions } from './RequestActions'

interface AdminRequestsTableProps {
  requests: AdminRequest[]
  processingId: string | null
  onApprove: (requestId: string, password: string) => Promise<void>
  onReject: (requestId: string) => Promise<void>
  getRequestData: (requestId: string) => AdminRequest | null
}

export function AdminRequestsTable({
  requests,
  processingId,
  onApprove,
  onReject,
  getRequestData,
}: AdminRequestsTableProps) {
  const getStatusBadge = (status: AdminRequest['status']) => {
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

    const config = statusConfig[status]
    return (
      <Badge variant={config.variant}>
        {config.icon}
        {status}
      </Badge>
    )
  }

  return (
    <div className="max-h-[600px] overflow-y-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Tanggal</TableHead>
            <TableHead>Sekolah</TableHead>
            <TableHead>NPSN</TableHead>
            <TableHead>Nama Admin</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Aksi</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {requests.map((request) => (
            <TableRow key={request.id}>
              <TableCell className="text-sm">
                {new Date(request.created_at).toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                })}
              </TableCell>
              <TableCell className="font-medium">
                {request.nama_sekolah}
              </TableCell>
              <TableCell className="text-sm">
                {request.npsn}
              </TableCell>
              <TableCell className="text-sm">
                {request.nama_lengkap}
              </TableCell>
              <TableCell className="text-sm">
                {request.email}
              </TableCell>
              <TableCell>
                {getStatusBadge(request.status)}
              </TableCell>
              <TableCell className="text-right">
                {request.status === 'PENDING' && (
                  <RequestActions
                    requestId={request.id}
                    isProcessing={processingId === request.id}
                    onApprove={(password: string) => onApprove(request.id, password)}
                    onReject={() => onReject(request.id)}
                    adminRequest={getRequestData(request.id)}
                  />
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
