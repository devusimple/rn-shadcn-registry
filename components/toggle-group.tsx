import { View, type ViewProps } from 'react-native'
import React, { createContext, useContext, useState, useCallback } from 'react'
import { Toggle, type ToggleProps } from './toggle'
import { cn } from '@/lib/cn'

type ToggleGroupContextType = {
  value: string[]
  onValueChange: (value: string) => void
  type: 'single' | 'multiple'
}

const ToggleGroupContext = createContext<ToggleGroupContextType | null>(null)

function useToggleGroupContext() {
  const ctx = useContext(ToggleGroupContext)
  if (!ctx) throw new Error('ToggleGroup sub-components must be used within <ToggleGroup />')
  return ctx
}

type ToggleGroupProps = ViewProps & {
  type?: 'single' | 'multiple'
  value?: string[]
  onValueChange?: (value: string[]) => void
  defaultValue?: string[]
}

function ToggleGroup({
  className,
  type = 'single',
  value: controlledValue,
  onValueChange: controlledOnValueChange,
  defaultValue,
  ...props
}: ToggleGroupProps) {
  const [internalValue, setInternalValue] = useState<string[]>(defaultValue ?? [])
  const isControlled = controlledValue !== undefined
  const value = isControlled ? controlledValue : internalValue

  const onValueChange = useCallback(
    (itemValue: string) => {
      let next: string[]
      if (type === 'single') {
        next = value[0] === itemValue ? [] : [itemValue]
      } else {
        next = value.includes(itemValue)
          ? value.filter((v) => v !== itemValue)
          : [...value, itemValue]
      }
      if (!isControlled) setInternalValue(next)
      controlledOnValueChange?.(next)
    },
    [value, type, isControlled, controlledOnValueChange],
  )

  return (
    <ToggleGroupContext.Provider value={{ value, onValueChange, type }}>
      <View
        className={cn('flex-row flex-wrap gap-1', className)}
        {...props}
      />
    </ToggleGroupContext.Provider>
  )
}

type ToggleGroupItemProps = Omit<ToggleProps, 'pressed' | 'onPressedChange'> & {
  value: string
}

function ToggleGroupItem({
  className,
  value: itemValue,
  ...props
}: ToggleGroupItemProps) {
  const { value, onValueChange } = useToggleGroupContext()
  const isPressed = value.includes(itemValue)

  return (
    <Toggle
      className={className}
      pressed={isPressed}
      onPressedChange={() => onValueChange(itemValue)}
      {...props}
    />
  )
}

export { ToggleGroup, ToggleGroupItem }
export type { ToggleGroupProps, ToggleGroupItemProps }
