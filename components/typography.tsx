import { Text as RNText, type TextProps as RNTextProps, View, type ViewProps } from 'react-native'
import { cn } from '@/lib/cn'

type HeadingProps = RNTextProps

function H1({ className, ...props }: HeadingProps) {
  return (
    <RNText
      className={cn(
        'text-4xl font-extrabold tracking-tight text-foreground lg:text-5xl',
        className,
      )}
      {...props}
    />
  )
}

function H2({ className, ...props }: HeadingProps) {
  return (
    <RNText
      className={cn(
        'text-3xl font-bold tracking-tight text-foreground',
        className,
      )}
      {...props}
    />
  )
}

function H3({ className, ...props }: HeadingProps) {
  return (
    <RNText
      className={cn(
        'text-2xl font-semibold tracking-tight text-foreground',
        className,
      )}
      {...props}
    />
  )
}

function H4({ className, ...props }: HeadingProps) {
  return (
    <RNText
      className={cn(
        'text-xl font-semibold tracking-tight text-foreground',
        className,
      )}
      {...props}
    />
  )
}

function H5({ className, ...props }: HeadingProps) {
  return (
    <RNText
      className={cn(
        'text-lg font-semibold tracking-tight text-foreground',
        className,
      )}
      {...props}
    />
  )
}

function H6({ className, ...props }: HeadingProps) {
  return (
    <RNText
      className={cn(
        'text-base font-semibold tracking-tight text-foreground',
        className,
      )}
      {...props}
    />
  )
}

type ParagraphProps = RNTextProps

function P({ className, ...props }: ParagraphProps) {
  return (
    <RNText
      className={cn('text-base leading-relaxed text-foreground', className)}
      {...props}
    />
  )
}

type BlockquoteProps = ViewProps

function Blockquote({ className, ...props }: BlockquoteProps) {
  return (
    <View
      className={cn(
        'mt-4 border-l-2 border-primary pl-4 italic text-muted-foreground',
        className,
      )}
      {...props}
    />
  )
}

type InlineCodeProps = RNTextProps

function InlineCode({ className, ...props }: InlineCodeProps) {
  return (
    <RNText
      className={cn(
        'relative rounded bg-muted px-1.5 py-0.5 text-sm font-mono text-foreground',
        className,
      )}
      {...props}
    />
  )
}

type LeadProps = RNTextProps

function Lead({ className, ...props }: LeadProps) {
  return (
    <RNText
      className={cn('text-xl text-muted-foreground', className)}
      {...props}
    />
  )
}

type LargeProps = RNTextProps

function Large({ className, ...props }: LargeProps) {
  return (
    <RNText
      className={cn('text-lg font-semibold text-foreground', className)}
      {...props}
    />
  )
}

type SmallProps = RNTextProps

function Small({ className, ...props }: SmallProps) {
  return (
    <RNText
      className={cn('text-sm font-medium leading-none text-foreground', className)}
      {...props}
    />
  )
}

type MutedProps = RNTextProps

function Muted({ className, ...props }: MutedProps) {
  return (
    <RNText
      className={cn('text-sm text-muted-foreground', className)}
      {...props}
    />
  )
}

type UnorderedListProps = ViewProps

function UnorderedList({ className, ...props }: UnorderedListProps) {
  return <View className={cn('gap-2', className)} {...props} />
}

type ListItemProps = RNTextProps

function ListItem({ className, ...props }: ListItemProps) {
  return (
    <View className="flex-row gap-2">
      <RNText className="text-foreground text-base leading-relaxed">•</RNText>
      <RNText
        className={cn('flex-1 text-base leading-relaxed text-foreground', className)}
        {...props}
      />
    </View>
  )
}

type OrderedListProps = ViewProps

function OrderedList({ className, ...props }: OrderedListProps) {
  return <View className={cn('gap-2', className)} {...props} />
}

export {
  H1,
  H2,
  H3,
  H4,
  H5,
  H6,
  P,
  Blockquote,
  InlineCode,
  Lead,
  Large,
  Small,
  Muted,
  UnorderedList,
  OrderedList,
  ListItem,
}
export type {
  HeadingProps,
  ParagraphProps,
  BlockquoteProps,
  InlineCodeProps,
  LeadProps,
  LargeProps,
  SmallProps,
  MutedProps,
  UnorderedListProps,
  ListItemProps,
}
