import { LARGE_GROUPS } from './flows'

type Rule = {
  index: number
  now: Date
  row: Record<string, unknown>
  parent: Record<string, unknown>
  size: Record<string, number>
  parentIndex: number
  random: {
    int(min: number, max: number): number
    pick<T>(list: readonly T[]): T
    chance(probability: number): boolean
    words(count: number): string
  }
}

const NAMES =
  'Ada Bruno Chiara Dmitri Elena Farid Greta Hugo Ines Jonas Kira Lars Mira Noor Otto Pia Quentin Rosa Sven Tuva'.split(
    ' ',
  )
const DAY = 24 * 60 * 60 * 1000
const isLarge = (groupIndex: number) => groupIndex < LARGE_GROUPS

/**
 * Only what the database schema can't say. Slowpoke works out the rest, such
 * as IDs, which participant paid, and who an expense is split between.
 *
 * There are no recurring expenses: opening a group creates the ones that are
 * due today, so the same data would behave differently tomorrow.
 */
export const data = {
  seed: 'spliit',
  now: '2026-01-01T00:00:00Z',
  sizes: {
    small: { groups: 200, largeGroupExpenses: 1_000, expensesPerGroup: 20 },
    full: { groups: 10_000, largeGroupExpenses: 10_000, expensesPerGroup: 95 },
  },
  defaultSize: 'small',
  tables: {
    Group: {
      rows: ({ size }: Rule) => size.groups,
      columns: {
        name: ({ random, index }: Rule) => `${random.words(2)} ${index + 1}`,
        currency: '$',
        currencyCode: 'USD',
      },
    },
    Participant: {
      per: 'Group',
      rows: ({ parentIndex, random }: Rule) =>
        isLarge(parentIndex) ? 20 : random.int(3, 8),
      columns: { name: ({ index }: Rule) => NAMES[index] },
    },
    Expense: {
      per: 'Group',
      rows: ({ parentIndex, size, random }: Rule) =>
        isLarge(parentIndex)
          ? size.largeGroupExpenses
          : random.int(1, 2 * size.expensesPerGroup - 1),
      columns: {
        title: ({ random }: Rule) => random.words(2),
        amount: ({ random }: Rule) => random.int(250, 25_000),
        isReimbursement: ({ random }: Rule) => random.chance(0.05),
        // The list sorts by day, then by time of creation. One per minute
        // leaves no ties, so its order is always the same.
        createdAt: ({ now, index }: Rule) =>
          new Date(now.getTime() - index * 60_000),
        expenseDate: ({ now, index }: Rule) =>
          new Date(now.getTime() - Math.floor(index / 3) * DAY),
      },
    },
    ExpensePaidFor: {
      per: 'Expense',
      // Every group has at least three participants.
      rows: ({ random }: Rule) => random.int(2, 3),
    },
  },
}
