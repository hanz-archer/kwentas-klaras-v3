import type { PrismaClient } from '@prisma/client'
import { ProjectActivityRepository } from '../../repositories/project/ProjectActivityRepository'
import { ProjectRepository } from '../../repositories/project/ProjectRepository'
import { PublicProjectSummarySerializer } from '../../serializers/PublicProjectSummarySerializer'
import { ProjectFinancialEnrichmentService } from '../project/ProjectFinancialEnrichmentService'

export class PublicProjectSummaryService {
  private projectRepository: ProjectRepository
  private activityRepository: ProjectActivityRepository
  private financialEnrichment: ProjectFinancialEnrichmentService

  constructor(
    projectRepository?: ProjectRepository,
    activityRepository?: ProjectActivityRepository,
    financialEnrichment?: ProjectFinancialEnrichmentService,
    prismaClient?: PrismaClient
  ) {
    this.projectRepository = projectRepository || new ProjectRepository(prismaClient)
    this.activityRepository =
      activityRepository || new ProjectActivityRepository(prismaClient)
    this.financialEnrichment =
      financialEnrichment || new ProjectFinancialEnrichmentService(prismaClient)
  }

  async getById(id: string) {
    const project = await this.projectRepository.findById(id)
    if (!project) {
      return null
    }

    const [enrichedList, activities] = await Promise.all([
      this.financialEnrichment.enrichProjects([
        {
          id: project.id,
          appropriation: project.appropriation,
        },
      ]),
      this.activityRepository.findByProjectId(id),
    ])

    const enriched = enrichedList[0]
    if (!enriched) {
      return null
    }

    return PublicProjectSummarySerializer.format(
      project,
      {
        utilizationRate: enriched.utilizationRate,
        totalBudget: enriched.totalBudget,
        totalAddedBudget: enriched.totalAddedBudget,
        totalObligations: enriched.totalObligations,
        totalDisbursements: enriched.totalDisbursements,
        remainingBalance: enriched.remainingBalance,
      },
      activities
    )
  }
}
