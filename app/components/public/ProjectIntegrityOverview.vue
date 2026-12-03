<template>
  <div class="space-y-4">
    <p :class="INTEGRITY_UI.BODY_TEXT">{{ helperText }}</p>

    <ProjectIntegrityAlterations v-if="isAltered" :alterations="alterations" />

    <dl v-if="stats.length" :class="INTEGRITY_UI.KPI_GRID">
      <ProjectIntegrityStatTile v-for="stat in stats" :key="stat.key" :stat="stat" />
    </dl>
  </div>
</template>

<script setup lang="ts">
import ProjectIntegrityAlterations from '~/components/public/ProjectIntegrityAlterations.vue'
import ProjectIntegrityStatTile from '~/components/public/ProjectIntegrityStatTile.vue'
import { INTEGRITY_UI } from '~/constants/audit/integrityPanelUi'
import type { IntegrityOverviewStat } from '~/types/audit/integrityPanel'
import type { PublicIntegrityAlteration } from '~/types/audit/publicIntegrity'

defineProps<{
  helperText: string
  stats: IntegrityOverviewStat[]
  alterations: PublicIntegrityAlteration[]
  isAltered: boolean
}>()
</script>
