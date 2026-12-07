import { readFileSync, existsSync } from 'fs'
import { join } from 'path'
import {
  REPORT_TEMPLATE_ASSET_NAME,
  REPORT_TEMPLATE_STORAGE_BASE,
} from '../../../app/constants/excel/reportTemplate'
import { REPORT_TEMPLATE_BASE64 } from '../../constants/excel/reportTemplateBase64'

const XLSX_ZIP_SIGNATURE = Buffer.from([0x50, 0x4b]) // "PK"

export const isLikelyXlsxBuffer = (buffer: Buffer): boolean =>
  buffer.length > 4 && buffer.subarray(0, 2).equals(XLSX_ZIP_SIGNATURE)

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
  if (typeof raw === 'string') {
    const fromBase64 = Buffer.from(raw, 'base64')
    if (isLikelyXlsxBuffer(fromBase64)) {
      return fromBase64
    }
    return Buffer.from(raw)
  }
  if (typeof raw === 'object') {
    const values = Object.values(raw as Record<string, unknown>)
    if (values.length > 0 && values.every((value) => typeof value === 'number')) {
      return Buffer.from(values as number[])
    }
  }
  return null
}

const loadFromFilesystem = (): Buffer | null => {
  const candidates = [
    join(process.cwd(), 'server', 'templates', REPORT_TEMPLATE_ASSET_NAME),
    join(process.cwd(), 'server', 'assets', 'templates', REPORT_TEMPLATE_ASSET_NAME),
    join(process.cwd(), 'templates', REPORT_TEMPLATE_ASSET_NAME),
  ]

  for (const path of candidates) {
    if (existsSync(path)) {
      return readFileSync(path)
    }
  }
  return null
}

const loadFromServerAssets = async (): Promise<Buffer | null> => {
  try {
    const storage = useStorage(REPORT_TEMPLATE_STORAGE_BASE)
    const keys = [REPORT_TEMPLATE_ASSET_NAME, `templates/${REPORT_TEMPLATE_ASSET_NAME}`]
    for (const key of keys) {
      const raw = await storage.getItemRaw(key)
      const normalized = toBuffer(raw)
      if (normalized && isLikelyXlsxBuffer(normalized)) {
        return normalized
      }
      const item = await storage.getItem(key)
      const fromItem = toBuffer(item)
      if (fromItem && isLikelyXlsxBuffer(fromItem)) {
        return fromItem
      }
    }
  } catch (error: unknown) {
    console.warn('[loadReportTemplate] serverAssets read failed', {
      error: error instanceof Error ? error.message : 'unknown',
    })
  }
  return null
}

/**
 * Loads FDP Form 7 Excel template.
 * Primary: inlined base64 (reliable on Vercel). Fallbacks: Nitro assets, local filesystem.
 */
export const loadReportTemplateBuffer = async (): Promise<Buffer> => {
  const fromInline = Buffer.from(REPORT_TEMPLATE_BASE64, 'base64')
  if (isLikelyXlsxBuffer(fromInline)) {
    return fromInline
  }

  const fromAssets = await loadFromServerAssets()
  if (fromAssets) {
    return fromAssets
  }

  const fromFs = loadFromFilesystem()
  if (fromFs && isLikelyXlsxBuffer(fromFs)) {
    return fromFs
  }

  throw createError({
    statusCode: 500,
    message: 'Excel report template is missing from the server bundle',
  })
}
