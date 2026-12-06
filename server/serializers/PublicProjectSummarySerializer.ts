import type { Project, ProjectActivity } from '@prisma/client'
import type { PublicProjectSummary } from '../../app/types/public/projectSummary'
import { deriveProjectStatus } from '../../app/utils/project/deriveProjectStatus'
import type { ProjectFinancialSnapshot } from '../utils/project/buildProjectFinancialSnapshot'
import { PublicProjectActivitySerializer } from './PublicProjectActivitySerializer'

type ProjectWithOptionalFields = Project & {
  location?: string | null
  remarks?: string | null
  code?: string | null
  latitude?: number | null
  longitude?: number | null
}

export class PublicProjectSummarySerializer {
  static format(
    project: Project,
    financials: ProjectFinancialSnapshot,
    activities: ProjectActivity[] = []
  ): PublicProjectSummary {
    const row = project as ProjectWithOptionalFields
    const utilizedAmount = Math.max(
      0,
      financials.totalBudget - financials.remainingBalance
    )

    return {
      id: project.id,
      name: project.name,
      code: row.code ?? null,
      year: project.year,
      implementingUnit: project.implementingUnit ?? null,
      location: row.location ?? null,
      services: project.services ?? null,
      remarks: row.remarks ?? null,
      startDate: project.startDate,
      endDate: project.endDate,
      status: deriveProjectStatus(project.startDate, project.endDate),
      latitude: row.latitude ?? null,
      longitude: row.longitude ?? null,
      financials: {
        appropriation: project.appropriation,
        totalAddedBudget: financials.totalAddedBudget,
        totalBudget: financials.totalBudget,
        totalObligations: financials.totalObligations,
        totalDisbursements: financials.totalDisbursements,
        remainingBalance: financials.remainingBalance,
        utilizationRate: financials.utilizationRate,
        utilizedAmount,
      },
      activities: PublicProjectActivitySerializer.list(activities),
    }
  }
}
