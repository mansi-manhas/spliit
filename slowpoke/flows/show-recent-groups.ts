// @ts-nocheck Only Slowpoke reads this file, so the app's own type check skips it.
/** Goes from a group to the list of recent groups with their details */
const flow = {
  setup: async ({ page, url, data }) => {
    const group = data.rows('Group', 1)[0]
    await page.goto(`${url}/groups/${group.id}/information`)
  },
  run: async ({ page }) => {
    await page
      .getByRole('link', { name: 'Groups', exact: true })
      .first()
      .click()
    await page
      .getByRole('listitem')
      .filter({ hasText: 'Feb 23, 2026' })
      .first()
      .waitFor()
  },
}

export default flow
