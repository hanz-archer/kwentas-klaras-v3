import { readFileSync, existsSync } from 'fs'
import { join } from 'path'
import {
  REPORT_TEMPLATE_ASSET_NAME,
  REPORT_TEMPLATE_STORAGE_BASE,
} from '../../../app/constants/excel/reportTemplate'

const toBuffer = (raw: unknown): Buffer | null => {
  if (!raw) {
    return null
  }
  if (Buffer.isBuffer(raw)) {
    return raw
  }
  if (raw instanceof Uint8Array) {
    return Buffer.from(raw)
  }
  if (raw instanceof ArrayBuffer) {
    return Buffer.from(raw)
  }
  return null
}

const loadFromFilesystem = (): Buffer | null => {
  const candidates = [
    join(process.cwd(), 'server', 'templates', REPORT_TEMPLATE_ASSET_NAME),
    join(process.cwd(), 'templates', REPORT_TEMPLATE_ASSET_NAME),
  ]

  for (const path of candidates) {
    if (existsSync(path)) {
      return readFileSync(path)
    }
  }
  return null
}

/**
 * Loads FDP Form 7 Excel template.
 * Prefer Nitro serverAssets (works on Vercel); fall back to local filesystem for dev.
 */
export const loadReportTemplateBuffer = async (): Promise<Buffer> => {
  try {
    const storage = useStorage(REPORT_TEMPLATE_STORAGE_BASE)
    const fromAssets = toBuffer(await storage.getItemRaw(REPORT_TEMPLATE_ASSET_NAME))
    if (fromAssets) {
      return fromAssets
    }
  } catch (error: unknown) {
    console.warn('[loadReportTemplate] serverAssets read failed, trying filesystem', {
      error: error instanceof Error ? error.message : 'unknown',
    })
  }

  const fromFs = loadFromFilesystem()
  if (fromFs) {
    return fromFs
  }

  throw createError({
    statusCode: 500,
    message: 'Excel report template is missing from the server bundle',
  })
}
