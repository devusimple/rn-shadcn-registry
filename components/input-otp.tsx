import {
  View,
  type ViewProps,
  Text,
  TextInput,
  type TextInputProps,
  Pressable,
} from 'react-native'
import { useState, useCallback, useRef, useMemo } from 'react'
import { cn } from '@/lib/cn'

type InputOTPProps = ViewProps & {
  value?: string
  onValueChange?: (value: string) => void
  maxLength?: number
  disabled?: boolean
  inputClassName?: string
  slotClassName?: string
  activeSlotClassName?: string
}

function InputOTP({
  className,
  value: controlledValue,
  onValueChange,
  maxLength = 6,
  disabled,
  inputClassName,
  slotClassName,
  activeSlotClassName,
  ...props
}: InputOTPProps) {
  const [internalValue, setInternalValue] = useState('')
  const [focused, setFocused] = useState(false)
  const inputRef = useRef<TextInput>(null)
  const isControlled = controlledValue !== undefined
  const value = isControlled ? controlledValue : internalValue
  const filledCount = value.length

  const slots = useMemo(
    () =>
      Array.from({ length: maxLength }, (_, i) => value[i] ?? ''),
    [value, maxLength],
  )

  const handleChangeText = useCallback(
    (text: string) => {
      const digits = text.replace(/[^0-9]/g, '').slice(0, maxLength)
      if (!isControlled) setInternalValue(digits)
      onValueChange?.(digits)
    },
    [maxLength, isControlled, onValueChange],
  )

  const handleKeyPress = useCallback(
    ({ nativeEvent }: { nativeEvent: { key: string } }) => {
      if (nativeEvent.key === 'Backspace' && value.length > 0) {
        const next = value.slice(0, -1)
        if (!isControlled) setInternalValue(next)
        onValueChange?.(next)
      }
    },
    [value, isControlled, onValueChange],
  )

  return (
    <View className={cn('relative', className)} {...props}>
      <TextInput
        ref={inputRef}
        className="absolute h-full w-full opacity-0"
        value={value}
        onChangeText={handleChangeText}
        onKeyPress={handleKeyPress}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        keyboardType="number-pad"
        textContentType="oneTimeCode"
        autoComplete="one-time-code"
        maxLength={maxLength}
        editable={!disabled}
      />

      <Pressable
        className={cn('flex-row gap-2', inputClassName)}
        onPress={() => inputRef.current?.focus()}
      >
        {slots.map((char, i) => (
          <View
            key={i}
            className={cn(
              'h-12 w-10 items-center justify-center rounded-lg border-2 border-input bg-background',
              focused && i === filledCount && 'border-ring',
              char ? 'border-input' : 'border-input',
              slotClassName,
              focused && i === filledCount && activeSlotClassName,
            )}
          >
            <Text
              className={cn(
                'text-xl font-semibold text-foreground',
                !char && 'text-muted-foreground',
              )}
            >
              {char || (focused && i === filledCount ? '|' : '')}
            </Text>
          </View>
        ))}
      </Pressable>
    </View>
  )
}

type InputOTPSeparatorProps = ViewProps

function InputOTPSeparator({ className, ...props }: InputOTPSeparatorProps) {
  return (
    <View
      className={cn('items-center justify-center', className)}
      {...props}
    >
      <Text className="text-muted-foreground text-lg font-bold">-</Text>
    </View>
  )
}

export { InputOTP, InputOTPSeparator }
export type { InputOTPProps, InputOTPSeparatorProps }
