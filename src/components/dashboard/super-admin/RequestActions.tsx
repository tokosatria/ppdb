import { Button } from '@/components/ui/button'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { CheckCircle2, XCircle, Loader2 } from 'lucide-react'
import { useState } from 'react'
import { ApproveWithPasswordModal } from './ApproveWithPasswordModal'

interface RequestActionsProps {
  requestId: string
  isProcessing: boolean
  onApprove: (password: string) => Promise<void>
  onReject: () => Promise<void>
  adminRequest: {
    npsn: string
    nama_sekolah: string
    nama_lengkap: string
    email: string
    no_hp: string
    username_desired: string
  } | null
}

export function RequestActions({
  requestId,
  isProcessing,
  onApprove,
  onReject,
  adminRequest,
}: RequestActionsProps) {
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false)
  const [rejectReason, setRejectReason] = useState('')
  const [approveModalOpen, setApproveModalOpen] = useState(false)

  const handleReject = async () => {
    await onReject()
    setRejectDialogOpen(false)
    setRejectReason('')
  }

  const handleApproveWithPassword = async (password: string) => {
    await onApprove(password)
    setApproveModalOpen(false)
  }

  return (
    <>
      <div className="flex gap-2 justify-end">
        <Button
          size="sm"
          onClick={() => setApproveModalOpen(true)}
          disabled={isProcessing}
          className="bg-green-600 hover:bg-green-700"
        >
          {isProcessing ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <CheckCircle2 className="h-4 w-4" />
          )}
        </Button>
        <Button
          size="sm"
          variant="destructive"
          onClick={() => setRejectDialogOpen(true)}
          disabled={isProcessing}
        >
          {isProcessing ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <XCircle className="h-4 w-4" />
          )}
        </Button>
      </div>

      <AlertDialog open={rejectDialogOpen} onOpenChange={setRejectDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Tolak Permintaan Admin?</AlertDialogTitle>
            <AlertDialogDescription>
              Apakah Anda yakin ingin menolak permintaan akses admin untuk sekolah ini?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Batal</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleReject}
              className="bg-red-600 hover:bg-red-700"
            >
              Ya, Tolak
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Approve with Password Modal */}
      <ApproveWithPasswordModal
        open={approveModalOpen}
        onClose={() => setApproveModalOpen(false)}
        onApprove={handleApproveWithPassword}
        adminRequest={adminRequest}
        isProcessing={isProcessing}
      />
    </>
  )
}
