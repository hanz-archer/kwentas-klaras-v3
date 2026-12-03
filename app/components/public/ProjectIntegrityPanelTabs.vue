<template>
  <nav :class="INTEGRITY_UI.TAB_NAV" :aria-label="INTEGRITY_PANEL_TABS_LABEL">
    <div :class="INTEGRITY_UI.TAB_SCROLL" role="tablist">
      <button
        v-for="item in items"
        :key="item.id"
        type="button"
        role="tab"
        :aria-selected="activeId === item.id"
        :class="[
          INTEGRITY_UI.TAB_BASE,
          activeId === item.id ? INTEGRITY_UI.TAB_ACTIVE : INTEGRITY_UI.TAB_IDLE,
        ]"
        @click="emit('select', item.id)"
      >
        <span
          :class="[
            INTEGRITY_UI.TAB_INDEX_BASE,
            activeId === item.id ? INTEGRITY_UI.TAB_INDEX_ACTIVE : INTEGRITY_UI.TAB_INDEX_IDLE,
          ]"
          aria-hidden="true"
        >
          {{ item.index }}
        </span>
        {{ item.label }}
      </button>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { INTEGRITY_PANEL_TABS_LABEL } from '~/constants/audit/integrityPanelCopy'
import type { IntegrityPanelTabId } from '~/constants/audit/integrityPanelTabs'
import { INTEGRITY_UI } from '~/constants/audit/integrityPanelUi'
import type { IntegrityTabItem } from '~/types/audit/integrityPanel'

defineProps<{
  items: IntegrityTabItem[]
  activeId: IntegrityPanelTabId
}>()

const emit = defineEmits<{
  select: [tab: IntegrityPanelTabId]
}>()
</script>
