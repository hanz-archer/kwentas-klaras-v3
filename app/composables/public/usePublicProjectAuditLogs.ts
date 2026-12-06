import type { PublicProjectActivity } from '~/types/public/projectSummary'
import {
  mapPublicActivitiesToAuditLogs,
} from '~/utils/project/mapPublicActivitiesToAuditLogs'

export type { PublicAuditLogItem } from '~/utils/project/mapPublicActivitiesToAuditLogs'
export { mapPublicActivitiesToAuditLogs } from '~/utils/project/mapPublicActivitiesToAuditLogs'

export const usePublicProjectAuditLogs = (
  activities: Ref<PublicProjectActivity[]>
) => {
  const auditLogs = computed(() => mapPublicActivitiesToAuditLogs(activities.value))

  return {
    auditLogs,
  }
}
