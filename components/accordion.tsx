import {
  View,
  type ViewProps,
  Pressable,
  type PressableProps,
  Text,
  type TextProps,
  LayoutAnimation,
  Platform,
  UIManager,
} from 'react-native'
import React, { createContext, useContext, useState, useCallback } from 'react'
import { cn } from '@/lib/cn'

if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true)
}

type AccordionValue = string[]

type AccordionContextType = {
  value: AccordionValue
  onValueChange: (itemValue: string) => void
  type: 'single' | 'multiple'
}

const AccordionContext = createContext<AccordionContextType | null>(null)

function useAccordionContext() {
  const ctx = useContext(AccordionContext)
  if (!ctx) throw new Error('Accordion sub-components must be used within <Accordion />')
  return ctx
}

type AccordionItemContextType = {
  itemValue: string
}

const AccordionItemContext = createContext<AccordionItemContextType | null>(null)

function useAccordionItemContext() {
  const ctx = useContext(AccordionItemContext)
  if (!ctx) throw new Error('Accordion trigger/content must be used within <AccordionItem />')
  return ctx
}

type AccordionProps = ViewProps & {
  type?: 'single' | 'multiple'
  value?: string[]
  onValueChange?: (value: string[]) => void
  defaultValue?: string[]
}

function Accordion({
  className,
  type = 'single',
  value: controlledValue,
  onValueChange: controlledOnChange,
  defaultValue,
  ...props
}: AccordionProps) {
  const [internalValue, setInternalValue] = useState<AccordionValue>(
    defaultValue ?? [],
  )
  const isControlled = controlledValue !== undefined
  const value = isControlled ? controlledValue : internalValue

  const onValueChange = useCallback(
    (itemValue: string) => {
      let next: AccordionValue
      if (type === 'single') {
        next = value[0] === itemValue ? [] : [itemValue]
      } else {
        next = value.includes(itemValue)
          ? value.filter((v) => v !== itemValue)
          : [...value, itemValue]
      }
      if (!isControlled) setInternalValue(next)
      controlledOnChange?.(next)
    },
    [value, type, isControlled, controlledOnChange],
  )

  return (
    <AccordionContext.Provider value={{ value, onValueChange, type }}>
      <View className={cn('divide-y divide-border', className)} {...props} />
    </AccordionContext.Provider>
  )
}

type AccordionItemProps = ViewProps & {
  value: string
}

function AccordionItem({ className, value: itemValue, ...props }: AccordionItemProps) {
  const { value } = useAccordionContext()
  const isOpen = value.includes(itemValue)

  return (
    <AccordionItemContext.Provider value={{ itemValue }}>
      <View className={cn('', className)} data-state={isOpen ? 'open' : 'closed'} {...props} />
    </AccordionItemContext.Provider>
  )
}

type AccordionTriggerProps = Omit<PressableProps, 'children'> & {
  textClassName?: string
  children?: string | React.ReactNode
}

function AccordionTrigger({
  className,
  textClassName,
  children,
  ...props
}: AccordionTriggerProps) {
  const { value, onValueChange } = useAccordionContext()
  const { itemValue } = useAccordionItemContext()
  const isOpen = value.includes(itemValue)

  return (
    <Pressable
      className={cn(
        'flex-row items-center justify-between py-4',
        className,
      )}
      onPress={() => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut)
        onValueChange(itemValue)
      }}
      {...props}
    >
      {typeof children === 'string' ? (
        <Text
          className={cn(
            'text-base font-medium text-foreground flex-1',
            textClassName,
          )}
        >
          {children}
        </Text>
      ) : (
        children
      )}
      <Text className={cn(
        'text-muted-foreground text-lg transition-transform',
        isOpen && 'rotate-90',
      )}>
        ›
      </Text>
    </Pressable>
  )
}

type AccordionContentProps = ViewProps

function AccordionContent({ className, ...props }: AccordionContentProps) {
  const { value } = useAccordionContext()
  const { itemValue } = useAccordionItemContext()
  const isOpen = value.includes(itemValue)

  if (!isOpen) return null

  return <View className={cn('pb-4 pt-0', className)} {...props} />
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
export type { AccordionProps, AccordionItemProps, AccordionTriggerProps, AccordionContentProps }
