// @ts-nocheck Only Slowpoke reads this file, so the app's own type check skips it.
/** Opens /groups */
const flow = {
  run: async ({ page, url }) => {
    await page.goto(`${url}/groups`)
    await page
      .getByText('You have not visited any group recently.', { exact: true })
      .first()
      .waitFor()
  },
}

export default flow
