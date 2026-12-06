import {
  PUBLIC_PROJECT_DETAIL_LABEL_BARANGAY,
  PUBLIC_PROJECT_DETAIL_LABEL_CODE,
  PUBLIC_PROJECT_DETAIL_LABEL_IMPLEMENTING,
  PUBLIC_PROJECT_DETAIL_LABEL_PPA,
  PUBLIC_PROJECT_DETAIL_LABEL_REMARKS,
  PUBLIC_PROJECT_DETAIL_LABEL_SERVICES,
  PUBLIC_PROJECT_DETAIL_LABEL_STATUS,
  PUBLIC_PROJECT_DETAIL_LABEL_YEAR,
} from '~/constants/public/projectDetailCopy'
import type { PublicProjectSummary } from '~/types/public/projectSummary'

export const usePublicProjectDetailView = (
  project: Ref<PublicProjectSummary | null>
) => {
  const metaItems = computed(() => {
    const row = project.value
    if (!row) {
      return []
    }

    const items: Array<{ label: string; value: string }> = [
      {
        label: PUBLIC_PROJECT_DETAIL_LABEL_PPA,
        value: row.name,
      },
      {
        label: PUBLIC_PROJECT_DETAIL_LABEL_CODE,
        value: row.code || 'N/A',
      },
      {
        label: PUBLIC_PROJECT_DETAIL_LABEL_YEAR,
        value: String(row.year),
      },
      {
        label: PUBLIC_PROJECT_DETAIL_LABEL_STATUS,
        value: row.status,
      },
      {
        label: PUBLIC_PROJECT_DETAIL_LABEL_IMPLEMENTING,
        value: row.implementingUnit || '—',
      },
      {
        label: PUBLIC_PROJECT_DETAIL_LABEL_BARANGAY,
        value: row.location || '—',
      },
      {
        label: PUBLIC_PROJECT_DETAIL_LABEL_SERVICES,
        value: row.services || '—',
      },
    ]

    if (row.remarks) {
      items.push({
        label: PUBLIC_PROJECT_DETAIL_LABEL_REMARKS,
        value: row.remarks,
      })
    }

    return items
  })

  const activities = computed(() => project.value?.activities ?? [])

  return {
    metaItems,
    activities,
  }
}
