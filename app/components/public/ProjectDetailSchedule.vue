<template>
  <section class="rounded-2xl border border-gray-200 bg-white p-4 sm:p-6 shadow-sm">
    <h2 class="text-sm font-semibold uppercase tracking-wide text-gray-500 mb-4">
      {{ sectionTitle }}
    </h2>
    <dl class="grid grid-cols-1 sm:grid-cols-2 gap-5">
      <div>
        <dt class="text-xs font-medium text-gray-500">{{ startLabel }}</dt>
        <dd class="mt-1 text-sm sm:text-base font-semibold text-gray-900">{{ startFormatted }}</dd>
      </div>
      <div>
        <dt class="text-xs font-medium text-gray-500">{{ endLabel }}</dt>
        <dd class="mt-1 text-sm sm:text-base font-semibold text-gray-900">{{ endFormatted }}</dd>
      </div>
    </dl>
  </section>
</template>

<script setup lang="ts">
import {
  PUBLIC_PROJECT_DETAIL_LABEL_END,
  PUBLIC_PROJECT_DETAIL_LABEL_START,
  PUBLIC_PROJECT_DETAIL_SECTION_SCHEDULE,
} from '~/constants/public/projectDetailCopy'
import { formatPublicProjectDate } from '~/utils/project/formatPublicProjectDate'

const props = defineProps<{
  startDate: string | Date
  endDate: string | Date
}>()

const sectionTitle = PUBLIC_PROJECT_DETAIL_SECTION_SCHEDULE
const startLabel = PUBLIC_PROJECT_DETAIL_LABEL_START
const endLabel = PUBLIC_PROJECT_DETAIL_LABEL_END
const startFormatted = computed(() => formatPublicProjectDate(props.startDate))
const endFormatted = computed(() => formatPublicProjectDate(props.endDate))
</script>
