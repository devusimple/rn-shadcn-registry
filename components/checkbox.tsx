import { Pressable, type PressableProps, View, Text } from 'react-native'
import { useState } from 'react'
import { cn } from '@/lib/cn'

type CheckboxProps = Omit<PressableProps, 'children'> & {
  checked?: boolean
  onCheckedChange?: (checked: boolean) => void
  defaultChecked?: boolean
  disabled?: boolean
  label?: string
  labelClassName?: string
}

function Checkbox({
  className,
  checked: controlledChecked,
  onCheckedChange,
  defaultChecked = false,
  disabled,
  label,
  labelClassName,
  ...props
}: CheckboxProps) {
  const [internalChecked, setInternalChecked] = useState(defaultChecked)
  const isControlled = controlledChecked !== undefined
  const checked = isControlled ? controlledChecked : internalChecked

  return (
    <Pressable
      className={cn(
        'flex-row items-center gap-2',
        disabled && 'opacity-50',
        className,
      )}
      disabled={disabled}
      onPress={() => {
        const next = !checked
        if (!isControlled) setInternalChecked(next)
        onCheckedChange?.(next)
      }}
      {...props}
    >
      <View
        className={cn(
          'h-5 w-5 items-center justify-center rounded border-2',
          checked
            ? 'border-primary bg-primary'
            : 'border-input bg-background',
        )}
      >
        {checked && (
          <Text className="text-primary-foreground text-sm font-bold leading-none">✓</Text>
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

export { Checkbox }
export type { CheckboxProps }
