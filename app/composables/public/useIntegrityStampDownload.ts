import type { Ref } from 'vue'
import { INTEGRITY_STAMP_FILE_PREFIX } from '~/constants/audit/integrityPanelCopy'
import { downloadOtsProof } from '~/utils/audit/downloadOtsProof'

/** Download the `.ots` stamp file for the latest protected snapshot. */
export const useIntegrityStampDownload = (input: {
  batchId: Ref<string | null>
  otsProof: Ref<string | null | undefined>
}) => {
  const downloadStamp = () => {
    if (!input.otsProof.value) {
      return
    }
    const safeId = (input.batchId.value || 'proof').replace(/[^a-zA-Z0-9_-]/g, '')
    try {
      downloadOtsProof(input.otsProof.value, `${INTEGRITY_STAMP_FILE_PREFIX}-${safeId}.ots`)
    } catch (error: unknown) {
      console.error('[useIntegrityStampDownload] download failed', {
        error: error instanceof Error ? error.message : 'unknown',
      })
    }
  }

  return { downloadStamp }
}
