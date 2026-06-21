import {
  View,
  type ViewProps,
  Text,
  type TextProps,
  Pressable,
  Animated,
} from 'react-native'
import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useRef,
} from 'react'
import { cn } from '@/lib/cn'

type ToastVariant = 'default' | 'destructive' | 'success'

type ToastData = {
  id: string
  title?: string
  description?: string
  variant?: ToastVariant
  action?: {
    label: string
    onClick: () => void
  }
  duration?: number
}

type ToastContextType = {
  toasts: ToastData[]
  addToast: (toast: Omit<ToastData, 'id'>) => string
  removeToast: (id: string) => void
}

const ToastContext = createContext<ToastContextType | null>(null)

function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within <ToastProvider />')
  return ctx
}

type ToastProviderProps = {
  children: React.ReactNode
  duration?: number
}

let toastCounter = 0

function ToastProvider({ children, duration = 5000 }: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastData[]>([])

  const addToast = useCallback(
    (toastData: Omit<ToastData, 'id'>) => {
      const id = `toast-${++toastCounter}`
      setToasts((prev) => [...prev, { ...toastData, id, duration: toastData.duration ?? duration }])
      return id
    },
    [duration],
  )

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
      <View
        className="absolute bottom-12 left-0 right-0 z-50 gap-2 px-4"
        pointerEvents="box-none"
      >
        {toasts.map((t) => (
          <ToastItem
            key={t.id}
            toast={t}
            onDismiss={() => removeToast(t.id)}
          />
        ))}
      </View>
    </ToastContext.Provider>
  )
}

type ToastItemProps = {
  toast: ToastData
  onDismiss: () => void
}

function ToastItem({ toast, onDismiss }: ToastItemProps) {
  const opacity = useRef(new Animated.Value(0)).current
  const translateY = useRef(new Animated.Value(20)).current

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: 200, useNativeDriver: true }),
      Animated.timing(translateY, { toValue: 0, duration: 200, useNativeDriver: true }),
    ]).start()

    if (toast.duration && toast.duration > 0) {
      const timer = setTimeout(() => {
        Animated.parallel([
          Animated.timing(opacity, { toValue: 0, duration: 200, useNativeDriver: true }),
          Animated.timing(translateY, { toValue: 20, duration: 200, useNativeDriver: true }),
        ]).start(() => onDismiss())
      }, toast.duration)
      return () => clearTimeout(timer)
    }
  }, [])

  return (
    <Animated.View
      style={{ opacity: opacity as unknown as number, transform: [{ translateY: translateY as unknown as number }] }}
      className={cn(
        'flex-row gap-3 rounded-xl border border-border bg-card p-4 shadow-lg',
        toast.variant === 'destructive' && 'border-destructive',
        toast.variant === 'success' && 'border-l-4 border-l-green-500',
      )}
    >
      <View className="flex-1 gap-0.5">
        {toast.title && (
          <Text className="text-sm font-semibold text-foreground">
            {toast.title}
          </Text>
        )}
        {toast.description && (
          <Text className="text-xs text-muted-foreground">
            {toast.description}
          </Text>
        )}
      </View>

      {toast.action && (
        <Pressable
          className="rounded-md bg-primary px-3 py-1.5 self-start"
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

      <Pressable className="p-1 self-start" onPress={onDismiss}>
        <Text className="text-muted-foreground text-lg leading-none">×</Text>
      </Pressable>
    </Animated.View>
  )
}

type ToastProps = ViewProps & {
  variant?: ToastVariant
}

function Toast({ className, variant, ...props }: ToastProps) {
  return (
    <View
      className={cn(
        'flex-row gap-3 rounded-xl border border-border bg-card p-4 shadow-lg',
        variant === 'destructive' && 'border-destructive',
        variant === 'success' && 'border-l-4 border-l-green-500',
        className,
      )}
      {...props}
    />
  )
}

type ToastTitleProps = TextProps

function ToastTitle({ className, ...props }: ToastTitleProps) {
  return (
    <Text
      className={cn('text-sm font-semibold text-foreground', className)}
      {...props}
    />
  )
}

type ToastDescriptionProps = TextProps

function ToastDescription({ className, ...props }: ToastDescriptionProps) {
  return (
    <Text
      className={cn('text-xs text-muted-foreground', className)}
      {...props}
    />
  )
}

type ToastActionProps = ViewProps & {
  children: React.ReactNode
}

function ToastAction({ className, children, ...props }: ToastActionProps) {
  return (
    <Pressable
      className={cn('rounded-md bg-primary px-3 py-1.5 self-start', className)}
      {...props}
    >
      {typeof children === 'string' ? (
        <Text className="text-xs font-medium text-primary-foreground">{children}</Text>
      ) : (
        children
      )}
    </Pressable>
  )
}

type ToastCloseProps = ViewProps

function ToastClose({ className, ...props }: ToastCloseProps) {
  return (
    <Pressable className={cn('p-1 self-start', className)} {...props}>
      <Text className="text-muted-foreground text-lg leading-none">×</Text>
    </Pressable>
  )
}

export {
  ToastProvider,
  Toast,
  ToastTitle,
  ToastDescription,
  ToastAction,
  ToastClose,
  useToast,
}
export type {
  ToastData,
  ToastVariant,
  ToastProviderProps,
  ToastProps,
  ToastTitleProps,
  ToastDescriptionProps,
  ToastActionProps,
  ToastCloseProps,
}
