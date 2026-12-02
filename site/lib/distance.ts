type Coordinates = { latitude: number; longitude: number };

export function straightLineDistanceMeters(from: Coordinates, to: Coordinates): number {
  const radians = Math.PI / 180;
  const deltaLatitude = (to.latitude - from.latitude) * radians;
  const deltaLongitude = (to.longitude - from.longitude) * radians;
  const haversine = Math.sin(deltaLatitude / 2) ** 2
    + Math.cos(from.latitude * radians) * Math.cos(to.latitude * radians)
    * Math.sin(deltaLongitude / 2) ** 2;

  return Math.round(2 * 6_371_000 * Math.asin(Math.sqrt(Math.min(1, haversine))));
}
