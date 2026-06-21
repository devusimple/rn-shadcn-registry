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

type DialogContextType = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const DialogContext = createContext<DialogContextType | null>(null)

function useDialogContext() {
  const ctx = useContext(DialogContext)
  if (!ctx) throw new Error('Dialog sub-components must be used within <Dialog />')
  return ctx
}

type DialogProps = {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  defaultOpen?: boolean
  children: React.ReactNode
}

function Dialog({
  open: controlledOpen,
  onOpenChange: controlledOnOpenChange,
  defaultOpen = false,
  children,
}: DialogProps) {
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
    <DialogContext.Provider value={{ open, onOpenChange }}>
      {children}
    </DialogContext.Provider>
  )
}

type DialogTriggerProps = {
  asChild?: boolean
  children: React.ReactNode
}

function DialogTrigger({ asChild, children }: DialogTriggerProps) {
  const { onOpenChange } = useDialogContext()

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

type DialogContentProps = ModalProps & {
  overlayClassName?: string
}

function DialogContent({
  className,
  overlayClassName,
  children,
  ...props
}: DialogContentProps) {
  const { open, onOpenChange } = useDialogContext()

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
            'w-full max-w-lg rounded-xl border border-border bg-card p-6 shadow-lg',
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

type DialogHeaderProps = ViewProps

function DialogHeader({ className, ...props }: DialogHeaderProps) {
  return <View className={cn('gap-1.5 mb-4', className)} {...props} />
}

type DialogFooterProps = ViewProps

function DialogFooter({ className, ...props }: DialogFooterProps) {
  return (
    <View
      className={cn('flex-row items-center justify-end gap-2 pt-4', className)}
      {...props}
    />
  )
}

type DialogTitleProps = TextProps

function DialogTitle({ className, ...props }: DialogTitleProps) {
  return (
    <Text
      className={cn('text-lg font-semibold text-foreground', className)}
      {...props}
    />
  )
}

type DialogDescriptionProps = TextProps

function DialogDescription({ className, ...props }: DialogDescriptionProps) {
  return (
    <Text
      className={cn('text-sm text-muted-foreground', className)}
      {...props}
    />
  )
}

type DialogCloseProps = ViewProps & {
  asChild?: boolean
  children: React.ReactNode
}

function DialogClose({ asChild, children, ...props }: DialogCloseProps) {
  const { onOpenChange } = useDialogContext()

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
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
  DialogClose,
}
export type {
  DialogProps,
  DialogTriggerProps,
  DialogContentProps,
  DialogHeaderProps,
  DialogFooterProps,
  DialogTitleProps,
  DialogDescriptionProps,
  DialogCloseProps,
}
