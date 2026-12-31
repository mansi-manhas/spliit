// @ts-nocheck Only Slowpoke reads this file, so the app's own type check skips it.
/** Scrolls to the end of the expenses to load the next ones */
const flow = {
  setup: async ({ page, url, data }) => {
    const group = data.rows('Group', 1)[0]
    await page.goto(`${url}/groups/${group.id}/expenses`)
    await page
      .getByRole('button', { name: 'Save changes', exact: true })
      .first()
      .press('Enter')
    await page.getByRole('dialog').first().waitFor({ state: 'hidden' })
    await page.getByTestId('expense-card').nth(19).waitFor()
  },
  run: async ({ page }) => {
    await page.locator('body').first().press('End')
    await page.getByTestId('expense-card').nth(20).waitFor()
  },
}

export default flow
