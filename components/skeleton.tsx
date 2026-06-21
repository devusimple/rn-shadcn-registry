import { View, type ViewProps, Animated, type ViewStyle } from 'react-native'
import { useEffect, useRef } from 'react'
import { cn } from '@/lib/cn'

type SkeletonProps = ViewProps

function Skeleton({ className, style, ...props }: SkeletonProps) {
  const opacity = useRef(new Animated.Value(0.3)).current

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.7,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.3,
          duration: 800,
          useNativeDriver: true,
        }),
      ]),
    )
    animation.start()
    return () => animation.stop()
  }, [opacity])

  return (
    <Animated.View
      className={cn('rounded-md bg-muted', className)}
      style={[{ opacity: opacity as unknown as number }, style as ViewStyle]}
      {...props}
    />
  )
}

export { Skeleton }
export type { SkeletonProps }
