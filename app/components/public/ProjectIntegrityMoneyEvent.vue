<template>
  <ProjectIntegrityRailItem
    :tone="tone"
    :icon-path="INTEGRITY_MONEY_TRAIL_ICON_PATH[step.kind]"
    :show-connector="showConnector"
  >
    <div class="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 pt-1">
      <p class="text-[14px] font-semibold text-neutral-950">{{ step.label }}</p>
      <p class="text-[14px] font-semibold text-neutral-950">
        {{ formatIntegrityMoney(step.amount) }}
      </p>
    </div>

    <!-- Protected records read green like History; the original budget note is labelled. -->
    <div v-if="step.detail" class="mt-1.5 space-y-1">
      <p v-if="!step.recordId" :class="INTEGRITY_UI.STAT_LABEL">
        {{ FOLLOW_THE_MONEY_BACKGROUND_LABEL }}
      </p>
      <p :class="INTEGRITY_TONE_DETAIL_CARD[detailTone]">{{ step.detail }}</p>
    </div>

    <div class="mt-2 flex flex-wrap items-center gap-1.5">
      <span :class="[INTEGRITY_UI.PILL_BASE, INTEGRITY_TONE_PILL[TONE_NEUTRAL]]">
        {{ FOLLOW_THE_MONEY_RECORDED }}
      </span>
      <span class="text-[12px] text-neutral-400" aria-hidden="true">→</span>
      <span :class="[INTEGRITY_UI.PILL_BASE, INTEGRITY_TONE_PILL[tone]]">
        {{ step.sealedLabel }}
      </span>
    </div>

    <div class="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1">
      <p v-if="step.date" class="text-[12px] text-neutral-400">
        {{ formatIntegrityTimestamp(step.date) }}
      </p>
      <button
        v-if="step.recordId && step.sealed"
        type="button"
        :class="INTEGRITY_UI.PILL_BUTTON_SMALL"
        @click="emit('download-pack', step.kind, step.recordId)"
      >
        {{ SEAL_HISTORY_DOWNLOAD_PACK }}
      </button>
    </div>
  </ProjectIntegrityRailItem>
</template>

<script setup lang="ts">
import ProjectIntegrityRailItem from '~/components/public/ProjectIntegrityRailItem.vue'
import {
  FOLLOW_THE_MONEY_BACKGROUND_LABEL,
  FOLLOW_THE_MONEY_RECORDED,
} from '~/constants/audit/followTheMoneyCopy'
import { INTEGRITY_MONEY_TRAIL_ICON_PATH } from '~/constants/audit/integrityMoneyTrailUi'
import {
  INTEGRITY_TONE_DETAIL_CARD,
  INTEGRITY_TONE_PILL,
  INTEGRITY_UI,
} from '~/constants/audit/integrityPanelUi'
import { INTEGRITY_TIMELINE_TONE } from '~/constants/audit/integrityTimeline'
import { SEAL_HISTORY_DOWNLOAD_PACK } from '~/constants/audit/sealHistoryCopy'
import type { PublicFollowTheMoneyStep } from '~/types/audit/publicIntegrity'
import { formatIntegrityMoney } from '~/utils/audit/formatIntegrityMoney'
import { formatIntegrityTimestamp } from '~/utils/audit/formatIntegrityTimestamp'

const props = defineProps<{
  step: PublicFollowTheMoneyStep
  showConnector: boolean
}>()

const emit = defineEmits<{
  'download-pack': [kind: string, recordId: string]
}>()

const TONE_NEUTRAL = INTEGRITY_TIMELINE_TONE.NEUTRAL

const tone = computed(() =>
  props.step.sealed ? INTEGRITY_TIMELINE_TONE.SUCCESS : INTEGRITY_TIMELINE_TONE.WARNING
)

// The original budget has no record of its own, so its note stays neutral.
const detailTone = computed(() =>
  props.step.recordId ? tone.value : INTEGRITY_TIMELINE_TONE.NEUTRAL
)
</script>
