import {
  View,
  type ViewProps,
  Text,
  type TextProps,
  Pressable,
  Modal,
  type ModalProps,
} from 'react-native'
import React, { createContext, useContext, useState, useCallback } from 'react'
import { cn } from '@/lib/cn'

type AlertDialogContextType = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const AlertDialogContext = createContext<AlertDialogContextType | null>(null)

function useAlertDialogContext() {
  const ctx = useContext(AlertDialogContext)
  if (!ctx) throw new Error('AlertDialog sub-components must be used within <AlertDialog />')
  return ctx
}

type AlertDialogProps = {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  defaultOpen?: boolean
  children: React.ReactNode
}

function AlertDialog({
  open: controlledOpen,
  onOpenChange: controlledOnOpenChange,
  defaultOpen = false,
  children,
}: AlertDialogProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen)
  const isControlled = controlledOpen !== undefined
  const open = isControlled ? controlledOpen : internalOpen

  const onOpenChange = useCallback(
    (next: boolean) => {
      if (!isControlled) setInternalOpen(next)
      controlledOnOpenChange?.(next)
    },
    [isControlled, controlledOnOpenChange],
  )

  return (
    <AlertDialogContext.Provider value={{ open, onOpenChange }}>
      {children}
    </AlertDialogContext.Provider>
  )
}

type AlertDialogTriggerProps = {
  asChild?: boolean
  children: React.ReactNode
}

function AlertDialogTrigger({ asChild, children }: AlertDialogTriggerProps) {
  const { onOpenChange } = useAlertDialogContext()

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children as React.ReactElement<any>, {
      onPress: () => onOpenChange(true),
    })
  }

  return (
    <Pressable onPress={() => onOpenChange(true)}>
      {typeof children === 'string' ? <Text>{children}</Text> : children}
    </Pressable>
  )
}

type AlertDialogContentProps = ModalProps & {
  overlayClassName?: string
}

function AlertDialogContent({
  className,
  overlayClassName,
  children,
  ...props
}: AlertDialogContentProps) {
  const { open, onOpenChange } = useAlertDialogContext()

  return (
    <Modal
      transparent
      animationType="fade"
      visible={open}
      onRequestClose={() => onOpenChange(false)}
      {...props}
    >
      <Pressable
        className={cn('flex-1 items-center justify-center bg-black/50 p-4', overlayClassName)}
        onPress={() => onOpenChange(false)}
      >
        <Pressable
          className={cn(
            'w-full max-w-sm rounded-xl border border-border bg-card p-6 shadow-lg',
            className,
          )}
          onPress={(e) => e.stopPropagation?.()}
        >
          {children}
        </Pressable>
      </Pressable>
    </Modal>
  )
}

type AlertDialogHeaderProps = ViewProps

function AlertDialogHeader({ className, ...props }: AlertDialogHeaderProps) {
  return <View className={cn('gap-1.5 mb-4', className)} {...props} />
}

type AlertDialogFooterProps = ViewProps

function AlertDialogFooter({ className, ...props }: AlertDialogFooterProps) {
  return (
    <View
      className={cn('flex-row items-center justify-end gap-2 pt-4', className)}
      {...props}
    />
  )
}

type AlertDialogTitleProps = TextProps

function AlertDialogTitle({ className, ...props }: AlertDialogTitleProps) {
  return (
    <Text
      className={cn('text-lg font-semibold text-foreground', className)}
      {...props}
    />
  )
}

type AlertDialogDescriptionProps = TextProps

function AlertDialogDescription({ className, ...props }: AlertDialogDescriptionProps) {
  return (
    <Text
      className={cn('text-sm text-muted-foreground', className)}
      {...props}
    />
  )
}

type AlertDialogCancelProps = ViewProps & {
  asChild?: boolean
  children: React.ReactNode
}

function AlertDialogCancel({ asChild, children, ...props }: AlertDialogCancelProps) {
  const { onOpenChange } = useAlertDialogContext()

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children as React.ReactElement<any>, {
      onPress: () => onOpenChange(false),
    })
  }

  return (
    <Pressable onPress={() => onOpenChange(false)} {...props}>
      {typeof children === 'string' ? <Text>{children}</Text> : children}
    </Pressable>
  )
}

type AlertDialogActionProps = ViewProps & {
  asChild?: boolean
  children: React.ReactNode
}

function AlertDialogAction({ asChild, children, ...props }: AlertDialogActionProps) {
  const { onOpenChange } = useAlertDialogContext()

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children as React.ReactElement<any>, {
      onPress: () => onOpenChange(false),
    })
  }

  return (
    <Pressable onPress={() => onOpenChange(false)} {...props}>
      {typeof children === 'string' ? <Text>{children}</Text> : children}
    </Pressable>
  )
}

export {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogCancel,
  AlertDialogAction,
}
export type {
  AlertDialogProps,
  AlertDialogTriggerProps,
  AlertDialogContentProps,
  AlertDialogHeaderProps,
  AlertDialogFooterProps,
  AlertDialogTitleProps,
  AlertDialogDescriptionProps,
  AlertDialogCancelProps,
  AlertDialogActionProps,
}
