// @ts-nocheck Only Slowpoke reads this file, so the app's own type check skips it.
/** Searches the expenses of a group by title */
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
    await page
      .getByTestId('expense-card')
      .filter({ hasText: 'pebble desert canyon' })
      .first()
      .waitFor()
  },
  run: async ({ page }) => {
    await page
      .getByPlaceholder('Search for an expense…', { exact: true })
      .first()
      .fill('teapot pebble jungle')
    await page
      .getByTestId('expense-card')
      .filter({ hasText: 'teapot pebble jungle' })
      .first()
      .waitFor()
    // The old list stays while the search runs. This expense doesn't match, and is first in it.
    await page
      .getByTestId('expense-card')
      .filter({ hasText: 'pebble desert canyon' })
      .first()
      .waitFor({ state: 'hidden' })
  },
}

export default flow
