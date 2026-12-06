<template>
  <section class="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
    <div class="px-5 sm:px-6 py-4 border-b border-gray-100 flex items-start gap-3">
      <div class="h-10 w-10 rounded-xl bg-violet-50 flex items-center justify-center shrink-0">
        <svg class="h-5 w-5 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <div>
        <h2 class="text-lg font-bold text-gray-900">{{ sectionTitle }}</h2>
        <p class="text-xs text-gray-500 mt-0.5">{{ sectionSub }}</p>
      </div>
    </div>

    <div class="p-5 sm:p-6">
      <div v-if="logs.length === 0" class="text-center py-12">
        <div class="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gray-100 mb-3">
          <svg class="w-7 h-7 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <p class="text-sm font-medium text-gray-900">{{ emptyTitle }}</p>
        <p class="text-xs text-gray-500 mt-1">{{ emptyHint }}</p>
      </div>

      <div v-else class="relative">
        <div class="absolute left-3.5 top-1 bottom-1 w-0.5 bg-gray-200" aria-hidden="true" />
        <ul class="space-y-4">
          <li
            v-for="log in logs"
            :key="log.id"
            class="relative pl-10"
          >
            <span
              class="absolute left-2.5 top-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full border-2 border-white shadow-sm"
              :class="log.statusClass"
            />
            <div class="rounded-xl border border-gray-100 bg-gray-50 px-4 py-3">
              <p class="text-sm font-semibold text-gray-900">{{ log.title }}</p>
              <p v-if="log.description" class="text-xs text-gray-600 mt-1 whitespace-pre-line">
                {{ log.description }}
              </p>
              <p class="text-xs text-gray-400 mt-2">{{ log.time }}</p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import {
  PUBLIC_PROJECT_DETAIL_ACTIVITY_EMPTY,
  PUBLIC_PROJECT_DETAIL_ACTIVITY_EMPTY_HINT,
  PUBLIC_PROJECT_DETAIL_SECTION_ACTIVITY,
  PUBLIC_PROJECT_DETAIL_SECTION_ACTIVITY_SUB,
} from '~/constants/public/projectDetailCopy'
import type { PublicAuditLogItem } from '~/composables/public/usePublicProjectAuditLogs'

defineProps<{
  logs: PublicAuditLogItem[]
}>()

const sectionTitle = PUBLIC_PROJECT_DETAIL_SECTION_ACTIVITY
const sectionSub = PUBLIC_PROJECT_DETAIL_SECTION_ACTIVITY_SUB
const emptyTitle = PUBLIC_PROJECT_DETAIL_ACTIVITY_EMPTY
const emptyHint = PUBLIC_PROJECT_DETAIL_ACTIVITY_EMPTY_HINT
</script>
