import {
  FOLLOW_THE_MONEY_TOTAL_DETAIL,
  formatMoneyShareOfBudget,
} from '../../constants/audit/followTheMoneyCopy'
import { INTEGRITY_MONEY_TOTAL_LABEL } from '../../constants/audit/integrityPanelCopy'
import { INTEGRITY_MONEY_TRAIL_ICON_PATH } from '../../constants/audit/integrityMoneyTrailUi'
import { INTEGRITY_TIMELINE_TONE } from '../../constants/audit/integrityTimeline'
import type { IntegrityOverviewStat } from '../../types/audit/integrityPanel'
import type { PublicFollowTheMoneyTrail } from '../../types/audit/publicIntegrity'
import { formatIntegrityMoney } from './formatIntegrityMoney'

/** Share of the total budget, capped at 100 so over-budget rows still fill the bar. */
const shareOfBudget = (amount: number, totalBudget: number): number =>
  totalBudget > 0 ? Math.min(100, Math.round((amount / totalBudget) * 100)) : 0

/** Total budget, committed (obligations), and paid out (disbursements) for the trail header. */
export const buildIntegrityMoneyTotals = (
  trail: PublicFollowTheMoneyTrail | null | undefined
): IntegrityOverviewStat[] => {
  if (!trail) {
    return []
  }

  const committedRatio = shareOfBudget(trail.obligationTotal, trail.appropriationTotal)
  const paidRatio = shareOfBudget(trail.disbursementTotal, trail.appropriationTotal)

  return [
    {
      key: 'budget',
      label: INTEGRITY_MONEY_TOTAL_LABEL.BUDGET,
      value: formatIntegrityMoney(trail.appropriationTotal),
      detail: FOLLOW_THE_MONEY_TOTAL_DETAIL.BUDGET,
      tone: INTEGRITY_TIMELINE_TONE.NEUTRAL,
      iconPath: INTEGRITY_MONEY_TRAIL_ICON_PATH.appropriation,
    },
    {
      key: 'committed',
      label: INTEGRITY_MONEY_TOTAL_LABEL.COMMITTED,
      value: formatIntegrityMoney(trail.obligationTotal),
      detail:
        trail.obligationTotal <= 0
          ? FOLLOW_THE_MONEY_TOTAL_DETAIL.NOTHING_COMMITTED
          : committedRatio > 0
            ? formatMoneyShareOfBudget(committedRatio)
            : FOLLOW_THE_MONEY_TOTAL_DETAIL.COMMITTED,
      tone: INTEGRITY_TIMELINE_TONE.NEUTRAL,
      ratio: committedRatio,
      iconPath: INTEGRITY_MONEY_TRAIL_ICON_PATH.obligation,
    },
    {
      key: 'paid',
      label: INTEGRITY_MONEY_TOTAL_LABEL.PAID,
      value: formatIntegrityMoney(trail.disbursementTotal),
      detail:
        trail.disbursementTotal <= 0
          ? FOLLOW_THE_MONEY_TOTAL_DETAIL.NOTHING_PAID
          : paidRatio > 0
            ? formatMoneyShareOfBudget(paidRatio)
            : FOLLOW_THE_MONEY_TOTAL_DETAIL.PAID,
      tone: INTEGRITY_TIMELINE_TONE.NEUTRAL,
      ratio: paidRatio,
      iconPath: INTEGRITY_MONEY_TRAIL_ICON_PATH.disbursement,
    },
  ]
}
