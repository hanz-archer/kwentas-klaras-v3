<template>
  <section class="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
    <div class="px-5 sm:px-6 py-4 border-b border-gray-100 flex items-start gap-3">
      <div class="h-10 w-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
        <svg class="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <div>
        <h2 class="text-lg font-bold text-gray-900">{{ sectionTitle }}</h2>
        <p class="text-xs text-gray-500 mt-0.5">{{ sectionSub }}</p>
      </div>
    </div>

    <div class="p-5 sm:p-6 space-y-8">
      <div class="relative space-y-2">
        <template v-for="(milestone, index) in milestones" :key="`${milestone.label}-${index}`">
          <div v-if="milestone.isNewDay" :class="index > 0 ? 'my-4 pt-2 border-t border-gray-100' : 'mb-2'">
            <div class="ml-8 mb-2">
              <span class="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                {{ formatDate(milestone.date) }}
              </span>
            </div>
          </div>
          <div class="relative flex items-center py-2">
            <div
              class="absolute left-4 -translate-x-1/2 w-3.5 h-3.5 rounded-full border-2 border-white shadow z-10"
              :class="milestone.isCurrent ? 'bg-blue-500' : milestone.isPast ? 'bg-emerald-500' : 'bg-gray-200'"
            />
            <div class="ml-8 flex-1">
              <div class="rounded-xl border border-gray-100 bg-gray-50 px-4 py-3">
                <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div class="min-w-0">
                    <p class="text-sm font-semibold text-gray-900">{{ milestone.label }}</p>
                    <p
                      v-if="milestone.isActivity && milestone.description"
                      class="text-xs text-gray-600 mt-0.5"
                    >
                      {{ plainDescription(milestone.description) }}
                    </p>
                  </div>
                  <span
                    :class="[
                      'text-xs font-medium px-2.5 py-1 rounded-full w-fit',
                      milestone.isCurrent
                        ? 'bg-blue-500 text-white'
                        : milestone.isPast
                          ? 'bg-emerald-500 text-white'
                          : 'bg-gray-200 text-gray-700',
                    ]"
                  >
                    {{ formatDate(milestone.date) }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </template>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-6 border-t border-gray-100">
        <div
          v-for="stat in scheduleStats"
          :key="stat.label"
          class="rounded-xl border border-gray-100 bg-gray-50 px-4 py-3"
        >
          <p class="text-[11px] font-semibold uppercase tracking-wide text-gray-500">{{ stat.label }}</p>
          <p class="mt-1 text-sm font-bold text-gray-900">{{ stat.value }}</p>
        </div>
      </div>

      <div class="rounded-2xl bg-gradient-to-r from-blue-50 to-sky-50 border border-blue-100 p-5">
        <div class="flex items-end justify-between gap-4 mb-3">
          <div>
            <p class="text-sm font-bold text-gray-900">{{ scheduleElapsedLabel }}</p>
            <p class="text-xs text-gray-600 mt-1">{{ scheduleElapsedSub }}</p>
            <p v-if="daysRemainingLabel" class="text-xs text-gray-600 mt-1">{{ daysRemainingLabel }}</p>
          </div>
          <p class="text-3xl font-extrabold text-blue-600 tabular-nums">{{ progress }}%</p>
        </div>
        <div class="w-full bg-white/80 rounded-full h-3 overflow-hidden">
          <div
            class="h-full rounded-full bg-gradient-to-r from-blue-500 to-blue-700 transition-all duration-500"
            :style="{ width: `${progress}%` }"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import {
  TIMELINE_SCHEDULE_ELAPSED_LABEL,
  TIMELINE_SCHEDULE_ELAPSED_SUB,
} from '~/constants/project/timelineScheduleCopy'
import {
  PUBLIC_PROJECT_DETAIL_LABEL_DURATION,
  PUBLIC_PROJECT_DETAIL_LABEL_END,
  PUBLIC_PROJECT_DETAIL_LABEL_START,
  PUBLIC_PROJECT_DETAIL_LABEL_YEAR,
  PUBLIC_PROJECT_DETAIL_SECTION_TIMELINE,
  PUBLIC_PROJECT_DETAIL_SECTION_TIMELINE_SUB,
} from '~/constants/public/projectDetailCopy'
import type { TimelineItem } from '~/types/project/timelineItem'
import { formatPublicProjectDate } from '~/utils/project/formatPublicProjectDate'
import { stripHtmlTags } from '~/utils/htmlUtils'

const props = defineProps<{
  milestones: TimelineItem[]
  progress: number
  daysRemainingLabel: string
  startDate: string | Date
  endDate: string | Date
  year: number
  durationLabel: string
}>()

const sectionTitle = PUBLIC_PROJECT_DETAIL_SECTION_TIMELINE
const sectionSub = PUBLIC_PROJECT_DETAIL_SECTION_TIMELINE_SUB
const scheduleElapsedLabel = TIMELINE_SCHEDULE_ELAPSED_LABEL
const scheduleElapsedSub = TIMELINE_SCHEDULE_ELAPSED_SUB

const formatDate = (value: Date | string) => formatPublicProjectDate(value)
const plainDescription = (value: string) => stripHtmlTags(value)

const scheduleStats = computed(() => [
  {
    label: PUBLIC_PROJECT_DETAIL_LABEL_START,
    value: formatPublicProjectDate(props.startDate),
  },
  {
    label: PUBLIC_PROJECT_DETAIL_LABEL_END,
    value: formatPublicProjectDate(props.endDate),
  },
  {
    label: PUBLIC_PROJECT_DETAIL_LABEL_DURATION,
    value: props.durationLabel,
  },
  {
    label: PUBLIC_PROJECT_DETAIL_LABEL_YEAR,
    value: String(props.year),
  },
])
</script>
