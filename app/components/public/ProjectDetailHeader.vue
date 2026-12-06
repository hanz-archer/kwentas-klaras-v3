<template>
  <header class="space-y-4">
    <NuxtLink
      to="/"
      class="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-700"
    >
      <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
      </svg>
      {{ backLabel }}
    </NuxtLink>
    <div class="space-y-3">
      <div class="flex flex-wrap items-center gap-3">
        <span
          :class="[
            'inline-flex items-center px-3 py-1 rounded-lg text-sm font-semibold',
            statusClass,
          ]"
        >
          {{ status }}
        </span>
        <span v-if="year" class="text-sm text-gray-500">{{ year }}</span>
      </div>
      <h1 class="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
        {{ name }}
      </h1>
      <p v-if="implementingUnit" class="text-lg sm:text-xl text-gray-600">
        {{ implementingUnit }}
      </p>
    </div>
  </header>
</template>

<script setup lang="ts">
import { PUBLIC_PROJECT_DETAIL_BACK_LABEL } from '~/constants/public/projectDetailCopy'
import type { ProjectLifecycleStatus } from '~/utils/project/deriveProjectStatus'
import { projectStatusBadgeClass } from '~/utils/project/projectStatusBadgeClass'

const props = defineProps<{
  name: string
  status: ProjectLifecycleStatus
  year: number
  implementingUnit: string | null
}>()

const backLabel = PUBLIC_PROJECT_DETAIL_BACK_LABEL
const statusClass = computed(() => projectStatusBadgeClass(props.status))
</script>
