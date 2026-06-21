import {
  View,
  type ViewProps,
  Text,
  type TextProps,
  Pressable,
  type PressableProps,
  FlatList,
  type FlatListProps,
} from 'react-native'
import { useState, useCallback, useMemo } from 'react'
import { cn } from '@/lib/cn'

type Column<T> = {
  key: string
  header: string
  accessor?: (item: T) => string
  cell?: (item: T) => React.ReactNode
  sortable?: boolean
  width?: number
  headerClassName?: string
  cellClassName?: string
}

type SortDirection = 'asc' | 'desc' | undefined

type SortState = {
  key: string
  direction: 'asc' | 'desc'
} | undefined

type DataTableProps<T> = ViewProps & {
  columns: Column<T>[]
  data: T[]
  keyExtractor: (item: T, index: number) => string
  onRowPress?: (item: T) => void
  sortable?: boolean
  headerClassName?: string
  rowClassName?: string
  headerTextClassName?: string
  cellTextClassName?: string
  FlatListProps?: Partial<FlatListProps<T>>
}

function DataTable<T>({
  className,
  columns,
  data,
  keyExtractor,
  onRowPress,
  sortable = false,
  headerClassName,
  rowClassName,
  headerTextClassName,
  cellTextClassName,
  FlatListProps,
  ...props
}: DataTableProps<T>) {
  const [sort, setSort] = useState<SortState>(undefined)

  const handleSort = useCallback(
    (column: Column<T>) => {
      if (!sortable || !column.sortable) return
      setSort((prev) => {
        if (prev?.key === column.key) {
          if (prev.direction === 'asc') return { key: column.key, direction: 'desc' }
          return undefined
        }
        return { key: column.key, direction: 'asc' }
      })
    },
    [sortable],
  )

  const sortedData = useMemo(() => {
    if (!sort) return data
    return [...data].sort((a, b) => {
      const col = columns.find((c) => c.key === sort.key)
      const aVal = col?.accessor?.(a) ?? String(a[sort.key as keyof T] ?? '')
      const bVal = col?.accessor?.(b) ?? String(b[sort.key as keyof T] ?? '')
      const cmp = aVal.localeCompare(bVal)
      return sort.direction === 'asc' ? cmp : -cmp
    })
  }, [data, sort, columns])

  const renderHeader = () => (
    <View className={cn('flex-row border-b border-border bg-muted/50', headerClassName)}>
      {columns.map((col) => {
        const isSorted = sort?.key === col.key
        return (
          <Pressable
            key={col.key}
            className={cn(
              'flex-row items-center px-3 py-3',
              col.sortable && sortable && 'active:bg-muted',
              col.width ? { width: col.width } : { flex: 1 },
              col.headerClassName,
            )}
            onPress={() => handleSort(col)}
          >
            <Text
              className={cn(
                'text-xs font-semibold uppercase text-muted-foreground tracking-wider',
                headerTextClassName,
              )}
            >
              {col.header}
            </Text>
            {isSorted && (
              <Text className="text-xs text-muted-foreground ml-1">
                {sort?.direction === 'asc' ? '↑' : '↓'}
              </Text>
            )}
          </Pressable>
        )
      })}
    </View>
  )

  const renderRow = ({ item, index }: { item: T; index: number }) => (
    <Pressable
      className={cn(
        'flex-row border-b border-border/50',
        index % 2 === 1 && 'bg-muted/30',
        rowClassName,
      )}
      onPress={() => onRowPress?.(item)}
    >
      {columns.map((col) => (
        <View
          key={col.key}
          className={cn(
            'px-3 py-3 justify-center',
            col.width ? { width: col.width } : { flex: 1 },
            col.cellClassName,
          )}
        >
          {col.cell ? (
            col.cell(item)
          ) : (
            <Text
              className={cn('text-sm text-foreground', cellTextClassName)}
              numberOfLines={1}
            >
              {col.accessor ? col.accessor(item) : String(item[col.key as keyof T] ?? '')}
            </Text>
          )}
        </View>
      ))}
    </Pressable>
  )

  return (
    <View className={cn('rounded-xl border border-border overflow-hidden', className)} {...props}>
      {renderHeader()}
      <FlatList
        data={sortedData}
        keyExtractor={keyExtractor}
        renderItem={renderRow}
        {...FlatListProps}
      />
    </View>
  )
}

export { DataTable }
export type { DataTableProps, Column, SortState, SortDirection }
