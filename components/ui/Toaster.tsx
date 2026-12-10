'use client'

import { createContext, useContext, useState, useCallback, ReactNode, useEffect } from 'react'
import { Icon } from '@/components/icons'
import { clsx } from 'clsx'

type ToastType = 'success' | 'error' | 'info'
type Toast = { id: string; message: string; type: ToastType }

const ToastContext = createContext<{ toast: (message: string, type?: ToastType) => void } | null>(null)

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) throw new Error('useToast must be used within Toaster')
  return context
}

export function Toaster({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const toast = useCallback((message: string, type: ToastType = 'info') => {
    const id = Math.random().toString(36).substring(2, 9)
    setToasts((prev) => [...prev, { id, message, type }])
  }, [])

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2">
        {toasts.map((t) => (
          <ToastItem key={t.id} toast={t} onDismiss={() => removeToast(t.id)} />
        ))}
      </div>
    </ToastContext.Provider>
  )
}

function ToastItem({ toast, onDismiss }: { toast: Toast; onDismiss: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onDismiss, 4000)
    return () => clearTimeout(timer)
  }, [onDismiss])

  return (
    <div
      className={clsx(
        'glass-strong flex min-w-[300px] max-w-md items-center gap-3 rounded-2xl p-4 shadow-glass animate-in slide-in-from-bottom-5 fade-in duration-300',
        toast.type === 'error' && 'border-red-500/30',
        toast.type === 'success' && 'border-green-500/30'
      )}
    >
      <div
        className={clsx(
          'flex h-8 w-8 shrink-0 items-center justify-center rounded-full',
          toast.type === 'success' && 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400',
          toast.type === 'error' && 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400',
          toast.type === 'info' && 'bg-brand/10 text-brand'
        )}
      >
        <Icon name={toast.type === 'success' ? 'check' : toast.type === 'error' ? 'alert' : 'sparkles'} size={16} />
      </div>
      <p className="flex-1 text-sm font-medium text-gray-900 dark:text-white">{toast.message}</p>
      <button onClick={onDismiss} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
        <Icon name="x" size={16} />
      </button>
    </div>
  )
}
