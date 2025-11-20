import { act, renderHook } from '@testing-library/react'
import type { ReactNode } from 'react'

import {
  ACCOMMODATIONS,
  AccommodationsProvider,
  useAccommodations,
} from './accommodations-context'

const wrapper = ({ children }: { children: ReactNode }) => (
  <AccommodationsProvider>{children}</AccommodationsProvider>
)

describe('AccommodationsContext', () => {
  it('should provide the list of accommodations and allow changing the current accommodation', () => {
    const { result } = renderHook(() => useAccommodations(), { wrapper })

    expect(result.current.accommodations).toEqual(ACCOMMODATIONS)
    expect(result.current.currentAccommodation).toBeNull()

    const firstAccommodationId = ACCOMMODATIONS[0].id

    act(() => {
      result.current.onAccommodationChange(firstAccommodationId)
    })

    expect(result.current.currentAccommodation).toEqual(ACCOMMODATIONS[0])
    expect(result.current.currentAccommodation?.name).toBe('Suíte Jardim')
  })

  it('should not change the current accommodation when the id does not exist', () => {
    const { result } = renderHook(() => useAccommodations(), { wrapper })

    act(() => {
      result.current.onAccommodationChange('id-inexistente')
    })

    expect(result.current.currentAccommodation).toBeNull()
  })
})
