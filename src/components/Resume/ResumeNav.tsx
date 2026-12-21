import React, {useEffect, useState} from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';
import resumeData from '@site/src/data/resume.json';
import {sectionId} from './Sections';
import type {ResumeData} from './types';

/** Sections in page order, shown only when the resume has content for them. */
function sectionsFor(data: ResumeData): string[] {
    return [
        data.basics?.summary && 'Summary',
        data.work?.length && 'Experience',
        data.skills?.length && 'Skills',
        data.education?.length && 'Education',
        data.memberships?.length && 'Memberships',
    ].filter(Boolean) as string[];
}

/**
 * Sticky list of links to the resume sections. Clicking one scrolls that
 * section's heading to the top of the viewport; the section currently in view is highlighted.
 */
export default function ResumeNav({data = resumeData as ResumeData}: {data?: ResumeData}) {
    const titles = sectionsFor(data);
    const [active, setActive] = useState<string | null>(null);

    useEffect(() => {
        const headings = titles
            .map(t => document.getElementById(sectionId(t)))
            .filter((el): el is HTMLElement => !!el);
        if (!headings.length || !('IntersectionObserver' in window)) return;

        // A heading is "current" once it crosses the band just below the site navbar.
        const observer = new IntersectionObserver(
            entries => {
                const hit = entries.filter(e => e.isIntersecting).sort((a, b) =>
                    a.boundingClientRect.top - b.boundingClientRect.top)[0];
                if (hit) setActive(hit.target.id);
            },
            {rootMargin: '-80px 0px -65% 0px'},
        );
        headings.forEach(h => observer.observe(h));
        return () => observer.disconnect();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [titles.join('|')]);

    function go(event: React.MouseEvent, id: string) {
        const el = document.getElementById(id);
        if (!el) return;
        event.preventDefault();
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.scrollIntoView({behavior: reduce ? 'auto' : 'smooth', block: 'start'});
        history.replaceState(null, '', `#${id}`);
        el.setAttribute('tabindex', '-1');
        el.focus({preventScroll: true});
        setActive(id);
    }

    if (titles.length < 2) return null;
    return (
        <nav className={styles.nav} aria-label="Resume sections">
            <p className={styles.navTitle}>On this page</p>
            <ul className={styles.navList}>
                {titles.map(t => {
                    const id = sectionId(t);
                    return (
                        <li key={id}>
                            <a href={`#${id}`} onClick={e => go(e, id)}
                               aria-current={active === id ? 'true' : undefined}
                               className={clsx(styles.navLink, active === id && styles.navLinkActive)}>
                                {t}
                            </a>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}
