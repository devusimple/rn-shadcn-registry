import {
  View,
  type ViewProps,
  PanResponder,
  LayoutChangeEvent,
} from 'react-native'
import { useState, useCallback, useRef } from 'react'
import { cn } from '@/lib/cn'

type ResizableProps = ViewProps & {
  direction?: 'horizontal' | 'vertical'
  defaultRatio?: number
  onRatioChange?: (ratio: number) => void
  minRatio?: number
  maxRatio?: number
  handleClassName?: string
  firstPanelClassName?: string
  secondPanelClassName?: string
}

function Resizable({
  className,
  direction = 'horizontal',
  defaultRatio = 0.5,
  onRatioChange,
  minRatio = 0.2,
  maxRatio = 0.8,
  handleClassName,
  firstPanelClassName,
  secondPanelClassName,
  children,
  ...props
}: ResizableProps) {
  const [ratio, setRatio] = useState(defaultRatio)
  const containerSize = useRef(0)
  const startRatio = useRef(defaultRatio)

  const clamp = useCallback(
    (r: number) => Math.min(Math.max(r, minRatio), maxRatio),
    [minRatio, maxRatio],
  )

  const handleLayout = useCallback((e: LayoutChangeEvent) => {
    containerSize.current =
      direction === 'horizontal' ? e.nativeEvent.layout.width : e.nativeEvent.layout.height
  }, [direction])

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        startRatio.current = ratio
      },
      onPanResponderMove: (_, gestureState) => {
        const delta = direction === 'horizontal' ? gestureState.dx : gestureState.dy
        if (containerSize.current <= 0) return
        const deltaRatio = delta / containerSize.current
        const newRatio = clamp(startRatio.current + deltaRatio)
        setRatio(newRatio)
        onRatioChange?.(newRatio)
      },
    }),
  ).current

  const childrenArray = Array.isArray(children) ? children : [children]
  const firstChild = childrenArray[0]
  const secondChild = childrenArray[1]

  return (
    <View
      className={cn(
        'flex',
        direction === 'horizontal' ? 'flex-row' : 'flex-col',
        className,
      )}
      onLayout={handleLayout}
      {...props}
    >
      <View
        className={cn('overflow-hidden', firstPanelClassName)}
        style={{ flex: ratio }}
      >
        {firstChild}
      </View>

      <View
        className={cn(
          'bg-border active:bg-primary/50',
          direction === 'horizontal' ? 'w-1 cursor-col-resize' : 'h-1 cursor-row-resize',
          handleClassName,
        )}
        {...panResponder.panHandlers}
      />

      <View
        className={cn('overflow-hidden', secondPanelClassName)}
        style={{ flex: 1 - ratio }}
      >
        {secondChild}
      </View>
    </View>
  )
}

type ResizableHandleProps = ViewProps & {
  direction?: 'horizontal' | 'vertical'
}

function ResizableHandle({
  className,
  direction = 'horizontal',
  ...props
}: ResizableHandleProps) {
  return (
    <View
      className={cn(
        'items-center justify-center bg-border',
        direction === 'horizontal' ? 'w-4 mx-1' : 'h-4 my-1',
        className,
      )}
      {...props}
    >
      <View
        className={cn(
          'rounded-full bg-muted-foreground/30',
          direction === 'horizontal' ? 'h-8 w-1' : 'h-1 w-8',
        )}
      />
    </View>
  )
}

export { Resizable, ResizableHandle }
export type { ResizableProps, ResizableHandleProps }
