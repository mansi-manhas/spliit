import type { Page } from '@playwright/test'

type Row = Record<string, unknown>

/** What Slowpoke hands to every flow. */
type FlowContext = {
  page: Page
  url: string
  data: {
    rows(table: string, count: number): Row[]
    childrenOf(parentTable: string, parentIndex: number, table: string): Row[]
  }
}

/** How many groups at the start of the table are very large. See data.ts. */
export const LARGE_GROUPS = 5

/** One large group and 19 ordinary ones. */
const HOME_GROUPS = [
  0,
  ...Array.from({ length: 19 }, (_, i) => LARGE_GROUPS + i),
]

/**
 * Spliit has no accounts. The browser remembers which groups the user opened
 * and who they are in each one.
 */
async function rememberGroups(
  { page, data }: FlowContext,
  groupIndexes: number[],
) {
  const groups = data.rows('Group', Math.max(...groupIndexes) + 1)
  const storage: Record<string, string> = {
    recentGroups: JSON.stringify(
      groupIndexes.map((i) => ({ id: groups[i].id, name: groups[i].name })),
    ),
  }
  for (const i of groupIndexes) {
    const [participant] = data.childrenOf('Group', i, 'Participant')
    storage[`${groups[i].id}-activeUser`] = String(participant.id)
  }
  await page.addInitScript((entries) => {
    for (const [key, value] of Object.entries(entries)) {
      if (localStorage.getItem(key) === null) localStorage.setItem(key, value)
    }
  }, storage)
  return groupIndexes.map((i) => String(groups[i].id))
}

const expenseCards = (page: Page) => page.getByTestId('expense-card')

export const flows = {
  /** Opens the home screen with 20 groups. */
  'home-groups': {
    setup: async (context: FlowContext) => {
      await rememberGroups(context, HOME_GROUPS)
    },
    run: async ({ page, url, data }: FlowContext) => {
      await page.goto(`${url}/groups`)
      const last = data.rows('Group', HOME_GROUPS.at(-1)! + 1).at(-1)!
      await page.getByText(String(last.name), { exact: true }).waitFor()
      // The balance across all groups is the last thing to appear.
      await page
        .getByRole('heading', { name: 'Your total balance' })
        .locator('xpath=../..')
        .getByRole('listitem')
        .first()
        .waitFor()
    },
  },

  /** Opens a group with a very long expense list. */
  'group-expenses': {
    setup: async (context: FlowContext) => {
      await rememberGroups(context, [0])
    },
    run: async ({ page, url, data }: FlowContext) => {
      const [group] = data.rows('Group', 1)
      await page.goto(`${url}/groups/${group.id}/expenses`)
      await expenseCards(page).first().waitFor()
    },
  },

  /** Adds an expense to an ordinary group, starting from its expense list. */
  'add-expense': {
    setup: async (context: FlowContext) => {
      const [groupId] = await rememberGroups(context, [LARGE_GROUPS])
      await context.page.goto(`${context.url}/groups/${groupId}/expenses`)
      await expenseCards(context.page).first().waitFor()
    },
    run: async ({ page, data }: FlowContext) => {
      const title = 'Added by Slowpoke'
      const payer = data.childrenOf('Group', LARGE_GROUPS, 'Participant')[1]
      await page.getByTitle('Create expense').click()
      await page.locator('input[name="title"]').fill(title)
      await page.locator('input[name="amount"]').fill('42.50')
      await page.getByTestId('paid-by').click()
      await page
        .getByRole('option', { name: String(payer.name), exact: true })
        .click()
      await page.getByRole('button', { name: 'Create', exact: true }).click()
      await expenseCards(page).filter({ hasText: title }).first().waitFor()
    },
  },
}
