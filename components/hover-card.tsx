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

type HoverCardContextType = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const HoverCardContext = createContext<HoverCardContextType | null>(null)

function useHoverCardContext() {
  const ctx = useContext(HoverCardContext)
  if (!ctx) throw new Error('HoverCard sub-components must be used within <HoverCard />')
  return ctx
}

type HoverCardProps = {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  defaultOpen?: boolean
  children: React.ReactNode
}

function HoverCard({
  open: controlledOpen,
  onOpenChange: controlledOnOpenChange,
  defaultOpen = false,
  children,
}: HoverCardProps) {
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
    <HoverCardContext.Provider value={{ open, onOpenChange }}>
      {children}
    </HoverCardContext.Provider>
  )
}

type HoverCardTriggerProps = {
  asChild?: boolean
  children: React.ReactNode
}

function HoverCardTrigger({ asChild, children }: HoverCardTriggerProps) {
  const { onOpenChange } = useHoverCardContext()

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

type HoverCardContentProps = ViewProps & {
  overlayClassName?: string
  align?: 'start' | 'center' | 'end'
  side?: 'top' | 'bottom'
}

function HoverCardContent({
  className,
  overlayClassName,
  align = 'center',
  side = 'bottom',
  ...props
}: HoverCardContentProps) {
  const { open, onOpenChange } = useHoverCardContext()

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
            'min-w-60 rounded-xl border border-border bg-card p-4 shadow-lg',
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

export { HoverCard, HoverCardTrigger, HoverCardContent }
export type { HoverCardProps, HoverCardTriggerProps, HoverCardContentProps }
