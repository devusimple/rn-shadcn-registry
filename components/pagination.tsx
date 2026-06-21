import { View, type ViewProps, Text, Pressable, type PressableProps } from 'react-native'
import { useMemo } from 'react'
import { cn } from '@/lib/cn'

function getPageRange(current: number, total: number, siblingCount = 1): (number | 'ellipsis')[] {
  const totalPageNumbers = siblingCount * 2 + 5

  if (totalPageNumbers >= total) {
    return Array.from({ length: total }, (_, i) => i + 1)
  }

  const leftSiblingIndex = Math.max(current - siblingCount, 1)
  const rightSiblingIndex = Math.min(current + siblingCount, total)

  const showLeftEllipsis = leftSiblingIndex > 2
  const showRightEllipsis = rightSiblingIndex < total - 1

  if (!showLeftEllipsis && showRightEllipsis) {
    const leftItemCount = 3 + 2 * siblingCount
    const leftRange = Array.from({ length: leftItemCount }, (_, i) => i + 1)
    return [...leftRange, 'ellipsis', total]
  }

  if (showLeftEllipsis && !showRightEllipsis) {
    const rightItemCount = 3 + 2 * siblingCount
    const rightRange = Array.from({ length: rightItemCount }, (_, i) => total - rightItemCount + i + 1)
    return [1, 'ellipsis', ...rightRange]
  }

  const middleRange = Array.from(
    { length: rightSiblingIndex - leftSiblingIndex + 1 },
    (_, i) => leftSiblingIndex + i,
  )
  return [1, 'ellipsis', ...middleRange, 'ellipsis', total]
}

type PaginationProps = ViewProps & {
  current: number
  total: number
  onPageChange: (page: number) => void
  siblingCount?: number
  showPrevNext?: boolean
  buttonClassName?: string
  activeButtonClassName?: string
  disabledButtonClassName?: string
}

function Pagination({
  className,
  current,
  total,
  onPageChange,
  siblingCount = 1,
  showPrevNext = true,
  buttonClassName,
  activeButtonClassName,
  disabledButtonClassName,
  ...props
}: PaginationProps) {
  const pages = useMemo(
    () => getPageRange(current, total, siblingCount),
    [current, total, siblingCount],
  )

  return (
    <View
      className={cn('flex-row items-center gap-1', className)}
      {...props}
    >
      {showPrevNext && (
        <PageButton
          disabled={current <= 1}
          className={buttonClassName}
          disabledClassName={disabledButtonClassName}
          onPress={() => onPageChange(current - 1)}
        >
          ‹
        </PageButton>
      )}

      {pages.map((page, i) =>
        page === 'ellipsis' ? (
          <View key={`ellipsis-${i}`} className="h-8 w-8 items-center justify-center">
            <Text className="text-muted-foreground text-sm">...</Text>
          </View>
        ) : (
          <PageButton
            key={page}
            active={page === current}
            className={buttonClassName}
            activeClassName={activeButtonClassName}
            onPress={() => onPageChange(page)}
          >
            {page}
          </PageButton>
        ),
      )}

      {showPrevNext && (
        <PageButton
          disabled={current >= total}
          className={buttonClassName}
          disabledClassName={disabledButtonClassName}
          onPress={() => onPageChange(current + 1)}
        >
          ›
        </PageButton>
      )}
    </View>
  )
}

type PageButtonProps = Omit<PressableProps, 'children'> & {
  active?: boolean
  children?: string | number | React.ReactNode
  activeClassName?: string
  disabledClassName?: string
}

function PageButton({
  className,
  active,
  activeClassName,
  disabledClassName,
  children,
  ...props
}: PageButtonProps) {
  return (
    <Pressable
      className={cn(
        'h-8 min-w-8 items-center justify-center rounded-md px-2 active:bg-muted',
        active && 'bg-primary active:bg-primary',
        props.disabled && 'opacity-50',
        className,
        active && activeClassName,
        props.disabled && disabledClassName,
      )}
      {...props}
    >
      {typeof children === 'string' || typeof children === 'number' ? (
        <Text
          className={cn(
            'text-sm',
            active ? 'text-primary-foreground font-semibold' : 'text-foreground',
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

export { Pagination }
export type { PaginationProps }
