// Reads every route page in src/pages/running/routes, downloads its GPX file and writes
// src/data/routes.json with distance, elevation and location stats. Run with `npm run routes:build`
// whenever a route is added or changed; the result is committed so normal builds need no network.
import {readFileSync, readdirSync, writeFileSync} from 'node:fs';

const dir = new URL('../src/pages/running/routes/', import.meta.url);
const M_PER_MILE = 1609.344;
const FT_PER_M = 3.28084;
const ELEVATION_NOISE_M = 3; // ignore GPS elevation jitter smaller than this when summing climb

const haversine = ([la1, lo1], [la2, lo2]) => {
    const r = x => (x * Math.PI) / 180;
    const a = Math.sin(r(la2 - la1) / 2) ** 2 + Math.cos(r(la1)) * Math.cos(r(la2)) * Math.sin(r(lo2 - lo1) / 2) ** 2;
    return 2 * 6371000 * Math.asin(Math.sqrt(a));
};

function parseGpx(xml) {
    const points = [];
    for (const m of xml.matchAll(/<(?:trkpt|rtept)\b([^>]*)>([\s\S]*?)<\/(?:trkpt|rtept)>/g)) {
        const lat = /lat="([^"]+)"/.exec(m[1])?.[1];
        const lon = /lon="([^"]+)"/.exec(m[1])?.[1];
        const ele = /<ele>([^<]+)<\/ele>/.exec(m[2])?.[1];
        if (lat && lon) points.push({lat: +lat, lon: +lon, ele: ele === undefined ? null : +ele});
    }
    return points;
}

function stats(points) {
    let dist = 0, gain = 0, loss = 0;
    for (let i = 1; i < points.length; i++) dist += haversine([points[i - 1].lat, points[i - 1].lon], [points[i].lat, points[i].lon]);

    const elev = points.filter(p => p.ele !== null).map(p => p.ele);
    let ref = elev[0];
    for (const e of elev) {
        if (e - ref >= ELEVATION_NOISE_M) { gain += e - ref; ref = e; }
        else if (ref - e >= ELEVATION_NOISE_M) { loss += ref - e; ref = e; }
    }
    const lats = points.map(p => p.lat), lons = points.map(p => p.lon);
    const center = [(Math.min(...lats) + Math.max(...lats)) / 2, (Math.min(...lons) + Math.max(...lons)) / 2];
    const first = points[0], last = points.at(-1);
    return {
        distanceMiles: +(dist / M_PER_MILE).toFixed(2),
        elevationGainFt: elev.length ? Math.round(gain * FT_PER_M) : null, // null when the GPX has no elevation data
        elevationLossFt: elev.length ? Math.round(loss * FT_PER_M) : null,
        highPointFt: elev.length ? Math.round(Math.max(...elev) * FT_PER_M) : null,
        lowPointFt: elev.length ? Math.round(Math.min(...elev) * FT_PER_M) : null,
        loop: haversine([first.lat, first.lon], [last.lat, last.lon]) < 200,
        center: center.map(c => +c.toFixed(5)),
        start: [first.lat, first.lon].map(c => +c.toFixed(5)),
    };
}

const routes = [];
for (const file of readdirSync(dir).filter(f => f.endsWith('.mdx')).sort()) {
    const src = readFileSync(new URL(file, dir), 'utf8');
    const name = /^# (.+)$/m.exec(src)?.[1].trim();
    const url = /routeURL=['"]([^'"]+)['"]/.exec(src)?.[1];
    const declared = /center=\{\[\s*([-\d.]+)\s*,\s*([-\d.]+)\s*\]\}/.exec(src)?.slice(1).map(Number);
    if (!name || !url) { console.warn(`skipping ${file}: no title or routeURL`); continue; }

    const res = await fetch(url);
    if (!res.ok) throw new Error(`${file}: ${res.status} fetching ${url}`);
    const points = parseGpx(await res.text());
    if (points.length < 2) throw new Error(`${file}: no track points found`);

    const s = stats(points);
    const offKm = declared ? haversine(declared, s.center) / 1000 : null;
    if (offKm !== null && offKm > 2) console.warn(`${file}: map center is ${offKm.toFixed(0)} km from the GPX track (use ${s.center.join(', ')})`);

    const paren = /\(([^)]+)\)\s*$/.exec(name)?.[1];
    routes.push({
        slug: file.replace(/\.mdx$/, ''),
        name: name.replace(/\s*\([^)]+\)\s*$/, ''),
        area: paren ?? null,
        points: points.length,
        ...s,
    });
    console.log(`${file}: ${s.distanceMiles} mi, +${s.elevationGainFt} ft`);
}

routes.sort((a, b) => a.name.localeCompare(b.name));
writeFileSync(new URL('../src/data/routes.json', import.meta.url), JSON.stringify(routes, null, 2) + '\n');
console.log(`wrote ${routes.length} routes`);
