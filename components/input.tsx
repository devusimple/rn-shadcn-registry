import {
  TextInput,
  type TextInputProps,
  View,
  Text,
} from 'react-native'
import { cn } from '@/lib/cn'

type InputProps = TextInputProps & {
  label?: string
  error?: string
  wrapperClassName?: string
  labelClassName?: string
  errorClassName?: string
}

function Input({
  className,
  wrapperClassName,
  labelClassName,
  errorClassName,
  label,
  error,
  placeholderTextColorClassName,
  ...props
}: InputProps) {
  return (
    <View className={cn('gap-1.5', wrapperClassName)}>
      {label && (
        <Text className={cn('text-sm font-medium text-foreground', labelClassName)}>
          {label}
        </Text>
      )}
      <TextInput
        className={cn(
          'h-10 rounded-lg border border-input bg-background px-3 py-2 text-base text-foreground',
          'focus:border-ring',
          error && 'border-destructive',
          className,
        )}
        placeholderTextColorClassName={cn(
          'accent-muted-foreground',
          placeholderTextColorClassName,
        )}
        {...props}
      />
      {error && (
        <Text className={cn('text-xs text-destructive', errorClassName)}>
          {error}
        </Text>
      )}
    </View>
  )
}

export { Input }
export type { InputProps }
