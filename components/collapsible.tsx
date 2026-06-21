import { View, type ViewProps, Pressable, type PressableProps, Text, LayoutAnimation, Platform, UIManager } from 'react-native'
import React, { createContext, useContext, useState, useCallback } from 'react'
import { cn } from '@/lib/cn'

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true)
}

type CollapsibleContextType = {
  open: boolean
  onOpenChange: () => void
}

const CollapsibleContext = createContext<CollapsibleContextType | null>(null)

function useCollapsibleContext() {
  const ctx = useContext(CollapsibleContext)
  if (!ctx) throw new Error('Collapsible sub-components must be used within <Collapsible />')
  return ctx
}

type CollapsibleProps = ViewProps & {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  defaultOpen?: boolean
}

function Collapsible({
  className,
  open: controlledOpen,
  onOpenChange: controlledOnOpenChange,
  defaultOpen = false,
  ...props
}: CollapsibleProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen)
  const isControlled = controlledOpen !== undefined
  const open = isControlled ? controlledOpen : internalOpen

  const onOpenChange = useCallback(() => {
    const next = !open
    if (!isControlled) setInternalOpen(next)
    controlledOnOpenChange?.(next)
  }, [open, isControlled, controlledOnOpenChange])

  return (
    <CollapsibleContext.Provider value={{ open, onOpenChange }}>
      <View className={cn('', className)} {...props} />
    </CollapsibleContext.Provider>
  )
}

type CollapsibleTriggerProps = Omit<PressableProps, 'children'> & {
  children?: string | React.ReactNode
  textClassName?: string
}

function CollapsibleTrigger({
  className,
  textClassName,
  children,
  ...props
}: CollapsibleTriggerProps) {
  const { onOpenChange } = useCollapsibleContext()

  return (
    <Pressable
      className={cn('flex-row items-center gap-2', className)}
      onPress={() => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut)
        onOpenChange()
      }}
      {...props}
    >
      {typeof children === 'string' ? (
        <Text className={cn('text-base font-medium text-foreground', textClassName)}>
          {children}
        </Text>
      ) : (
        children
      )}
    </Pressable>
  )
}

type CollapsibleContentProps = ViewProps

function CollapsibleContent({ className, ...props }: CollapsibleContentProps) {
  const { open } = useCollapsibleContext()

  if (!open) return null

  return <View className={cn('', className)} {...props} />
}

export { Collapsible, CollapsibleTrigger, CollapsibleContent }
export type { CollapsibleProps, CollapsibleTriggerProps, CollapsibleContentProps }
