import { z } from 'zod'

const today = new Date()
today.setHours(0, 0, 0, 0)

export const tarifarioFormSchema = z
  .object({
    accommodationId: z.string({ error: 'Selecione uma acomodação.' }),
    checkIn: z.date({ error: 'Data de check-in inválida.' }),
    checkOut: z.date({ error: 'Data de check-out inválida.' }),
    adults: z
      .number({ error: 'Informe um número válido de adultos.' })
      .int('O número de adultos deve ser inteiro.')
      .min(1, 'Pelo menos 1 adulto é obrigatório.'),
  })
  .refine((data) => data.checkIn < data.checkOut, {
    message: 'O check-out deve ser posterior ao check-in.',
    path: ['checkOut'],
  })
  .refine((data) => data.checkIn >= today, {
    message: 'A data de check-in não pode ser no passado.',
    path: ['checkIn'],
  })
  .refine(
    (data) => {
      const nights = Math.ceil(
        (data.checkOut.getTime() - data.checkIn.getTime()) /
          (1000 * 60 * 60 * 24),
      )

      return nights >= 2
    },
    {
      message: 'A estadia mínima é de 2 noites.',
      path: ['checkOut'],
    },
  )

export type TarifarioFormData = z.infer<typeof tarifarioFormSchema>
