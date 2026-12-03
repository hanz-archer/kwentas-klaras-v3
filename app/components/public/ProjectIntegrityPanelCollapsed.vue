<template>
  <div
    :class="[INTEGRITY_UI.BAR, INTEGRITY_TONE_BORDER[state.tone]]"
    role="region"
    :aria-label="INTEGRITY_PANEL_REGION_LABEL"
  >
    <div class="flex min-w-0 items-center gap-3">
      <ProjectIntegrityToneIcon :tone="state.tone" :icon-path="state.iconPath" />
      <div class="min-w-0">
        <p :class="INTEGRITY_UI.EYEBROW">{{ INTEGRITY_PANEL_EYEBROW }}</p>
        <p :class="INTEGRITY_UI.BAR_TITLE">{{ state.title }}</p>
      </div>
    </div>
    <button type="button" :class="INTEGRITY_UI.PILL_BUTTON" @click="emit('expand')">
      {{ INTEGRITY_PANEL_EXPAND_LABEL }}
    </button>
  </div>
</template>

<script setup lang="ts">
import ProjectIntegrityToneIcon from '~/components/public/ProjectIntegrityToneIcon.vue'
import {
  INTEGRITY_PANEL_EYEBROW,
  INTEGRITY_PANEL_REGION_LABEL,
} from '~/constants/audit/integrityPanelCopy'
import { INTEGRITY_PANEL_EXPAND_LABEL } from '~/constants/audit/integrityPanelActions'
import { INTEGRITY_TONE_BORDER, INTEGRITY_UI } from '~/constants/audit/integrityPanelUi'
import type { IntegrityPanelState } from '~/types/audit/integrityPanel'

defineProps<{
  state: IntegrityPanelState
}>()

const emit = defineEmits<{
  expand: []
}>()
</script>
