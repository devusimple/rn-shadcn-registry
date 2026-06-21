import { View, type ViewProps, Text, type TextProps, ScrollView } from 'react-native'
import { cn } from '@/lib/cn'

type TableProps = ViewProps

function Table({ className, ...props }: TableProps) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <View className={cn('w-full', className)} {...props} />
    </ScrollView>
  )
}

type TableHeaderProps = ViewProps

function TableHeader({ className, ...props }: TableHeaderProps) {
  return (
    <View
      className={cn('border-b border-border bg-muted/50', className)}
      {...props}
    />
  )
}

type TableBodyProps = ViewProps

function TableBody({ className, ...props }: TableBodyProps) {
  return <View className={cn('', className)} {...props} />
}

type TableRowProps = ViewProps

function TableRow({ className, ...props }: TableRowProps) {
  return (
    <View
      className={cn(
        'flex-row border-b border-border/50',
        className,
      )}
      {...props}
    />
  )
}

type TableHeadProps = TextProps

function TableHead({ className, ...props }: TableHeadProps) {
  return (
    <Text
      className={cn(
        'px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground',
        className,
      )}
      {...props}
    />
  )
}

type TableCellProps = TextProps

function TableCell({ className, ...props }: TableCellProps) {
  return (
    <Text
      className={cn('px-4 py-3 text-sm text-foreground', className)}
      {...props}
    />
  )
}

type TableCaptionProps = TextProps

function TableCaption({ className, ...props }: TableCaptionProps) {
  return (
    <Text
      className={cn('mt-2 text-xs text-muted-foreground', className)}
      {...props}
    />
  )
}

export {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  TableCaption,
}
export type {
  TableProps,
  TableHeaderProps,
  TableBodyProps,
  TableRowProps,
  TableHeadProps,
  TableCellProps,
  TableCaptionProps,
}
