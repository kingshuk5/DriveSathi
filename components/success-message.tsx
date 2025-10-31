"use client"

interface SuccessMessageProps {
  message: string
  onDismiss?: () => void
}

export default function SuccessMessage({ message, onDismiss }: SuccessMessageProps) {
  return (
    <div className="p-4 bg-green-50 border border-green-200 rounded-lg flex items-center justify-between">
      <p className="text-green-700 font-medium">{message}</p>
      {onDismiss && (
        <button onClick={onDismiss} className="text-green-700 hover:text-green-900 font-bold">
          ×
        </button>
      )}
    </div>
  )
}
