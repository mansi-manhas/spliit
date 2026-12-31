// @ts-nocheck Only Slowpoke reads this file, so the app's own type check skips it.
// Slowpoke's init adds the flows that it writes to this list. You can add your own.
import flowAddExpense from './add-expense'
import flowCreateGroup from './create-group'
import flowDeleteExpense from './delete-expense'
import flowEditExpense from './edit-expense'
import flowFilterStatsByDate from './filter-stats-by-date'
import flowLoadMoreActivity from './load-more-activity'
import flowLoadMoreExpenses from './load-more-expenses'
import flowOpenGroups from './open-groups'
import flowOpenGroupsActivity from './open-groups-activity'
import flowOpenGroupsBalances from './open-groups-balances'
import flowOpenGroupsCreate from './open-groups-create'
import flowOpenGroupsEdit from './open-groups-edit'
import flowOpenGroupsExpenses from './open-groups-expenses'
import flowOpenGroupsExpensesCreate from './open-groups-expenses-create'
import flowOpenGroupsExpensesEdit from './open-groups-expenses-edit'
import flowOpenGroupsInformation from './open-groups-information'
import flowOpenGroupsStats from './open-groups-stats'
import flowOpenHome from './open-home'
import flowOpenLargeGroupBalances from './open-large-group-balances'
import flowOpenLargeGroupStats from './open-large-group-stats'
import flowRenameGroup from './rename-group'
import flowSearchExpenses from './search-expenses'
import flowShowCategoryExpenses from './show-category-expenses'
import flowShowRecentGroups from './show-recent-groups'
import flowSwitchToBalances from './switch-to-balances'

export const flows = {
  'add-expense': flowAddExpense,
  'create-group': flowCreateGroup,
  'delete-expense': flowDeleteExpense,
  'edit-expense': flowEditExpense,
  'filter-stats-by-date': flowFilterStatsByDate,
  'load-more-activity': flowLoadMoreActivity,
  'load-more-expenses': flowLoadMoreExpenses,
  'rename-group': flowRenameGroup,
  'search-expenses': flowSearchExpenses,
  'show-category-expenses': flowShowCategoryExpenses,
  'show-recent-groups': flowShowRecentGroups,
  'switch-to-balances': flowSwitchToBalances,
  'open-groups': flowOpenGroups,
  'open-groups-activity': flowOpenGroupsActivity,
  'open-groups-balances': flowOpenGroupsBalances,
  'open-groups-create': flowOpenGroupsCreate,
  'open-groups-edit': flowOpenGroupsEdit,
  'open-groups-expenses': flowOpenGroupsExpenses,
  'open-groups-expenses-create': flowOpenGroupsExpensesCreate,
  'open-groups-expenses-edit': flowOpenGroupsExpensesEdit,
  'open-groups-information': flowOpenGroupsInformation,
  'open-groups-stats': flowOpenGroupsStats,
  'open-large-group-balances': flowOpenLargeGroupBalances,
  'open-large-group-stats': flowOpenLargeGroupStats,
  'open-home': flowOpenHome,
}
