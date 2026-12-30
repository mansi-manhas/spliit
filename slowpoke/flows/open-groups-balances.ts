// @ts-nocheck Only Slowpoke reads this file, so the app's own type check skips it.
/** Opens /groups/[groupId]/balances */
const flow = {
  run: async ({ page, url, data }) => {
    const group = data.rows('Group', 1)[0]
    await page.goto(`${url}/groups/${group.id}/balances`)
    await page
      .getByText('pepper jungle pocket', { exact: true })
      .first()
      .waitFor()
  },
}

export default flow
