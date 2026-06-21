import { View, type ViewProps, Text, type TextProps, Pressable, type PressableProps, ScrollView } from 'react-native'
import React, { createContext, useContext, useState, useCallback } from 'react'
import { cn } from '@/lib/cn'

type TabsContextType = {
  value: string
  onValueChange: (value: string) => void
}

const TabsContext = createContext<TabsContextType | null>(null)

function useTabsContext() {
  const ctx = useContext(TabsContext)
  if (!ctx) throw new Error('Tabs sub-components must be used within <Tabs />')
  return ctx
}

type TabsProps = ViewProps & {
  value?: string
  onValueChange?: (value: string) => void
  defaultValue?: string
}

function Tabs({
  className,
  value: controlledValue,
  onValueChange: controlledOnValueChange,
  defaultValue,
  ...props
}: TabsProps) {
  const [internalValue, setInternalValue] = useState<string | undefined>(defaultValue)
  const isControlled = controlledValue !== undefined
  const value = isControlled ? controlledValue : internalValue ?? ''

  const onValueChange = useCallback(
    (next: string) => {
      if (!isControlled) setInternalValue(next)
      controlledOnValueChange?.(next)
    },
    [isControlled, controlledOnValueChange],
  )

  return (
    <TabsContext.Provider value={{ value, onValueChange }}>
      <View className={cn('gap-2', className)} {...props} />
    </TabsContext.Provider>
  )
}

type TabsListProps = ViewProps

function TabsList({ className, ...props }: TabsListProps) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <View
        className={cn(
          'inline-flex flex-row items-center rounded-lg bg-muted p-1',
          className,
        )}
        {...props}
      />
    </ScrollView>
  )
}

type TabsTriggerProps = Omit<PressableProps, 'children'> & {
  value: string
  textClassName?: string
  children?: string | React.ReactNode
}

function TabsTrigger({
  className,
  textClassName,
  value: tabValue,
  children,
  ...props
}: TabsTriggerProps) {
  const { value, onValueChange } = useTabsContext()
  const isActive = value === tabValue

  return (
    <Pressable
      className={cn(
        'inline-flex items-center justify-center rounded-md px-3 py-1.5 text-sm font-medium',
        isActive ? 'bg-background shadow-sm' : 'text-muted-foreground',
        className,
      )}
      onPress={() => onValueChange(tabValue)}
      {...props}
    >
      {typeof children === 'string' ? (
        <Text
          className={cn(
            'text-sm font-medium',
            isActive ? 'text-foreground' : 'text-muted-foreground',
            textClassName,
          )}
        >
          {children}
        </Text>
      ) : (
        children
      )}
    </Pressable>
  )
}

type TabsContentProps = ViewProps & {
  value: string
}

function TabsContent({
  className,
  value: tabValue,
  children,
  ...props
}: TabsContentProps) {
  const { value } = useTabsContext()

  if (value !== tabValue) return null

  return (
    <View className={cn('', className)} {...props}>
      {children}
    </View>
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent }
export type { TabsProps, TabsListProps, TabsTriggerProps, TabsContentProps }
