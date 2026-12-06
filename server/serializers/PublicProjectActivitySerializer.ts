import type { ProjectActivity } from '@prisma/client'
import { stripHtmlTags } from '../../app/utils/htmlUtils'
import type { PublicProjectActivity } from '../../app/types/public/projectSummary'

const PUBLIC_ACTIVITY_LIMIT = 100

export class PublicProjectActivitySerializer {
  static format(activity: ProjectActivity): PublicProjectActivity {
    return {
      id: activity.id,
      action: activity.action,
      description: stripHtmlTags(activity.description || ''),
      createdAt: activity.createdAt,
    }
  }

  static list(activities: ProjectActivity[]): PublicProjectActivity[] {
    const sorted = [...activities].sort((a, b) => {
      const aTime = a.createdAt ? new Date(a.createdAt).getTime() : 0
      const bTime = b.createdAt ? new Date(b.createdAt).getTime() : 0
      return aTime - bTime
    })
    const limited =
      sorted.length > PUBLIC_ACTIVITY_LIMIT
        ? sorted.slice(sorted.length - PUBLIC_ACTIVITY_LIMIT)
        : sorted
    return limited.map((activity) => this.format(activity))
  }
}
