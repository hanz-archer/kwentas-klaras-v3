export interface ProjectFinancialInput {
  id: string
  appropriation: number
}

export interface ProjectFinancialMaps {
  budgetsMap: Map<string, number>
  obligationsMap: Map<string, number>
  disbursementsMap: Map<string, number>
  approvedDisbursementsMap: Map<string, number>
}

export interface ProjectFinancialSnapshot {
  utilizationRate: number
  totalBudget: number
  totalAddedBudget: number
  totalObligations: number
  totalDisbursements: number
  remainingBalance: number
}

export const buildProjectFinancialSnapshot = (
  project: ProjectFinancialInput,
  maps: ProjectFinancialMaps
): ProjectFinancialSnapshot => {
  const totalAddedBudget = maps.budgetsMap.get(project.id) || 0
  const totalObligations = maps.obligationsMap.get(project.id) || 0
  const totalDisbursements = maps.disbursementsMap.get(project.id) || 0
  const approvedDisbursements = maps.approvedDisbursementsMap.get(project.id) || 0
  const totalBudget = project.appropriation + totalAddedBudget
  const remainingBalance = totalBudget - totalDisbursements
  const utilizationRate = totalBudget === 0 ? 0 : (approvedDisbursements / totalBudget) * 100

  return {
    utilizationRate,
    totalBudget,
    totalAddedBudget,
    totalObligations,
    totalDisbursements,
    remainingBalance,
  }
}
