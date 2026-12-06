<template>
  <section class="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
    <div class="px-5 sm:px-6 py-4 border-b border-gray-100 flex items-start gap-3">
      <div class="h-10 w-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
        <svg class="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      </div>
      <div>
        <h2 class="text-lg font-bold text-gray-900">{{ sectionTitle }}</h2>
        <p class="text-xs text-gray-500 mt-0.5">{{ sectionSub }}</p>
      </div>
    </div>
    <div class="p-5 sm:p-6">
      <dl class="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
        <div v-for="item in items" :key="item.label" class="min-w-0">
          <dt class="text-xs font-medium text-gray-500">{{ item.label }}</dt>
          <dd class="mt-1 text-sm sm:text-base font-semibold text-gray-900 break-words whitespace-pre-line">
            {{ item.value }}
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<script setup lang="ts">
import {
  PUBLIC_PROJECT_DETAIL_SECTION_ABOUT,
  PUBLIC_PROJECT_DETAIL_SECTION_ABOUT_SUB,
} from '~/constants/public/projectDetailCopy'

defineProps<{
  items: Array<{ label: string; value: string }>
}>()

const sectionTitle = PUBLIC_PROJECT_DETAIL_SECTION_ABOUT
const sectionSub = PUBLIC_PROJECT_DETAIL_SECTION_ABOUT_SUB
</script>
