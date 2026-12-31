// @ts-nocheck Only Slowpoke reads this file, so the app's own type check skips it.
/** Saves a new expense that is split between everyone */
const flow = {
  setup: async ({ page, url, data }) => {
    const group = data.rows('Group', 1)[0]
    const payer = data.childrenOf('Group', 0, 'Participant')[0]
    await page.goto(`${url}/groups/${group.id}/expenses`)
    await page
      .getByRole('button', { name: 'Save changes', exact: true })
      .first()
      .press('Enter')
    await page.getByRole('dialog').first().waitFor({ state: 'hidden' })
    await page.goto(`${url}/groups/${group.id}/expenses/create`)
    await page
      .getByLabel('Expense title', { exact: true })
      .first()
      .fill('Harbour dinner')
    await page
      .getByLabel('Expense date', { exact: true })
      .first()
      .fill('2035-01-15')
    await page
      .getByRole('textbox', { name: 'Amount', exact: true })
      .first()
      .fill('84.50')
    await page
      .getByRole('combobox')
      .filter({ hasText: 'Select a participant' })
      .first()
      .click()
    await page
      .getByRole('option', { name: String(payer.name), exact: true })
      .first()
      .press('Enter')
  },
  run: async ({ page }) => {
    await page
      .getByRole('button', { name: 'Create', exact: true })
      .first()
      .click()
    await page
      .getByTestId('expense-card')
      .filter({ hasText: 'Harbour dinner' })
      .first()
      .waitFor()
  },
}

export default flow
