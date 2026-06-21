import { ScrollView, type ScrollViewProps } from 'react-native'
import { cn } from '@/lib/cn'

type ScrollAreaProps = ScrollViewProps

function ScrollArea({ className, contentContainerClassName, ...props }: ScrollAreaProps) {
  return (
    <ScrollView
      className={cn('', className)}
      contentContainerClassName={cn('', contentContainerClassName)}
      showsVerticalScrollIndicator={false}
      showsHorizontalScrollIndicator={false}
      {...props}
    />
  )
}

export { ScrollArea }
export type { ScrollAreaProps }
