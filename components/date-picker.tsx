import { View, type ViewProps, Text, Pressable, type PressableProps, Modal } from 'react-native'
import { useState, useCallback } from 'react'
import { cn } from '@/lib/cn'
import { Calendar } from './calendar'

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

function formatDate(date: Date | undefined): string {
  if (!date) return ''
  return `${MONTH_NAMES[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`
}

type DatePickerProps = ViewProps & {
  value?: Date
  onValueChange?: (date: Date) => void
  placeholder?: string
  disabled?: boolean
  minDate?: Date
  maxDate?: Date
  triggerClassName?: string
  placeholderClassName?: string
}

function DatePicker({
  className,
  value,
  onValueChange,
  placeholder = 'Pick a date',
  disabled,
  minDate,
  maxDate,
  triggerClassName,
  placeholderClassName,
  ...props
}: DatePickerProps) {
  const [open, setOpen] = useState(false)

  const handleDateChange = useCallback(
    (date: Date) => {
      onValueChange?.(date)
      setOpen(false)
    },
    [onValueChange],
  )

  return (
    <View className={cn('', className)} {...props}>
      <Pressable
        className={cn(
          'h-10 flex-row items-center justify-between rounded-lg border border-input bg-background px-3',
          disabled && 'opacity-50',
          triggerClassName,
        )}
        disabled={disabled}
        onPress={() => setOpen(true)}
      >
        <Text
          className={cn(
            'text-base',
            value ? 'text-foreground' : 'text-muted-foreground',
            placeholderClassName,
          )}
          numberOfLines={1}
        >
          {value ? formatDate(value) : placeholder}
        </Text>
        <Text className="text-muted-foreground text-sm">▾</Text>
      </Pressable>

      <Modal
        transparent
        animationType="fade"
        visible={open}
        onRequestClose={() => setOpen(false)}
      >
        <Pressable
          className="flex-1 bg-black/50 justify-center p-4"
          onPress={() => setOpen(false)}
        >
          <Pressable
            className="rounded-xl border border-border bg-card p-4 shadow-lg"
            onPress={(e) => e.stopPropagation?.()}
          >
            <Calendar
              selected={value}
              onDateChange={handleDateChange}
              minDate={minDate}
              maxDate={maxDate}
            />
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  )
}

export { DatePicker }
export type { DatePickerProps }
