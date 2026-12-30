// @ts-nocheck Only Slowpoke reads this file, so the app's own type check skips it.
/** Opens /groups/create */
const flow = {
  layers: ["browser", "api"],
  run: async ({ page, url }) => {
    await page.goto(`${url}/groups/create`);
    await page.getByText("Active user", { exact: true }).first().waitFor();
  },
};

export default flow;
