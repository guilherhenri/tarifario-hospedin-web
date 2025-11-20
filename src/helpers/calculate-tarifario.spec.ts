import type { Accommodation } from '../contexts/accommodations-context'
import { calculateTarifario } from './calculate-tarifario'

const mockAccommodation: Accommodation = {
  id: 'mock-id',
  name: 'Chalé da Montanha',
  address: 'Jardim Botânico, Curitiba – PR',
  daily: 200,
  cleaning_fee: 150,
  minimum_stay: 2,
  images: [],
} as const

describe('calculateTarifario', () => {
  it('should correctly calculate 3 weekday nights (without discount)', () => {
    const result = calculateTarifario({
      accommodation: mockAccommodation,
      checkIn: '2025-04-14',
      checkOut: '2025-04-17',
      adults: 2,
    })

    expect(result).toEqual({
      accommodation: 'Chalé da Montanha',
      nights: 3,
      dailyTotal: 600,
      cleaningFee: 150,
      total: 750,
      discountApplied: false,
    })
  })

  it('should apply the weekend rate correctly', () => {
    const result = calculateTarifario({
      accommodation: mockAccommodation,
      checkIn: '2025-04-18',
      checkOut: '2025-04-20',
      adults: 2,
    })

    expect(result.dailyTotal).toBe(480)
    expect(result.total).toBe(480 + 150)
    expect(result.nights).toBe(2)
  })

  it('should apply a 10% discount when staying more than 7 nights', () => {
    const result = calculateTarifario({
      accommodation: mockAccommodation,
      checkIn: '2025-05-01',
      checkOut: '2025-05-10',
      adults: 2,
    })

    expect(result.dailyTotal).toBe(1728)
    expect(result.total).toBe(1728 + 150)
    expect(result.discountApplied).toBe(true)
  })

  it('should throw an error if the stay is shorter than the required minimum', () => {
    expect(() =>
      calculateTarifario({
        accommodation: mockAccommodation,
        checkIn: '2025-06-01',
        checkOut: '2025-06-02',
        adults: 2,
      }),
    ).toThrowError('Estadia mínima de 2 noites não atingida')
  })

  it('should throw an error if checkout is equal to or earlier than check-in', () => {
    expect(() =>
      calculateTarifario({
        accommodation: mockAccommodation,
        checkIn: '2025-07-10',
        checkOut: '2025-07-10',
        adults: 2,
      }),
    ).toThrowError('A data de check-out deve ser posterior ao check-in')

    expect(() =>
      calculateTarifario({
        accommodation: mockAccommodation,
        checkIn: '2025-07-10',
        checkOut: '2025-07-09',
        adults: 2,
      }),
    ).toThrowError('A data de check-out deve ser posterior ao check-in')
  })
})
