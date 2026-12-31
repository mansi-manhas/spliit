// @ts-nocheck Only Slowpoke reads this file, so the app's own type check skips it.
/** Switches from the information tab of a group to its balances */
const flow = {
  setup: async ({ page, url, data }) => {
    const group = data.rows('Group', 1)[0]
    await page.goto(`${url}/groups/${group.id}/information`)
  },
  run: async ({ page, data }) => {
    const person = data.childrenOf('Group', 0, 'Participant')[0]
    await page
      .getByRole('tab', { name: 'Balances', exact: true })
      .first()
      .click()
    await page.getByText(String(person.name), { exact: true }).first().waitFor()
  },
}

export default flow
