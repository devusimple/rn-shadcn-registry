import { View, type ViewProps } from 'react-native'
import { useEffect, useRef } from 'react'
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import { cn } from '@/lib/cn'

type ProgressProps = ViewProps & {
  value?: number
  max?: number
  indicatorClassName?: string
}

function Progress({
  className,
  value = 0,
  max = 100,
  indicatorClassName,
  ...props
}: ProgressProps) {
  const clampedValue = Math.min(Math.max(value, 0), max)
  const progress = max > 0 ? clampedValue / max : 0
  const widthSV = useSharedValue(progress)

  useEffect(() => {
    widthSV.value = withTiming(progress, { duration: 300 })
  }, [progress, widthSV])

  const animatedStyle = useAnimatedStyle(() => ({
    width: `${widthSV.value * 100}%`,
  }))

  if (!Animated) {
    return null
  }

  return (
    <View
      className={cn('h-2 w-full overflow-hidden rounded-full bg-muted', className)}
      {...props}
    >
      <Animated.View
        className={cn('h-full rounded-full bg-primary', indicatorClassName)}
        style={animatedStyle}
      />
    </View>
  )
}

export { Progress }
export type { ProgressProps }
