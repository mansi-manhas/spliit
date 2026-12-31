// @ts-nocheck Only Slowpoke reads this file, so the app's own type check skips it.
/** Opens the balances of the largest group, with 50 people and 2,000 expenses */
const flow = {
  run: async ({ page, url, data }) => {
    const group = data.rows('Group', 2)[1]
    await page.goto(`${url}/groups/${group.id}/balances`)
    const person = data.childrenOf('Group', 1, 'Participant')[0]
    await page.getByText(String(person.name), { exact: true }).first().waitFor()
  },
}

export default flow
