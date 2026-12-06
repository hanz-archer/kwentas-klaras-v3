import type { ProjectLifecycleStatus } from '~/utils/project/deriveProjectStatus'

export interface PublicProjectFinancialSummary {
  appropriation: number
  totalAddedBudget: number
  totalBudget: number
  totalObligations: number
  totalDisbursements: number
  remainingBalance: number
  utilizationRate: number
  utilizedAmount: number
}

/** Public-safe activity row — no userId / metadata. */
export interface PublicProjectActivity {
  id: string
  action: string
  description: string
  createdAt: string | Date | null
}

export interface PublicProjectSummary {
  id: string
  name: string
  code: string | null
  year: number
  implementingUnit: string | null
  location: string | null
  services: string | null
  remarks: string | null
  startDate: string | Date
  endDate: string | Date
  status: ProjectLifecycleStatus
  latitude: number | null
  longitude: number | null
  financials: PublicProjectFinancialSummary
  activities: PublicProjectActivity[]
}
