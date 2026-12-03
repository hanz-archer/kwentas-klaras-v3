<template>
  <header :class="INTEGRITY_UI.HEADER">
    <div class="flex min-w-0 flex-1 items-start gap-3">
      <ProjectIntegrityToneIcon :tone="state.tone" :icon-path="state.iconPath" />
      <div class="min-w-0">
        <p :class="INTEGRITY_UI.EYEBROW">{{ INTEGRITY_PANEL_EYEBROW }}</p>
        <h2 :class="INTEGRITY_UI.TITLE">{{ state.title }}</h2>
      </div>
    </div>
    <span :class="[INTEGRITY_UI.PILL_BASE, INTEGRITY_TONE_PILL[state.tone]]">
      {{ state.pillLabel }}
    </span>
  </header>
</template>

<script setup lang="ts">
import ProjectIntegrityToneIcon from '~/components/public/ProjectIntegrityToneIcon.vue'
import { INTEGRITY_PANEL_EYEBROW } from '~/constants/audit/integrityPanelCopy'
import { INTEGRITY_TONE_PILL, INTEGRITY_UI } from '~/constants/audit/integrityPanelUi'
import type { IntegrityPanelState } from '~/types/audit/integrityPanel'

defineProps<{
  state: IntegrityPanelState
}>()
</script>
