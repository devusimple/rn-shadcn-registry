import { View, Text, type ViewProps } from 'react-native'
import { cn } from '@/lib/cn'

type AvatarProps = ViewProps & {
  initials: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

const sizeMap = {
  sm: { container: 'h-8 w-8', text: 'text-xs' },
  md: { container: 'h-10 w-10', text: 'text-sm' },
  lg: { container: 'h-12 w-12', text: 'text-base' },
  xl: { container: 'h-16 w-16', text: 'text-xl' },
} as const

function Avatar({
  className,
  initials,
  size = 'md',
  ...props
}: AvatarProps) {
  const { container, text } = sizeMap[size]
  const displayText = initials.slice(0, 2).toUpperCase()

  return (
    <View
      className={cn(
        'items-center justify-center rounded-full bg-primary',
        container,
        className,
      )}
      {...props}
    >
      <Text className={cn('font-semibold text-primary-foreground', text)}>
        {displayText}
      </Text>
    </View>
  )
}

export { Avatar }
export type { AvatarProps }
