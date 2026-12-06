import type { PrismaClient } from '@prisma/client'
import { ComputationService } from '../computation/ComputationService'
import {
  buildProjectFinancialSnapshot,
  type ProjectFinancialSnapshot,
} from '../../utils/project/buildProjectFinancialSnapshot'

type EnrichableProject = {
  id?: string | null
  appropriation?: number | null
  [key: string]: unknown
}

export type EnrichedProjectFinancials = EnrichableProject & ProjectFinancialSnapshot

export class ProjectFinancialEnrichmentService {
  private computationService: ComputationService

  constructor(prismaClient?: PrismaClient) {
    this.computationService = new ComputationService(prismaClient)
  }

  async enrichProjects(projects: EnrichableProject[]): Promise<EnrichedProjectFinancials[]> {
    const projectIds = projects
      .map((project) => project.id)
      .filter((id): id is string => Boolean(id))

    const [budgetsMap, obligationsMap, disbursementsMap, approvedDisbursementsMap] =
      await Promise.all([
        this.computationService.calculateTotalAddedBudgetsMap(projectIds),
        this.computationService.calculateTotalObligationsMap(projectIds),
        this.computationService.calculateTotalDisbursementsMap(projectIds),
        this.computationService.calculateApprovedDisbursementsMap(projectIds),
      ])

    const maps = {
      budgetsMap,
      obligationsMap,
      disbursementsMap,
      approvedDisbursementsMap,
    }

    return projects.map((project) => {
      if (!project.id || project.appropriation == null) {
        return {
          ...project,
          utilizationRate: 0,
          totalBudget: 0,
          totalAddedBudget: 0,
          totalObligations: 0,
          totalDisbursements: 0,
          remainingBalance: 0,
        }
      }

      const snapshot = buildProjectFinancialSnapshot(
        { id: project.id, appropriation: project.appropriation },
        maps
      )

      return {
        ...project,
        ...snapshot,
      }
    })
  }
}
