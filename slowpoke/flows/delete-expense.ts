// @ts-nocheck Only Slowpoke reads this file, so the app's own type check skips it.
/** Confirms that an expense is deleted, and returns to the list */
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
      .getByRole('button', { name: 'Delete', exact: true })
      .first()
      .click()
    await page
      .getByRole('button', { name: 'Yes', exact: true })
      .first()
      .waitFor()
  },
  run: async ({ page }) => {
    await page.getByRole('button', { name: 'Yes', exact: true }).first().click()
    await page.getByTestId('expense-card').first().waitFor()
  },
}

export default flow
