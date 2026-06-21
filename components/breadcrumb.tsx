import { View, type ViewProps, Text, type TextProps, Pressable, type PressableProps } from 'react-native'
import React from 'react'
import { cn } from '@/lib/cn'

type BreadcrumbProps = ViewProps

function Breadcrumb({ className, ...props }: BreadcrumbProps) {
  return (
    <View
      className={cn('flex-row items-center gap-1.5', className)}
      {...props}
    />
  )
}

type BreadcrumbItemProps = ViewProps

function BreadcrumbItem({ className, ...props }: BreadcrumbItemProps) {
  return <View className={cn('flex-row items-center gap-1.5', className)} {...props} />
}

type BreadcrumbSeparatorProps = TextProps

function BreadcrumbSeparator({ className, ...props }: BreadcrumbSeparatorProps) {
  return (
    <Text
      className={cn('text-muted-foreground text-sm', className)}
      role="presentation"
      {...props}
    >
      /
    </Text>
  )
}

type BreadcrumbLinkProps = Omit<PressableProps, 'children'> & {
  textClassName?: string
  children?: string | React.ReactNode
}

function BreadcrumbLink({
  className,
  textClassName,
  children,
  ...props
}: BreadcrumbLinkProps) {
  return (
    <Pressable className={cn('', className)} {...props}>
      {typeof children === 'string' ? (
        <Text className={cn('text-sm text-muted-foreground underline-offset-4 underline', textClassName)}>
          {children}
        </Text>
      ) : (
        children
      )}
    </Pressable>
  )
}

type BreadcrumbPageProps = TextProps

function BreadcrumbPage({ className, ...props }: BreadcrumbPageProps) {
  return (
    <Text
      className={cn('text-sm text-foreground font-normal', className)}
      aria-current="page"
      {...props}
    />
  )
}

type BreadcrumbEllipsisProps = ViewProps

function BreadcrumbEllipsis({ className, ...props }: BreadcrumbEllipsisProps) {
  return (
    <View className={cn('flex-row items-center gap-0.5', className)} {...props}>
      <View className="h-1 w-1 rounded-full bg-muted-foreground" />
      <View className="h-1 w-1 rounded-full bg-muted-foreground" />
      <View className="h-1 w-1 rounded-full bg-muted-foreground" />
    </View>
  )
}

export {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbSeparator,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbEllipsis,
}
export type {
  BreadcrumbProps,
  BreadcrumbItemProps,
  BreadcrumbSeparatorProps,
  BreadcrumbLinkProps,
  BreadcrumbPageProps,
  BreadcrumbEllipsisProps,
}
