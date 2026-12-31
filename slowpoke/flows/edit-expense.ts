// @ts-nocheck Only Slowpoke reads this file, so the app's own type check skips it.
/** Saves a changed title, date and amount of an expense */
const flow = {
  setup: async ({ page, url, data }) => {
    const group = data.rows('Group', 1)[0]
    const expense = data.childrenOf('Group', 0, 'Expense')[0]
    await page.goto(`${url}/groups/${group.id}/expenses`)
    await page
      .getByRole('button', { name: 'Save changes', exact: true })
      .first()
      .press('Enter')
    await page.getByRole('dialog').first().waitFor({ state: 'hidden' })
    await page.goto(`${url}/groups/${group.id}/expenses/${expense.id}/edit`)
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
  },
  run: async ({ page }) => {
    await page
      .getByRole('button', { name: 'Save', exact: true })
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
