/* Makes src/data/worldmap.json: the dots of the world map plus the x/y of every pin.
   Run again after changing places below:  node scripts/make-map.cjs */
const DottedMap = require('dotted-map').default
const fs = require('fs')
const path = require('path')

const map = new DottedMap({ height: 64, grid: 'diagonal' })

// Route stops (the plane flies through these, in order, then back home)
const stops = {
  kochi: { lat: 9.93, lng: 76.26 },
  srinagar: { lat: 34.08, lng: 74.8 },
  dubai: { lat: 25.2, lng: 55.27 },
  berlin: { lat: 52.52, lng: 13.4 },
  paris: { lat: 48.86, lng: 2.35 },
  osaka: { lat: 34.69, lng: 135.5 },
  singapore: { lat: 1.35, lng: 103.82 },
}
// Coloured pins: places we travel to
const pins = [
  [51.5, -0.12], [40.7, -74], [43.65, -79.38], [49.28, -123.1], [19.43, -99.13], [-23.55, -46.63], [-34.6, -58.38],
  [-33.87, 151.2], [-37.81, 144.96], [-36.85, 174.76], [30.04, 31.24], [-1.29, 36.82], [-33.92, 18.42], [6.52, 3.38],
  [41.01, 28.98], [41.9, 12.5], [47.37, 8.54], [40.42, -3.7], [52.37, 4.9], [59.33, 18.07], [55.75, 37.62],
  [41.72, 44.79], [40.41, 49.87], [43.24, 76.9], [25.29, 51.53], [24.71, 46.68], [23.59, 58.38], [27.7, 85.32],
  [13.75, 100.5], [3.14, 101.69], [-8.65, 115.22], [37.57, 126.98], [31.23, 121.47], [22.32, 114.17], [4.18, 73.51],
  [6.93, 79.85], [28.61, 77.21], [19.08, 72.88], [34.08, 74.8], [64.15, -21.94], [60.17, 24.94], [50.08, 14.44],
]

const pt = ({ lat, lng }) => {
  const p = map.getPin({ lat, lng })
  return { x: +p.x.toFixed(2), y: +p.y.toFixed(2) }
}
const points = map.getPoints().map((p) => [+p.x.toFixed(2), +p.y.toFixed(2)])
const xs = points.map((p) => p[0]), ys = points.map((p) => p[1])
const out = {
  width: Math.ceil(Math.max(...xs)) + 1,
  height: Math.ceil(Math.max(...ys)) + 1,
  points,
  stops: Object.fromEntries(Object.entries(stops).map(([k, v]) => [k, pt(v)])),
  pins: pins.map(([lat, lng]) => pt({ lat, lng })),
}
fs.writeFileSync(path.join(__dirname, '../src/data/worldmap.json'), JSON.stringify(out))
console.log(out.width, out.height, points.length, out.stops)
