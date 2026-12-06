<template>
  <div
    class="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 shadow-sm lg:sticky lg:top-6 lg:z-10 flex flex-col items-center text-center"
  >
    <div class="w-full max-w-sm">
      <p class="text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-600">
        {{ title }}
      </p>
      <p class="mt-2 text-4xl sm:text-[2.75rem] font-bold tabular-nums tracking-tight text-gray-900 leading-none">
        {{ rateLabel }}
      </p>
      <p class="mt-2 text-sm text-gray-500 leading-5">
        {{ subtitle }}
      </p>
    </div>

    <div class="mt-6 w-full max-w-[17rem] sm:max-w-[18rem] mx-auto">
      <PieChartSimple
        :title="''"
        :series="series"
        :options="chartOptions"
      />
    </div>

    <dl class="mt-6 grid w-full max-w-sm grid-cols-1 gap-3 sm:grid-cols-2">
      <div class="rounded-xl border border-emerald-100 bg-emerald-50/80 px-3.5 py-3 text-left">
        <dt class="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wide text-emerald-700">
          <span class="h-2.5 w-2.5 rounded-full bg-emerald-500 shrink-0" aria-hidden="true" />
          {{ utilizedLegend }}
        </dt>
        <dd class="mt-1.5 text-[15px] font-semibold tabular-nums text-emerald-900">
          ₱{{ formatAmount(utilizedAmount) }}
        </dd>
      </div>
      <div class="rounded-xl border border-blue-100 bg-blue-50/80 px-3.5 py-3 text-left">
        <dt class="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wide text-blue-700">
          <span class="h-2.5 w-2.5 rounded-full bg-blue-500 shrink-0" aria-hidden="true" />
          {{ remainingLegend }}
        </dt>
        <dd class="mt-1.5 text-[15px] font-semibold tabular-nums text-blue-900">
          ₱{{ formatAmount(remainingAmount) }}
        </dd>
      </div>
    </dl>
  </div>
</template>

<script setup lang="ts">
import PieChartSimple from '~/components/ui/PieChartSimple.vue'
import {
  UTILIZATION_RATE_CARD_SUBTITLE,
  UTILIZATION_RATE_CARD_TITLE,
  UTILIZATION_RATE_LEGEND_REMAINING,
  UTILIZATION_RATE_LEGEND_UTILIZED,
} from '~/constants/project/utilizationRateCard'
import { buildUtilizationRateChartOptions } from '~/utils/project/buildUtilizationRateChartOptions'
import { useProjectFormatting } from '~/composables/project/useProjectFormatting'

const props = defineProps<{
  rate: number
  utilizedAmount: number
  remainingAmount: number
}>()

const { formatNumber } = useProjectFormatting()

const title = UTILIZATION_RATE_CARD_TITLE
const subtitle = UTILIZATION_RATE_CARD_SUBTITLE
const utilizedLegend = UTILIZATION_RATE_LEGEND_UTILIZED
const remainingLegend = UTILIZATION_RATE_LEGEND_REMAINING
const chartOptions = buildUtilizationRateChartOptions()

const clampRate = (value: number): number => {
  if (Number.isNaN(value)) return 0
  return Math.max(0, Math.min(value, 100))
}

const rateLabel = computed(() => `${clampRate(props.rate).toFixed(1)}%`)

const series = computed(() => {
  const rate = clampRate(props.rate)
  return [rate, 100 - rate]
})

const formatAmount = (value: number): string => formatNumber(Number.isFinite(value) ? value : 0)
</script>
