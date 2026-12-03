import {
  INTEGRITY_PANEL_TAB_LABEL,
  type IntegrityPanelTabId,
} from '../../constants/audit/integrityPanelTabs'
import type { IntegrityTabItem } from '../../types/audit/integrityPanel'

/** Number the available tabs 1..n for the pill nav. */
export const buildIntegrityTabItems = (tabs: IntegrityPanelTabId[]): IntegrityTabItem[] =>
  tabs.map((id, position) => ({
    id,
    label: INTEGRITY_PANEL_TAB_LABEL[id],
    index: position + 1,
  }))
