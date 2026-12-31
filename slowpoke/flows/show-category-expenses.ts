// @ts-nocheck Only Slowpoke reads this file, so the app's own type check skips it.
/** Opens the expenses of one category from the stats */
const flow = {
  setup: async ({ page, url, data }) => {
    const group = data.rows('Group', 1)[0]
    await page.goto(`${url}/groups/${group.id}/stats`)
    await page
      .getByRole('button', { name: 'Show expenses for Heat/Gas', exact: true })
      .first()
      .waitFor()
  },
  run: async ({ page }) => {
    await page
      .getByRole('button', { name: 'Show expenses for Heat/Gas', exact: true })
      .first()
      .click()
    await page
      .getByRole('listitem')
      .filter({ hasText: 'teapot pebble jungle' })
      .first()
      .waitFor()
  },
}

export default flow
