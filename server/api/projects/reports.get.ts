import { ProjectService } from '../../services/project/ProjectService'
import { ProjectFinancialEnrichmentService } from '../../services/project/ProjectFinancialEnrichmentService'
import { withErrorHandler } from '../../utils/errorHandler'

export default defineEventHandler(async (event) => {
  return await withErrorHandler(async () => {
    const projectService = new ProjectService()
    const enrichmentService = new ProjectFinancialEnrichmentService()

    const projects = await projectService.list()
    const projectsWithUtilization = await enrichmentService.enrichProjects(projects)

    return {
      success: true,
      projects: projectsWithUtilization,
    }
  }, {
    defaultStatusCode: 500,
    defaultMessage: 'Failed to fetch projects for reports',
  })
})
