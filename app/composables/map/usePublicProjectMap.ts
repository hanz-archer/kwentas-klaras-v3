import L from 'leaflet'
import {
  DEFAULT_MAP_CENTER,
  PROJECT_MAP_LOCATED_ZOOM,
} from '~/constants/map/defaultMapCenter'
import { createLeafletMarkerIcon } from '~/utils/map/createLeafletMarkerIcon'
import { hasProjectCoordinates } from '~/utils/map/hasProjectCoordinates'

export const usePublicProjectMap = (
  latitude: Ref<number | null | undefined>,
  longitude: Ref<number | null | undefined>
) => {
  const mapContainer = ref<HTMLElement | null>(null)
  const errorMessage = ref('')
  const hasCoordinates = computed(() =>
    hasProjectCoordinates(latitude.value, longitude.value)
  )

  let map: L.Map | null = null
  let marker: L.Marker | null = null

  const destroyMap = () => {
    if (marker) {
      marker.remove()
      marker = null
    }
    if (map) {
      map.remove()
      map = null
    }
  }

  const renderMap = async () => {
    errorMessage.value = ''
    await nextTick()

    if (!process.client || !mapContainer.value) {
      return
    }

    destroyMap()

    try {
      const lat = hasCoordinates.value
        ? (latitude.value as number)
        : DEFAULT_MAP_CENTER.lat
      const lng = hasCoordinates.value
        ? (longitude.value as number)
        : DEFAULT_MAP_CENTER.lng
      const zoom = hasCoordinates.value
        ? PROJECT_MAP_LOCATED_ZOOM
        : DEFAULT_MAP_CENTER.zoom

      map = L.map(mapContainer.value).setView([lat, lng], zoom)
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(map)

      if (hasCoordinates.value) {
        marker = L.marker([lat, lng], {
          icon: createLeafletMarkerIcon(L),
        })
          .addTo(map)
          .bindPopup('Project location')
      }

      map.invalidateSize()
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'unknown'
      console.error('[usePublicProjectMap] render failed', { error: message })
      errorMessage.value = 'Failed to load map'
      destroyMap()
    }
  }

  watch(
    [latitude, longitude, mapContainer],
    () => {
      renderMap().catch((error: unknown) => {
        console.error('[usePublicProjectMap] watch render failed', {
          error: error instanceof Error ? error.message : 'unknown',
        })
      })
    },
    { flush: 'post' }
  )

  onMounted(() => {
    renderMap().catch((error: unknown) => {
      console.error('[usePublicProjectMap] mount render failed', {
        error: error instanceof Error ? error.message : 'unknown',
      })
    })
  })

  onBeforeUnmount(() => {
    destroyMap()
  })

  return {
    mapContainer,
    hasCoordinates,
    errorMessage,
  }
}
