<template>
  <div v-if="steps.length" class="space-y-4">
    <ProjectIntegrityTabHeader
      :title="isAltered ? INTEGRITY_TIMELINE_TITLE_ALTERED : INTEGRITY_TIMELINE_TITLE"
      :intro="isAltered ? INTEGRITY_TIMELINE_INTRO_ALTERED : INTEGRITY_TIMELINE_INTRO"
    />

    <ol>
      <ProjectIntegrityRailItem
        v-for="(step, index) in steps"
        :key="`${step.kind}-${index}`"
        :tone="step.tone"
        :icon-path="INTEGRITY_TIMELINE_ICON_PATH[step.kind]"
        :show-connector="index < steps.length - 1"
      >
        <div class="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 pt-1">
          <p class="text-[14px] font-semibold text-neutral-950">{{ step.label }}</p>
          <p v-if="step.at" class="text-[12px] text-neutral-400">
            {{ formatIntegrityTimestamp(step.at) }}
          </p>
        </div>

        <p v-if="step.detail" :class="[INTEGRITY_TONE_DETAIL_CARD[step.tone], 'mt-1.5']">
          {{ step.detail }}
        </p>
      </ProjectIntegrityRailItem>
    </ol>
  </div>
</template>

<script setup lang="ts">
import ProjectIntegrityRailItem from '~/components/public/ProjectIntegrityRailItem.vue'
import ProjectIntegrityTabHeader from '~/components/public/ProjectIntegrityTabHeader.vue'
import {
  INTEGRITY_TIMELINE_INTRO,
  INTEGRITY_TIMELINE_INTRO_ALTERED,
  INTEGRITY_TIMELINE_TITLE,
  INTEGRITY_TIMELINE_TITLE_ALTERED,
} from '~/constants/audit/integrityPanelCopy'
import { INTEGRITY_TONE_DETAIL_CARD } from '~/constants/audit/integrityPanelUi'
import { INTEGRITY_TIMELINE_ICON_PATH } from '~/constants/audit/integrityTimelineIcons'
import type { PublicIntegrityTimelineStep } from '~/types/audit/publicIntegrity'
import { formatIntegrityTimestamp } from '~/utils/audit/formatIntegrityTimestamp'

defineProps<{
  steps: PublicIntegrityTimelineStep[]
  isAltered: boolean
}>()
</script>
