"use client"

interface ErrorMessageProps {
  message: string
  onDismiss?: () => void
}

export default function ErrorMessage({ message, onDismiss }: ErrorMessageProps) {
  return (
    <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-center justify-between">
      <p className="text-red-700 font-medium">{message}</p>
      {onDismiss && (
        <button onClick={onDismiss} className="text-red-700 hover:text-red-900 font-bold">
          ×
        </button>
      )}
    </div>
  )
}
