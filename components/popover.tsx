import {
  View,
  type ViewProps,
  Text,
  Pressable,
  type PressableProps,
  Modal,
} from 'react-native'
import React, { createContext, useContext, useState, useCallback } from 'react'
import { cn } from '@/lib/cn'

type PopoverContextType = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const PopoverContext = createContext<PopoverContextType | null>(null)

function usePopoverContext() {
  const ctx = useContext(PopoverContext)
  if (!ctx) throw new Error('Popover sub-components must be used within <Popover />')
  return ctx
}

type PopoverProps = {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  defaultOpen?: boolean
  children: React.ReactNode
}

function Popover({
  open: controlledOpen,
  onOpenChange: controlledOnOpenChange,
  defaultOpen = false,
  children,
}: PopoverProps) {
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
    <PopoverContext.Provider value={{ open, onOpenChange }}>
      {children}
    </PopoverContext.Provider>
  )
}

type PopoverTriggerProps = {
  asChild?: boolean
  children: React.ReactNode
}

function PopoverTrigger({ asChild, children }: PopoverTriggerProps) {
  const { onOpenChange } = usePopoverContext()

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

type PopoverContentProps = ViewProps & {
  overlayClassName?: string
  align?: 'start' | 'center' | 'end'
  side?: 'top' | 'bottom'
}

function PopoverContent({
  className,
  overlayClassName,
  align = 'center',
  side = 'bottom',
  ...props
}: PopoverContentProps) {
  const { open, onOpenChange } = usePopoverContext()

  return (
    <Modal
      transparent
      animationType="fade"
      visible={open}
      onRequestClose={() => onOpenChange(false)}
    >
      <Pressable
        className={cn('flex-1 bg-transparent justify-center p-4', overlayClassName)}
        onPress={() => onOpenChange(false)}
      >
        <Pressable
          className={cn(
            'min-w-48 rounded-xl border border-border bg-card p-4 shadow-lg',
            align === 'start' && 'self-start',
            align === 'end' && 'self-end',
            className,
          )}
          onPress={(e) => e.stopPropagation?.()}
          {...props}
        />
      </Pressable>
    </Modal>
  )
}

type PopoverCloseProps = {
  asChild?: boolean
  children: React.ReactNode
}

function PopoverClose({ asChild, children }: PopoverCloseProps) {
  const { onOpenChange } = usePopoverContext()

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

export { Popover, PopoverTrigger, PopoverContent, PopoverClose }
export type { PopoverProps, PopoverTriggerProps, PopoverContentProps, PopoverCloseProps }
