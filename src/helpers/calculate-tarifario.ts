import type { Accommodation } from '../contexts/accommodations-context'

interface CalculateTarifarioProps {
  accommodation: Accommodation
  checkIn: string | Date
  checkOut: string | Date
  adults: number
}

export const calculateTarifario = ({
  accommodation,
  checkIn,
  checkOut,
}: CalculateTarifarioProps) => {
  const checkInDate =
    typeof checkIn === 'string' ? new Date(checkIn + 'T00:00:00Z') : checkIn

  const checkOutDate =
    typeof checkOut === 'string' ? new Date(checkOut + 'T00:00:00Z') : checkOut

  if (isNaN(checkInDate.getTime()) || isNaN(checkOutDate.getTime())) {
    throw new Error('Datas inválidas')
  }

  if (checkOutDate <= checkInDate) {
    throw new Error('A data de check-out deve ser posterior ao check-in')
  }

  const checkOutUTC = Date.UTC(
    checkOutDate.getUTCFullYear(),
    checkOutDate.getUTCMonth(),
    checkOutDate.getUTCDate(),
  )
  const checkInUTC = Date.UTC(
    checkInDate.getUTCFullYear(),
    checkInDate.getUTCMonth(),
    checkInDate.getUTCDate(),
  )

  const nights = Math.floor((checkOutUTC - checkInUTC) / (1000 * 60 * 60 * 24))

  if (nights < accommodation.minimum_stay) {
    throw new Error(
      `Estadia mínima de ${accommodation.minimum_stay} noites não atingida`,
    )
  }

  let totalDailies = 0
  let datePointer = checkInUTC

  for (let i = 0; i < nights; i++) {
    const nextDayPointer = datePointer + 24 * 60 * 60 * 1000
    const checkoutDayOfNight = new Date(nextDayPointer)

    const dayOfWeek = checkoutDayOfNight.getUTCDay()
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6
    totalDailies += isWeekend ? accommodation.daily * 1.2 : accommodation.daily

    datePointer += 24 * 60 * 60 * 1000
  }

  if (nights > 7) {
    totalDailies = totalDailies * 0.9
  }

  const finalPrice = totalDailies + accommodation.cleaning_fee

  return {
    accommodation: accommodation.name,
    nights,
    dailyTotal: totalDailies,
    cleaningFee: accommodation.cleaning_fee,
    total: finalPrice,
    discountApplied: nights > 7,
  }
}
