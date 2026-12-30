// @ts-nocheck Only Slowpoke reads this file, so the app's own type check skips it.
/** Opens /groups/[groupId]/expenses/[expenseId]/edit */
const flow = {
  run: async ({ page, url, data }) => {
    const group = data.rows("Group", 1)[0];
    const expense = data.childrenOf("Participant", 0, "Expense")[0];
    await page.goto(`${url}/groups/${group.id}/expenses/${expense.id}/edit`);
    await page.getByRole("heading", { name: "pocket apple arrow", exact: true }).first().waitFor();
  },
};

export default flow;
