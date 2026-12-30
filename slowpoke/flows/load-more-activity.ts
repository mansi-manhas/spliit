// @ts-nocheck Only Slowpoke reads this file, so the app's own type check skips it.
/** Scrolls to the end of the activity to load older entries */
const flow = {
  setup: async ({ page, url, data }) => {
    const group = data.rows("Group", 1)[0];
    await page.goto(`${url}/groups/${group.id}/activity`);
    await page.locator("main strong").nth(19).waitFor();
  },
  run: async ({ page }) => {
    await page.locator("body").first().press("End");
    await page.locator("main strong").nth(20).waitFor();
  },
};

export default flow;
