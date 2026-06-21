import { Pressable, type PressableProps, Text } from 'react-native'
import { tv, type VariantProps } from 'tailwind-variants'
import { cn } from '@/lib/cn'

const toggleVariants = tv({
  base: 'flex-row items-center justify-center rounded-lg font-medium',
  variants: {
    variant: {
      default: 'bg-transparent active:bg-muted',
      outline: 'border border-input bg-background active:bg-muted',
    },
    size: {
      sm: 'h-9 px-2.5',
      md: 'h-10 px-3',
      lg: 'h-11 px-5',
    },
    pressed: {
      true: 'bg-muted text-accent-foreground',
    },
  },
  compoundVariants: [
    {
      variant: 'outline',
      pressed: true,
      class: 'bg-accent text-accent-foreground border-accent',
    },
  ],
  defaultVariants: {
    variant: 'default',
    size: 'md',
  },
})

type ToggleVariants = VariantProps<typeof toggleVariants>

type ToggleProps = Omit<PressableProps, 'children'> & {
  variant?: ToggleVariants['variant']
  size?: ToggleVariants['size']
  pressed?: boolean
  onPressedChange?: (pressed: boolean) => void
  textClassName?: string
  children?: string | React.ReactNode
}

function Toggle({
  className,
  textClassName,
  variant,
  size,
  pressed = false,
  onPressedChange,
  children,
  ...props
}: ToggleProps) {
  return (
    <Pressable
      className={cn(toggleVariants({ variant, size, pressed }), className)}
      onPress={() => onPressedChange?.(!pressed)}
      {...props}
    >
      {typeof children === 'string' ? (
        <Text
          className={cn(
            'text-base font-medium',
            pressed ? 'text-accent-foreground' : 'text-muted-foreground',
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

export { Toggle, toggleVariants }
export type { ToggleProps }
