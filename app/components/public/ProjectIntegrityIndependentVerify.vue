<template>
  <div :class="[INTEGRITY_UI.INNER_CARD, 'space-y-3']">
    <div>
      <p :class="INTEGRITY_UI.SECTION_TITLE">{{ INTEGRITY_INDEPENDENT_VERIFY_TITLE }}</p>
      <p :class="INTEGRITY_UI.SECTION_INTRO">{{ INTEGRITY_INDEPENDENT_VERIFY_INTRO }}</p>
    </div>

    <ol class="space-y-2">
      <li
        v-for="(step, index) in INTEGRITY_INDEPENDENT_VERIFY_STEPS"
        :key="index"
        class="flex items-start gap-2.5"
      >
        <span
          :class="[INTEGRITY_UI.TAB_INDEX_BASE, 'mt-0.5 bg-neutral-100 text-neutral-600']"
          aria-hidden="true"
        >
          {{ index + 1 }}
        </span>
        <span class="text-[13px] leading-5 text-neutral-700">{{ step }}</span>
      </li>
    </ol>

    <div class="flex flex-wrap items-center gap-2">
      <button
        v-if="otsProof"
        type="button"
        :class="INTEGRITY_UI.PRIMARY_BUTTON"
        @click="downloadStamp"
      >
        {{ INTEGRITY_INDEPENDENT_VERIFY_DOWNLOAD_LABEL }}
      </button>
      <button
        v-else
        type="button"
        :class="INTEGRITY_UI.PRIMARY_BUTTON"
        :disabled="reloading"
        @click="emit('reload')"
      >
        {{ reloading ? INTEGRITY_TECHNICAL_LOADING_LABEL : INTEGRITY_INDEPENDENT_VERIFY_RELOAD_LABEL }}
      </button>
      <a
        :href="OPENTIMESTAMPS_VERIFY_URL"
        target="_blank"
        rel="noopener noreferrer"
        :class="INTEGRITY_UI.PILL_BUTTON"
      >
        {{ INTEGRITY_INDEPENDENT_VERIFY_LINK_LABEL }}
      </a>
    </div>

    <p v-if="!otsProof" class="text-[12px] leading-5 text-amber-800">
      {{ INTEGRITY_INDEPENDENT_VERIFY_MISSING_PROOF }}
      {{ INTEGRITY_INDEPENDENT_VERIFY_MISSING_PROOF_HOW[0] }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { toRef } from 'vue'
import { useIntegrityStampDownload } from '~/composables/public/useIntegrityStampDownload'
import { INTEGRITY_UI } from '~/constants/audit/integrityPanelUi'
import {
  INTEGRITY_INDEPENDENT_VERIFY_DOWNLOAD_LABEL,
  INTEGRITY_INDEPENDENT_VERIFY_INTRO,
  INTEGRITY_INDEPENDENT_VERIFY_LINK_LABEL,
  INTEGRITY_INDEPENDENT_VERIFY_MISSING_PROOF,
  INTEGRITY_INDEPENDENT_VERIFY_MISSING_PROOF_HOW,
  INTEGRITY_INDEPENDENT_VERIFY_RELOAD_LABEL,
  INTEGRITY_INDEPENDENT_VERIFY_STEPS,
  INTEGRITY_INDEPENDENT_VERIFY_TITLE,
  INTEGRITY_TECHNICAL_LOADING_LABEL,
  OPENTIMESTAMPS_VERIFY_URL,
} from '~/constants/audit/integrityTechnicalDetailsCopy'

const props = defineProps<{
  batchId: string | null
  otsProof?: string | null
  reloading?: boolean
}>()

const emit = defineEmits<{
  reload: []
}>()

const { downloadStamp } = useIntegrityStampDownload({
  batchId: toRef(props, 'batchId'),
  otsProof: toRef(props, 'otsProof'),
})
</script>
