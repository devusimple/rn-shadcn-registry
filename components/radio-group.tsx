import { View, type ViewProps, Text, Pressable, type PressableProps } from 'react-native'
import React, { createContext, useContext, useState, useCallback } from 'react'
import { cn } from '@/lib/cn'

type RadioGroupContextType = {
  value: string | undefined
  onValueChange: (value: string) => void
}

const RadioGroupContext = createContext<RadioGroupContextType | null>(null)

function useRadioGroupContext() {
  const ctx = useContext(RadioGroupContext)
  if (!ctx) throw new Error('RadioGroup sub-components must be used within <RadioGroup />')
  return ctx
}

type RadioGroupProps = ViewProps & {
  value?: string
  onValueChange?: (value: string) => void
  defaultValue?: string
}

function RadioGroup({
  className,
  value: controlledValue,
  onValueChange: controlledOnValueChange,
  defaultValue,
  ...props
}: RadioGroupProps) {
  const [internalValue, setInternalValue] = useState<string | undefined>(defaultValue)
  const isControlled = controlledValue !== undefined
  const value = isControlled ? controlledValue : internalValue

  const onValueChange = useCallback(
    (next: string) => {
      if (!isControlled) setInternalValue(next)
      controlledOnValueChange?.(next)
    },
    [isControlled, controlledOnValueChange],
  )

  return (
    <RadioGroupContext.Provider value={{ value, onValueChange }}>
      <View className={cn('gap-2', className)} {...props} />
    </RadioGroupContext.Provider>
  )
}

type RadioGroupItemProps = Omit<PressableProps, 'children'> & {
  value: string
  label?: string
  labelClassName?: string
  disabled?: boolean
}

function RadioGroupItem({
  className,
  value: itemValue,
  label,
  labelClassName,
  disabled,
  ...props
}: RadioGroupItemProps) {
  const { value, onValueChange } = useRadioGroupContext()
  const isSelected = value === itemValue

  return (
    <Pressable
      className={cn(
        'flex-row items-center gap-2',
        disabled && 'opacity-50',
        className,
      )}
      disabled={disabled}
      onPress={() => onValueChange(itemValue)}
      {...props}
    >
      <View
        className={cn(
          'h-5 w-5 items-center justify-center rounded-full border-2',
          isSelected
            ? 'border-primary'
            : 'border-input',
        )}
      >
        {isSelected && (
          <View className="h-2.5 w-2.5 rounded-full bg-primary" />
        )}
      </View>
      {label && (
        <Text className={cn('text-sm text-foreground', labelClassName)}>
          {label}
        </Text>
      )}
    </Pressable>
  )
}

export { RadioGroup, RadioGroupItem }
export type { RadioGroupProps, RadioGroupItemProps }
