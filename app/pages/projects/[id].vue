<template>
  <div class="min-h-screen bg-slate-50">
    <div class="container mx-auto px-4 sm:px-6 py-8 sm:py-10 max-w-7xl">
      <div class="fixed top-4 right-4 z-50">
        <button
          type="button"
          class="px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors shadow-sm"
          @click="navigateTo('/auth/login')"
        >
          Login to Kwentas Klaras
        </button>
      </div>

      <PublicProjectDetailSkeleton v-if="loading" />

      <div v-else-if="errorMessage" class="max-w-xl mx-auto mt-16 text-center space-y-4">
        <p class="text-lg font-semibold text-gray-900">{{ errorMessage }}</p>
        <NuxtLink to="/" class="inline-flex text-sm font-medium text-blue-600 hover:underline">
          {{ backLabel }}
        </NuxtLink>
      </div>

      <div v-else-if="project" class="space-y-6 pt-10 sm:pt-6">
        <PublicProjectDetailHeader
          :name="project.name"
          :status="project.status"
          :year="project.year"
          :implementing-unit="project.implementingUnit"
        />

        <PublicProjectDetailTabs
          :tabs="tabs"
          :active-tab="activeTab"
          @select="setActiveTab"
        />

        <div v-if="activeTab === TAB.OVERVIEW" class="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:items-start">
          <div class="space-y-6 min-w-0">
            <PublicProjectDetailMeta :items="metaItems" />
            <PublicProjectDetailMoney :financials="project.financials" />
          </div>
          <div class="min-w-0">
            <ProjectUtilizationRateCard
              :rate="project.financials.utilizationRate"
              :utilized-amount="project.financials.utilizedAmount"
              :remaining-amount="project.financials.remainingBalance"
            />
          </div>
        </div>

        <PublicProjectDetailTimeline
          v-else-if="activeTab === TAB.TIMELINE"
          :milestones="timelineMilestones"
          :progress="timelineProgress"
          :days-remaining-label="daysRemainingLabel"
          :start-date="project.startDate"
          :end-date="project.endDate"
          :year="project.year"
          :duration-label="durationLabel"
        />

        <PublicProjectDetailActivityLog
          v-else-if="activeTab === TAB.ACTIVITY"
          :logs="auditLogs"
        />

        <PublicProjectMap
          v-else-if="activeTab === TAB.MAP"
          :latitude="project.latitude"
          :longitude="project.longitude"
        />

        <section v-else-if="activeTab === TAB.INTEGRITY" class="space-y-3">
          <div class="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div class="px-5 sm:px-6 py-4 border-b border-gray-100">
              <h2 class="text-lg font-bold text-gray-900">{{ integritySectionTitle }}</h2>
              <p class="text-xs text-gray-500 mt-0.5">{{ integritySectionSub }}</p>
            </div>
            <div class="p-4 sm:p-6">
              <PublicProjectIntegrityPanel :project-id="project.id" />
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import PublicProjectDetailActivityLog from '~/components/public/ProjectDetailActivityLog.vue'
import PublicProjectDetailHeader from '~/components/public/ProjectDetailHeader.vue'
import PublicProjectDetailMeta from '~/components/public/ProjectDetailMeta.vue'
import PublicProjectDetailMoney from '~/components/public/ProjectDetailMoney.vue'
import PublicProjectDetailTabs from '~/components/public/ProjectDetailTabs.vue'
import PublicProjectDetailTimeline from '~/components/public/ProjectDetailTimeline.vue'
import PublicProjectIntegrityPanel from '~/components/public/ProjectIntegrityPanel.vue'
import PublicProjectMap from '~/components/public/ProjectMap.vue'
import ProjectUtilizationRateCard from '~/components/public/ProjectUtilizationRateCard.vue'
import PublicProjectDetailSkeleton from '~/components/skeletons/public/ProjectDetailSkeleton.vue'
import { usePublicProjectAuditLogs } from '~/composables/public/usePublicProjectAuditLogs'
import { usePublicProjectDetail } from '~/composables/public/usePublicProjectDetail'
import { usePublicProjectDetailTabs } from '~/composables/public/usePublicProjectDetailTabs'
import { usePublicProjectDetailView } from '~/composables/public/usePublicProjectDetailView'
import { usePublicProjectTimelineBridge } from '~/composables/public/usePublicProjectTimelineBridge'
import {
  PUBLIC_PROJECT_DETAIL_BACK_LABEL,
  PUBLIC_PROJECT_DETAIL_SECTION_INTEGRITY,
  PUBLIC_PROJECT_DETAIL_SECTION_INTEGRITY_SUB,
} from '~/constants/public/projectDetailCopy'

definePageMeta({
  layout: false,
})

const route = useRoute()
const projectId = String(route.params.id || '')

const { project, loading, errorMessage, fetchSummary } = usePublicProjectDetail(projectId)
const { metaItems, activities } = usePublicProjectDetailView(project)
const { tabs, activeTab, setActiveTab, TAB } = usePublicProjectDetailTabs()
const { auditLogs } = usePublicProjectAuditLogs(activities)
const {
  timelineProgress,
  timelineMilestones,
  daysRemainingLabel,
  durationLabel,
} = usePublicProjectTimelineBridge(project)

const backLabel = PUBLIC_PROJECT_DETAIL_BACK_LABEL
const integritySectionTitle = PUBLIC_PROJECT_DETAIL_SECTION_INTEGRITY
const integritySectionSub = PUBLIC_PROJECT_DETAIL_SECTION_INTEGRITY_SUB

useSeoMeta({
  title: computed(() =>
    project.value?.name
      ? `${project.value.name} · Kwentas Klaras`
      : 'Project · Kwentas Klaras'
  ),
})

onMounted(async () => {
  await fetchSummary()
})
</script>
