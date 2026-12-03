<template>
  <div
    :class="[INTEGRITY_UI.BAR, 'border-neutral-200']"
    role="status"
    aria-live="polite"
    :aria-label="INTEGRITY_PANEL_LOADING_TITLE"
  >
    <div class="flex min-w-0 items-center gap-3">
      <span
        class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-neutral-50 ring-1 ring-inset ring-neutral-200"
        aria-hidden="true"
      >
        <span
          class="h-4 w-4 animate-spin rounded-full border-2 border-neutral-200 border-t-neutral-700"
        ></span>
      </span>
      <div class="min-w-0">
        <p :class="INTEGRITY_UI.EYEBROW">{{ INTEGRITY_PANEL_EYEBROW }}</p>
        <p :class="INTEGRITY_UI.BAR_TITLE">{{ INTEGRITY_PANEL_LOADING_TITLE }}</p>
      </div>
    </div>
    <p class="hidden text-[12px] text-neutral-400 sm:block">{{ INTEGRITY_PANEL_LOADING_HINT }}</p>
  </div>
</template>

<script setup lang="ts">
import {
  INTEGRITY_PANEL_EYEBROW,
  INTEGRITY_PANEL_LOADING_HINT,
  INTEGRITY_PANEL_LOADING_TITLE,
} from '~/constants/audit/integrityPanelCopy'
import { INTEGRITY_UI } from '~/constants/audit/integrityPanelUi'
</script>
