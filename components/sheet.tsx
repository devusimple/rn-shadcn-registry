import {
  View,
  type ViewProps,
  Text,
  type TextProps,
  Pressable,
  Modal,
  type ModalProps,
  Dimensions,
} from 'react-native'
import React, { createContext, useContext, useState, useCallback } from 'react'
import { cn } from '@/lib/cn'

type SheetContextType = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const SheetContext = createContext<SheetContextType | null>(null)

function useSheetContext() {
  const ctx = useContext(SheetContext)
  if (!ctx) throw new Error('Sheet sub-components must be used within <Sheet />')
  return ctx
}

type SheetProps = {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  defaultOpen?: boolean
  children: React.ReactNode
}

function Sheet({
  open: controlledOpen,
  onOpenChange: controlledOnOpenChange,
  defaultOpen = false,
  children,
}: SheetProps) {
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
    <SheetContext.Provider value={{ open, onOpenChange }}>
      {children}
    </SheetContext.Provider>
  )
}

type SheetTriggerProps = {
  asChild?: boolean
  children: React.ReactNode
}

function SheetTrigger({ asChild, children }: SheetTriggerProps) {
  const { onOpenChange } = useSheetContext()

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

type SheetContentProps = ModalProps & {
  side?: 'bottom' | 'top' | 'left' | 'right'
  overlayClassName?: string
}

function SheetContent({
  className,
  side = 'bottom',
  overlayClassName,
  children,
  ...props
}: SheetContentProps) {
  const { open, onOpenChange } = useSheetContext()

  return (
    <Modal
      transparent
      animationType={side === 'bottom' || side === 'top' ? 'slide' : 'none'}
      visible={open}
      onRequestClose={() => onOpenChange(false)}
      {...props}
    >
      <Pressable
        className={cn('flex-1 bg-black/50', overlayClassName)}
        onPress={() => onOpenChange(false)}
      >
        <Pressable
          className={cn(
            'bg-card shadow-lg',
            side === 'bottom' && 'mt-auto rounded-t-xl p-6',
            side === 'top' && 'mb-auto rounded-b-xl p-6',
            side === 'left' && 'mr-auto h-full w-72 p-6',
            side === 'right' && 'ml-auto h-full w-72 p-6',
            className,
          )}
          onPress={(e) => e.stopPropagation?.()}
        >
          {side === 'bottom' && (
            <View className="mb-4 items-center">
              <View className="h-1.5 w-10 rounded-full bg-muted-foreground/30" />
            </View>
          )}
          {children}
        </Pressable>
      </Pressable>
    </Modal>
  )
}

type SheetHeaderProps = ViewProps

function SheetHeader({ className, ...props }: SheetHeaderProps) {
  return <View className={cn('gap-1.5 mb-4', className)} {...props} />
}

type SheetFooterProps = ViewProps

function SheetFooter({ className, ...props }: SheetFooterProps) {
  return (
    <View
      className={cn('flex-row items-center justify-end gap-2 pt-4', className)}
      {...props}
    />
  )
}

type SheetTitleProps = TextProps

function SheetTitle({ className, ...props }: SheetTitleProps) {
  return (
    <Text
      className={cn('text-lg font-semibold text-foreground', className)}
      {...props}
    />
  )
}

type SheetDescriptionProps = TextProps

function SheetDescription({ className, ...props }: SheetDescriptionProps) {
  return (
    <Text
      className={cn('text-sm text-muted-foreground', className)}
      {...props}
    />
  )
}

type SheetCloseProps = {
  asChild?: boolean
  children: React.ReactNode
}

function SheetClose({ asChild, children }: SheetCloseProps) {
  const { onOpenChange } = useSheetContext()

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children as React.ReactElement<any>, {
      onPress: () => onOpenChange(false),
    })
  }

  return (
    <Pressable onPress={() => onOpenChange(false)}>
      {typeof children === 'string' ? <Text>{children}</Text> : children}
    </Pressable>
  )
}

export {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
  SheetClose,
}
export type {
  SheetProps,
  SheetTriggerProps,
  SheetContentProps,
  SheetHeaderProps,
  SheetFooterProps,
  SheetTitleProps,
  SheetDescriptionProps,
  SheetCloseProps,
}
