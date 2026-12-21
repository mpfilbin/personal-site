import React from 'react';
import routes from '@site/src/data/routes.json';
import styles from './styles.module.css';

export type RouteSummary = (typeof routes)[number];

export const formatFeet = (ft: number | null) => (ft === null ? '—' : `${ft.toLocaleString('en-US')} ft`);
export const formatMiles = (mi: number) => `${mi.toFixed(1)} mi`;

export function getRoute(slug: string): RouteSummary | undefined {
    return routes.find(r => r.slug === slug);
}

/** Distance / climb / high point strip for a route page. Data comes from `npm run routes:build`. */
export default function RouteStats({slug}: {slug: string}) {
    const r = getRoute(slug);
    if (!r) return null;
    const items: [string, string][] = [
        ['Distance', formatMiles(r.distanceMiles)],
        ['Elevation gain', formatFeet(r.elevationGainFt)],
        ['High point', formatFeet(r.highPointFt)],
        ['Shape', r.loop ? 'Loop' : 'Out & back / point to point'],
    ];
    return (
        <dl className={styles.stats}>
            {items.map(([label, value]) => (
                <div key={label} className={styles.stat}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                </div>
            ))}
        </dl>
    );
}
