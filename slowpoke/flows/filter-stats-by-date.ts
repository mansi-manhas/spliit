// @ts-nocheck Only Slowpoke reads this file, so the app's own type check skips it.
/** Limits the stats of a group to a custom date range */
const flow = {
  setup: async ({ page, url, data }) => {
    const group = data.rows('Group', 1)[0]
    await page.goto(`${url}/groups/${group.id}/stats`)
    await page
      .getByRole('button', { name: 'Show expenses for Heat/Gas', exact: true })
      .first()
      .waitFor()
    await page.getByRole('combobox').first().click()
    await page.getByRole('option', { name: 'Custom' }).first().press('Enter')
    await page.getByLabel('From', { exact: true }).first().fill('2025-12-14')
    await page
      .getByRole('button', { name: 'Show expenses for Jan 2025', exact: true })
      .first()
      .waitFor({ state: 'hidden' })
    await page
      .getByRole('button', { name: 'Show expenses for Dec 2025', exact: true })
      .first()
      .waitFor()
  },
  run: async ({ page }) => {
    await page.getByLabel('To', { exact: true }).first().fill('2025-12-14')
    await page.getByText('Dec 14, 2025', { exact: true }).first().waitFor()
  },
}

export default flow
