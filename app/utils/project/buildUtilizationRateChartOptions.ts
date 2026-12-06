import {
  UTILIZATION_CHART_COLORS,
  UTILIZATION_CHART_LABELS,
  UTILIZATION_RATE_CHART_HEIGHT_LG_PX,
  UTILIZATION_RATE_CHART_HEIGHT_PX,
  UTILIZATION_RATE_CHART_HEIGHT_SM_PX,
} from '../../constants/project/budgetChartColors'

export type UtilizationRateChartOptions = Record<string, unknown>

export const buildUtilizationRateChartOptions = (): UtilizationRateChartOptions => ({
  chart: {
    type: 'donut',
    height: UTILIZATION_RATE_CHART_HEIGHT_PX,
    animations: {
      enabled: true,
      easing: 'cubicBezier(0.4, 0, 0.2, 1)',
      speed: 1200,
      animateGradually: {
        enabled: true,
        delay: 120,
      },
      dynamicAnimation: {
        enabled: true,
        speed: 500,
      },
    },
    background: 'transparent',
    fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
    toolbar: { show: false },
  },
  labels: [...UTILIZATION_CHART_LABELS],
  colors: [...UTILIZATION_CHART_COLORS],
  legend: {
    show: false,
  },
  plotOptions: {
    pie: {
      expandOnClick: false,
      donut: {
        size: '74%',
        labels: {
          show: false,
        },
      },
    },
  },
  responsive: [
    {
      breakpoint: 1024,
      options: {
        chart: { height: UTILIZATION_RATE_CHART_HEIGHT_LG_PX },
      },
    },
    {
      breakpoint: 640,
      options: {
        chart: { height: UTILIZATION_RATE_CHART_HEIGHT_SM_PX },
      },
    },
  ],
  dataLabels: {
    enabled: false,
  },
  stroke: {
    width: 0,
  },
  tooltip: {
    enabled: true,
    y: {
      formatter: (val: number) => `${val.toFixed(1)}%`,
    },
  },
})
