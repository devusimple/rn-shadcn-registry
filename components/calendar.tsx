import { View, type ViewProps, Text, type TextProps, Pressable, type PressableProps } from 'react-native'
import { useState, useCallback, useMemo } from 'react'
import { cn } from '@/lib/cn'

const DAYS_OF_WEEK = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']
const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate()
}

function getFirstDayOfMonth(year: number, month: number): number {
  return new Date(year, month, 1).getDay()
}

function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

function isToday(date: Date): boolean {
  return isSameDay(date, new Date())
}

type CalendarProps = ViewProps & {
  selected?: Date
  onDateChange?: (date: Date) => void
  minDate?: Date
  maxDate?: Date
  month?: number
  year?: number
  onMonthChange?: (month: number, year: number) => void
}

function Calendar({
  className,
  selected,
  onDateChange,
  minDate,
  maxDate,
  month: controlledMonth,
  year: controlledYear,
  onMonthChange,
  ...props
}: CalendarProps) {
  const today = useMemo(() => new Date(), [])
  const [internalMonth, setInternalMonth] = useState(
    controlledMonth ?? today.getMonth(),
  )
  const [internalYear, setInternalYear] = useState(
    controlledYear ?? today.getFullYear(),
  )
  const isControlled = controlledMonth !== undefined && controlledYear !== undefined
  const displayMonth = isControlled ? controlledMonth : internalMonth
  const displayYear = isControlled ? controlledYear : internalYear

  const goToPrevMonth = useCallback(() => {
    if (isControlled) {
      const prevMonth = displayMonth === 0 ? 11 : displayMonth - 1
      const prevYear = displayMonth === 0 ? displayYear - 1 : displayYear
      onMonthChange?.(prevMonth, prevYear)
    } else {
      setInternalMonth((m) => (m === 0 ? 11 : m - 1))
      setInternalYear((y) => (displayMonth === 0 ? y - 1 : y))
    }
  }, [displayMonth, displayYear, isControlled, onMonthChange])

  const goToNextMonth = useCallback(() => {
    if (isControlled) {
      const nextMonth = displayMonth === 11 ? 0 : displayMonth + 1
      const nextYear = displayMonth === 11 ? displayYear + 1 : displayYear
      onMonthChange?.(nextMonth, nextYear)
    } else {
      setInternalMonth((m) => (m === 11 ? 0 : m + 1))
      setInternalYear((y) => (displayMonth === 11 ? y + 1 : y))
    }
  }, [displayMonth, displayYear, isControlled, onMonthChange])

  const daysInMonth = getDaysInMonth(displayYear, displayMonth)
  const firstDay = getFirstDayOfMonth(displayYear, displayMonth)

  const calendarDays = useMemo(() => {
    const days: (number | null)[] = []
    for (let i = 0; i < firstDay; i++) days.push(null)
    for (let d = 1; d <= daysInMonth; d++) days.push(d)
    while (days.length % 7 !== 0) days.push(null)
    return days
  }, [firstDay, daysInMonth])

  const handleDayPress = useCallback(
    (day: number) => {
      const date = new Date(displayYear, displayMonth, day)
      if (minDate && date < minDate) return
      if (maxDate && date > maxDate) return
      onDateChange?.(date)
    },
    [displayYear, displayMonth, minDate, maxDate, onDateChange],
  )

  const isDayDisabled = useCallback(
    (day: number) => {
      const date = new Date(displayYear, displayMonth, day)
      if (minDate && date < minDate) return true
      if (maxDate && date > maxDate) return true
      return false
    },
    [displayYear, displayMonth, minDate, maxDate],
  )

  const weeks = useMemo(() => {
    const result: (number | null)[][] = []
    for (let i = 0; i < calendarDays.length; i += 7) {
      result.push(calendarDays.slice(i, i + 7))
    }
    return result
  }, [calendarDays])

  return (
    <View className={cn('gap-4', className)} {...props}>
      <View className="flex-row items-center justify-between px-1">
        <Pressable
          className="h-8 w-8 items-center justify-center rounded-md active:bg-muted"
          onPress={goToPrevMonth}
        >
          <Text className="text-foreground text-lg">‹</Text>
        </Pressable>
        <Text className="text-base font-semibold text-foreground">
          {MONTH_NAMES[displayMonth]} {displayYear}
        </Text>
        <Pressable
          className="h-8 w-8 items-center justify-center rounded-md active:bg-muted"
          onPress={goToNextMonth}
        >
          <Text className="text-foreground text-lg">›</Text>
        </Pressable>
      </View>

      <View className="gap-1">
        <View className="flex-row">
          {DAYS_OF_WEEK.map((day) => (
            <View key={day} className="flex-1 items-center py-1">
              <Text className="text-xs font-medium text-muted-foreground">
                {day}
              </Text>
            </View>
          ))}
        </View>

        {weeks.map((week, wi) => (
          <View key={wi} className="flex-row">
            {week.map((day, di) => {
              const cellKey = wi * 7 + di
              if (day === null) {
                return <View key={cellKey} className="flex-1 aspect-square" />
              }

              const date = new Date(displayYear, displayMonth, day)
              const isSelected = selected && isSameDay(date, selected)
              const disabled = isDayDisabled(day)
              const todayMatch = isToday(date)

              return (
                <Pressable
                  key={cellKey}
                  className={cn(
                    'flex-1 aspect-square items-center justify-center rounded-md',
                    isSelected && 'bg-primary',
                    !isSelected && !disabled && 'active:bg-muted',
                    disabled && 'opacity-30',
                  )}
                  disabled={disabled}
                  onPress={() => handleDayPress(day)}
                >
                  <Text
                    className={cn(
                      'text-sm',
                      isSelected && 'text-primary-foreground font-semibold',
                      !isSelected && 'text-foreground',
                      todayMatch && !isSelected && 'border border-border font-semibold',
                    )}
                  >
                    {day}
                  </Text>
                </Pressable>
              )
            })}
          </View>
        ))}
      </View>
    </View>
  )
}

export { Calendar }
export type { CalendarProps }
