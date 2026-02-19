const R = 6378137;

const toRad = (deg) => (deg * Math.PI) / 180;

const haversineMeters = (a, b) => {
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
};

const pathDistanceMeters = (coords) => {
  let total = 0;
  for (let i = 1; i < coords.length; i += 1) {
    total += haversineMeters(coords[i - 1], coords[i]);
  }
  return total;
};

const polygonAreaMeters = (coords) => {
  if (coords.length < 4) return 0;
  const lat0 = toRad(coords[0].lat);
  const cosLat0 = Math.cos(lat0);
  const points = coords.map((p) => {
    const x = R * toRad(p.lng) * cosLat0;
    const y = R * toRad(p.lat);
    return { x, y };
  });
  let sum = 0;
  for (let i = 0; i < points.length - 1; i += 1) {
    sum += points[i].x * points[i + 1].y - points[i + 1].x * points[i].y;
  }
  return Math.abs(sum) / 2;
};

module.exports = {
  haversineMeters,
  pathDistanceMeters,
  polygonAreaMeters
};
