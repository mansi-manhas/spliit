// @ts-nocheck Only Slowpoke reads this file, so the app's own type check skips it.
/** Opens / */
const flow = {
  layers: ["browser", "api"],
  run: async ({ page, url }) => {
    await page.goto(`${url}/`);
    await page.getByText("Expenses", { exact: true }).first().waitFor();
  },
};

export default flow;
