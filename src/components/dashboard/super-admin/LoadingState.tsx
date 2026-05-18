import { Loader2 } from 'lucide-react'

export function LoadingState() {
  return (
    <div className="flex items-center justify-center py-12">
      <Loader2 className="h-12 w-12 animate-spin text-green-600" />
    </div>
  )
}
