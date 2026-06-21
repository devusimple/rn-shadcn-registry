import {
  View,
  type ViewProps,
  Text,
  type TextProps,
  Pressable,
  type PressableProps,
  TextInput,
  ScrollView,
  Modal,
} from 'react-native'
import { useState, useCallback, useMemo, useRef } from 'react'
import { cn } from '@/lib/cn'

type ComboboxOption = {
  label: string
  value: string
}

type ComboboxProps = ViewProps & {
  options: ComboboxOption[]
  value?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  searchPlaceholder?: string
  emptyText?: string
  disabled?: boolean
  inputClassName?: string
  optionTextClassName?: string
  optionClassName?: string
  selectedOptionClassName?: string
}

function Combobox({
  className,
  options,
  value: controlledValue,
  onValueChange,
  placeholder = 'Select...',
  searchPlaceholder = 'Search...',
  emptyText = 'No results found.',
  disabled,
  inputClassName,
  optionTextClassName,
  optionClassName,
  selectedOptionClassName,
  ...props
}: ComboboxProps) {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')
  const inputRef = useRef<TextInput>(null)

  const selectedOption = useMemo(
    () => options.find((o) => o.value === controlledValue),
    [options, controlledValue],
  )

  const filteredOptions = useMemo(
    () =>
      options.filter((o) =>
        o.label.toLowerCase().includes(search.toLowerCase()),
      ),
    [options, search],
  )

  const handleSelect = useCallback(
    (option: ComboboxOption) => {
      onValueChange?.(option.value)
      setOpen(false)
      setSearch('')
    },
    [onValueChange],
  )

  return (
    <View className={cn('relative', className)} {...props}>
      <Pressable
        className={cn(
          'h-10 flex-row items-center justify-between rounded-lg border border-input bg-background px-3',
          disabled && 'opacity-50',
          inputClassName,
        )}
        disabled={disabled}
        onPress={() => {
          setOpen(true)
          setSearch('')
        }}
      >
        <Text
          className={cn(
            'text-base',
            selectedOption ? 'text-foreground' : 'text-muted-foreground',
          )}
          numberOfLines={1}
        >
          {selectedOption ? selectedOption.label : placeholder}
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
            className="max-h-96 rounded-xl border border-border bg-card shadow-lg"
            onPress={(e) => e.stopPropagation?.()}
          >
            <View className="border-b border-border px-3 py-2">
              <TextInput
                ref={inputRef}
                className="text-base text-foreground"
                placeholderTextColorClassName="accent-muted-foreground"
                placeholder={searchPlaceholder}
                value={search}
                onChangeText={setSearch}
                autoFocus
              />
            </View>

            <ScrollView className="max-h-64 p-1">
              {filteredOptions.length === 0 ? (
                <View className="py-6 items-center">
                  <Text className="text-sm text-muted-foreground">{emptyText}</Text>
                </View>
              ) : (
                filteredOptions.map((option) => {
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

export { Combobox }
export type { ComboboxProps, ComboboxOption }
