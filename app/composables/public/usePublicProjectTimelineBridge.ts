import type { Project } from '~/types/project/project'
import type { ProjectActivity } from '~/types/project/projectActivity'
import type { PublicProjectSummary } from '~/types/public/projectSummary'
import { useProjectTimeline } from '~/composables/project/useProjectTimeline'
import { formatProjectDuration } from '~/utils/project/formatProjectDuration'

/**
 * Adapts the public summary shape into the shared timeline composable.
 */
export const usePublicProjectTimelineBridge = (
  project: Ref<PublicProjectSummary | null>
) => {
  const timelineProject = computed<Project | null>(() => {
    if (!project.value) {
      return null
    }
    return {
      id: project.value.id,
      name: project.value.name,
      implementingUnit: project.value.implementingUnit || '',
      location: project.value.location || undefined,
      appropriation: project.value.financials.appropriation,
      totalAddedBudget: project.value.financials.totalAddedBudget,
      startDate: project.value.startDate,
      endDate: project.value.endDate,
      year: project.value.year,
      services: project.value.services || '',
      remarks: project.value.remarks || undefined,
      code: project.value.code || undefined,
      latitude: project.value.latitude,
      longitude: project.value.longitude,
    }
  })

  const timelineActivities = computed<ProjectActivity[]>(() => {
    if (!project.value) {
      return []
    }
    return project.value.activities.map((activity) => ({
      id: activity.id,
      projectId: project.value!.id,
      action: activity.action,
      description: activity.description,
      createdAt: activity.createdAt || new Date(0),
    }))
  })

  const { timelineProgress, timelineMilestones, daysRemaining } =
    useProjectTimeline(timelineProject, timelineActivities)

  const durationLabel = computed(() =>
    formatProjectDuration(project.value?.startDate, project.value?.endDate)
  )

  const daysRemainingLabel = computed(() => {
    const days = daysRemaining.value
    if (days === null) return ''
    if (days > 0) return `${days} days remaining`
    if (days === 0) return 'Ends today'
    return `${Math.abs(days)} days overdue`
  })

  return {
    timelineProgress,
    timelineMilestones,
    daysRemaining,
    daysRemainingLabel,
    durationLabel,
  }
}
