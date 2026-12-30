// @ts-nocheck Only Slowpoke reads this file, so the app's own type check skips it.
/**
 * Rules for the test data. Slowpoke works out the rest from the database's schema:
 * keys, links and types. Change what doesn't look like your real data.
 * Category gets no rows here: It already has rows, which the app's own commands made.
 * _prisma_migrations gets no rows here: It already has rows, which the app's own commands made.
 */
export const data = {
  seed: "slowpoke",
  now: "2026-12-30T00:00:00Z",
  // Keep perRow the same, so that the first rows stay the same and flows work with each size.
  sizes: {
    small: { rows: 100, perRow: 20 },
    full: { rows: 10000, perRow: 20 },
  },
  defaultSize: "small",
  tables: {
    Group: {
      rows: ({ size }) => size.rows,
    },
    Activity: {
      per: "Group",
      rows: ({ random, size }) => random.int(1, 2 * size.perRow - 1),
    },
    Participant: {
      per: "Group",
      rows: ({ random, size }) => random.int(1, 2 * size.perRow - 1),
    },
    Expense: {
      per: "Participant",
      rows: ({ random }) => random.int(1, 3),
    },
    ExpenseDocument: {
      rows: ({ size }) => size.rows,
      columns: {
        url: ({ ordinal }) => `https://example.com/${ordinal + 1}`,
      },
    },
    ExpensePaidFor: {
      per: "Expense",
      rows: 1,
    },
    RecurringExpenseLink: {
      per: "Expense",
      rows: 1,
    },
  },
};
