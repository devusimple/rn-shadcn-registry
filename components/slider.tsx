import { View, type ViewProps, PanResponder, LayoutChangeEvent } from 'react-native'
import { useState, useCallback, useRef } from 'react'
import { cn } from '@/lib/cn'

type SliderProps = ViewProps & {
  value?: number
  onValueChange?: (value: number) => void
  defaultValue?: number
  min?: number
  max?: number
  step?: number
  disabled?: boolean
  trackClassName?: string
  rangeClassName?: string
  thumbClassName?: string
}

function Slider({
  className,
  value: controlledValue,
  onValueChange,
  defaultValue = 0,
  min = 0,
  max = 100,
  step = 1,
  disabled,
  trackClassName,
  rangeClassName,
  thumbClassName,
  ...props
}: SliderProps) {
  const [internalValue, setInternalValue] = useState(defaultValue)
  const isControlled = controlledValue !== undefined
  const value = isControlled ? controlledValue : internalValue
  const trackWidth = useRef(0)
  const thumbSize = 20

  const clamp = useCallback(
    (val: number) => Math.min(Math.max(val, min), max),
    [min, max],
  )

  const snap = useCallback(
    (val: number) => {
      if (step <= 0) return clamp(val)
      return clamp(Math.round(val / step) * step)
    },
    [clamp, step],
  )

  const fraction = max > min ? (value - min) / (max - min) : 0

  const updateValue = useCallback(
    (pageX: number) => {
      if (trackWidth.current <= 0) return
      const ratio = Math.max(0, Math.min(1, pageX / trackWidth.current))
      const raw = min + ratio * (max - min)
      const snapped = snap(raw)
      if (!isControlled) setInternalValue(snapped)
      onValueChange?.(snapped)
    },
    [min, max, snap, isControlled, onValueChange],
  )

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => !disabled,
      onMoveShouldSetPanResponder: () => !disabled,
      onPanResponderGrant: (e) => {
        updateValue(e.nativeEvent.locationX)
      },
      onPanResponderMove: (e) => {
        updateValue(e.nativeEvent.locationX)
      },
    }),
  ).current

  const onTrackLayout = useCallback((e: LayoutChangeEvent) => {
    trackWidth.current = e.nativeEvent.layout.width
  }, [])

  return (
    <View
      className={cn('relative h-7 justify-center', className)}
      onLayout={onTrackLayout}
      {...panResponder.panHandlers}
      {...props}
    >
      <View
        className={cn(
          'h-2 w-full overflow-hidden rounded-full bg-muted',
          trackClassName,
        )}
      >
        <View
          className={cn('h-full rounded-full bg-primary', rangeClassName)}
          style={{ width: `${fraction * 100}%` }}
        />
      </View>

      <View
        className={cn(
          'absolute h-5 w-5 rounded-full border-2 border-primary bg-background shadow-sm',
          thumbClassName,
        )}
        style={{
          left: fraction * trackWidth.current - thumbSize / 2 + 2,
          top: 7,
        }}
        pointerEvents="none"
      />
    </View>
  )
}

export { Slider }
export type { SliderProps }
