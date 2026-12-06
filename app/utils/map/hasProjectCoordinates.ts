export const hasProjectCoordinates = (
  latitude: number | null | undefined,
  longitude: number | null | undefined
): latitude is number =>
  typeof latitude === 'number' &&
  Number.isFinite(latitude) &&
  typeof longitude === 'number' &&
  Number.isFinite(longitude)
