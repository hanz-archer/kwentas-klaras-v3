<template>
  <section class="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
    <div class="px-5 sm:px-6 py-4 border-b border-gray-100 flex items-start gap-3">
      <div class="h-10 w-10 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
        <svg class="h-5 w-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <div>
        <h2 class="text-lg font-bold text-gray-900">{{ sectionTitle }}</h2>
        <p class="text-xs text-gray-500 mt-0.5">{{ sectionSub }}</p>
      </div>
    </div>

    <div class="p-5 sm:p-6 space-y-4">
      <div class="rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 px-5 py-5">
        <p class="text-xs font-semibold uppercase tracking-wide text-blue-700">{{ totalLabel }}</p>
        <p class="mt-2 text-3xl sm:text-4xl font-bold tabular-nums text-blue-950 tracking-tight">
          ₱{{ formatCurrency(financials.totalBudget) }}
        </p>
        <p class="mt-2 text-sm text-blue-800/80">
          Original ₱{{ formatCurrency(financials.appropriation) }}
          <span v-if="financials.totalAddedBudget > 0">
            + additional ₱{{ formatCurrency(financials.totalAddedBudget) }}
          </span>
        </p>
      </div>

      <dl class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div
          v-for="tile in secondaryTiles"
          :key="tile.label"
          :class="['rounded-xl border px-4 py-3.5', tile.tone]"
        >
          <dt class="text-[11px] font-semibold uppercase tracking-wide opacity-80">
            {{ tile.label }}
          </dt>
          <dd class="mt-1.5 text-lg font-bold tabular-nums">
            ₱{{ formatCurrency(tile.amount) }}
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<script setup lang="ts">
import {
  PUBLIC_PROJECT_DETAIL_LABEL_ADDED,
  PUBLIC_PROJECT_DETAIL_LABEL_APPROPRIATION,
  PUBLIC_PROJECT_DETAIL_LABEL_DISBURSED,
  PUBLIC_PROJECT_DETAIL_LABEL_OBLIGATED,
  PUBLIC_PROJECT_DETAIL_LABEL_REMAINING,
  PUBLIC_PROJECT_DETAIL_LABEL_TOTAL,
  PUBLIC_PROJECT_DETAIL_SECTION_MONEY,
  PUBLIC_PROJECT_DETAIL_SECTION_MONEY_SUB,
} from '~/constants/public/projectDetailCopy'
import type { PublicProjectFinancialSummary } from '~/types/public/projectSummary'
import { formatCurrency } from '~/utils/currency'

const props = defineProps<{
  financials: PublicProjectFinancialSummary
}>()

const sectionTitle = PUBLIC_PROJECT_DETAIL_SECTION_MONEY
const sectionSub = PUBLIC_PROJECT_DETAIL_SECTION_MONEY_SUB
const totalLabel = PUBLIC_PROJECT_DETAIL_LABEL_TOTAL

const secondaryTiles = computed(() => [
  {
    label: PUBLIC_PROJECT_DETAIL_LABEL_APPROPRIATION,
    amount: props.financials.appropriation,
    tone: 'border-gray-100 bg-gray-50 text-gray-900',
  },
  {
    label: PUBLIC_PROJECT_DETAIL_LABEL_ADDED,
    amount: props.financials.totalAddedBudget,
    tone: 'border-indigo-100 bg-indigo-50/70 text-indigo-950',
  },
  {
    label: PUBLIC_PROJECT_DETAIL_LABEL_OBLIGATED,
    amount: props.financials.totalObligations,
    tone: 'border-amber-100 bg-amber-50/80 text-amber-950',
  },
  {
    label: PUBLIC_PROJECT_DETAIL_LABEL_DISBURSED,
    amount: props.financials.totalDisbursements,
    tone: 'border-emerald-100 bg-emerald-50/80 text-emerald-950',
  },
  {
    label: PUBLIC_PROJECT_DETAIL_LABEL_REMAINING,
    amount: props.financials.remainingBalance,
    tone: 'border-sky-100 bg-sky-50/80 text-sky-950 sm:col-span-2',
  },
])
</script>
