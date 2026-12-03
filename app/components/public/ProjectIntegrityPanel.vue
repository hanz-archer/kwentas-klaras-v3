<template>
  <ProjectIntegrityPanelLoading v-if="checking && !integrity" />

  <ProjectIntegrityPanelCollapsed v-else-if="!expanded" :state="state" @expand="expand" />

  <section
    v-else
    :class="[INTEGRITY_UI.CARD, INTEGRITY_TONE_BORDER[state.tone]]"
    :aria-label="INTEGRITY_PANEL_REGION_LABEL"
  >
    <ProjectIntegrityPanelHeader :state="state" />

    <ProjectIntegrityPanelTabs
      v-if="tabItems.length > 1"
      :items="tabItems"
      :active-id="currentTab"
      @select="selectTab"
    />

    <div :class="INTEGRITY_UI.BODY">
      <ProjectIntegrityPanelBody
        :integrity="integrity"
        :state="state"
        :stats="stats"
        :current-tab="currentTab"
        :checking="checking"
        :error-message="errorMessage"
        :project-id="projectId"
        @reload-stamp="recheck"
      />
    </div>

    <footer :class="INTEGRITY_UI.FOOTER">
      <button
        type="button"
        :class="INTEGRITY_UI.PILL_BUTTON"
        :disabled="checking || !projectId"
        @click="recheck"
      >
        {{ checking ? INTEGRITY_PANEL_CHECKING_LABEL : INTEGRITY_PANEL_RECHECK_LABEL }}
      </button>
      <button
        v-if="accordion"
        type="button"
        :class="INTEGRITY_UI.PILL_BUTTON"
        @click="collapse"
      >
        {{ INTEGRITY_PANEL_COLLAPSE_LABEL }}
      </button>
    </footer>
  </section>
</template>

<script setup lang="ts">
import ProjectIntegrityPanelBody from '~/components/public/ProjectIntegrityPanelBody.vue'
import ProjectIntegrityPanelCollapsed from '~/components/public/ProjectIntegrityPanelCollapsed.vue'
import ProjectIntegrityPanelHeader from '~/components/public/ProjectIntegrityPanelHeader.vue'
import ProjectIntegrityPanelLoading from '~/components/public/ProjectIntegrityPanelLoading.vue'
import ProjectIntegrityPanelTabs from '~/components/public/ProjectIntegrityPanelTabs.vue'
import { useProjectIntegrityPanel } from '~/composables/public/useProjectIntegrityPanel'
import {
  INTEGRITY_PANEL_CHECKING_LABEL,
  INTEGRITY_PANEL_COLLAPSE_LABEL,
  INTEGRITY_PANEL_RECHECK_LABEL,
} from '~/constants/audit/integrityPanelActions'
import { INTEGRITY_PANEL_REGION_LABEL } from '~/constants/audit/integrityPanelCopy'
import { INTEGRITY_TONE_BORDER, INTEGRITY_UI } from '~/constants/audit/integrityPanelUi'

const props = withDefaults(
  defineProps<{
    projectId: string
    /** Public carousel: start as a collapsed summary bar. */
    accordion?: boolean
  }>(),
  { accordion: false }
)

const {
  integrity,
  checking,
  errorMessage,
  state,
  tabItems,
  stats,
  expanded,
  currentTab,
  selectTab,
  expand,
  collapse,
  recheck,
} = useProjectIntegrityPanel({
  projectId: toRef(props, 'projectId'),
  startCollapsed: props.accordion,
})
</script>
