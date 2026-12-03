import type { AuditIntegrityBatch, ProjectActivity } from '@prisma/client'
import type { ProjectIntegritySnapshot } from './projectIntegritySnapshot'
import type { FinancialDataSealMap } from './parseFinancialDataSeals'
import { verifyBatchIntegrity, type BatchIntegrityVerifyResult } from './verifyBatchIntegrity'

export interface VerifiedProjectBatch {
  batchId: string
  isLatest: boolean
  checkLiveProjectAndFinancial: boolean
  result: BatchIntegrityVerifyResult
}

/**
 * Verify every saved version of a project at the same time.
 * `batches` must be newest first: index 0 is the latest and is the only one
 * compared with live project/money data and confirmed on the calendar.
 */
export const verifyProjectBatches = async (input: {
  projectId: string
  batches: AuditIntegrityBatch[]
  sealedActivities: ProjectActivity[]
  loadBatchActivities: (batchId: string) => Promise<ProjectActivity[]>
  currentProjectDataHash: string | null
  currentProjectSnapshot: ProjectIntegritySnapshot | null
  currentFinancialSeals: FinancialDataSealMap | null
}): Promise<VerifiedProjectBatch[]> =>
  Promise.all(
    input.batches.map(async (historicalBatch, index) => {
      const isLatest = index === 0
      const batchActivities = await input.loadBatchActivities(historicalBatch.id)
      const result = await verifyBatchIntegrity({
        projectId: input.projectId,
        projectActivities: input.sealedActivities.filter(
          (activity) => activity.batchId === historicalBatch.id
        ),
        batchActivities,
        merkleRoot: historicalBatch.merkleRoot,
        otsProof: historicalBatch.otsProof,
        projectDataHashesJson: historicalBatch.projectDataHashes,
        financialDataHashesJson: historicalBatch.financialDataHashes,
        currentProjectDataHash: isLatest ? input.currentProjectDataHash : null,
        currentProjectSnapshot: isLatest ? input.currentProjectSnapshot : null,
        currentFinancialSeals: isLatest ? input.currentFinancialSeals : null,
        checkLiveProjectAndFinancial: isLatest,
        confirmOnCalendar: isLatest,
      })
      return {
        batchId: historicalBatch.id,
        isLatest,
        checkLiveProjectAndFinancial: isLatest,
        result,
      }
    })
  )
