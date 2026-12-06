import { PublicProjectSummaryService } from '../../../../services/public/PublicProjectSummaryService'
import { withErrorHandler } from '../../../../utils/errorHandler'

export default defineEventHandler(async (event) => {
  return await withErrorHandler(async () => {
    const id = getRouterParam(event, 'id')
    if (!id) {
      throw createError({
        statusCode: 400,
        message: 'Project ID is required',
      })
    }

    const summary = await new PublicProjectSummaryService().getById(id)
    if (!summary) {
      throw createError({
        statusCode: 404,
        message: 'Project not found',
      })
    }

    return {
      success: true,
      project: summary,
    }
  }, {
    defaultStatusCode: 500,
    defaultMessage: 'Failed to load public project summary',
  })
})
