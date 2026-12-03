export const INTEGRITY_ALTERATIONS_TITLE = 'What changed'
export const INTEGRITY_ALTERATIONS_SEALED_LABEL = 'Before'
export const INTEGRITY_ALTERATIONS_NOW_LABEL = 'Now'

/** Server labels look like "Additional budget · Amount" (record · field). */
export const INTEGRITY_ALTERATION_LABEL_SEPARATOR = ' · '

export const formatAlterationCount = (count: number): string =>
  `${count} ${count === 1 ? 'change' : 'changes'}`
