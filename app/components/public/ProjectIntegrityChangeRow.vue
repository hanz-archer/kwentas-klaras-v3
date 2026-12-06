<template>
  <li :class="INTEGRITY_UI.INNER_CARD">
    <p v-if="parts.record" :class="INTEGRITY_UI.EYEBROW">{{ parts.record }}</p>
    <p class="text-[15px] font-semibold tracking-tight text-neutral-950">{{ parts.field }}</p>

    <div
      class="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:items-center"
    >
      <div
        class="min-w-0 rounded-2xl border border-neutral-200 bg-neutral-50 px-3.5 py-3"
      >
        <span
          class="inline-flex items-center rounded-full bg-neutral-200/80 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-neutral-600"
        >
          {{ INTEGRITY_ALTERATIONS_SEALED_LABEL }}
        </span>
        <p
          class="mt-2 break-words text-[17px] font-semibold leading-snug tracking-tight text-neutral-400 tabular-nums line-through decoration-neutral-300"
        >
          {{ sealedDisplay }}
        </p>
      </div>

      <span
        class="mx-auto flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-400 shadow-sm max-sm:rotate-90"
        aria-hidden="true"
      >
        <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" :d="INTEGRITY_ARROW_RIGHT_PATH" />
        </svg>
      </span>

      <div
        class="min-w-0 rounded-2xl border border-rose-200 bg-rose-50 px-3.5 py-3 ring-1 ring-inset ring-rose-100"
      >
        <span
          class="inline-flex items-center rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-rose-700"
        >
          {{ INTEGRITY_ALTERATIONS_NOW_LABEL }}
        </span>
        <p
          class="mt-2 break-words text-[17px] font-semibold leading-snug tracking-tight text-rose-800 tabular-nums"
        >
          {{ currentDisplay }}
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
import { formatIntegrityAlterationValue } from '~/utils/audit/formatIntegrityAlterationValue'
import { splitAlterationLabel } from '~/utils/audit/splitAlterationLabel'

const props = defineProps<{
  item: PublicIntegrityAlteration
}>()

const parts = computed(() => splitAlterationLabel(props.item.label))

const sealedDisplay = computed(() =>
  formatIntegrityAlterationValue(props.item.sealedValue, {
    fieldKey: props.item.field,
    fieldLabel: parts.value.field,
  })
)

const currentDisplay = computed(() =>
  formatIntegrityAlterationValue(props.item.currentValue, {
    fieldKey: props.item.field,
    fieldLabel: parts.value.field,
  })
)
</script>
