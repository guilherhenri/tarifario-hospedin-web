import { createContext, type ReactNode, useContext, useState } from 'react'

export const ACCOMMODATIONS: Array<Accommodation> = [
  {
    id: '6cdfcf5e-961e-4f1f-b0b4-8d9d2b82a109',
    name: 'Suíte Jardim',
    address: 'Jardim Botânico, Curitiba – PR',
    daily: 300,
    minimum_stay: 2,
    cleaning_fee: 80,
    images: [
      { source: '/accommodation-1-1.png' },
      { source: '/accommodation-1-2.png' },
      { source: '/accommodation-1-3.png' },
      { source: '/accommodation-1-4.png' },
      { source: '/accommodation-1-5.png' },
    ],
  },
  {
    id: '7625d63f-3e86-4324-baa2-d5ca343b472e',
    name: 'Chalé Família',
    address: 'Caminhos de Pedra, Bento Gonçalves – RS',
    daily: 450,
    minimum_stay: 2,
    cleaning_fee: 100,
    images: [
      { source: '/accommodation-2-1.png' },
      { source: '/accommodation-2-2.png' },
      { source: '/accommodation-2-3.png' },
      { source: '/accommodation-2-4.png' },
      { source: '/accommodation-2-5.png' },
    ],
  },
]

export interface Accommodation {
  id: string
  name: string
  address: string
  daily: number
  minimum_stay: number
  cleaning_fee: number
  images: { source: string }[]
}

interface AccommodationsContextData {
  accommodations: Accommodation[]
  currentAccommodation: Accommodation | null
  onAccommodationChange: (id: string) => void
}

const AccommodationsContext = createContext<
  AccommodationsContextData | undefined
>(undefined)

export function AccommodationsProvider({ children }: { children: ReactNode }) {
  const [currentAccommodation, setCurrentAccommodation] =
    useState<Accommodation | null>(null)

  const onAccommodationChange = (id: string) => {
    const accommodation = ACCOMMODATIONS.find((p) => p.id === id)

    if (accommodation) {
      setCurrentAccommodation(accommodation)
    }
  }

  const value: AccommodationsContextData = {
    accommodations: ACCOMMODATIONS,
    currentAccommodation,
    onAccommodationChange,
  }

  return (
    <AccommodationsContext.Provider value={value}>
      {children}
    </AccommodationsContext.Provider>
  )
}

export function useAccommodations(): AccommodationsContextData {
  const context = useContext(AccommodationsContext)

  if (!context) {
    throw new Error(
      'useAccommodations must be used within a AccommodationsProvider',
    )
  }

  return context
}
