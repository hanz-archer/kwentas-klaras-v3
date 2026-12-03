<template>
  <div :class="[INTEGRITY_UI.KPI_TILE, INTEGRITY_TONE_BORDER[tone]]">
    <ProjectIntegrityToneIcon v-if="stat.iconPath" :tone="tone" :icon-path="stat.iconPath" />

    <dt :class="INTEGRITY_UI.KPI_LABEL">{{ stat.label }}</dt>
    <dd>
      <span :class="[INTEGRITY_UI.KPI_VALUE, 'block']">{{ stat.value }}</span>
      <span v-if="stat.detail" :class="[INTEGRITY_UI.KPI_DETAIL, 'block']">
        {{ stat.detail }}
      </span>

      <span
        v-if="stat.ratio != null"
        :class="[INTEGRITY_UI.KPI_PROGRESS_TRACK, 'block']"
        role="progressbar"
        :aria-valuenow="stat.ratio"
        aria-valuemin="0"
        aria-valuemax="100"
        :aria-label="stat.label"
      >
        <span
          :class="[INTEGRITY_UI.KPI_PROGRESS_FILL, INTEGRITY_TONE_PROGRESS_FILL[tone], 'block']"
          :style="{ width: `${stat.ratio}%` }"
        ></span>
      </span>
    </dd>
  </div>
</template>

<script setup lang="ts">
import ProjectIntegrityToneIcon from '~/components/public/ProjectIntegrityToneIcon.vue'
import {
  INTEGRITY_TONE_BORDER,
  INTEGRITY_TONE_PROGRESS_FILL,
  INTEGRITY_UI,
} from '~/constants/audit/integrityPanelUi'
import { INTEGRITY_TIMELINE_TONE } from '~/constants/audit/integrityTimeline'
import type { IntegrityOverviewStat } from '~/types/audit/integrityPanel'

const props = defineProps<{
  stat: IntegrityOverviewStat
}>()

const tone = computed(() => props.stat.tone ?? INTEGRITY_TIMELINE_TONE.NEUTRAL)
</script>
