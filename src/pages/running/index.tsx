import {type ReactNode, useMemo, useState} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import routes from '@site/src/data/routes.json';
import {formatFeet, formatMiles, type RouteSummary} from '@site/src/components/RouteStats';
import styles from './running.module.css';

type SortKey = 'name' | 'distance' | 'climb';
type Length = 'all' | 'short' | 'medium' | 'long';

const LENGTHS: Record<Length, {label: string; test: (mi: number) => boolean}> = {
    all: {label: 'Any distance', test: () => true},
    short: {label: 'Under 6 mi', test: mi => mi < 6},
    medium: {label: '6–10.5 mi', test: mi => mi >= 6 && mi <= 10.5},
    long: {label: 'Over 10.5 mi', test: mi => mi > 10.5},
};

const OTHER = 'Other';
const areaOf = (r: RouteSummary) => r.area ?? OTHER;

export default function Running(): ReactNode {
    const [query, setQuery] = useState('');
    const [area, setArea] = useState('all');
    const [length, setLength] = useState<Length>('all');
    const [sort, setSort] = useState<SortKey>('name');

    const areas = useMemo(() => Array.from(new Set(routes.map(areaOf))).sort((a, b) =>
        a === OTHER ? 1 : b === OTHER ? -1 : a.localeCompare(b)), []);
    const maxMiles = Math.max(...routes.map(r => r.distanceMiles));
    const totalMiles = routes.reduce((sum, r) => sum + r.distanceMiles, 0);
    const totalClimb = routes.reduce((sum, r) => sum + (r.elevationGainFt ?? 0), 0);

    const visible = useMemo(() => {
        const q = query.trim().toLowerCase();
        return routes
            .filter(r => !q || `${r.name} ${r.area ?? ''}`.toLowerCase().includes(q))
            .filter(r => area === 'all' || areaOf(r) === area)
            .filter(r => LENGTHS[length].test(r.distanceMiles))
            .sort((a, b) => sort === 'distance' ? b.distanceMiles - a.distanceMiles
                : sort === 'climb' ? (b.elevationGainFt ?? -1) - (a.elevationGainFt ?? -1)
                    : a.name.localeCompare(b.name));
    }, [query, area, length, sort]);

    return (
        <Layout
            title="Running routes in Colorado"
            description={`${routes.length} favorite running routes around Colorado, with distance, elevation gain and interactive GPS maps.`}>
            <main className="container margin-vert--lg">
                <h1>Running routes</h1>
                <p className={styles.lead}>
                    My favorite trails, loops and open spaces around Colorado: {routes.length} routes covering{' '}
                    {Math.round(totalMiles)} miles and {totalClimb.toLocaleString('en-US')} feet of climbing between them.
                    Each one has an interactive map of the GPS track.
                </p>

                <form className={styles.filters} role="search" aria-label="Filter routes" onSubmit={e => e.preventDefault()}>
                    <label>
                        <span>Search</span>
                        <input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Name or town"/>
                    </label>
                    <label>
                        <span>Area</span>
                        <select value={area} onChange={e => setArea(e.target.value)}>
                            <option value="all">All areas</option>
                            {areas.map(a => <option key={a} value={a}>{a}</option>)}
                        </select>
                    </label>
                    <label>
                        <span>Distance</span>
                        <select value={length} onChange={e => setLength(e.target.value as Length)}>
                            {Object.entries(LENGTHS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
                        </select>
                    </label>
                    <label>
                        <span>Sort by</span>
                        <select value={sort} onChange={e => setSort(e.target.value as SortKey)}>
                            <option value="name">Name</option>
                            <option value="distance">Longest first</option>
                            <option value="climb">Most climbing first</option>
                        </select>
                    </label>
                </form>

                <p className={styles.count} role="status" aria-live="polite">
                    Showing {visible.length} of {routes.length} routes
                </p>

                {visible.length === 0 ? (
                    <p>No routes match those filters.</p>
                ) : (
                    <div className={styles.tableWrap}>
                        <table className={styles.table}>
                            <thead>
                            <tr>
                                <th scope="col">Route</th>
                                <th scope="col">Area</th>
                                <th scope="col">Distance</th>
                                <th scope="col">Elevation gain</th>
                                <th scope="col">High point</th>
                            </tr>
                            </thead>
                            <tbody>
                            {visible.map(r => (
                                <tr key={r.slug}>
                                    <th scope="row"><Link to={`/running/routes/${r.slug}`}>{r.name}</Link></th>
                                    <td>{r.area ?? '—'}</td>
                                    <td>
                                        <span className={styles.distance}>{formatMiles(r.distanceMiles)}</span>
                                        <span className={styles.bar} aria-hidden="true">
                                            <span style={{width: `${(r.distanceMiles / maxMiles) * 100}%`}}/>
                                        </span>
                                    </td>
                                    <td>{formatFeet(r.elevationGainFt)}</td>
                                    <td>{formatFeet(r.highPointFt)}</td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                )}
                <p className={styles.note}>
                    Distances and climbing are calculated from each route's GPS track; elevation figures are approximate.
                </p>
            </main>
        </Layout>
    );
}
