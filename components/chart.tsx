import { View, type ViewProps, Text, type TextProps } from 'react-native'
import Svg, {
  Rect,
  Circle,
  Line,
  Path,
  G,
  Text as SvgText,
  type CommonPathProps,
} from 'react-native-svg'
import { cn } from '@/lib/cn'

function linearScale(
  domain: [number, number],
  range: [number, number],
): (value: number) => number {
  const [d0, d1] = domain
  const [r0, r1] = range
  const scale = (r1 - r0) / (d1 - d0 || 1)
  return (value: number) => r0 + (value - d0) * scale
}

function computeNiceDomain(values: number[]): [number, number] {
  if (values.length === 0) return [0, 1]
  let min = Math.min(...values)
  let max = Math.max(...values)
  if (min === max) {
    min = 0
    max = Math.max(max, 1)
  }
  const padding = (max - min) * 0.1
  return [Math.min(0, min - padding), max + padding]
}

function polarToCartesian(
  cx: number,
  cy: number,
  r: number,
  angleDeg: number,
): { x: number; y: number } {
  const rad = ((angleDeg - 90) * Math.PI) / 180
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) }
}

function describeArc(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number,
): string {
  const start = polarToCartesian(cx, cy, r, endAngle)
  const end = polarToCartesian(cx, cy, r, startAngle)
  const largeArcFlag = endAngle - startAngle > 180 ? 1 : 0
  return [
    'M', start.x, start.y,
    'A', r, r, 0, largeArcFlag, 0, end.x, end.y,
  ].join(' ')
}

type ChartConfig = {
  width?: number
  height?: number
  padding?: number
  color?: string
  showGrid?: boolean
  showLabels?: boolean
  animated?: boolean
}

type DataPoint = {
  label: string
  value: number
  color?: string
}

type ChartProps = ViewProps & {
  config?: ChartConfig
}

function Chart({ className, config, ...props }: ChartProps) {
  return <View className={cn('', className)} {...props} />
}

type ChartTitleProps = TextProps

function ChartTitle({ className, ...props }: ChartTitleProps) {
  return (
    <Text
      className={cn('text-base font-semibold text-foreground mb-2', className)}
      {...props}
    />
  )
}

type ChartLegendProps = ViewProps & {
  data: { label: string; color: string }[]
}

function ChartLegend({ className, data, ...props }: ChartLegendProps) {
  return (
    <View className={cn('flex-row flex-wrap gap-3 mt-2', className)} {...props}>
      {data.map((item, i) => (
        <View key={i} className="flex-row items-center gap-1.5">
          <View
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: item.color }}
          />
          <Text className="text-xs text-muted-foreground">{item.label}</Text>
        </View>
      ))}
    </View>
  )
}

type BarChartProps = ViewProps & {
  data: DataPoint[]
  width?: number
  height?: number
  showGrid?: boolean
  showValues?: boolean
  barClassName?: string
  chartConfig?: ChartConfig
}

function BarChart({
  className,
  data,
  width = 300,
  height = 200,
  showGrid = true,
  showValues = false,
  ...props
}: BarChartProps) {
  const padding = { top: 20, right: 20, bottom: 40, left: 40 }
  const chartW = width - padding.left - padding.right
  const chartH = height - padding.top - padding.bottom

  if (data.length === 0) {
    return <View className={cn('items-center justify-center', className)} style={{ width, height }}><Text className="text-muted-foreground text-sm">No data</Text></View>
  }

  const values = data.map((d) => d.value)
  const domain = computeNiceDomain(values)
  const yScale = linearScale([domain[0], domain[1]], [chartH, 0])
  const xScale = linearScale([0, data.length - 1], [0, chartW])
  const barWidth = Math.max(4, chartW / data.length * 0.6)
  const barGap = chartW / data.length * 0.4 / 2

  const gridLines = 5
  const gridValues = Array.from({ length: gridLines + 1 }, (_, i) =>
    domain[0] + ((domain[1] - domain[0]) * i) / gridLines,
  )

  return (
    <View className={cn('', className)} {...props}>
      <Svg width={width} height={height}>
        <G x={padding.left} y={padding.top}>
          {showGrid &&
            gridValues.map((v, i) => (
              <Line
                key={`grid-${i}`}
                x1={0}
                y1={yScale(v)}
                x2={chartW}
                y2={yScale(v)}
                stroke="hsl(var(--border))"
                strokeWidth={1}
              />
            ))}

          {data.map((d, i) => {
            const x = xScale(i) - barWidth / 2 + barGap
            const barH = chartH - yScale(Math.max(d.value, 0))
            const y = yScale(Math.max(d.value, 0))
            return (
              <G key={i}>
                <Rect
                  x={x}
                  y={y}
                  width={barWidth}
                  height={Math.abs(barH)}
                  rx={2}
                  fill={d.color || 'hsl(var(--primary))'}
                />
                <SvgText
                  x={xScale(i) + barGap}
                  y={chartH + 16}
                  fill="hsl(var(--muted-foreground))"
                  fontSize={10}
                  textAnchor="middle"
                >
                  {d.label}
                </SvgText>
                {showValues && (
                  <SvgText
                    x={xScale(i) + barGap}
                    y={y - 6}
                    fill="hsl(var(--foreground))"
                    fontSize={10}
                    textAnchor="middle"
                  >
                    {d.value}
                  </SvgText>
                )}
              </G>
            )
          })}
        </G>
      </Svg>
    </View>
  )
}

type LineChartProps = ViewProps & {
  data: DataPoint[]
  width?: number
  height?: number
  showGrid?: boolean
  showDots?: boolean
  showValues?: boolean
  lineWidth?: number
  dotRadius?: number
  chartConfig?: ChartConfig
}

function LineChart({
  className,
  data,
  width = 300,
  height = 200,
  showGrid = true,
  showDots = true,
  showValues = false,
  lineWidth = 2,
  dotRadius = 3,
  ...props
}: LineChartProps) {
  const padding = { top: 20, right: 20, bottom: 40, left: 40 }
  const chartW = width - padding.left - padding.right
  const chartH = height - padding.top - padding.bottom

  if (data.length === 0) {
    return <View className={cn('items-center justify-center', className)} style={{ width, height }}><Text className="text-muted-foreground text-sm">No data</Text></View>
  }

  const values = data.map((d) => d.value)
  const domain = computeNiceDomain(values)
  const yScale = linearScale([domain[0], domain[1]], [chartH, 0])
  const xScale = linearScale([0, data.length - 1], [0, chartW])

  const linePath = data
    .map((d, i) => {
      const x = xScale(i)
      const y = yScale(d.value)
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`
    })
    .join(' ')

  const gridLines = 5
  const gridValues = Array.from({ length: gridLines + 1 }, (_, i) =>
    domain[0] + ((domain[1] - domain[0]) * i) / gridLines,
  )

  return (
    <View className={cn('', className)} {...props}>
      <Svg width={width} height={height}>
        <G x={padding.left} y={padding.top}>
          {showGrid &&
            gridValues.map((v, i) => (
              <Line
                key={`grid-${i}`}
                x1={0}
                y1={yScale(v)}
                x2={chartW}
                y2={yScale(v)}
                stroke="hsl(var(--border))"
                strokeWidth={1}
              />
            ))}

          <Path
            d={linePath}
            fill="none"
            stroke="hsl(var(--primary))"
            strokeWidth={lineWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {showDots &&
            data.map((d, i) => (
              <Circle
                key={i}
                cx={xScale(i)}
                cy={yScale(d.value)}
                r={dotRadius}
                fill={d.color || 'hsl(var(--primary))'}
                stroke="hsl(var(--background))"
                strokeWidth={2}
              />
            ))}

          {data.map((d, i) => (
            <SvgText
              key={`label-${i}`}
              x={xScale(i)}
              y={chartH + 16}
              fill="hsl(var(--muted-foreground))"
              fontSize={10}
              textAnchor="middle"
            >
              {d.label}
            </SvgText>
          ))}

          {showValues &&
            data.map((d, i) => (
              <SvgText
                key={`value-${i}`}
                x={xScale(i)}
                y={yScale(d.value) - 8}
                fill="hsl(var(--foreground))"
                fontSize={10}
                textAnchor="middle"
              >
                {d.value}
              </SvgText>
            ))}
        </G>
      </Svg>
    </View>
  )
}

type PieChartProps = ViewProps & {
  data: DataPoint[]
  size?: number
  innerRadius?: number
  showValues?: boolean
  donut?: boolean
  chartConfig?: ChartConfig
}

function PieChart({
  className,
  data,
  size = 200,
  innerRadius = 0,
  showValues = false,
  donut = false,
  ...props
}: PieChartProps) {
  const cx = size / 2
  const cy = size / 2
  const r = size / 2 - 10
  const ir = donut ? Math.max(r * 0.4, innerRadius) : innerRadius

  if (data.length === 0) {
    return <View className={cn('items-center justify-center', className)} style={{ width: size, height: size }}><Text className="text-muted-foreground text-sm">No data</Text></View>
  }

  const total = data.reduce((sum, d) => sum + Math.max(d.value, 0), 0)
  if (total === 0) {
    return <View className={cn('items-center justify-center', className)} style={{ width: size, height: size }}><Text className="text-muted-foreground text-sm">No data</Text></View>
  }

  let currentAngle = 0
  const segments = data.map((d) => {
    const angle = (Math.max(d.value, 0) / total) * 360
    const startAngle = currentAngle
    const endAngle = currentAngle + angle
    currentAngle = endAngle
    return { ...d, startAngle, endAngle, angle }
  })

  const defaultColors = [
    'hsl(var(--primary))',
    'hsl(var(--chart-1))',
    'hsl(var(--chart-2))',
    'hsl(var(--chart-3))',
    'hsl(var(--chart-4))',
    'hsl(var(--chart-5))',
  ]

  return (
    <View className={cn('items-center', className)} {...props}>
      <Svg width={size} height={size}>
        <G>
          {segments.map((seg, i) => {
            if (seg.angle >= 360) {
              return (
                <Circle
                  key={i}
                  cx={cx}
                  cy={cy}
                  r={r}
                  fill={seg.color || defaultColors[i % defaultColors.length]}
                />
              )
            }
            const outerArc = describeArc(cx, cy, r, seg.startAngle, seg.endAngle)
            if (ir <= 0) {
              const end = polarToCartesian(cx, cy, r, seg.startAngle)
              return (
                <Path
                  key={i}
                  d={`${outerArc} L ${cx} ${cy} Z`}
                  fill={seg.color || defaultColors[i % defaultColors.length]}
                />
              )
            }
            const innerArc = describeArc(cx, cy, ir, seg.endAngle, seg.startAngle)
            return (
              <Path
                key={i}
                d={`${outerArc} ${innerArc} Z`}
                fill={seg.color || defaultColors[i % defaultColors.length]}
              />
            )
          })}

          {showValues &&
            segments.map((seg, i) => {
              const midAngle = seg.startAngle + seg.angle / 2
              const labelR = ir > 0 ? (r + ir) / 2 : r * 0.65
              const pos = polarToCartesian(cx, cy, labelR, midAngle)
              return (
                <SvgText
                  key={`val-${i}`}
                  x={pos.x}
                  y={pos.y}
                  fill="hsl(var(--primary-foreground))"
                  fontSize={11}
                  fontWeight="bold"
                  textAnchor="middle"
                  alignmentBaseline="middle"
                >
                  {Math.round((seg.value / total) * 100)}%
                </SvgText>
              )
            })}
        </G>
      </Svg>
    </View>
  )
}

type AreaChartProps = ViewProps & {
  data: DataPoint[]
  width?: number
  height?: number
  showGrid?: boolean
  showDots?: boolean
  showValues?: boolean
  lineWidth?: number
  dotRadius?: number
  fillOpacity?: number
  chartConfig?: ChartConfig
}

function AreaChart({
  className,
  data,
  width = 300,
  height = 200,
  showGrid = true,
  showDots = true,
  showValues = false,
  lineWidth = 2,
  dotRadius = 3,
  fillOpacity = 0.2,
  ...props
}: AreaChartProps) {
  const padding = { top: 20, right: 20, bottom: 40, left: 40 }
  const chartW = width - padding.left - padding.right
  const chartH = height - padding.top - padding.bottom

  if (data.length === 0) {
    return <View className={cn('items-center justify-center', className)} style={{ width, height }}><Text className="text-muted-foreground text-sm">No data</Text></View>
  }

  const values = data.map((d) => d.value)
  const domain = computeNiceDomain(values)
  const yScale = linearScale([domain[0], domain[1]], [chartH, 0])
  const xScale = linearScale([0, data.length - 1], [0, chartW])

  const linePath = data
    .map((d, i) => {
      const x = xScale(i)
      const y = yScale(d.value)
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`
    })
    .join(' ')

  const areaPath = `${linePath} L ${xScale(data.length - 1)} ${chartH} L ${xScale(0)} ${chartH} Z`

  const gridLines = 5
  const gridValues = Array.from({ length: gridLines + 1 }, (_, i) =>
    domain[0] + ((domain[1] - domain[0]) * i) / gridLines,
  )

  return (
    <View className={cn('', className)} {...props}>
      <Svg width={width} height={height}>
        <G x={padding.left} y={padding.top}>
          {showGrid &&
            gridValues.map((v, i) => (
              <Line
                key={`grid-${i}`}
                x1={0}
                y1={yScale(v)}
                x2={chartW}
                y2={yScale(v)}
                stroke="hsl(var(--border))"
                strokeWidth={1}
              />
            ))}

          <Path
            d={areaPath}
            fill="hsl(var(--primary))"
            fillOpacity={fillOpacity}
          />

          <Path
            d={linePath}
            fill="none"
            stroke="hsl(var(--primary))"
            strokeWidth={lineWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {showDots &&
            data.map((d, i) => (
              <Circle
                key={i}
                cx={xScale(i)}
                cy={yScale(d.value)}
                r={dotRadius}
                fill="hsl(var(--primary))"
                stroke="hsl(var(--background))"
                strokeWidth={2}
              />
            ))}

          {data.map((d, i) => (
            <SvgText
              key={`label-${i}`}
              x={xScale(i)}
              y={chartH + 16}
              fill="hsl(var(--muted-foreground))"
              fontSize={10}
              textAnchor="middle"
            >
              {d.label}
            </SvgText>
          ))}

          {showValues &&
            data.map((d, i) => (
              <SvgText
                key={`value-${i}`}
                x={xScale(i)}
                y={yScale(d.value) - 8}
                fill="hsl(var(--foreground))"
                fontSize={10}
                textAnchor="middle"
              >
                {d.value}
              </SvgText>
            ))}
        </G>
      </Svg>
    </View>
  )
}

export {
  Chart,
  ChartTitle,
  ChartLegend,
  BarChart,
  LineChart,
  PieChart,
  AreaChart,
}
export type {
  ChartProps,
  ChartTitleProps,
  ChartLegendProps,
  BarChartProps,
  LineChartProps,
  PieChartProps,
  AreaChartProps,
  DataPoint,
  ChartConfig,
}
