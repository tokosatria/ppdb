import { Clock } from 'lucide-react'

interface EmptyStateProps {
  message?: string
}

export function EmptyState({ message = 'Tidak ada permintaan admin sekolah' }: EmptyStateProps) {
  return (
    <div className="text-center py-8 text-slate-500 dark:text-slate-400">
      <Clock className="h-12 w-12 mx-auto mb-4 opacity-50" />
      <p>{message}</p>
    </div>
  )
}
