import {
  View,
  type ViewProps,
  Text,
  type TextProps,
} from 'react-native'
import React, { createContext, useContext, useState, useCallback } from 'react'
import { cn } from '@/lib/cn'

type FieldState = {
  value: any
  error: string | undefined
  touched: boolean
}

type FormContextType = {
  fields: Record<string, FieldState>
  setFieldValue: (name: string, value: any) => void
  setFieldError: (name: string, error: string | undefined) => void
  setFieldTouched: (name: string) => void
  validateField: (name: string) => boolean
  onSubmit: () => void
  submitting: boolean
}

const FormContext = createContext<FormContextType | null>(null)

function useFormContext() {
  const ctx = useContext(FormContext)
  if (!ctx) throw new Error('Form sub-components must be used within <Form />')
  return ctx
}

type FormProps = ViewProps & {
  onSubmit?: (values: Record<string, any>) => void
  submitting?: boolean
}

function Form({
  className,
  onSubmit,
  submitting: controlledSubmitting = false,
  ...props
}: FormProps) {
  const [internalFields, setInternalFields] = useState<Record<string, FieldState>>({})
  const [internalSubmitting, setInternalSubmitting] = useState(false)
  const submitting = controlledSubmitting || internalSubmitting

  const setFieldValue = useCallback((name: string, value: any) => {
    setInternalFields((prev) => ({
      ...prev,
      [name]: { ...prev[name], value, touched: true },
    }))
  }, [])

  const setFieldError = useCallback((name: string, error: string | undefined) => {
    setInternalFields((prev) => ({
      ...prev,
      [name]: { ...prev[name], error },
    }))
  }, [])

  const setFieldTouched = useCallback((name: string) => {
    setInternalFields((prev) => ({
      ...prev,
      [name]: { ...prev[name], touched: true },
    }))
  }, [])

  const validateField = useCallback(
    (name: string): boolean => {
      const field = internalFields[name]
      return !field?.error
    },
    [internalFields],
  )

  const handleSubmit = useCallback(() => {
    if (submitting) return
    setInternalSubmitting(true)
    const values: Record<string, any> = {}
    let hasError = false
    for (const [name, field] of Object.entries(internalFields)) {
      values[name] = field.value
      if (field.error) hasError = true
    }
    if (!hasError) {
      onSubmit?.(values)
    }
    setInternalSubmitting(false)
  }, [submitting, internalFields, onSubmit])

  return (
    <FormContext.Provider
      value={{
        fields: internalFields,
        setFieldValue,
        setFieldError,
        setFieldTouched,
        validateField,
        onSubmit: handleSubmit,
        submitting,
      }}
    >
      <View className={cn('gap-4', className)} {...props} />
    </FormContext.Provider>
  )
}

type FormFieldProps = ViewProps & {
  name: string
  label?: string
  labelClassName?: string
  messageClassName?: string
}

function FormField({
  className,
  name,
  label,
  labelClassName,
  messageClassName,
  children,
  ...props
}: FormFieldProps) {
  const { fields } = useFormContext()
  const field = fields[name]
  const error = field?.error

  return (
    <View className={cn('gap-1.5', className)} {...props}>
      {label && (
        <FormLabel className={labelClassName}>{label}</FormLabel>
      )}
      <FormControl name={name}>{children}</FormControl>
      {error && (
        <FormMessage className={messageClassName}>{error}</FormMessage>
      )}
    </View>
  )
}

type FormLabelProps = TextProps

function FormLabel({ className, ...props }: FormLabelProps) {
  return (
    <Text
      className={cn('text-sm font-medium text-foreground', className)}
      {...props}
    />
  )
}

type FormControlProps = ViewProps & {
  name: string
}

function FormControl({ className, name, children, ...props }: FormControlProps) {
  const { setFieldTouched } = useFormContext()

  const handleBlur = useCallback(() => {
    setFieldTouched(name)
  }, [name, setFieldTouched])

  if (React.isValidElement(children)) {
    const child = children as React.ReactElement<any>
    return (
      <View className={className} {...props}>
        {React.cloneElement(child, {
          onBlur: (e: any) => {
            child.props.onBlur?.(e)
            handleBlur()
          },
        })}
      </View>
    )
  }

  return <View className={className}>{children}</View>
}

type FormDescriptionProps = TextProps

function FormDescription({ className, ...props }: FormDescriptionProps) {
  return (
    <Text
      className={cn('text-xs text-muted-foreground', className)}
      {...props}
    />
  )
}

type FormMessageProps = TextProps

function FormMessage({ className, ...props }: FormMessageProps) {
  return (
    <Text
      className={cn('text-xs text-destructive', className)}
      {...props}
    />
  )
}

export {
  Form,
  FormField,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
  useFormContext,
}
export type {
  FormProps,
  FormFieldProps,
  FormLabelProps,
  FormControlProps,
  FormDescriptionProps,
  FormMessageProps,
  FieldState,
}
