import { Text as RNText, type TextProps as RNTextProps } from 'react-native'
import { tv, type VariantProps } from 'tailwind-variants'
import { cn } from '@/lib/cn'

const textVariants = tv({
  base: 'text-foreground',
  variants: {
    variant: {
      h1: 'text-4xl font-bold tracking-tight',
      h2: 'text-3xl font-bold tracking-tight',
      h3: 'text-2xl font-semibold tracking-tight',
      h4: 'text-xl font-semibold tracking-tight',
      p: 'text-base leading-relaxed',
      lead: 'text-lg text-muted-foreground',
      subtitle: 'text-sm text-muted-foreground',
      caption: 'text-xs text-muted-foreground',
      code: 'text-sm font-mono bg-muted px-1.5 py-0.5 rounded',
    },
    muted: {
      true: 'text-muted-foreground',
    },
  },
  defaultVariants: {
    variant: 'p',
  },
})

type TextVariants = VariantProps<typeof textVariants>

type TextProps = RNTextProps & {
  variant?: TextVariants['variant']
  muted?: TextVariants['muted']
}

function Text({ className, variant, muted, ...props }: TextProps) {
  return (
    <RNText
      className={cn(textVariants({ variant, muted }), className)}
      {...props}
    />
  )
}

export { Text, textVariants }
export type { TextProps }
