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

type DropdownMenuContextType = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const DropdownMenuContext = createContext<DropdownMenuContextType | null>(null)

function useDropdownMenuContext() {
  const ctx = useContext(DropdownMenuContext)
  if (!ctx) throw new Error('DropdownMenu sub-components must be used within <DropdownMenu />')
  return ctx
}

type DropdownMenuProps = {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  defaultOpen?: boolean
  children: React.ReactNode
}

function DropdownMenu({
  open: controlledOpen,
  onOpenChange: controlledOnOpenChange,
  defaultOpen = false,
  children,
}: DropdownMenuProps) {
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
    <DropdownMenuContext.Provider value={{ open, onOpenChange }}>
      {children}
    </DropdownMenuContext.Provider>
  )
}

type DropdownMenuTriggerProps = {
  asChild?: boolean
  children: React.ReactNode
}

function DropdownMenuTrigger({ asChild, children }: DropdownMenuTriggerProps) {
  const { onOpenChange } = useDropdownMenuContext()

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

type DropdownMenuContentProps = ViewProps & {
  overlayClassName?: string
  align?: 'start' | 'center' | 'end'
}

function DropdownMenuContent({
  className,
  overlayClassName,
  align = 'center',
  ...props
}: DropdownMenuContentProps) {
  const { open, onOpenChange } = useDropdownMenuContext()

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
            'min-w-44 rounded-xl border border-border bg-card py-1 shadow-lg',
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

type DropdownMenuItemProps = Omit<PressableProps, 'children'> & {
  textClassName?: string
  children?: string | React.ReactNode
  inset?: boolean
}

function DropdownMenuItem({
  className,
  textClassName,
  children,
  inset,
  ...props
}: DropdownMenuItemProps) {
  const { onOpenChange } = useDropdownMenuContext()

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

type DropdownMenuSeparatorProps = ViewProps

function DropdownMenuSeparator({ className, ...props }: DropdownMenuSeparatorProps) {
  return (
    <View className={cn('h-px bg-border mx-2 my-1', className)} {...props} />
  )
}

type DropdownMenuLabelProps = TextProps & {
  inset?: boolean
}

function DropdownMenuLabel({ className, inset, ...props }: DropdownMenuLabelProps) {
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

type DropdownMenuShortcutProps = TextProps

function DropdownMenuShortcut({ className, ...props }: DropdownMenuShortcutProps) {
  return (
    <Text
      className={cn('ml-auto text-xs text-muted-foreground tracking-widest', className)}
      {...props}
    />
  )
}

export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
  DropdownMenuShortcut,
}
export type {
  DropdownMenuProps,
  DropdownMenuTriggerProps,
  DropdownMenuContentProps,
  DropdownMenuItemProps,
  DropdownMenuSeparatorProps,
  DropdownMenuLabelProps,
  DropdownMenuShortcutProps,
}
