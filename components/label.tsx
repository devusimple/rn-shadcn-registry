import { Text as RNText, type TextProps as RNTextProps } from 'react-native'
import { cn } from '@/lib/cn'

type LabelProps = RNTextProps & {
  nativeID?: string
}

function Label({ className, nativeID, ...props }: LabelProps) {
  return (
    <RNText
      className={cn(
        'text-sm font-medium leading-none text-foreground',
        className,
      )}
      nativeID={nativeID}
      {...props}
    />
  )
}

export { Label }
export type { LabelProps }
