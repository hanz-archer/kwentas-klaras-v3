<template>
  <section v-if="alterations.length" class="space-y-3">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <h3 :class="INTEGRITY_UI.SECTION_TITLE">{{ INTEGRITY_ALTERATIONS_TITLE }}</h3>
      <span :class="[INTEGRITY_UI.PILL_BASE, INTEGRITY_TONE_PILL[TONE_DANGER]]">
        {{ formatAlterationCount(alterations.length) }}
      </span>
    </div>

    <ul class="space-y-2.5">
      <ProjectIntegrityChangeRow
        v-for="item in alterations"
        :key="item.field"
        :item="item"
      />
    </ul>
  </section>
</template>

<script setup lang="ts">
import ProjectIntegrityChangeRow from '~/components/public/ProjectIntegrityChangeRow.vue'
import {
  INTEGRITY_ALTERATIONS_TITLE,
  formatAlterationCount,
} from '~/constants/audit/integrityAlterationsCopy'
import { INTEGRITY_TONE_PILL, INTEGRITY_UI } from '~/constants/audit/integrityPanelUi'
import { INTEGRITY_TIMELINE_TONE } from '~/constants/audit/integrityTimeline'
import type { PublicIntegrityAlteration } from '~/types/audit/publicIntegrity'

defineProps<{
  alterations: PublicIntegrityAlteration[]
}>()

const TONE_DANGER = INTEGRITY_TIMELINE_TONE.DANGER
</script>
