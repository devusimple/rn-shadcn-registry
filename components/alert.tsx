import { View, type ViewProps, Text, type TextProps } from 'react-native'
import { tv, type VariantProps } from 'tailwind-variants'
import { cn } from '@/lib/cn'

const alertVariants = tv({
  slots: {
    root: 'flex-row items-start gap-3 rounded-lg border p-4',
    iconArea: '',
    content: 'flex-1 gap-1',
    title: 'text-base font-semibold',
    description: 'text-sm leading-relaxed',
  },
  variants: {
    variant: {
      default: {
        root: 'bg-card border-border',
        title: 'text-foreground',
        description: 'text-muted-foreground',
      },
      info: {
        root: 'border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950',
        title: 'text-blue-800 dark:text-blue-200',
        description: 'text-blue-700 dark:text-blue-300',
      },
      success: {
        root: 'border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950',
        title: 'text-green-800 dark:text-green-200',
        description: 'text-green-700 dark:text-green-300',
      },
      warning: {
        root: 'border-yellow-200 bg-yellow-50 dark:border-yellow-800 dark:bg-yellow-950',
        title: 'text-yellow-800 dark:text-yellow-200',
        description: 'text-yellow-700 dark:text-yellow-300',
      },
      destructive: {
        root: 'border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950',
        title: 'text-red-800 dark:text-red-200',
        description: 'text-red-700 dark:text-red-300',
      },
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

type AlertVariants = VariantProps<typeof alertVariants>

type AlertProps = ViewProps & {
  variant?: AlertVariants['variant']
}

function Alert({ className, variant, ...props }: AlertProps) {
  const { root } = alertVariants({ variant })
  return <View className={cn(root(), className)} {...props} />
}

type AlertTitleProps = TextProps

function AlertTitle({ className, ...props }: AlertTitleProps) {
  const { title } = alertVariants()
  return <Text className={cn(title(), className)} {...props} />
}

type AlertDescriptionProps = TextProps

function AlertDescription({ className, ...props }: AlertDescriptionProps) {
  const { description } = alertVariants()
  return <Text className={cn(description(), className)} {...props} />
}

export { Alert, AlertTitle, AlertDescription, alertVariants }
export type { AlertProps, AlertTitleProps, AlertDescriptionProps }
