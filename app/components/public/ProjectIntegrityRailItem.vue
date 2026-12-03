<template>
  <li class="relative flex gap-3.5">
    <div class="flex flex-col items-center">
      <span
        class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full ring-1 ring-inset"
        :class="INTEGRITY_TONE_ICON[tone]"
        aria-hidden="true"
      >
        <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" :d="iconPath" />
        </svg>
      </span>
      <span
        v-if="showConnector"
        class="my-1 w-0.5 flex-1 rounded-full"
        :class="INTEGRITY_TONE_CONNECTOR[tone]"
        aria-hidden="true"
      ></span>
    </div>

    <div class="min-w-0 flex-1" :class="showConnector ? 'pb-5' : 'pb-0'">
      <slot />
    </div>
  </li>
</template>

<script setup lang="ts">
import { INTEGRITY_TONE_CONNECTOR, INTEGRITY_TONE_ICON } from '~/constants/audit/integrityPanelUi'
import type { IntegrityTimelineTone } from '~/constants/audit/integrityTimeline'

/** One event on the shared vertical rail (Timeline, Follow the money, History). */
defineProps<{
  tone: IntegrityTimelineTone
  iconPath: string
  showConnector: boolean
}>()
</script>
