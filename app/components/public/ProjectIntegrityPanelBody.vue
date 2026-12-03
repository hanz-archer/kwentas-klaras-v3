<template>
  <div class="space-y-4">
    <ProjectIntegrityOverview
      v-if="currentTab === TAB.OVERVIEW"
      :helper-text="state.helperText"
      :stats="stats"
      :alterations="integrity?.alterations || []"
      :is-altered="state.isAltered"
    />

    <ProjectIntegrityTimeline
      v-else-if="currentTab === TAB.TIMELINE"
      :steps="integrity?.timeline || []"
      :is-altered="state.isAltered"
    />

    <ProjectIntegrityMoneyTrail
      v-else-if="currentTab === TAB.MONEY"
      :trail="integrity?.moneyTrail"
      @download-pack="onDownloadPack"
    />

    <ProjectIntegritySealHistory
      v-else-if="currentTab === TAB.HISTORY"
      :entries="integrity?.sealHistory || []"
      :project-id="projectId"
      @download-pack="onDownloadPack"
    />

    <ProjectIntegrityTechnicalDetails
      v-else-if="currentTab === TAB.DETAILS && integrity?.merkleRoot"
      :sealed-at="integrity.sealedAt"
      :batch-id="integrity.batchId"
      :merkle-root="integrity.merkleRoot"
      :ots-proof="integrity.otsProof"
      :sealed-count="integrity.sealedCount"
      :activity-count="integrity.activityCount"
      :verify-detail="integrity.verifyDetail"
      :history-batch-count="integrity.historyBatchCount"
      :history-verified-count="integrity.historyVerifiedCount"
      :reloading="checking"
      @reload="emit('reload-stamp')"
    />

    <p v-if="errorMessage" :class="INTEGRITY_UI.ERROR_TEXT">{{ errorMessage }}</p>
    <p v-if="packError" :class="INTEGRITY_UI.ERROR_TEXT">{{ packError }}</p>
  </div>
</template>

<script setup lang="ts">
import ProjectIntegrityMoneyTrail from '~/components/public/ProjectIntegrityMoneyTrail.vue'
import ProjectIntegrityOverview from '~/components/public/ProjectIntegrityOverview.vue'
import ProjectIntegritySealHistory from '~/components/public/ProjectIntegritySealHistory.vue'
import ProjectIntegrityTechnicalDetails from '~/components/public/ProjectIntegrityTechnicalDetails.vue'
import ProjectIntegrityTimeline from '~/components/public/ProjectIntegrityTimeline.vue'
import { useIntegrityLeafPackDownload } from '~/composables/public/useIntegrityLeafPackDownload'
import { INTEGRITY_PANEL_TAB, type IntegrityPanelTabId } from '~/constants/audit/integrityPanelTabs'
import { INTEGRITY_UI } from '~/constants/audit/integrityPanelUi'
import type { IntegrityOverviewStat, IntegrityPanelState } from '~/types/audit/integrityPanel'
import type { PublicProjectIntegrity } from '~/types/audit/publicIntegrity'

const props = defineProps<{
  integrity: PublicProjectIntegrity | null
  state: IntegrityPanelState
  stats: IntegrityOverviewStat[]
  currentTab: IntegrityPanelTabId
  checking: boolean
  errorMessage: string
  projectId: string
}>()

const emit = defineEmits<{
  'reload-stamp': []
}>()

const TAB = INTEGRITY_PANEL_TAB

const { errorMessage: packError, downloadLeafPack } = useIntegrityLeafPackDownload()

const onDownloadPack = async (kind: string, recordId: string) => {
  await downloadLeafPack(props.projectId, kind, recordId)
}
</script>
