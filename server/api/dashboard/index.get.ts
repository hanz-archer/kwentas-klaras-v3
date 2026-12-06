import { DashboardService } from '../../services/dashboard/DashboardService'
import { withErrorHandler } from '../../utils/errorHandler'

export default defineEventHandler(async (event) => {
  return await withErrorHandler(async () => {
    const dashboardService = new DashboardService()
    const { stats, utilizationData } = await dashboardService.getDashboardData()

    return {
      success: true,
      stats,
      utilizationData,
    }
  }, {
    defaultStatusCode: 500,
    defaultMessage: 'Failed to fetch dashboard data',
  })
})
