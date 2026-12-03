import { FOLLOW_THE_MONEY_KIND_APPROPRIATION } from '../../constants/audit/followTheMoneyCopy'
import { INTEGRITY_LEAF_KIND } from '../../constants/audit/integrityLeafKinds'

/** The appropriation step is stored as the project leaf; other kinds map 1:1. */
export const resolveLeafPackKind = (kind: string): string =>
  kind === FOLLOW_THE_MONEY_KIND_APPROPRIATION ? INTEGRITY_LEAF_KIND.PROJECT : kind
