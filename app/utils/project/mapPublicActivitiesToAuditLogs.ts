import {
  AUDIT_LOG_STATUS_CLASSES,
  AUDIT_LOG_TITLES,
} from '../../constants/project/auditLogs'
import type { PublicProjectActivity } from '../../types/public/projectSummary'
import { formatPublicProjectDate } from './formatPublicProjectDate'

export interface PublicAuditLogItem {
  id: string
  title: string
  description: string
  time: string
  statusClass: string
}

const titleForAction = (action: string): string => {
  if (action === 'created') return AUDIT_LOG_TITLES.CREATED
  if (action === 'updated') return AUDIT_LOG_TITLES.UPDATED
  if (action === 'started') return AUDIT_LOG_TITLES.STARTED
  if (action === 'end_date_set') return AUDIT_LOG_TITLES.END_DATE_SET
  return action.charAt(0).toUpperCase() + action.slice(1).replace(/_/g, ' ')
}

const statusClassForAction = (action: string): string => {
  if (action === 'created' || action === 'started') {
    return AUDIT_LOG_STATUS_CLASSES.CREATED
  }
  if (action === 'end_date_set') {
    return AUDIT_LOG_STATUS_CLASSES.END_DATE_SET
  }
  return AUDIT_LOG_STATUS_CLASSES.UPDATED
}

export const mapPublicActivitiesToAuditLogs = (
  activities: PublicProjectActivity[]
): PublicAuditLogItem[] => {
  return [...activities]
    .reverse()
    .map((activity) => ({
      id: activity.id,
      title: titleForAction(activity.action || 'updated'),
      description: activity.description || '',
      time: formatPublicProjectDate(activity.createdAt),
      statusClass: statusClassForAction(activity.action || 'updated'),
    }))
}
