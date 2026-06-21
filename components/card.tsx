import { View, type ViewProps, Text, type TextProps } from 'react-native'
import { cn } from '@/lib/cn'

type CardProps = ViewProps

function Card({ className, ...props }: CardProps) {
  return (
    <View
      className={cn(
        'rounded-xl border border-border bg-card p-6 shadow-sm',
        className,
      )}
      {...props}
    />
  )
}

type CardHeaderProps = ViewProps

function CardHeader({ className, ...props }: CardHeaderProps) {
  return <View className={cn('gap-1.5', className)} {...props} />
}

type CardTitleProps = TextProps

function CardTitle({ className, ...props }: CardTitleProps) {
  return (
    <Text
      className={cn('text-2xl font-semibold tracking-tight text-foreground', className)}
      {...props}
    />
  )
}

type CardDescriptionProps = TextProps

function CardDescription({ className, ...props }: CardDescriptionProps) {
  return (
    <Text
      className={cn('text-sm text-muted-foreground', className)}
      {...props}
    />
  )
}

type CardContentProps = ViewProps

function CardContent({ className, ...props }: CardContentProps) {
  return <View className={cn('', className)} {...props} />
}

type CardFooterProps = ViewProps

function CardFooter({ className, ...props }: CardFooterProps) {
  return (
    <View
      className={cn('flex-row items-center gap-2 pt-4', className)}
      {...props}
    />
  )
}

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter }
export type { CardProps, CardHeaderProps, CardTitleProps, CardDescriptionProps, CardContentProps, CardFooterProps }
