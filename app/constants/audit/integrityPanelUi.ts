import {
  INTEGRITY_TIMELINE_TONE,
  type IntegrityTimelineTone,
} from './integrityTimeline'

/**
 * Shared chrome for the public Record check card.
 * Mirrors the Morty Quick Pricer card: white rounded-2xl surface, soft border,
 * muted eyebrow, numbered pill nav, rounded-full actions.
 */
export const INTEGRITY_UI = {
  CARD: 'relative w-full overflow-hidden rounded-2xl border bg-white shadow-sm shadow-neutral-900/5',
  BAR: 'flex w-full items-center justify-between gap-3 rounded-2xl border bg-white px-4 py-3 shadow-sm shadow-neutral-900/5 sm:px-5',
  HEADER: 'flex flex-wrap items-start justify-between gap-3 px-4 py-4 sm:px-6',
  BODY: 'space-y-4 px-4 py-4 sm:px-6',
  FOOTER:
    'flex flex-wrap items-center justify-end gap-2 border-t border-neutral-100 px-4 py-3 sm:px-6',
  EYEBROW: 'text-[12px] font-medium tracking-wide text-neutral-400',
  TITLE: 'mt-1 text-xl font-semibold leading-snug tracking-tight text-neutral-950 sm:text-[22px]',
  BAR_TITLE: 'mt-0.5 truncate text-[14px] font-medium text-neutral-900',
  SECTION_TITLE: 'text-[15px] font-semibold text-neutral-950',
  SECTION_INTRO: 'mt-0.5 text-[13px] leading-5 text-neutral-500',
  BODY_TEXT: 'text-[14px] leading-6 text-neutral-600',
  PILL_BUTTON:
    'shrink-0 rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-[13px] font-medium text-neutral-800 transition hover:bg-neutral-50 disabled:cursor-not-allowed disabled:opacity-50',
  PILL_BUTTON_SMALL:
    'rounded-full border border-neutral-200 bg-white px-3 py-1 text-[12px] font-medium text-neutral-800 transition hover:bg-neutral-50',
  PRIMARY_BUTTON:
    'rounded-full bg-neutral-900 px-3.5 py-1.5 text-[13px] font-medium text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-50',
  INNER_CARD: 'rounded-xl border border-neutral-200 bg-white p-4 shadow-sm shadow-neutral-900/5',
  STAT_GRID: 'grid grid-cols-[repeat(auto-fit,minmax(11rem,1fr))] gap-3',
  STAT_TILE: 'rounded-xl border border-dashed border-neutral-200 bg-neutral-50 px-3.5 py-3',
  STAT_LABEL: 'text-[12px] font-medium text-neutral-500',
  STAT_VALUE: 'mt-0.5 text-[14px] font-semibold text-neutral-900',
  KPI_GRID: 'grid gap-3 sm:grid-cols-3',
  KPI_TILE:
    'flex h-full flex-col rounded-2xl border bg-white p-4 shadow-sm shadow-neutral-900/5',
  KPI_LABEL: 'mt-3 text-[11px] font-semibold uppercase tracking-wide text-neutral-400',
  KPI_VALUE: 'mt-1 text-[17px] font-semibold leading-tight tracking-tight text-neutral-950',
  KPI_DETAIL: 'mt-1 text-[12px] leading-5 text-neutral-500',
  KPI_PROGRESS_TRACK: 'mt-3 h-1.5 overflow-hidden rounded-full bg-neutral-100',
  KPI_PROGRESS_FILL: 'h-full rounded-full',
  DETAIL_CARD: 'break-words rounded-xl bg-neutral-50 px-3 py-2 text-[13px] leading-5 text-neutral-700',
  DETAIL_CARD_SUCCESS:
    'break-words rounded-xl bg-emerald-50 px-3 py-2 text-[13px] font-medium leading-5 text-emerald-800',
  DETAIL_CARD_WARNING:
    'break-words rounded-xl bg-amber-50 px-3 py-2 text-[13px] font-medium leading-5 text-amber-800',
  DETAIL_CARD_DANGER:
    'break-words rounded-xl bg-rose-50 px-3 py-2 text-[13px] font-medium leading-5 text-rose-800',
  ERROR_TEXT: 'text-[13px] font-medium text-rose-700',
  PILL_BASE:
    'inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-[11px] font-medium ring-1 ring-inset',
  TAB_NAV: 'border-t border-neutral-100 px-4 py-3 sm:px-6',
  TAB_SCROLL:
    'flex gap-1.5 overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
  TAB_BASE:
    'inline-flex shrink-0 items-center gap-2 rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors',
  TAB_ACTIVE: 'bg-neutral-900 text-white',
  TAB_IDLE: 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200 hover:text-neutral-900',
  TAB_INDEX_BASE:
    'inline-flex h-[1.125rem] w-[1.125rem] items-center justify-center rounded-full text-[11px] font-semibold',
  TAB_INDEX_ACTIVE: 'bg-white/20 text-white',
  TAB_INDEX_IDLE: 'bg-white text-neutral-500',
  LATEST_BADGE:
    'inline-flex items-center rounded-full bg-sky-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-sky-800',
} as const

/** Card / bar border by tone. */
export const INTEGRITY_TONE_BORDER: Record<IntegrityTimelineTone, string> = {
  [INTEGRITY_TIMELINE_TONE.NEUTRAL]: 'border-neutral-200',
  [INTEGRITY_TIMELINE_TONE.SUCCESS]: 'border-neutral-200',
  [INTEGRITY_TIMELINE_TONE.WARNING]: 'border-amber-200',
  [INTEGRITY_TIMELINE_TONE.DANGER]: 'border-rose-200',
}

/** Round icon chip by tone. */
export const INTEGRITY_TONE_ICON: Record<IntegrityTimelineTone, string> = {
  [INTEGRITY_TIMELINE_TONE.NEUTRAL]: 'bg-neutral-100 text-neutral-500 ring-neutral-200',
  [INTEGRITY_TIMELINE_TONE.SUCCESS]: 'bg-emerald-50 text-emerald-600 ring-emerald-200',
  [INTEGRITY_TIMELINE_TONE.WARNING]: 'bg-amber-50 text-amber-600 ring-amber-200',
  [INTEGRITY_TIMELINE_TONE.DANGER]: 'bg-rose-50 text-rose-600 ring-rose-200',
}

/** Status pill by tone. */
export const INTEGRITY_TONE_PILL: Record<IntegrityTimelineTone, string> = {
  [INTEGRITY_TIMELINE_TONE.NEUTRAL]: 'bg-neutral-50 text-neutral-500 ring-neutral-200',
  [INTEGRITY_TIMELINE_TONE.SUCCESS]: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  [INTEGRITY_TIMELINE_TONE.WARNING]: 'bg-amber-50 text-amber-800 ring-amber-200',
  [INTEGRITY_TIMELINE_TONE.DANGER]: 'bg-rose-50 text-rose-700 ring-rose-200',
}

/** Connector line between timeline steps, tinted by the step above it. */
export const INTEGRITY_TONE_CONNECTOR: Record<IntegrityTimelineTone, string> = {
  [INTEGRITY_TIMELINE_TONE.NEUTRAL]: 'bg-neutral-200',
  [INTEGRITY_TIMELINE_TONE.SUCCESS]: 'bg-emerald-200',
  [INTEGRITY_TIMELINE_TONE.WARNING]: 'bg-amber-200',
  [INTEGRITY_TIMELINE_TONE.DANGER]: 'bg-rose-200',
}

/** Status detail card by tone (green when it matches, rose when changed). */
export const INTEGRITY_TONE_DETAIL_CARD: Record<IntegrityTimelineTone, string> = {
  [INTEGRITY_TIMELINE_TONE.NEUTRAL]: INTEGRITY_UI.DETAIL_CARD,
  [INTEGRITY_TIMELINE_TONE.SUCCESS]: INTEGRITY_UI.DETAIL_CARD_SUCCESS,
  [INTEGRITY_TIMELINE_TONE.WARNING]: INTEGRITY_UI.DETAIL_CARD_WARNING,
  [INTEGRITY_TIMELINE_TONE.DANGER]: INTEGRITY_UI.DETAIL_CARD_DANGER,
}

/** KPI progress bar fill by tone. */
export const INTEGRITY_TONE_PROGRESS_FILL: Record<IntegrityTimelineTone, string> = {
  [INTEGRITY_TIMELINE_TONE.NEUTRAL]: 'bg-neutral-400',
  [INTEGRITY_TIMELINE_TONE.SUCCESS]: 'bg-emerald-500',
  [INTEGRITY_TIMELINE_TONE.WARNING]: 'bg-amber-500',
  [INTEGRITY_TIMELINE_TONE.DANGER]: 'bg-rose-500',
}
