import { formatDateToLocale, formatPriceToLocale } from '../../utils/format'
import type { CalculationResult } from '.'

interface TariffResultProps {
  result: CalculationResult
}

export function TariffResult({ result }: TariffResultProps) {
  const checkIn = formatDateToLocale(result.period.checkIn)
  const checkOut = formatDateToLocale(result.period.checkOut)
  const dailies = formatPriceToLocale(result.dailies)
  const cleaningFeeFormatted = formatPriceToLocale(result.cleaningFee)
  const totalFormatted = formatPriceToLocale(result.total)

  return (
    <>
      <div className="w-full space-y-4">
        <div className="space-y-0.5">
          <h3 className="text-xl leading-none font-semibold sm:text-2xl">
            {result.accommodation}
          </h3>
          <span
            className="text-muted-foreground text-xs leading-none sm:text-sm"
          >
            ({checkIn} - {checkOut})
          </span>
        </div>

        <div className="space-y-2">
          <div className="flex w-full items-center justify-between gap-2">
            <span className="text-muted-foreground text-base sm:text-lg">
              Noites:
            </span>
            <span className="text-base sm:text-lg">{result.nights}</span>
          </div>

          <div className="flex w-full items-center justify-between gap-2">
            <span className="text-muted-foreground text-base sm:text-lg">
              Diárias:
            </span>
            <span className="text-base sm:text-lg">{dailies}</span>
          </div>

          <div className="flex w-full items-center justify-between gap-2">
            <span className="text-muted-foreground text-base sm:text-lg">
              Taxa de limpeza:
            </span>
            <span className="text-base sm:text-lg">{cleaningFeeFormatted}</span>
          </div>

          <div className="flex w-full items-center justify-between gap-2">
            <span className="text-muted-foreground text-base sm:text-lg">
              Desconto:
            </span>
            <span className="text-base sm:text-lg">
              {result.discountApplied ? '10%' : 'Não'}
            </span>
          </div>
        </div>

        <div className="flex w-full items-center justify-between gap-2">
          <span className="text-base font-semibold sm:text-lg">Total:</span>
          <span className="text-base font-bold sm:text-lg">
            {totalFormatted}
          </span>
        </div>
      </div>

      <div className="bg-muted h-px w-full" />
    </>
  )
}
