<template>
  <div class="space-y-4">
    <ProjectIntegrityTabHeader
      :title="INTEGRITY_TECHNICAL_DETAILS_TITLE"
      :intro="INTEGRITY_TECHNICAL_DETAILS_INTRO"
    />

    <dl :class="INTEGRITY_UI.KPI_GRID">
      <ProjectIntegrityStatTile v-for="stat in stats" :key="stat.key" :stat="stat" />
    </dl>

    <section
      v-if="verifyDetail"
      :class="[INTEGRITY_UI.INNER_CARD, INTEGRITY_TONE_BORDER[checkTone]]"
      :aria-label="INTEGRITY_TECHNICAL_FIELD.VERIFY.label"
    >
      <div class="flex items-start gap-3">
        <ProjectIntegrityToneIcon :tone="checkTone" :icon-path="checkIconPath" />
        <div class="min-w-0">
          <p :class="INTEGRITY_UI.EYEBROW">{{ INTEGRITY_TECHNICAL_FIELD.VERIFY.label }}</p>
          <p class="mt-1 text-[14px] leading-6 text-neutral-700">{{ verifyDetail }}</p>
        </div>
      </div>
    </section>

    <details :class="[INTEGRITY_UI.INNER_CARD, 'group']">
      <summary
        class="flex cursor-pointer list-none items-center justify-between gap-3"
      >
        <span class="flex min-w-0 items-center gap-3">
          <ProjectIntegrityToneIcon
            :tone="TONE_NEUTRAL"
            :icon-path="INTEGRITY_TECHNICAL_CODES_ICON_PATH"
          />
          <span class="min-w-0">
            <span class="block text-[14px] font-semibold text-neutral-950">
              {{ INTEGRITY_TECHNICAL_CODES_TITLE }}
            </span>
            <span class="block text-[12px] leading-5 text-neutral-500">
              {{ INTEGRITY_TECHNICAL_CODES_INTRO }}
            </span>
          </span>
        </span>
        <span
          class="shrink-0 text-neutral-400 transition-transform group-open:rotate-180"
          aria-hidden="true"
        >
          ▾
        </span>
      </summary>

      <div class="mt-3 space-y-3 border-t border-neutral-100 pt-3">
        <div
          v-for="code in codes"
          :key="code.key"
          class="space-y-1"
        >
          <div class="flex items-center justify-between gap-2">
            <p :class="INTEGRITY_UI.STAT_LABEL">{{ code.label }}</p>
            <button
              v-if="code.value"
              type="button"
              :class="INTEGRITY_UI.PILL_BUTTON_SMALL"
              @click="copyValue(code.value, code.key)"
            >
              {{
                copiedKey === code.key
                  ? INTEGRITY_TECHNICAL_COPIED_LABEL
                  : INTEGRITY_TECHNICAL_COPY_LABEL
              }}
            </button>
          </div>
          <p class="break-all rounded-xl bg-neutral-50 px-3 py-2 font-mono text-[12px] text-neutral-800">
            {{ code.value || INTEGRITY_TECHNICAL_EMPTY_VALUE }}
          </p>
        </div>
      </div>
    </details>

    <ProjectIntegrityIndependentVerify
      :batch-id="batchId"
      :ots-proof="otsProof"
      :reloading="reloading"
      @reload="emit('reload')"
    />

    <p class="text-[12px] leading-5 text-neutral-400">{{ INTEGRITY_TECHNICAL_FOOTER }}</p>
  </div>
</template>

<script setup lang="ts">
import ProjectIntegrityIndependentVerify from '~/components/public/ProjectIntegrityIndependentVerify.vue'
import ProjectIntegrityToneIcon from '~/components/public/ProjectIntegrityToneIcon.vue'
import ProjectIntegrityStatTile from '~/components/public/ProjectIntegrityStatTile.vue'
import ProjectIntegrityTabHeader from '~/components/public/ProjectIntegrityTabHeader.vue'
import { useIntegrityCopyValue } from '~/composables/public/useIntegrityCopyValue'
import {
  INTEGRITY_TONE_BORDER,
  INTEGRITY_UI,
} from '~/constants/audit/integrityPanelUi'
import {
  INTEGRITY_TIMELINE_STEP,
  INTEGRITY_TIMELINE_TONE,
} from '~/constants/audit/integrityTimeline'
import { INTEGRITY_TIMELINE_ICON_PATH } from '~/constants/audit/integrityTimelineIcons'
import {
  INTEGRITY_TECHNICAL_CODES_ICON_PATH,
  INTEGRITY_TECHNICAL_CODES_INTRO,
  INTEGRITY_TECHNICAL_CODES_TITLE,
  INTEGRITY_TECHNICAL_COPIED_LABEL,
  INTEGRITY_TECHNICAL_COPY_LABEL,
  INTEGRITY_TECHNICAL_DETAILS_INTRO,
  INTEGRITY_TECHNICAL_DETAILS_TITLE,
  INTEGRITY_TECHNICAL_EMPTY_VALUE,
  INTEGRITY_TECHNICAL_FIELD,
  INTEGRITY_TECHNICAL_FOOTER,
} from '~/constants/audit/integrityTechnicalDetailsCopy'
import { buildIntegrityTechnicalStats } from '~/utils/audit/buildIntegrityTechnicalStats'

const props = defineProps<{
  sealedAt: string | Date | null
  batchId: string | null
  merkleRoot: string | null
  otsProof?: string | null
  sealedCount: number
  activityCount: number
  verifyDetail?: string | null
  historyBatchCount?: number | null
  historyVerifiedCount?: number | null
  reloading?: boolean
}>()

const emit = defineEmits<{
  reload: []
}>()

const { copiedKey, copyValue } = useIntegrityCopyValue()

const TONE_NEUTRAL = INTEGRITY_TIMELINE_TONE.NEUTRAL

// Rose when any saved version did not match, green when every version matches.
const checkTone = computed(() =>
  Math.max((props.historyBatchCount ?? 0) - (props.historyVerifiedCount ?? 0), 0) > 0
    ? INTEGRITY_TIMELINE_TONE.DANGER
    : INTEGRITY_TIMELINE_TONE.SUCCESS
)
const checkIconPath = computed(() =>
  INTEGRITY_TIMELINE_ICON_PATH[
    checkTone.value === INTEGRITY_TIMELINE_TONE.DANGER
      ? INTEGRITY_TIMELINE_STEP.ALTERED
      : INTEGRITY_TIMELINE_STEP.SEALED
  ]
)

const stats = computed(() =>
  buildIntegrityTechnicalStats({
    sealedAt: props.sealedAt,
    sealedCount: props.sealedCount,
    activityCount: props.activityCount,
    historyBatchCount: props.historyBatchCount,
    historyVerifiedCount: props.historyVerifiedCount,
  })
)

const codes = computed(() => [
  { key: 'batch', label: INTEGRITY_TECHNICAL_FIELD.BATCH.label, value: props.batchId },
  { key: 'root', label: INTEGRITY_TECHNICAL_FIELD.ROOT.label, value: props.merkleRoot },
])
</script>
