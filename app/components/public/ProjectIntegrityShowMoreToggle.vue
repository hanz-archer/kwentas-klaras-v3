<template>
  <li class="flex">
    <button
      type="button"
      class="group flex items-center gap-3.5 text-left"
      :aria-expanded="expanded"
      @click="emit('toggle')"
    >
      <span
        class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-neutral-200 bg-white text-neutral-500 transition group-hover:bg-neutral-50"
        aria-hidden="true"
      >
        <svg
          class="h-4 w-4 transition-transform"
          :class="{ 'rotate-180': expanded }"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
        >
          <path stroke-linecap="round" stroke-linejoin="round" :d="INTEGRITY_LIST_CHEVRON_PATH" />
        </svg>
      </span>
      <span class="text-[13px] font-semibold text-neutral-700">
        {{ expanded ? INTEGRITY_LIST_SHOW_FEWER : formatIntegrityListShowMore(hiddenCount) }}
      </span>
    </button>
  </li>
</template>

<script setup lang="ts">
import {
  INTEGRITY_LIST_CHEVRON_PATH,
  INTEGRITY_LIST_SHOW_FEWER,
  formatIntegrityListShowMore,
} from '~/constants/audit/integrityListCopy'

defineProps<{
  expanded: boolean
  hiddenCount: number
}>()

const emit = defineEmits<{
  toggle: []
}>()
</script>
