import { View, type ViewProps, Text, type TextProps } from 'react-native'
import { tv, type VariantProps } from 'tailwind-variants'
import { cn } from '@/lib/cn'

const badgeVariants = tv({
  slots: {
    root: 'flex-row items-center gap-1 rounded-full px-2.5 py-0.5',
    text: 'text-xs font-semibold',
  },
  variants: {
    variant: {
      default: {
        root: 'bg-primary',
        text: 'text-primary-foreground',
      },
      secondary: {
        root: 'bg-secondary',
        text: 'text-secondary-foreground',
      },
      destructive: {
        root: 'bg-destructive',
        text: 'text-destructive-foreground',
      },
      outline: {
        root: 'border border-foreground/20',
        text: 'text-foreground',
      },
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

type BadgeVariants = VariantProps<typeof badgeVariants>

type BadgeProps = ViewProps & {
  variant?: BadgeVariants['variant']
  textClassName?: string
  textProps?: TextProps
}

function Badge({
  className,
  textClassName,
  variant,
  children,
  textProps,
  ...props
}: BadgeProps) {
  const { root, text } = badgeVariants({ variant })

  return (
    <View className={cn(root(), className)} {...props}>
      <Text className={cn(text(), textClassName)} {...textProps}>
        {children}
      </Text>
    </View>
  )
}

export { Badge, badgeVariants }
export type { BadgeProps }
