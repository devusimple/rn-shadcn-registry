import {
  View,
  type ViewProps,
  Text,
  ScrollView,
  type ScrollViewProps,
  Pressable,
  type LayoutChangeEvent,
  NativeSyntheticEvent,
  NativeScrollEvent,
  Dimensions,
} from 'react-native'
import { useState, useCallback, useRef, useMemo } from 'react'
import { cn } from '@/lib/cn'

type CarouselProps = ViewProps & {
  data: any[]
  renderItem: (item: any, index: number) => React.ReactNode
  onIndexChange?: (index: number) => void
  showIndicators?: boolean
  showControls?: boolean
  autoPlay?: boolean
  autoPlayInterval?: number
  indicatorClassName?: string
  activeIndicatorClassName?: string
  controlClassName?: string
  itemWidth?: number
  loop?: boolean
}

function Carousel({
  className,
  data,
  renderItem,
  onIndexChange,
  showIndicators = true,
  showControls = true,
  autoPlay = false,
  autoPlayInterval = 3000,
  indicatorClassName,
  activeIndicatorClassName,
  controlClassName,
  itemWidth,
  loop = false,
  ...props
}: CarouselProps) {
  const scrollRef = useRef<ScrollView>(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [containerWidth, setContainerWidth] = useState(0)
  const autoPlayTimer = useRef<ReturnType<typeof setInterval> | null>(null)
  const itemWidthFinal = itemWidth ?? containerWidth

  const extendedData = useMemo(() => {
    if (!loop) return data
    return [data[data.length - 1], ...data, data[0]]
  }, [data, loop])

  const startIndex = loop && data.length > 1 ? 1 : 0

  const onLayout = useCallback((e: LayoutChangeEvent) => {
    setContainerWidth(e.nativeEvent.layout.width)
  }, [])

  const onMomentumScrollEnd = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      const offsetX = e.nativeEvent.contentOffset.x
      const index = Math.round(offsetX / itemWidthFinal)

      if (loop && data.length > 1) {
        if (index === 0) {
          scrollRef.current?.scrollTo({
            x: data.length * itemWidthFinal,
            animated: false,
          })
          setCurrentIndex(data.length - 1)
          onIndexChange?.(data.length - 1)
          return
        }
        if (index === data.length + 1) {
          scrollRef.current?.scrollTo({
            x: itemWidthFinal,
            animated: false,
          })
          setCurrentIndex(0)
          onIndexChange?.(0)
          return
        }
        setCurrentIndex(index - 1)
        onIndexChange?.(index - 1)
      } else {
        setCurrentIndex(index)
        onIndexChange?.(index)
      }
    },
    [itemWidthFinal, loop, data.length, onIndexChange],
  )

  const scrollTo = useCallback(
    (index: number, animated = true) => {
      const targetIndex = loop && data.length > 1 ? index + 1 : index
      scrollRef.current?.scrollTo({
        x: targetIndex * itemWidthFinal,
        animated,
      })
    },
    [itemWidthFinal, loop, data.length],
  )

  const goToPrev = useCallback(() => {
    const next = (currentIndex - 1 + data.length) % data.length
    scrollTo(next)
  }, [currentIndex, data.length, scrollTo])

  const goToNext = useCallback(() => {
    const next = (currentIndex + 1) % data.length
    scrollTo(next)
  }, [currentIndex, data.length, scrollTo])

  const startAutoPlay = useCallback(() => {
    if (autoPlayTimer.current) clearInterval(autoPlayTimer.current)
    autoPlayTimer.current = setInterval(() => {
      goToNext()
    }, autoPlayInterval)
  }, [goToNext, autoPlayInterval])

  const stopAutoPlay = useCallback(() => {
    if (autoPlayTimer.current) {
      clearInterval(autoPlayTimer.current)
      autoPlayTimer.current = null
    }
  }, [])

  return (
    <View
      className={cn('relative', className)}
      onLayout={onLayout}
      {...props}
    >
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled={!itemWidth}
        snapToInterval={itemWidth}
        decelerationRate="fast"
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={onMomentumScrollEnd}
        onScrollBeginDrag={stopAutoPlay}
        onScrollEndDrag={startAutoPlay}
        contentContainerStyle={loop && data.length > 1 ? { paddingHorizontal: 0 } : undefined}
      >
        {extendedData.map((item, index) => (
          <View key={index} style={{ width: itemWidthFinal }}>
            {renderItem(item, loop && data.length > 1 ? index - 1 : index)}
          </View>
        ))}
      </ScrollView>

      {showControls && data.length > 1 && (
        <>
          <Pressable
            className={cn(
              'absolute left-2 top-1/2 -translate-y-1/2 h-8 w-8 items-center justify-center rounded-full bg-background/80 active:bg-background',
              controlClassName,
            )}
            onPress={goToPrev}
          >
            <Text className="text-foreground text-lg">‹</Text>
          </Pressable>
          <Pressable
            className={cn(
              'absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 items-center justify-center rounded-full bg-background/80 active:bg-background',
              controlClassName,
            )}
            onPress={goToNext}
          >
            <Text className="text-foreground text-lg">›</Text>
          </Pressable>
        </>
      )}

      {showIndicators && data.length > 1 && (
        <View className="flex-row items-center justify-center gap-1.5 py-2">
          {data.map((_, index) => (
            <Pressable
              key={index}
              className={cn(
                'h-2 w-2 rounded-full bg-muted-foreground/30',
                index === currentIndex && 'bg-muted-foreground w-4',
                index === currentIndex ? activeIndicatorClassName : indicatorClassName,
              )}
              onPress={() => scrollTo(index)}
            />
          ))}
        </View>
      )}
    </View>
  )
}

export { Carousel }
export type { CarouselProps }
