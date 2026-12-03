import type { Ref } from 'vue'
import { useCollapsibleList } from '~/composables/public/useCollapsibleList'
import type { PublicFollowTheMoneyTrail } from '~/types/audit/publicIntegrity'
import { buildIntegrityMoneyTotals } from '~/utils/audit/buildIntegrityMoneyTotals'

/** Totals plus the collapsed/expanded event list for the Follow the money tab. */
export const useIntegrityMoneyTrail = (trail: Ref<PublicFollowTheMoneyTrail | null | undefined>) => {
  const totals = computed(() => buildIntegrityMoneyTotals(trail.value))
  const steps = computed(() => trail.value?.steps ?? [])
  const list = useCollapsibleList(steps)

  return { totals, ...list }
}
