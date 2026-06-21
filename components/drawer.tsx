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

type DrawerContextType = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const DrawerContext = createContext<DrawerContextType | null>(null)

function useDrawerContext() {
  const ctx = useContext(DrawerContext)
  if (!ctx) throw new Error('Drawer sub-components must be used within <Drawer />')
  return ctx
}

type DrawerProps = {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  defaultOpen?: boolean
  children: React.ReactNode
}

function Drawer({
  open: controlledOpen,
  onOpenChange: controlledOnOpenChange,
  defaultOpen = false,
  children,
}: DrawerProps) {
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
    <DrawerContext.Provider value={{ open, onOpenChange }}>
      {children}
    </DrawerContext.Provider>
  )
}

type DrawerTriggerProps = {
  asChild?: boolean
  children: React.ReactNode
}

function DrawerTrigger({ asChild, children }: DrawerTriggerProps) {
  const { onOpenChange } = useDrawerContext()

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

type DrawerContentProps = ModalProps & {
  side?: 'left' | 'right'
  overlayClassName?: string
}

function DrawerContent({
  className,
  side = 'left',
  overlayClassName,
  children,
  ...props
}: DrawerContentProps) {
  const { open, onOpenChange } = useDrawerContext()

  return (
    <Modal
      transparent
      animationType="none"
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
            'h-full bg-card shadow-lg',
            side === 'left' ? 'mr-auto w-72 p-6' : 'ml-auto w-72 p-6',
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

type DrawerHeaderProps = ViewProps

function DrawerHeader({ className, ...props }: DrawerHeaderProps) {
  return <View className={cn('gap-1.5 mb-6', className)} {...props} />
}

type DrawerFooterProps = ViewProps

function DrawerFooter({ className, ...props }: DrawerFooterProps) {
  return (
    <View
      className={cn('flex-row items-center justify-end gap-2 mt-auto pt-4', className)}
      {...props}
    />
  )
}

type DrawerTitleProps = TextProps

function DrawerTitle({ className, ...props }: DrawerTitleProps) {
  return (
    <Text
      className={cn('text-lg font-semibold text-foreground', className)}
      {...props}
    />
  )
}

type DrawerDescriptionProps = TextProps

function DrawerDescription({ className, ...props }: DrawerDescriptionProps) {
  return (
    <Text
      className={cn('text-sm text-muted-foreground', className)}
      {...props}
    />
  )
}

type DrawerCloseProps = {
  asChild?: boolean
  children: React.ReactNode
}

function DrawerClose({ asChild, children }: DrawerCloseProps) {
  const { onOpenChange } = useDrawerContext()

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
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
  DrawerClose,
}
export type {
  DrawerProps,
  DrawerTriggerProps,
  DrawerContentProps,
  DrawerHeaderProps,
  DrawerFooterProps,
  DrawerTitleProps,
  DrawerDescriptionProps,
  DrawerCloseProps,
}
