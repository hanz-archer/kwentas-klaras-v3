<template>
  <div v-if="trail && trail.steps.length" class="space-y-4">
    <ProjectIntegrityTabHeader :title="FOLLOW_THE_MONEY_TITLE" :intro="FOLLOW_THE_MONEY_INTRO" />

    <dl :class="INTEGRITY_UI.KPI_GRID">
      <ProjectIntegrityStatTile v-for="total in totals" :key="total.key" :stat="total" />
    </dl>

    <ol>
      <ProjectIntegrityMoneyEvent
        v-for="(step, index) in visible"
        :key="`${step.kind}-${step.recordId || index}`"
        :step="step"
        :show-connector="index < visible.length - 1 || canToggle"
        @download-pack="(kind, recordId) => emit('download-pack', kind, recordId)"
      />
      <ProjectIntegrityShowMoreToggle
        v-if="canToggle"
        :expanded="expanded"
        :hidden-count="hiddenCount"
        @toggle="toggle"
      />
    </ol>
  </div>
</template>

<script setup lang="ts">
import ProjectIntegrityMoneyEvent from '~/components/public/ProjectIntegrityMoneyEvent.vue'
import ProjectIntegrityShowMoreToggle from '~/components/public/ProjectIntegrityShowMoreToggle.vue'
import ProjectIntegrityStatTile from '~/components/public/ProjectIntegrityStatTile.vue'
import ProjectIntegrityTabHeader from '~/components/public/ProjectIntegrityTabHeader.vue'
import { useIntegrityMoneyTrail } from '~/composables/public/useIntegrityMoneyTrail'
import {
  FOLLOW_THE_MONEY_INTRO,
  FOLLOW_THE_MONEY_TITLE,
} from '~/constants/audit/followTheMoneyCopy'
import { INTEGRITY_UI } from '~/constants/audit/integrityPanelUi'
import type { PublicFollowTheMoneyTrail } from '~/types/audit/publicIntegrity'

const props = defineProps<{
  trail: PublicFollowTheMoneyTrail | null | undefined
}>()

const emit = defineEmits<{
  'download-pack': [kind: string, recordId: string]
}>()

const { totals, expanded, visible, hiddenCount, canToggle, toggle } = useIntegrityMoneyTrail(
  toRef(props, 'trail')
)
</script>
