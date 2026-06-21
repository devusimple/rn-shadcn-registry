import {
  View,
  type ViewProps,
  Text,
  Pressable,
  Modal,
} from 'react-native'
import React, { createContext, useContext, useState, useCallback } from 'react'
import { cn } from '@/lib/cn'

type TooltipContextType = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const TooltipContext = createContext<TooltipContextType | null>(null)

function useTooltipContext() {
  const ctx = useContext(TooltipContext)
  if (!ctx) throw new Error('Tooltip sub-components must be used within <Tooltip />')
  return ctx
}

type TooltipProps = {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  defaultOpen?: boolean
  children: React.ReactNode
}

function Tooltip({
  open: controlledOpen,
  onOpenChange: controlledOnOpenChange,
  defaultOpen = false,
  children,
}: TooltipProps) {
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
    <TooltipContext.Provider value={{ open, onOpenChange }}>
      {children}
    </TooltipContext.Provider>
  )
}

type TooltipTriggerProps = {
  asChild?: boolean
  children: React.ReactNode
}

function TooltipTrigger({ asChild, children }: TooltipTriggerProps) {
  const { onOpenChange } = useTooltipContext()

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

type TooltipContentProps = {
  overlayClassName?: string
  side?: 'top' | 'bottom'
  className?: string
  children: React.ReactNode
}

function TooltipContent({
  className,
  overlayClassName,
  side = 'bottom',
  children,
}: TooltipContentProps) {
  const { open, onOpenChange } = useTooltipContext()

  return (
    <Modal
      transparent
      animationType="fade"
      visible={open}
      onRequestClose={() => onOpenChange(false)}
    >
      <Pressable
        className={cn('flex-1 bg-transparent justify-center p-8', overlayClassName)}
        onPress={() => onOpenChange(false)}
      >
        <View
          className={cn(
            'self-center rounded-md bg-foreground px-3 py-1.5 shadow-lg',
            className,
          )}
        >
          <Text className="text-xs font-medium text-background">
            {children}
          </Text>
        </View>
      </Pressable>
    </Modal>
  )
}

export { Tooltip, TooltipTrigger, TooltipContent }
export type { TooltipProps, TooltipTriggerProps, TooltipContentProps }
