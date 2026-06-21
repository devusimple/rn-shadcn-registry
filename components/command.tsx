import {
  View,
  type ViewProps,
  Text,
  type TextProps,
  TextInput,
  ScrollView,
  Pressable,
  type PressableProps,
  Modal,
  type ModalProps,
  Dimensions,
} from 'react-native'
import React, { createContext, useContext, useState, useCallback, useMemo } from 'react'
import { cn } from '@/lib/cn'

type CommandContextType = {
  search: string
  setSearch: (value: string) => void
  onItemSelect?: (value: string) => void
}

const CommandContext = createContext<CommandContextType | null>(null)

function useCommandContext() {
  const ctx = useContext(CommandContext)
  if (!ctx) throw new Error('Command sub-components must be used within <Command />')
  return ctx
}

type CommandProps = ViewProps & {
  onItemSelect?: (value: string) => void
  inputClassName?: string
}

function Command({
  className,
  onItemSelect,
  inputClassName,
  children,
  ...props
}: CommandProps) {
  const [search, setSearch] = useState('')

  return (
    <CommandContext.Provider value={{ search, setSearch, onItemSelect }}>
      <View className={cn('rounded-xl border border-border bg-card shadow-lg', className)} {...props}>
        {children}
      </View>
    </CommandContext.Provider>
  )
}

type CommandInputProps = ViewProps & {
  placeholder?: string
  inputClassName?: string
}

function CommandInput({
  className,
  placeholder = 'Search...',
  inputClassName,
  ...props
}: CommandInputProps) {
  const { search, setSearch } = useCommandContext()

  return (
    <View className={cn('border-b border-border px-3', className)} {...props}>
      <TextInput
        className={cn('h-11 text-base text-foreground', inputClassName)}
        placeholder={placeholder}
        placeholderTextColorClassName="accent-muted-foreground"
        value={search}
        onChangeText={setSearch}
      />
    </View>
  )
}

type CommandListProps = ViewProps

function CommandList({ className, ...props }: CommandListProps) {
  return (
    <ScrollView className={cn('max-h-64 p-1', className)} {...props} />
  )
}

type CommandEmptyProps = ViewProps

function CommandEmpty({ className, ...props }: CommandEmptyProps) {
  return (
    <View className={cn('py-6 items-center', className)} {...props}>
      <Text className="text-sm text-muted-foreground">No results found.</Text>
    </View>
  )
}

type CommandGroupProps = ViewProps & {
  heading?: string
}

function CommandGroup({ className, heading, children, ...props }: CommandGroupProps) {
  return (
    <View className={cn('', className)} {...props}>
      {heading && (
        <Text className="px-2 py-1.5 text-xs font-medium text-muted-foreground">
          {heading}
        </Text>
      )}
      {children}
    </View>
  )
}

type CommandItemProps = Omit<PressableProps, 'children'> & {
  value?: string
  textClassName?: string
  children?: string | React.ReactNode
}

function CommandItem({
  className,
  textClassName,
  value,
  children,
  ...props
}: CommandItemProps) {
  const { setSearch, onItemSelect } = useCommandContext()

  return (
    <Pressable
      className={cn(
        'flex-row items-center rounded-md px-2 py-2.5 active:bg-muted',
        className,
      )}
      onPress={() => {
        if (value) onItemSelect?.(value)
        if (typeof children === 'string') onItemSelect?.(children)
        setSearch('')
      }}
      {...props}
    >
      {typeof children === 'string' ? (
        <Text className={cn('text-base text-foreground', textClassName)}>
          {children}
        </Text>
      ) : (
        children
      )}
    </Pressable>
  )
}

type CommandSeparatorProps = ViewProps

function CommandSeparator({ className, ...props }: CommandSeparatorProps) {
  return (
    <View className={cn('h-px bg-border mx-1', className)} {...props} />
  )
}

type CommandShortcutProps = TextProps

function CommandShortcut({ className, ...props }: CommandShortcutProps) {
  return (
    <Text
      className={cn('ml-auto text-xs text-muted-foreground tracking-widest', className)}
      {...props}
    />
  )
}

export {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandSeparator,
  CommandShortcut,
}
export type {
  CommandProps,
  CommandInputProps,
  CommandListProps,
  CommandEmptyProps,
  CommandGroupProps,
  CommandItemProps,
  CommandSeparatorProps,
  CommandShortcutProps,
}
