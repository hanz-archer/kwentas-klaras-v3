<template>
  <nav class="border-b border-gray-200 -mx-4 sm:mx-0 px-4 sm:px-0 overflow-x-auto" aria-label="Project sections">
    <div class="flex gap-6 min-w-max">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        type="button"
        :class="[
          'whitespace-nowrap py-3.5 px-0.5 border-b-2 text-sm transition-colors',
          activeTab === tab.id
            ? 'border-blue-600 text-blue-600 font-semibold'
            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 font-medium',
        ]"
        @click="$emit('select', tab.id)"
      >
        {{ tab.label }}
      </button>
    </div>
  </nav>
</template>

<script setup lang="ts">
import type { PublicProjectDetailTabId } from '~/constants/public/projectDetailTabs'

defineProps<{
  tabs: ReadonlyArray<{ id: PublicProjectDetailTabId; label: string }>
  activeTab: PublicProjectDetailTabId
}>()

defineEmits<{
  select: [tabId: PublicProjectDetailTabId]
}>()
</script>
