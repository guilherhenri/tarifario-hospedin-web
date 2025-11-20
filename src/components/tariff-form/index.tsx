import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'

import {
  ACCOMMODATIONS,
  useAccommodations,
} from '../../contexts/accommodations-context'
import { calculateTarifario } from '../../helpers/calculate-tarifario'
import { DatePicker } from '../date-picker'
import { Button } from '../ui/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '../ui/form'
import { Input } from '../ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select'
import { type TarifarioFormData, tarifarioFormSchema } from './form-schema'
import { TariffResult } from './tariff-result'

export interface CalculationResult {
  accommodation: string
  period: {
    checkIn: Date
    checkOut: Date
  }
  nights: number
  dailies: number
  cleaningFee: number
  discountApplied: boolean
  total: number
}

export function TariffForm() {
  const { currentAccommodation, onAccommodationChange } = useAccommodations()

  const [calculationResult, setCalculationResult] =
    useState<CalculationResult | null>(null)

  const form = useForm<TarifarioFormData>({
    resolver: zodResolver(tarifarioFormSchema),
  })

  function handleAccommodationChange(accommodationId: string) {
    onAccommodationChange(accommodationId)
    setCalculationResult(null)
    form.setValue('accommodationId', accommodationId)
  }

  function handleCalculateTarifario(data: TarifarioFormData) {
    try {
      if (currentAccommodation) {
        const result = calculateTarifario({
          accommodation: currentAccommodation,
          checkIn: data.checkIn,
          checkOut: data.checkOut,
          adults: data.adults,
        })

        setCalculationResult({
          accommodation: result.accommodation,
          nights: result.nights,
          dailies: result.dailyTotal,
          period: {
            checkIn: data.checkIn,
            checkOut: data.checkOut,
          },
          cleaningFee: result.cleaningFee,
          discountApplied: result.discountApplied,
          total: result.total,
        })
      }
    } catch (err) {
      if (err instanceof Error) {
        toast.error(err.message)
      }
    }
  }

  return (
    <div className="space-y-6">
      {calculationResult && <TariffResult result={calculationResult} />}

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(handleCalculateTarifario)}
          className="space-y-6"
        >
          <FormField
            control={form.control}
            name="accommodationId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Acomodação:</FormLabel>
                <Select
                  onValueChange={handleAccommodationChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Selecione uma acomodação" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {ACCOMMODATIONS.map((accommodation) => (
                      <SelectItem
                        key={accommodation.id}
                        value={accommodation.id}
                      >
                        {accommodation.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="checkIn"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Check-in:</FormLabel>
                <FormControl>
                  <DatePicker date={field.value} setDate={field.onChange} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="checkOut"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Check-out:</FormLabel>
                <FormControl>
                  <DatePicker date={field.value} setDate={field.onChange} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="adults"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Número de adultos:</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    {...field}
                    onChange={(e) => {
                      const value = e.target.value
                      const num = value === '' ? '' : parseInt(value, 10)

                      field.onChange(num)
                    }}
                    value={field.value ?? ''}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            className="float-end"
            type="submit"
            disabled={form.formState.isSubmitting}
            handling={form.formState.isSubmitting}
          >
            Calcular tarifa
          </Button>
        </form>
      </Form>
    </div>
  )
}
