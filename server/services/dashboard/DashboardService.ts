import { UserRepository } from '../../repositories/user/UserRepository'
import { ProjectRepository } from '../../repositories/project/ProjectRepository'
import { ObligationRepository } from '../../repositories/obligation/ObligationRepository'
import { DisbursementRepository } from '../../repositories/disbursement/DisbursementRepository'
import { ProjectActivityRepository } from '../../repositories/project/ProjectActivityRepository'
import { ComputationService } from '../computation/ComputationService'
import { ProjectActivitySerializer } from '../../serializers/ProjectActivitySerializer'
import type { PrismaClient } from '@prisma/client'
import { prisma } from '../../lib/prisma'
import type { DashboardStats, UtilizationRateData } from '../../types/dashboard/dashboard'

export class DashboardService {
  private userRepo: UserRepository
  private projectRepo: ProjectRepository
  private obligationRepo: ObligationRepository
  private disbursementRepo: DisbursementRepository
  private activityRepo: ProjectActivityRepository
  private computationService: ComputationService

  constructor(prismaClient?: PrismaClient) {
    const client = prismaClient || prisma
    this.userRepo = new UserRepository(client)
    this.projectRepo = new ProjectRepository(client)
    this.obligationRepo = new ObligationRepository(client)
    this.disbursementRepo = new DisbursementRepository(client)
    this.activityRepo = new ProjectActivityRepository(client)
    this.computationService = new ComputationService(client)
  }

  async getDashboardData(): Promise<{
    stats: DashboardStats
    utilizationData: UtilizationRateData[]
  }> {
    const [totalUsers, projects, totalObligations, disbursements, activities] = await Promise.all([
      this.userRepo.countActive(),
      this.projectRepo.findAll(),
      this.obligationRepo.sumAllAmounts(),
      this.disbursementRepo.findAll(),
      this.activityRepo.findRecent(10),
    ])

    const projectsWithData = projects.filter((project) => project.id && project.appropriation != null)
    const projectIds = projectsWithData.map((project) => project.id)
    const budgetsMap = await this.computationService.calculateTotalAddedBudgetsMap(projectIds)

    const approvedDisbursementsMap = new Map<string, number>()
    let totalApprovedDisbursements = 0
    for (const disbursement of disbursements) {
      if (disbursement.status !== 'approved') {
        continue
      }
      totalApprovedDisbursements += disbursement.amount || 0
      const current = approvedDisbursementsMap.get(disbursement.projectId) || 0
      approvedDisbursementsMap.set(
        disbursement.projectId,
        current + (disbursement.amount || 0)
      )
    }

    const totalBudget = projects.reduce((sum, project) => {
      const addedBudget = budgetsMap.get(project.id) || 0
      return sum + (project.appropriation || 0) + addedBudget
    }, 0)

    const utilizationRatesMap = await this.computationService.calculateUtilizationRatesMap(
      projectsWithData.map((project) => ({
        id: project.id,
        appropriation: project.appropriation,
      })),
      budgetsMap,
      approvedDisbursementsMap
    )

    let totalUtilization = 0
    projectsWithData.forEach((project) => {
      totalUtilization += utilizationRatesMap.get(project.id) || 0
    })
    const utilizationRate =
      projectsWithData.length > 0 ? totalUtilization / projectsWithData.length : 0

    const recentActivities = activities
      .filter(
        (activity): activity is typeof activity & { createdAt: Date } => activity.createdAt !== null
      )
      .map((activity) => {
        const formatted = ProjectActivitySerializer.format(activity)
        return {
          id: formatted.id,
          projectId: formatted.projectId,
          action: formatted.action,
          description: formatted.description,
          createdAt: formatted.createdAt as Date,
        }
      })

    const utilizationRates = Array.from(utilizationRatesMap.values())
    const active = utilizationRates.filter((rate) => rate >= 50 && rate < 100).length
    const idle = utilizationRates.filter((rate) => rate < 50).length
    const overUtilized = utilizationRates.filter((rate) => rate >= 100).length
    const total = active + idle + overUtilized

    let utilizationData: UtilizationRateData[]
    if (total === 0) {
      utilizationData = [
        { label: 'Active', value: 0, color: '#2563EB' },
        { label: 'Idle', value: 0, color: '#22C98D' },
        { label: 'Over-Utilized', value: 0, color: '#F59E0B' },
      ]
    } else {
      const activePercent = Math.round((active / total) * 100)
      const idlePercent = Math.round((idle / total) * 100)
      const overUtilizedPercent = 100 - activePercent - idlePercent
      utilizationData = [
        { label: 'Active (50-99%)', value: activePercent, color: '#2563EB' },
        { label: 'Idle (<50%)', value: idlePercent, color: '#22C98D' },
        { label: 'Over-Utilized (≥100%)', value: overUtilizedPercent, color: '#F59E0B' },
      ]
    }

    return {
      stats: {
        totalUsers,
        activeProjects: projects.length,
        totalBudget,
        totalApprovedDisbursements,
        totalObligations,
        utilizationRate: Number(utilizationRate.toFixed(2)),
        recentActivities,
      },
      utilizationData,
    }
  }
}
