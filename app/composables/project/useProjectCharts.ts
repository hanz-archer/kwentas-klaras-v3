import type { Ref } from 'vue'
import type { Project } from '~/types/project/project'
import {
  BUDGET_CHART_COLOR_EMPTY,
  BUDGET_DISTRIBUTION_COLORS,
  BUDGET_DISTRIBUTION_LABELS,
  UTILIZATION_CHART_COLORS,
  UTILIZATION_CHART_LABELS,
} from '~/constants/project/budgetChartColors'
import { useProjectFormatting } from './useProjectFormatting'

const getTotalBudget = (project: Project | null): number => {
  if (!project) return 0
  return project.appropriation + (project.totalAddedBudget || 0)
}

const formatUtilizationRate = (rate: number): string => {
  if (rate === 0) return '0.00'
  if (rate < 0.01) {
    return rate.toFixed(4)
  }
  return rate.toFixed(2)
}

const formatPercentLabel = (val: number): string => {
  if (val < 0.1) return `${val.toFixed(4)}%`
  if (val < 1) return `${val.toFixed(2)}%`
  return `${val.toFixed(1)}%`
}

export const useProjectCharts = (
  project: Ref<Project | null>,
  approvedDisbursements: Ref<number>
) => {
  const { formatNumber } = useProjectFormatting()

  const pieChartData = computed(() => {
    if (!project.value) return { series: [], options: {} }

    const totalBudget = getTotalBudget(project.value)

    if (totalBudget === 0) {
      return {
        series: [100],
        options: {
          chart: {
            type: 'pie',
            height: 350,
          },
          colors: [BUDGET_CHART_COLOR_EMPTY],
          labels: ['No Budget'],
          legend: {
            position: 'bottom',
          },
          dataLabels: {
            enabled: true,
            formatter: () => '0%',
          },
        },
      }
    }

    const approvedDisbursed = Math.max(0, approvedDisbursements.value)
    const remaining = Math.max(0, totalBudget - approvedDisbursed)
    const approvedPercentage = (approvedDisbursed / totalBudget) * 100
    const remainingPercentage = (remaining / totalBudget) * 100

    return {
      series: [approvedPercentage, remainingPercentage],
      options: {
        chart: {
          type: 'pie',
          height: 350,
        },
        colors: [...BUDGET_DISTRIBUTION_COLORS],
        labels: [...BUDGET_DISTRIBUTION_LABELS],
        legend: {
          position: 'bottom',
        },
        dataLabels: {
          enabled: true,
          formatter: formatPercentLabel,
        },
        tooltip: {
          y: {
            formatter: (val: number) => {
              const amount = totalBudget * (val / 100)
              return `₱${formatNumber(amount)} (${val.toFixed(2)}%)`
            },
          },
        },
      },
    }
  })

  const utilizationChartData = computed(() => {
    if (!project.value) return { series: [], options: {} }

    const totalBudget = getTotalBudget(project.value)

    if (totalBudget === 0) {
      return {
        series: [0, 100],
        options: {
          chart: {
            type: 'pie',
            height: 350,
          },
          colors: [...UTILIZATION_CHART_COLORS],
          labels: [...UTILIZATION_CHART_LABELS],
          legend: {
            position: 'bottom',
          },
          dataLabels: {
            enabled: true,
            formatter: (val: number) => `${val.toFixed(1)}%`,
          },
        },
      }
    }

    const utilized = Math.max(0, approvedDisbursements.value)
    const available = Math.max(0, totalBudget - utilized)
    const utilizationRate = (utilized / totalBudget) * 100
    const availableRate = (available / totalBudget) * 100

    return {
      series: [utilizationRate, availableRate],
      options: {
        chart: {
          type: 'pie',
          height: 350,
        },
        colors: [...UTILIZATION_CHART_COLORS],
        labels: [...UTILIZATION_CHART_LABELS],
        legend: {
          position: 'bottom',
        },
        dataLabels: {
          enabled: true,
          formatter: formatPercentLabel,
        },
        tooltip: {
          y: {
            formatter: (val: number) => {
              const amount = totalBudget * (val / 100)
              return `₱${formatNumber(amount)} (${val.toFixed(2)}%)`
            },
          },
        },
      },
      utilizationRate: formatUtilizationRate(utilizationRate),
    }
  })

  return {
    pieChartData,
    utilizationChartData,
    formatUtilizationRate,
  }
}
