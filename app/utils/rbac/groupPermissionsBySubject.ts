import type { PermissionItem } from '~/types/rbac/permission'

export interface PermissionSubjectGroup {
  subject: string
  items: PermissionItem[]
}

export const groupPermissionsBySubject = (
  permissions: PermissionItem[]
): PermissionSubjectGroup[] => {
  const groups = new Map<string, PermissionItem[]>()
  for (const permission of permissions) {
    const current = groups.get(permission.subject) || []
    current.push(permission)
    groups.set(permission.subject, current)
  }
  return [...groups.entries()].map(([subject, items]) => ({ subject, items }))
}
