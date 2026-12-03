<template>
  <ProjectIntegrityRailItem
    :tone="badge.tone"
    :icon-path="badge.iconPath"
    :show-connector="showConnector"
  >
    <div class="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 pt-1">
      <p class="text-[14px] font-semibold text-neutral-950">
        {{ entry.sealedAt ? formatIntegrityTimestamp(entry.sealedAt) : SEAL_HISTORY_DATE_UNKNOWN }}
      </p>
      <span v-if="entry.isLatest" :class="INTEGRITY_UI.LATEST_BADGE">
        {{ SEAL_HISTORY_LATEST_BADGE }}
      </span>
    </div>

    <p v-if="entry.verifyDetail" :class="[INTEGRITY_TONE_DETAIL_CARD[badge.tone], 'mt-1.5']">
      {{ entry.verifyDetail }}
    </p>

    <div class="mt-2 flex flex-wrap items-center gap-1.5">
      <span :class="[INTEGRITY_UI.PILL_BASE, INTEGRITY_TONE_PILL[TONE_NEUTRAL]]">
        {{ SEAL_HISTORY_SAVED_LABEL }}
      </span>
      <span class="text-[12px] text-neutral-400" aria-hidden="true">→</span>
      <span :class="[INTEGRITY_UI.PILL_BASE, INTEGRITY_TONE_PILL[badge.tone]]">
        {{ badge.label }}
      </span>
    </div>

    <div class="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1">
      <p class="text-[12px] text-neutral-400">{{ formatSealHistoryCoverage(entry.leafCount) }}</p>
      <button
        type="button"
        :class="INTEGRITY_UI.PILL_BUTTON_SMALL"
        @click="emit('download-pack', PROJECT_LEAF_KIND, projectId)"
      >
        {{ SEAL_HISTORY_DOWNLOAD_PACK }}
      </button>
    </div>
  </ProjectIntegrityRailItem>
</template>

<script setup lang="ts">
import ProjectIntegrityRailItem from '~/components/public/ProjectIntegrityRailItem.vue'
import { INTEGRITY_LEAF_KIND } from '~/constants/audit/integrityLeafKinds'
import {
  INTEGRITY_TONE_DETAIL_CARD,
  INTEGRITY_TONE_PILL,
  INTEGRITY_UI,
} from '~/constants/audit/integrityPanelUi'
import { INTEGRITY_TIMELINE_TONE } from '~/constants/audit/integrityTimeline'
import {
  SEAL_HISTORY_DATE_UNKNOWN,
  SEAL_HISTORY_DOWNLOAD_PACK,
  SEAL_HISTORY_LATEST_BADGE,
  SEAL_HISTORY_SAVED_LABEL,
  formatSealHistoryCoverage,
} from '~/constants/audit/sealHistoryCopy'
import type { PublicSealHistoryEntry } from '~/types/audit/publicIntegrity'
import { formatIntegrityTimestamp } from '~/utils/audit/formatIntegrityTimestamp'
import { resolveSealVerifyBadge } from '~/utils/audit/resolveSealVerifyBadge'

const props = defineProps<{
  entry: PublicSealHistoryEntry
  projectId: string
  showConnector: boolean
}>()

const emit = defineEmits<{
  'download-pack': [kind: string, recordId: string]
}>()

const PROJECT_LEAF_KIND = INTEGRITY_LEAF_KIND.PROJECT
const TONE_NEUTRAL = INTEGRITY_TIMELINE_TONE.NEUTRAL

const badge = computed(() => resolveSealVerifyBadge(props.entry.verified))
</script>
