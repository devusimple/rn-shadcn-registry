import {
  View,
  Text,
  Pressable,
  Animated,
} from 'react-native'
import React, {
  useState,
  useCallback,
  useEffect,
  useRef,
} from 'react'
import { cn } from '@/lib/cn'

type ToastType = 'default' | 'success' | 'error' | 'info' | 'warning'

type ToastData = {
  id: string
  message: string
  description?: string
  type?: ToastType
  duration?: number
  action?: {
    label: string
    onClick: () => void
  }
}

type ToastInput = Omit<ToastData, 'id'>

let toastCounter = 0
let globalAddToast: ((toast: ToastInput) => string) | null = null

function toast(message: string, options?: Partial<Omit<ToastInput, 'message'>>) {
  if (globalAddToast) {
    return globalAddToast({ message, ...options })
  }
  console.warn('[Sonner] Provider not mounted yet.')
  return ''
}

toast.success = (message: string, options?: Partial<Omit<ToastInput, 'message'>>) =>
  toast(message, { ...options, type: 'success' })
toast.error = (message: string, options?: Partial<Omit<ToastInput, 'message'>>) =>
  toast(message, { ...options, type: 'error' })
toast.info = (message: string, options?: Partial<Omit<ToastInput, 'message'>>) =>
  toast(message, { ...options, type: 'info' })
toast.warning = (message: string, options?: Partial<Omit<ToastInput, 'message'>>) =>
  toast(message, { ...options, type: 'warning' })

type SonnerProviderProps = {
  children: React.ReactNode
  position?: 'top' | 'bottom'
  visibleToasts?: number
  duration?: number
}

function SonnerProvider({
  children,
  position = 'top',
  visibleToasts = 3,
  duration = 4000,
}: SonnerProviderProps) {
  const [toasts, setToasts] = useState<ToastData[]>([])

  const addToast = useCallback(
    (toastData: ToastInput) => {
      const id = `sonner-${++toastCounter}`
      setToasts((prev) => [
        ...prev,
        { ...toastData, id, duration: toastData.duration ?? duration },
      ])
      return id
    },
    [duration],
  )

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  globalAddToast = addToast

  return (
    <>
      {children}
      <View
        className={cn(
          'absolute left-0 right-0 z-50 gap-2 px-4',
          position === 'top' ? 'top-12' : 'bottom-12',
        )}
        pointerEvents="box-none"
      >
        {toasts.slice(0, visibleToasts).map((t) => (
          <ToastItem
            key={t.id}
            toast={t}
            onDismiss={() => removeToast(t.id)}
            position={position}
          />
        ))}
      </View>
    </>
  )
}

type ToastItemProps = {
  toast: ToastData
  onDismiss: () => void
  position: 'top' | 'bottom'
}

function ToastItem({ toast, onDismiss, position }: ToastItemProps) {
  const opacity = useRef(new Animated.Value(0)).current
  const translateY = useRef(new Animated.Value(position === 'top' ? -20 : 20)).current

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start()

    if (toast.duration && toast.duration > 0) {
      const timer = setTimeout(() => {
        Animated.parallel([
          Animated.timing(opacity, {
            toValue: 0,
            duration: 200,
            useNativeDriver: true,
          }),
          Animated.timing(translateY, {
            toValue: position === 'top' ? -20 : 20,
            duration: 200,
            useNativeDriver: true,
          }),
        ]).start(() => onDismiss())
      }, toast.duration)
      return () => clearTimeout(timer)
    }
  }, [])

  return (
    <Animated.View
      style={{ opacity: opacity as unknown as number, transform: [{ translateY: translateY as unknown as number }] }}
      className={cn(
        'flex-row items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-lg',
        toast.type === 'success' && 'border-l-4 border-l-green-500',
        toast.type === 'error' && 'border-l-4 border-l-destructive',
        toast.type === 'warning' && 'border-l-4 border-l-yellow-500',
        toast.type === 'info' && 'border-l-4 border-l-blue-500',
      )}
    >
      <View className="flex-1 gap-0.5">
        <Text
          className={cn(
            'text-sm font-semibold text-foreground',
            toast.type === 'success' && 'text-green-700 dark:text-green-300',
            toast.type === 'error' && 'text-destructive',
            toast.type === 'warning' && 'text-yellow-700 dark:text-yellow-300',
            toast.type === 'info' && 'text-blue-700 dark:text-blue-300',
          )}
        >
          {toast.message}
        </Text>
        {toast.description && (
          <Text className="text-xs text-muted-foreground">
            {toast.description}
          </Text>
        )}
      </View>

      {toast.action && (
        <Pressable
          className="rounded-md bg-primary px-3 py-1.5"
          onPress={() => {
            toast.action?.onClick()
            onDismiss()
          }}
        >
          <Text className="text-xs font-medium text-primary-foreground">
            {toast.action.label}
          </Text>
        </Pressable>
      )}

      <Pressable className="p-1" onPress={onDismiss}>
        <Text className="text-muted-foreground text-lg leading-none">×</Text>
      </Pressable>
    </Animated.View>
  )
}

export { SonnerProvider, toast }
export type { SonnerProviderProps }
