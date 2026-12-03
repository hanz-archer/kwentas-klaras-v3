import OpenTimestamps from 'opentimestamps'
import { INTEGRITY_OTS_DETAIL } from '../../../app/constants/audit/integrityOpenTimestampsCopy'
import { confirmOtsOnCalendar } from './confirmOtsOnCalendar'

/**
 * Thin OpenTimestamps wrapper.
 * Stamps a SHA-256 digest (hex) and returns a base64-encoded `.ots` proof.
 */
export const stampDigestHex = async (digestHex: string): Promise<string> => {
  const hash = Buffer.from(digestHex, 'hex')
  if (hash.length !== 32) {
    throw new Error('OpenTimestamps digest must be 32 bytes (SHA-256)')
  }

  const detached = OpenTimestamps.DetachedTimestampFile.fromHash(
    new OpenTimestamps.Ops.OpSHA256(),
    hash
  )

  await OpenTimestamps.stamp(detached)
  const bytes = detached.serializeToBytes()
  return Buffer.from(bytes).toString('base64')
}

/**
 * Check the stamp file matches the digest locally; optionally ask the calendar to confirm.
 * Older saved versions skip the calendar (`confirmOnCalendar: false`) to keep checks fast.
 */
export const verifyDigestHexProof = async (
  digestHex: string,
  otsProofBase64: string,
  options: { confirmOnCalendar?: boolean } = {}
): Promise<{ ok: boolean; detail: string }> => {
  const confirmOnCalendar = options.confirmOnCalendar !== false

  try {
    const hash = Buffer.from(digestHex, 'hex')
    const proofBytes = Buffer.from(otsProofBase64, 'base64')

    const stamped = OpenTimestamps.DetachedTimestampFile.deserialize(proofBytes)
    const original = OpenTimestamps.DetachedTimestampFile.fromHash(
      new OpenTimestamps.Ops.OpSHA256(),
      hash
    )

    // Digest must match before calendar/Bitcoin upgrade
    const stampedDigest = Buffer.from(stamped.fileDigest())
    if (!stampedDigest.equals(hash)) {
      return { ok: false, detail: INTEGRITY_OTS_DETAIL.DIGEST_MISMATCH }
    }

    if (!confirmOnCalendar) {
      return { ok: true, detail: INTEGRITY_OTS_DETAIL.DIGEST_MATCHES }
    }

    const confirmed = await confirmOtsOnCalendar({
      cacheKey: `${digestHex}:${otsProofBase64}`,
      stamped,
      original,
    })

    return {
      ok: true,
      detail: confirmed
        ? INTEGRITY_OTS_DETAIL.CONFIRMED
        : INTEGRITY_OTS_DETAIL.CONFIRMATION_PENDING,
    }
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'OpenTimestamps verify failed'
    console.error('[openTimestampsClient] verify failed', { error: message })
    // Technical message stays in the log; the public only sees plain wording.
    return { ok: false, detail: INTEGRITY_OTS_DETAIL.VERIFY_FAILED }
  }
}
