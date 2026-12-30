// @ts-nocheck Only Slowpoke reads this file, so the app's own type check skips it.
/**
 * Two groups that are the same at each size. The flows open the first one. The
 * second one is much larger than any other, as balances and stats add up all of
 * its expenses.
 */
const FIXED_GROUPS = [
  { participants: 36, expenses: 70 },
  { participants: 50, expenses: 2000 },
]

/**
 * Rules for the test data. Slowpoke works out the rest from the database's schema:
 * keys, links and types. Change what doesn't look like your real data.
 * Category gets no rows here: It already has rows, which the app's own commands made.
 * _prisma_migrations gets no rows here: It already has rows, which the app's own commands made.
 */
export const data = {
  seed: 'slowpoke',
  now: '2026-12-30T00:00:00Z',
  // Keep perRow the same, so that the first rows stay the same and flows work with each size.
  sizes: {
    small: { rows: 100, perRow: 20 },
    full: { rows: 10000, perRow: 20 },
  },
  defaultSize: 'small',
  tables: {
    Group: {
      rows: ({ size }) => size.rows,
    },
    Activity: {
      per: 'Group',
      rows: ({ random, size }) => random.int(1, 2 * size.perRow - 1),
    },
    Participant: {
      per: 'Group',
      rows: ({ random, size, parentIndex }) =>
        FIXED_GROUPS[parentIndex]?.participants ??
        random.int(1, 2 * size.perRow - 1),
    },
    Expense: {
      per: 'Group',
      rows: ({ random, size, parentIndex }) =>
        FIXED_GROUPS[parentIndex]?.expenses ??
        random.int(1, 4 * size.perRow - 1),
      // Nothing repeats, as in perf/seed.ts: each read of expenses handles what is due in all groups.
      columns: { recurrenceRule: 'NONE' },
    },
    ExpenseDocument: {
      rows: ({ size }) => size.rows,
      columns: {
        url: ({ ordinal }) => `https://example.com/${ordinal + 1}`,
      },
    },
    ExpensePaidFor: {
      per: 'Expense',
      // Split evenly between some people of the group.
      rows: ({ random, related }) =>
        Math.min(random.int(1, 4), related('Participant').length),
    },
    // Only expenses that repeat have one.
    RecurringExpenseLink: {
      per: 'Expense',
      rows: 0,
    },
  },
}
