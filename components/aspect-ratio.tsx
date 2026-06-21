import { View, type ViewProps } from 'react-native'
import { cn } from '@/lib/cn'

type AspectRatioProps = ViewProps & {
  ratio?: number
}

function AspectRatio({ className, ratio = 1, style, children, ...props }: AspectRatioProps) {
  return (
    <View
      className={cn('overflow-hidden', className)}
      style={[{ aspectRatio: ratio }, style]}
      {...props}
    >
      <View className="absolute inset-0">{children}</View>
    </View>
  )
}

export { AspectRatio }
export type { AspectRatioProps }
