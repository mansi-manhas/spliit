// @ts-nocheck Only Slowpoke reads this file, so the app's own type check skips it.
/** Saves a new name for a group in its settings */
const flow = {
  setup: async ({ page, url, data }) => {
    const group = data.rows('Group', 1)[0]
    await page.goto(`${url}/groups/${group.id}/edit`)
    await page
      .getByLabel('Group name', { exact: true })
      .first()
      .fill('Lisbon weekend')
  },
  run: async ({ page }) => {
    await page
      .getByRole('button', { name: 'Save', exact: true })
      .first()
      .click()
    await page
      .getByRole('heading', { name: 'Lisbon weekend', exact: true })
      .first()
      .waitFor()
  },
}

export default flow
