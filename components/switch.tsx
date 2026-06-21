import { Pressable, type PressableProps, View } from 'react-native'
import { useState, useCallback, useEffect, useRef } from 'react'
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import { cn } from '@/lib/cn'

type SwitchProps = Omit<PressableProps, 'children'> & {
  checked?: boolean
  onCheckedChange?: (checked: boolean) => void
  defaultChecked?: boolean
  trackClassName?: string
  thumbClassName?: string
  activeTrackClassName?: string
}

function Switch({
  className,
  checked: controlledChecked,
  onCheckedChange,
  defaultChecked = false,
  disabled,
  trackClassName,
  thumbClassName,
  activeTrackClassName,
  ...props
}: SwitchProps) {
  const [internalChecked, setInternalChecked] = useState(defaultChecked)
  const isControlled = controlledChecked !== undefined
  const checked = isControlled ? controlledChecked : internalChecked
  const offset = useSharedValue(checked ? 1 : 0)

  useEffect(() => {
    offset.value = withTiming(checked ? 1 : 0, { duration: 200 })
  }, [checked, offset])

  const trackStyle = useAnimatedStyle(() => ({
    backgroundColor: withTiming(
      offset.value === 1 ? 'hsl(var(--primary))' : 'hsl(var(--input))',
      { duration: 200 },
    ),
  }))

  const thumbStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: offset.value * 12 }],
  }))

  if (!Animated) return null

  return (
    <Pressable
      className={cn(
        'h-6 w-11 rounded-full justify-center px-0.5',
        disabled && 'opacity-50',
        className,
      )}
      disabled={disabled}
      onPress={() => {
        const next = !checked
        if (!isControlled) setInternalChecked(next)
        onCheckedChange?.(next)
      }}
      {...props}
    >
      <Animated.View
        className={cn(
          'h-6 w-11 rounded-full justify-center px-0.5',
          trackClassName,
          checked && activeTrackClassName,
        )}
        style={trackStyle}
      >
        <Animated.View
          className={cn(
            'h-5 w-5 rounded-full bg-background shadow-sm',
            thumbClassName,
          )}
          style={thumbStyle}
        />
      </Animated.View>
    </Pressable>
  )
}

export { Switch }
export type { SwitchProps }
