import { INTEGRITY_ALTERATION_LABEL_SEPARATOR } from '../../constants/audit/integrityAlterationsCopy'

/** "Additional budget · Amount" -> record "Additional budget", field "Amount". */
export const splitAlterationLabel = (label: string): { record: string | null; field: string } => {
  const cut = label.lastIndexOf(INTEGRITY_ALTERATION_LABEL_SEPARATOR)
  if (cut <= 0) {
    return { record: null, field: label }
  }
  return {
    record: label.slice(0, cut),
    field: label.slice(cut + INTEGRITY_ALTERATION_LABEL_SEPARATOR.length),
  }
}
