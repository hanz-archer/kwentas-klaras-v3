import {
  PROJECT_LIFECYCLE_STATUS,
  type ProjectLifecycleStatus,
} from './deriveProjectStatus'

export const projectStatusBadgeClass = (
  status: ProjectLifecycleStatus
): string => {
  if (status === PROJECT_LIFECYCLE_STATUS.CURRENT) {
    return 'bg-green-100 text-green-800'
  }
  if (status === PROJECT_LIFECYCLE_STATUS.CONTINUING) {
    return 'bg-blue-100 text-blue-800'
  }
  if (status === PROJECT_LIFECYCLE_STATUS.COMPLETED) {
    return 'bg-gray-100 text-gray-800'
  }
  return 'bg-gray-100 text-gray-800'
}
