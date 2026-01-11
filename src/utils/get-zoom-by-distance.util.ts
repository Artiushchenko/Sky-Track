export function getZoomByDistance(distanceKm: number): number {
	const MIN_ZOOM = 2.2
	const MAX_ZOOM = 8.0
	const MAX_DISTANCE = 10000

	const ratio = Math.min(distanceKm / MAX_DISTANCE, 1)
	let zoom = MAX_ZOOM - ratio * (MAX_ZOOM - MIN_ZOOM)

	zoom += 0.4
	zoom = Math.min(zoom, MAX_ZOOM)

	return parseFloat(zoom.toFixed(2))
}
