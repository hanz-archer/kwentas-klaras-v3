<template>
  <li :class="INTEGRITY_UI.INNER_CARD">
    <p v-if="parts.record" :class="INTEGRITY_UI.EYEBROW">{{ parts.record }}</p>
    <p class="text-[15px] font-semibold text-neutral-950">{{ parts.field }}</p>

    <div class="mt-3 flex flex-col gap-2 sm:flex-row sm:items-stretch">
      <div class="min-w-0 flex-1 rounded-xl bg-neutral-50 px-3 py-2">
        <p :class="INTEGRITY_UI.STAT_LABEL">{{ INTEGRITY_ALTERATIONS_SEALED_LABEL }}</p>
        <p
          class="mt-0.5 break-words text-[14px] font-medium text-neutral-500 line-through decoration-neutral-300"
        >
          {{ item.sealedValue }}
        </p>
      </div>

      <span
        class="flex shrink-0 items-center justify-center text-neutral-300 max-sm:rotate-90"
        aria-hidden="true"
      >
        <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" :d="INTEGRITY_ARROW_RIGHT_PATH" />
        </svg>
      </span>

      <div class="min-w-0 flex-1 rounded-xl bg-rose-50 px-3 py-2 ring-1 ring-inset ring-rose-200">
        <p class="text-[12px] font-medium text-rose-600">{{ INTEGRITY_ALTERATIONS_NOW_LABEL }}</p>
        <p class="mt-0.5 break-words text-[14px] font-semibold text-rose-800">
          {{ item.currentValue }}
        </p>
      </div>
    </div>
  </li>
</template>

<script setup lang="ts">
import {
  INTEGRITY_ALTERATIONS_NOW_LABEL,
  INTEGRITY_ALTERATIONS_SEALED_LABEL,
} from '~/constants/audit/integrityAlterationsCopy'
import { INTEGRITY_ARROW_RIGHT_PATH } from '~/constants/audit/integrityListCopy'
import { INTEGRITY_UI } from '~/constants/audit/integrityPanelUi'
import type { PublicIntegrityAlteration } from '~/types/audit/publicIntegrity'
import { splitAlterationLabel } from '~/utils/audit/splitAlterationLabel'

const props = defineProps<{
  item: PublicIntegrityAlteration
}>()

const parts = computed(() => splitAlterationLabel(props.item.label))
</script>
