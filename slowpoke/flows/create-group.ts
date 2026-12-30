// @ts-nocheck Only Slowpoke reads this file, so the app's own type check skips it.
/** Creates a new group with three participants */
const flow = {
  setup: async ({ page, url }) => {
    await page.goto(`${url}/groups/create`)
    await page
      .getByLabel('Group name', { exact: true })
      .first()
      .fill('Lisbon weekend')
  },
  run: async ({ page }) => {
    await page
      .getByRole('button', { name: 'Create', exact: true })
      .first()
      .click()
    await page
      .getByRole('heading', { name: 'Lisbon weekend', exact: true })
      .first()
      .waitFor()
    await page
      .getByRole('link', { name: 'Create the first one', exact: true })
      .first()
      .waitFor()
  },
}

export default flow
