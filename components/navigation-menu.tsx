import {
  View,
  type ViewProps,
  Text,
  type TextProps,
  Pressable,
  type PressableProps,
  Modal,
  ScrollView,
  Dimensions,
} from 'react-native'
import React, { createContext, useContext, useState, useCallback } from 'react'
import { cn } from '@/lib/cn'

type NavigationMenuContextType = {
  activeItem: string | undefined
  setActiveItem: (item: string | undefined) => void
}

const NavigationMenuContext = createContext<NavigationMenuContextType | null>(null)

function useNavigationMenuContext() {
  const ctx = useContext(NavigationMenuContext)
  if (!ctx) throw new Error('NavigationMenu sub-components must be used within <NavigationMenu />')
  return ctx
}

type NavigationMenuProps = ViewProps

function NavigationMenu({ className, ...props }: NavigationMenuProps) {
  const [activeItem, setActiveItem] = useState<string | undefined>(undefined)

  return (
    <NavigationMenuContext.Provider value={{ activeItem, setActiveItem }}>
      <View
        className={cn(
          'relative flex-row items-center rounded-lg border border-border bg-card px-2 py-1.5 shadow-sm',
          className,
        )}
        {...props}
      />
    </NavigationMenuContext.Provider>
  )
}

type MenuItemContextType = {
  itemValue: string
}

const MenuItemContext = createContext<MenuItemContextType | null>(null)

function useMenuItemContext() {
  const ctx = useContext(MenuItemContext)
  if (!ctx) throw new Error('NavigationMenu sub-items must be used within <NavigationMenuItem />')
  return ctx
}

type NavigationMenuItemProps = {
  value: string
  children: React.ReactNode
}

function NavigationMenuItem({ value, children }: NavigationMenuItemProps) {
  return (
    <MenuItemContext.Provider value={{ itemValue: value }}>
      {children}
    </MenuItemContext.Provider>
  )
}

type NavigationMenuTriggerProps = Omit<PressableProps, 'children'> & {
  textClassName?: string
  children?: string | React.ReactNode
}

function NavigationMenuTrigger({
  className,
  textClassName,
  children,
  ...props
}: NavigationMenuTriggerProps) {
  const { activeItem, setActiveItem } = useNavigationMenuContext()
  const { itemValue } = useMenuItemContext()
  const isActive = activeItem === itemValue

  return (
    <Pressable
      className={cn(
        'rounded-md px-3 py-1.5 text-sm font-medium active:bg-muted',
        isActive && 'bg-muted',
        className,
      )}
      onPress={() => setActiveItem(isActive ? undefined : itemValue)}
      {...props}
    >
      <View className="flex-row items-center gap-1">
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
        <Text className="text-xs text-muted-foreground">▾</Text>
      </View>
    </Pressable>
  )
}

type NavigationMenuContentProps = ViewProps & {
  overlayClassName?: string
}

function NavigationMenuContent({
  className,
  overlayClassName,
  children,
  ...props
}: NavigationMenuContentProps) {
  const { activeItem, setActiveItem } = useNavigationMenuContext()
  const { itemValue } = useMenuItemContext()
  const isOpen = activeItem === itemValue

  return (
    <Modal
      transparent
      animationType="fade"
      visible={isOpen}
      onRequestClose={() => setActiveItem(undefined)}
    >
      <Pressable
        className={cn('flex-1 bg-transparent', overlayClassName)}
        onPress={() => setActiveItem(undefined)}
      >
        <View
          className={cn(
            'mt-14 ml-2 min-w-44 self-start rounded-xl border border-border bg-card p-2 shadow-lg',
            className,
          )}
        >
          <ScrollView className="max-h-64">{children}</ScrollView>
        </View>
      </Pressable>
    </Modal>
  )
}

type NavigationMenuLinkProps = Omit<PressableProps, 'children'> & {
  textClassName?: string
  children?: string | React.ReactNode
  active?: boolean
}

function NavigationMenuLink({
  className,
  textClassName,
  children,
  active,
  ...props
}: NavigationMenuLinkProps) {
  const { setActiveItem } = useNavigationMenuContext()

  return (
    <Pressable
      className={cn(
        'rounded-md px-3 py-2 active:bg-muted',
        active && 'bg-muted',
        className,
      )}
      onPress={(e) => {
        props.onPress?.(e)
        setActiveItem(undefined)
      }}
      {...props}
    >
      {typeof children === 'string' ? (
        <Text
          className={cn(
            'text-sm',
            active ? 'text-foreground font-medium' : 'text-muted-foreground',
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

type NavigationMenuIndicatorProps = ViewProps

function NavigationMenuIndicator({ className, ...props }: NavigationMenuIndicatorProps) {
  const { activeItem } = useNavigationMenuContext()

  if (!activeItem) return null

  return (
    <View
      className={cn(
        'absolute bottom-0 left-0 right-0 h-0.5 bg-primary',
        className,
      )}
      {...props}
    />
  )
}

type NavigationMenuViewportProps = ViewProps

function NavigationMenuViewport({ className, ...props }: NavigationMenuViewportProps) {
  return (
    <View
      className={cn('relative', className)}
      {...props}
    />
  )
}

type NavigationMenuListProps = ViewProps

function NavigationMenuList({ className, ...props }: NavigationMenuListProps) {
  return (
    <View
      className={cn('flex-row items-center gap-1', className)}
      {...props}
    />
  )
}

export {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
  NavigationMenuIndicator,
  NavigationMenuViewport,
  NavigationMenuList,
}
export type {
  NavigationMenuProps,
  NavigationMenuItemProps,
  NavigationMenuTriggerProps,
  NavigationMenuContentProps,
  NavigationMenuLinkProps,
  NavigationMenuIndicatorProps,
  NavigationMenuViewportProps,
  NavigationMenuListProps,
}
