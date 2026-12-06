import { SuperadminSummaryService } from '../../services/superadmin/SuperadminSummaryService'
import { requireSuperadmin } from '../../utils/requireSuperadmin'
import { withErrorHandler } from '../../utils/errorHandler'

export default defineEventHandler(async (event) => {
  return await withErrorHandler(async () => {
    await requireSuperadmin(event)
    const summary = await new SuperadminSummaryService().getSummary()
    return {
      success: true,
      summary,
    }
  })
})
