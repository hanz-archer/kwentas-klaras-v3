import { INTEGRITY_CURRENCY_SYMBOL } from '../../constants/audit/integrityPanelCopy'
import { formatCurrency } from '../currency'

/** "₱1,250.00" for the Follow the money tab. */
export const formatIntegrityMoney = (amount: number): string =>
  `${INTEGRITY_CURRENCY_SYMBOL}${formatCurrency(amount)}`
