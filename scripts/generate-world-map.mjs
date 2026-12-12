// Build-time only. No external requests are made by the website.
import { writeFile } from 'node:fs/promises';
const response = await fetch('https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-110m.json');
if (!response.ok) throw new Error(`Map download failed: ${response.status}`);
const topology = await response.json();
const arcs = topology.arcs.map((arc) => {
  let x = 0,
    y = 0;
  return arc.map(([dx, dy]) => {
    x += dx;
    y += dy;
    return [
      x * topology.transform.scale[0] + topology.transform.translate[0],
      y * topology.transform.scale[1] + topology.transform.translate[1],
    ];
  });
});
const project = ([lon, lat]) => [((lon + 180) / 360) * 1000, ((84 - lat) / 144) * 460];
const used = new Set();
const anchors = {};
for (const geometry of topology.objects.countries.geometries) {
  if (geometry.properties.name === 'Antarctica') continue;
  const polygons = geometry.type === 'Polygon' ? [geometry.arcs] : geometry.arcs;
  const rings = polygons.map((polygon) =>
    polygon[0].flatMap((ref) => {
      used.add(ref < 0 ? ~ref : ref);
      const arc = arcs[ref < 0 ? ~ref : ref];
      return ref < 0 ? [...arc].reverse() : arc;
    }),
  );
  const bounds = rings
    .map((ring) => {
      const xs = ring.map(([x]) => x),
        ys = ring.map(([, y]) => y);
      const minX = Math.min(...xs),
        maxX = Math.max(...xs),
        minY = Math.min(...ys),
        maxY = Math.max(...ys);
      return { point: [(minX + maxX) / 2, (minY + maxY) / 2], area: (maxX - minX) * (maxY - minY) };
    })
    .sort((a, b) => b.area - a.area);
  anchors[
    geometry.properties.name === 'United States of America'
      ? 'United States'
      : geometry.properties.name
  ] = bounds[0].point.map((n) => +n.toFixed(3));
}
let outline = '';
for (const index of used) {
  let previous;
  for (const coordinate of arcs[index]) {
    const point = project(coordinate);
    const move = !previous || Math.abs(point[0] - previous[0]) > 500;
    outline += `${move ? 'M' : 'L'}${point.map((n) => n.toFixed(1)).join(',')}`;
    previous = point;
  }
}
await writeFile(
  new URL('../content/world-map.json', import.meta.url),
  JSON.stringify({ outline, anchors }),
);
console.log(`Generated local map with ${Object.keys(anchors).length} country anchors.`);
