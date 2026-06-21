import {
  View,
  type ViewProps,
  Text,
  type TextProps,
  Pressable,
  type PressableProps,
  ScrollView,
  Modal,
} from 'react-native'
import { useState, useCallback, useMemo, useRef } from 'react'
import { cn } from '@/lib/cn'

type SelectOption = {
  label: string
  value: string
}

type SelectProps = ViewProps & {
  options: SelectOption[]
  value?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  emptyText?: string
  disabled?: boolean
  triggerClassName?: string
  optionTextClassName?: string
  optionClassName?: string
  selectedOptionClassName?: string
}

function Select({
  className,
  options,
  value: controlledValue,
  onValueChange,
  placeholder = 'Select...',
  emptyText = 'No options.',
  disabled,
  triggerClassName,
  optionTextClassName,
  optionClassName,
  selectedOptionClassName,
  ...props
}: SelectProps) {
  const [open, setOpen] = useState(false)

  const selectedOption = useMemo(
    () => options.find((o) => o.value === controlledValue),
    [options, controlledValue],
  )

  const handleSelect = useCallback(
    (option: SelectOption) => {
      onValueChange?.(option.value)
      setOpen(false)
    },
    [onValueChange],
  )

  return (
    <View className={cn('relative', className)} {...props}>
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
            'text-base flex-1',
            selectedOption ? 'text-foreground' : 'text-muted-foreground',
          )}
          numberOfLines={1}
        >
          {selectedOption ? selectedOption.label : placeholder}
        </Text>
        <Text className="text-muted-foreground text-sm ml-2">▾</Text>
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
            className="max-h-72 rounded-xl border border-border bg-card shadow-lg"
            onPress={(e) => e.stopPropagation?.()}
          >
            <ScrollView className="max-h-64 p-1">
              {options.length === 0 ? (
                <View className="py-6 items-center">
                  <Text className="text-sm text-muted-foreground">{emptyText}</Text>
                </View>
              ) : (
                options.map((option) => {
                  const isSelected = option.value === controlledValue
                  return (
                    <Pressable
                      key={option.value}
                      className={cn(
                        'flex-row items-center rounded-md px-3 py-2.5 active:bg-muted',
                        isSelected && 'bg-primary/10',
                        optionClassName,
                        isSelected && selectedOptionClassName,
                      )}
                      onPress={() => handleSelect(option)}
                    >
                      <Text
                        className={cn(
                          'text-base flex-1',
                          isSelected
                            ? 'text-primary font-medium'
                            : 'text-foreground',
                          optionTextClassName,
                        )}
                        numberOfLines={1}
                      >
                        {option.label}
                      </Text>
                      {isSelected && (
                        <Text className="text-primary text-sm font-bold">✓</Text>
                      )}
                    </Pressable>
                  )
                })
              )}
            </ScrollView>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  )
}

export { Select }
export type { SelectProps, SelectOption }
