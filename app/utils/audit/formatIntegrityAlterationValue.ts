import { INTEGRITY_DIFF_COPY } from '../../constants/audit/integrityDiffCopy'
import {
  INTEGRITY_ALTERATION_MONEY_FIELD_KEYS,
  INTEGRITY_ALTERATION_MONEY_FIELD_LABELS,
} from '../../constants/audit/integrityAlterationMoneyFields'
import { INTEGRITY_CURRENCY_SYMBOL } from '../../constants/audit/integrityPanelCopy'
import { formatIntegrityMoney } from './formatIntegrityMoney'

const SENTINEL_VALUES = new Set<string>([
  '(empty)',
  INTEGRITY_DIFF_COPY.VALUE_REMOVED,
  INTEGRITY_DIFF_COPY.VALUE_NOT_PROTECTED,
])

const looksLikeMoneyNumber = (raw: string): boolean => {
  const trimmed = raw.trim()
  if (!trimmed || SENTINEL_VALUES.has(trimmed)) {
    return false
  }
  if (trimmed.startsWith(INTEGRITY_CURRENCY_SYMBOL)) {
    return true
  }
  // "12", "10,011.99", "100011.99"
  return /^-?\d{1,3}(,\d{3})*(\.\d+)?$|^-?\d+(\.\d+)?$/.test(trimmed)
}

export const isIntegrityMoneyAlteration = (input: {
  fieldKey?: string
  fieldLabel?: string
  value?: string
}): boolean => {
  const key = input.fieldKey?.trim() ?? ''
  const keyTail = key.includes('.') ? key.split('.').pop() ?? key : key
  if (INTEGRITY_ALTERATION_MONEY_FIELD_KEYS.has(keyTail)) {
    return true
  }
  if (input.fieldLabel && INTEGRITY_ALTERATION_MONEY_FIELD_LABELS.has(input.fieldLabel)) {
    return true
  }
  return Boolean(input.value && looksLikeMoneyNumber(input.value))
}

/** Display value for What changed tiles (adds ₱ for money amounts). */
export const formatIntegrityAlterationValue = (
  raw: string,
  options: { fieldKey?: string; fieldLabel?: string } = {}
): string => {
  const trimmed = raw.trim()
  if (!trimmed || SENTINEL_VALUES.has(trimmed)) {
    return trimmed || '(empty)'
  }

  const shouldMoney = isIntegrityMoneyAlteration({
    fieldKey: options.fieldKey,
    fieldLabel: options.fieldLabel,
    value: trimmed,
  })

  if (!shouldMoney) {
    return trimmed
  }

  const numeric = Number(trimmed.replace(/,/g, '').replace(INTEGRITY_CURRENCY_SYMBOL, ''))
  if (!Number.isFinite(numeric)) {
    return trimmed
  }

  return formatIntegrityMoney(numeric)
}
