// @ts-nocheck Only Slowpoke reads this file, so the app's own type check skips it.
/** Opens /groups/[groupId]/information */
const flow = {
  run: async ({ page, url, data }) => {
    const group = data.rows('Group', 1)[0]
    await page.goto(`${url}/groups/${group.id}/information`)
    await page
      .getByText('No group information yet.', { exact: true })
      .first()
      .waitFor()
  },
}

export default flow
