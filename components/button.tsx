import {
  Pressable,
  type PressableProps,
  Text,
  ActivityIndicator,
} from 'react-native'
import { tv, type VariantProps } from 'tailwind-variants'
import { cn } from '@/lib/cn'

const buttonVariants = tv({
  slots: {
    root: 'flex-row items-center justify-center rounded-lg font-medium',
    text: 'font-semibold',
    loader: 'absolute',
  },
  variants: {
    variant: {
      default: {
        root: 'bg-primary active:opacity-90',
        text: 'text-primary-foreground',
        loader: 'accent-primary-foreground',
      },
      destructive: {
        root: 'bg-destructive active:opacity-90',
        text: 'text-destructive-foreground',
        loader: 'accent-destructive-foreground',
      },
      outline: {
        root: 'border border-input bg-background active:bg-muted',
        text: 'text-foreground',
        loader: 'accent-foreground',
      },
      secondary: {
        root: 'bg-secondary active:opacity-80',
        text: 'text-secondary-foreground',
        loader: 'accent-secondary-foreground',
      },
      ghost: {
        root: 'active:bg-muted',
        text: 'text-foreground',
        loader: 'accent-foreground',
      },
      link: {
        root: '',
        text: 'text-primary underline-offset-2 underline',
        loader: 'accent-primary',
      },
    },
    size: {
      sm: { root: 'h-9 px-3 gap-1.5', text: 'text-sm' },
      md: { root: 'h-10 px-4 gap-2', text: 'text-base' },
      lg: { root: 'h-11 px-6 gap-2', text: 'text-base' },
      icon: { root: 'h-10 w-10', text: '' },
    },
    loading: {
      true: { root: 'opacity-50', text: 'opacity-0' },
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'md',
  },
})

type ButtonVariants = VariantProps<typeof buttonVariants>

type ButtonProps = Omit<PressableProps, 'children'> & {
  variant?: ButtonVariants['variant']
  size?: ButtonVariants['size']
  loading?: boolean
  textClassName?: string
  children?: string | React.ReactNode
}

function Button({
  className,
  textClassName,
  variant,
  size,
  loading,
  disabled,
  children,
  ...props
}: ButtonProps) {
  const { root, text, loader } = buttonVariants({
    variant,
    size,
    loading,
  })

  return (
    <Pressable
      className={cn(root(), className, disabled && 'opacity-50')}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <ActivityIndicator
          colorClassName={loader()}
          size="small"
        />
      )}
      {typeof children === 'string' ? (
        <Text className={cn(text(), textClassName)}>{children}</Text>
      ) : (
        children
      )}
    </Pressable>
  )
}

export { Button, buttonVariants }
export type { ButtonProps }
