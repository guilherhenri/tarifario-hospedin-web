import { expect, test } from '@playwright/test'
import { Page } from '@playwright/test'
import { addDays, format, startOfDay } from 'date-fns'

test.describe('Calculate Tarifario E2E', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:5173')
  })

  const formatDateForSelector = (date: Date) => format(date, 'd')

  const selectAccommodation = async (page: Page, accommodation: string) => {
    await page.click('button[role="combobox"]')
    await page.waitForSelector('[role="option"]')
    await page.click(`[role="option"]:has-text("${accommodation}")`)
  }

  const selectDate = async (page: Page, label: string, day: string) => {
    await page
      .locator(`text=${label}`)
      .locator('..')
      .locator('button')
      .first()
      .click()
    await page.waitForSelector('[data-slot="calendar"]')

    const dayButtons = page.locator('button[data-day]')
    const buttons = dayButtons.filter({
      has: page
        .getByText(day, { exact: true })
        .or(page.locator(`[aria-label*="${day}"]`)),
    })

    const count = await buttons.count()
    if (count === 0) {
      throw new Error(`Dia ${day} não encontrado no calendário`)
    }

    const indexToClick = count >= 2 ? 1 : 0
    await buttons.nth(indexToClick).click()
  }

  const fillBookingForm = async (
    page: Page,
    accommodation: string,
    checkInDate: Date,
    checkOutDate: Date,
    guests: string,
  ) => {
    await selectAccommodation(page, accommodation)

    const checkInDay = formatDateForSelector(checkInDate)
    const checkOutDay = formatDateForSelector(checkOutDate)

    await selectDate(page, 'Check-in:', checkInDay)
    await selectDate(page, 'Check-out:', checkOutDay)

    await page.fill('input[type="number"]', guests)
    await page.click('button:has-text("Calcular tarifas")')
  }

  const expectResultsVisible = async (page: Page) => {
    await page.waitForSelector('text=Noites:', { timeout: 5000 })

    const labels = [
      'Noites:',
      'Diárias:',
      'Taxa de limpeza:',
      'Desconto:',
      'Total:',
    ]
    for (const label of labels) {
      await expect(page.locator(`text=${label}`)).toBeVisible()
    }
  }

  test('should fill out the form and successfully generate the calculation', async ({
    page,
  }) => {
    const today = startOfDay(new Date())
    const checkInDate = addDays(today, 7)
    const checkOutDate = addDays(checkInDate, 5)

    await fillBookingForm(page, 'Suíte Jardim', checkInDate, checkOutDate, '2')
    await expectResultsVisible(page)

    const nightsValue = await page
      .locator('text=Noites:')
      .locator('..')
      .textContent()
    expect(nightsValue).toContain('5')
  })

  test('should validate required fields', async ({ page }) => {
    await page.click('button:has-text("Calcular tarifas")')

    await expect(
      page.locator('text=/.*Selecione uma acomodação..*/i').first(),
    ).toBeVisible({ timeout: 3000 })
  })

  test('should calculate the discount when applicable', async ({ page }) => {
    const today = startOfDay(new Date())
    const checkInDate = addDays(today, 7)
    const checkOutDate = addDays(checkInDate, 8)

    await fillBookingForm(page, 'Suíte Jardim', checkInDate, checkOutDate, '2')

    await expect(page.locator('text=Desconto:')).toBeVisible()
    await expect(page.locator('text=10%')).toBeVisible()
  })
})
