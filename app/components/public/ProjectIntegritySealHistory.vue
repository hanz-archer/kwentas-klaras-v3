<template>
  <div class="space-y-4">
    <ProjectIntegrityTabHeader :title="SEAL_HISTORY_TITLE" :intro="SEAL_HISTORY_INTRO" />

    <p v-if="!entries.length" :class="INTEGRITY_UI.BODY_TEXT">{{ SEAL_HISTORY_EMPTY }}</p>

    <ol v-else>
      <ProjectIntegritySealEvent
        v-for="(entry, index) in visible"
        :key="entry.batchId"
        :entry="entry"
        :project-id="projectId"
        :show-connector="index < visible.length - 1 || canToggle"
        @download-pack="(kind, recordId) => emit('download-pack', kind, recordId)"
      />
      <ProjectIntegrityShowMoreToggle
        v-if="canToggle"
        :expanded="expanded"
        :hidden-count="hiddenCount"
        @toggle="toggle"
      />
    </ol>
  </div>
</template>

<script setup lang="ts">
import ProjectIntegritySealEvent from '~/components/public/ProjectIntegritySealEvent.vue'
import ProjectIntegrityShowMoreToggle from '~/components/public/ProjectIntegrityShowMoreToggle.vue'
import ProjectIntegrityTabHeader from '~/components/public/ProjectIntegrityTabHeader.vue'
import { useCollapsibleList } from '~/composables/public/useCollapsibleList'
import { INTEGRITY_UI } from '~/constants/audit/integrityPanelUi'
import {
  SEAL_HISTORY_EMPTY,
  SEAL_HISTORY_INTRO,
  SEAL_HISTORY_TITLE,
} from '~/constants/audit/sealHistoryCopy'
import type { PublicSealHistoryEntry } from '~/types/audit/publicIntegrity'

const props = defineProps<{
  entries: PublicSealHistoryEntry[]
  projectId: string
}>()

const emit = defineEmits<{
  'download-pack': [kind: string, recordId: string]
}>()

const { expanded, visible, hiddenCount, canToggle, toggle } = useCollapsibleList(
  toRef(props, 'entries')
)
</script>
