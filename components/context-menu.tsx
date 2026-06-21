import {
  View,
  type ViewProps,
  Text,
  type TextProps,
  Pressable,
  type PressableProps,
  Modal,
} from 'react-native'
import React, { createContext, useContext, useState, useCallback } from 'react'
import { cn } from '@/lib/cn'

type ContextMenuContextType = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const ContextMenuContext = createContext<ContextMenuContextType | null>(null)

function useContextMenuContext() {
  const ctx = useContext(ContextMenuContext)
  if (!ctx) throw new Error('ContextMenu sub-components must be used within <ContextMenu />')
  return ctx
}

type ContextMenuProps = {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  defaultOpen?: boolean
  children: React.ReactNode
}

function ContextMenu({
  open: controlledOpen,
  onOpenChange: controlledOnOpenChange,
  defaultOpen = false,
  children,
}: ContextMenuProps) {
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
    <ContextMenuContext.Provider value={{ open, onOpenChange }}>
      {children}
    </ContextMenuContext.Provider>
  )
}

type ContextMenuTriggerProps = {
  asChild?: boolean
  children: React.ReactNode
}

function ContextMenuTrigger({ asChild, children }: ContextMenuTriggerProps) {
  const { onOpenChange } = useContextMenuContext()

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children as React.ReactElement<any>, {
      onLongPress: () => onOpenChange(true),
    })
  }

  return (
    <Pressable onLongPress={() => onOpenChange(true)}>
      {typeof children === 'string' ? <Text>{children}</Text> : children}
    </Pressable>
  )
}

type ContextMenuContentProps = ViewProps & {
  overlayClassName?: string
}

function ContextMenuContent({
  className,
  overlayClassName,
  ...props
}: ContextMenuContentProps) {
  const { open, onOpenChange } = useContextMenuContext()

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
            'min-w-40 rounded-xl border border-border bg-card py-1 shadow-lg',
            className,
          )}
          onPress={(e) => e.stopPropagation?.()}
          {...props}
        />
      </Pressable>
    </Modal>
  )
}

type ContextMenuItemProps = Omit<PressableProps, 'children'> & {
  textClassName?: string
  children?: string | React.ReactNode
  inset?: boolean
}

function ContextMenuItem({
  className,
  textClassName,
  children,
  inset,
  ...props
}: ContextMenuItemProps) {
  const { onOpenChange } = useContextMenuContext()

  return (
    <Pressable
      className={cn(
        'flex-row items-center rounded-md px-2 py-2 active:bg-muted',
        inset && 'pl-8',
        className,
      )}
      onPress={(e) => {
        props.onPress?.(e)
        onOpenChange(false)
      }}
      {...props}
    >
      {typeof children === 'string' ? (
        <Text className={cn('text-base text-foreground', textClassName)}>
          {children}
        </Text>
      ) : (
        children
      )}
    </Pressable>
  )
}

type ContextMenuSeparatorProps = ViewProps

function ContextMenuSeparator({ className, ...props }: ContextMenuSeparatorProps) {
  return (
    <View className={cn('h-px bg-border mx-2 my-1', className)} {...props} />
  )
}

type ContextMenuLabelProps = TextProps & {
  inset?: boolean
}

function ContextMenuLabel({ className, inset, ...props }: ContextMenuLabelProps) {
  return (
    <Text
      className={cn(
        'px-2 py-1.5 text-xs font-medium text-muted-foreground',
        inset && 'pl-8',
        className,
      )}
      {...props}
    />
  )
}

type ContextMenuShortcutProps = TextProps

function ContextMenuShortcut({ className, ...props }: ContextMenuShortcutProps) {
  return (
    <Text
      className={cn('ml-auto text-xs text-muted-foreground tracking-widest', className)}
      {...props}
    />
  )
}

export {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuLabel,
  ContextMenuShortcut,
}
export type {
  ContextMenuProps,
  ContextMenuTriggerProps,
  ContextMenuContentProps,
  ContextMenuItemProps,
  ContextMenuSeparatorProps,
  ContextMenuLabelProps,
  ContextMenuShortcutProps,
}
