import { AlertCircle } from 'lucide-react'
import { AxiosError } from 'axios'

interface ErrorAlertProps {
  error: Error | AxiosError | null
  message?: string
}

export function ErrorAlert({ error, message }: ErrorAlertProps) {
  const errorMessage = message || getErrorMessage(error)

  return (
    <div className="flex items-center gap-2 rounded-md border border-destructive/50 bg-destructive/10 p-4 text-destructive">
      <AlertCircle className="h-5 w-5 shrink-0" />
      <p className="text-sm">{errorMessage}</p>
    </div>
  )
}

function getErrorMessage(error: Error | AxiosError | null): string {
  if (!error) return 'เกิดข้อผิดพลาด'

  const axiosError = error as AxiosError<{ message: string | string[] }>
  const msg = axiosError.response?.data?.message

  if (Array.isArray(msg)) return msg[0]
  if (typeof msg === 'string') return msg
  return error.message || 'เกิดข้อผิดพลาด'
}
