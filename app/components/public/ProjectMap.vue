<template>
  <section class="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
    <div class="px-5 sm:px-6 py-4 border-b border-gray-100 flex items-start gap-3">
      <div class="h-10 w-10 rounded-xl bg-green-50 flex items-center justify-center shrink-0">
        <svg class="h-5 w-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      </div>
      <div>
        <h2 class="text-lg font-bold text-gray-900">{{ title }}</h2>
        <p class="text-xs text-gray-500 mt-0.5">
          {{ hasCoordinates ? subLocated : subEmpty }}
        </p>
      </div>
    </div>

    <div class="p-4 sm:p-5 space-y-3">
      <p v-if="errorMessage" class="text-sm text-red-600">{{ errorMessage }}</p>
      <div
        ref="mapContainer"
        class="w-full h-64 sm:h-80 rounded-xl overflow-hidden border border-gray-200 bg-gray-100 z-0"
      />
      <p v-if="hasCoordinates" class="text-xs text-gray-500 tabular-nums">
        {{ coordsLabel }}:
        {{ latitude?.toFixed(6) }},
        {{ longitude?.toFixed(6) }}
      </p>
      <p v-else class="text-sm text-gray-500">{{ emptyLabel }}</p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { usePublicProjectMap } from '~/composables/map/usePublicProjectMap'
import {
  PUBLIC_PROJECT_MAP_COORDS_LABEL,
  PUBLIC_PROJECT_MAP_EMPTY,
  PUBLIC_PROJECT_MAP_SUB_EMPTY,
  PUBLIC_PROJECT_MAP_SUB_LOCATED,
  PUBLIC_PROJECT_MAP_TITLE,
} from '~/constants/public/projectMapCopy'

const props = defineProps<{
  latitude?: number | null
  longitude?: number | null
}>()

const latitudeRef = computed(() => props.latitude ?? null)
const longitudeRef = computed(() => props.longitude ?? null)

const { mapContainer, hasCoordinates, errorMessage } = usePublicProjectMap(
  latitudeRef,
  longitudeRef
)

const title = PUBLIC_PROJECT_MAP_TITLE
const subLocated = PUBLIC_PROJECT_MAP_SUB_LOCATED
const subEmpty = PUBLIC_PROJECT_MAP_SUB_EMPTY
const emptyLabel = PUBLIC_PROJECT_MAP_EMPTY
const coordsLabel = PUBLIC_PROJECT_MAP_COORDS_LABEL
</script>
