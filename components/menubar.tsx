import {
  View,
  type ViewProps,
  Text,
  type TextProps,
  Pressable,
  type PressableProps,
  Modal,
  ScrollView,
} from 'react-native'
import React, { createContext, useContext, useState, useCallback } from 'react'
import { cn } from '@/lib/cn'

type MenubarContextType = {
  activeMenu: string | undefined
  setActiveMenu: (menu: string | undefined) => void
}

const MenubarContext = createContext<MenubarContextType | null>(null)

function useMenubarContext() {
  const ctx = useContext(MenubarContext)
  if (!ctx) throw new Error('Menubar sub-components must be used within <Menubar />')
  return ctx
}

type MenubarProps = ViewProps

function Menubar({ className, ...props }: MenubarProps) {
  const [activeMenu, setActiveMenu] = useState<string | undefined>(undefined)

  return (
    <MenubarContext.Provider value={{ activeMenu, setActiveMenu }}>
      <View
        className={cn(
          'flex-row items-center rounded-lg border border-border bg-card p-1 shadow-sm',
          className,
        )}
        {...props}
      />
    </MenubarContext.Provider>
  )
}

type MenubarMenuProps = {
  value: string
  children: React.ReactNode
}

function MenubarMenu({ value, children }: MenubarMenuProps) {
  return (
    <MenuContext.Provider value={{ menuValue: value }}>
      {children}
    </MenuContext.Provider>
  )
}

type MenuContextType = {
  menuValue: string
}

const MenuContext = createContext<MenuContextType | null>(null)

function useMenuContext() {
  const ctx = useContext(MenuContext)
  if (!ctx) throw new Error('MenubarMenu sub-components must be used within <MenubarMenu />')
  return ctx
}

type MenubarTriggerProps = Omit<PressableProps, 'children'> & {
  textClassName?: string
  children?: string | React.ReactNode
}

function MenubarTrigger({
  className,
  textClassName,
  children,
  ...props
}: MenubarTriggerProps) {
  const { activeMenu, setActiveMenu } = useMenubarContext()
  const { menuValue } = useMenuContext()
  const isActive = activeMenu === menuValue

  return (
    <Pressable
      className={cn(
        'rounded-md px-3 py-1.5 text-sm font-medium active:bg-muted',
        isActive && 'bg-muted',
        className,
      )}
      onPress={() => setActiveMenu(isActive ? undefined : menuValue)}
      {...props}
    >
      {typeof children === 'string' ? (
        <Text
          className={cn(
            'text-sm font-medium',
            isActive ? 'text-foreground' : 'text-muted-foreground',
            textClassName,
          )}
        >
          {children}
        </Text>
      ) : (
        children
      )}
    </Pressable>
  )
}

type MenubarContentProps = ViewProps & {
  overlayClassName?: string
  align?: 'start' | 'center' | 'end'
}

function MenubarContent({
  className,
  overlayClassName,
  align = 'start',
  children,
  ...props
}: MenubarContentProps) {
  const { activeMenu, setActiveMenu } = useMenubarContext()
  const { menuValue } = useMenuContext()
  const isOpen = activeMenu === menuValue

  return (
    <Modal
      transparent
      animationType="fade"
      visible={isOpen}
      onRequestClose={() => setActiveMenu(undefined)}
    >
      <Pressable
        className={cn('flex-1 bg-transparent', overlayClassName)}
        onPress={() => setActiveMenu(undefined)}
      >
        <View
          className={cn(
            'mt-14 min-w-44 self-start ml-2 rounded-xl border border-border bg-card py-1 shadow-lg',
            align === 'center' && 'self-center',
            align === 'end' && 'self-end mr-2',
            className,
          )}
        >
          <ScrollView className="max-h-64">
            {children}
          </ScrollView>
        </View>
      </Pressable>
    </Modal>
  )
}

type MenubarItemProps = Omit<PressableProps, 'children'> & {
  textClassName?: string
  children?: string | React.ReactNode
  inset?: boolean
}

function MenubarItem({
  className,
  textClassName,
  children,
  inset,
  ...props
}: MenubarItemProps) {
  const { setActiveMenu } = useMenubarContext()

  return (
    <Pressable
      className={cn(
        'flex-row items-center rounded-md px-2 py-2 active:bg-muted',
        inset && 'pl-8',
        className,
      )}
      onPress={(e) => {
        props.onPress?.(e)
        setActiveMenu(undefined)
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

type MenubarSeparatorProps = ViewProps

function MenubarSeparator({ className, ...props }: MenubarSeparatorProps) {
  return (
    <View className={cn('h-px bg-border mx-2 my-1', className)} {...props} />
  )
}

type MenubarLabelProps = TextProps & {
  inset?: boolean
}

function MenubarLabel({ className, inset, ...props }: MenubarLabelProps) {
  return (
    <Text
      className={cn(
        'px-2 py-1.5 text-xs font-medium text-muted-foreground',
        inset && 'pl-8',
        className,
      )}
      {...props}
    />
  )
}

type MenubarShortcutProps = TextProps

function MenubarShortcut({ className, ...props }: MenubarShortcutProps) {
  return (
    <Text
      className={cn('ml-auto text-xs text-muted-foreground tracking-widest', className)}
      {...props}
    />
  )
}

export {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarItem,
  MenubarSeparator,
  MenubarLabel,
  MenubarShortcut,
}
export type {
  MenubarProps,
  MenubarMenuProps,
  MenubarTriggerProps,
  MenubarContentProps,
  MenubarItemProps,
  MenubarSeparatorProps,
  MenubarLabelProps,
  MenubarShortcutProps,
}
