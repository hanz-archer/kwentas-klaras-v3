<template>
  <span
    class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full ring-1 ring-inset"
    :class="INTEGRITY_TONE_ICON[tone]"
    aria-hidden="true"
  >
    <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
      <path stroke-linecap="round" stroke-linejoin="round" :d="iconPath" />
    </svg>
  </span>
</template>

<script setup lang="ts">
import { INTEGRITY_TONE_ICON } from '~/constants/audit/integrityPanelUi'
import type { IntegrityTimelineTone } from '~/constants/audit/integrityTimeline'

defineProps<{
  tone: IntegrityTimelineTone
  iconPath: string
}>()
</script>
