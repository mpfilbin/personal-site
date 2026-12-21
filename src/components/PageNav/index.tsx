import React, {useEffect, useRef, useState} from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';

export interface PageNavItem {
    /** DOM id of the heading to scroll to. */
    id: string;
    label: string;
    /** Heading level (2 = h2, 3 = h3, …); deeper levels are indented. Default 2. */
    level?: number;
}

const clean = (text: string | null) => (text ?? '').replace(/[\u200B-\u200D\uFEFF]/g, '').trim();

const slugify = (text: string) =>
    text.toLowerCase().trim().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-') || 'section';

/** Finds headings in `root`, giving any that lack an id a unique one. */
function discoverItems(root: HTMLElement, selector: string): PageNavItem[] {
    const used = new Set<string>();
    return Array.from(root.querySelectorAll<HTMLElement>(selector)).map(el => {
        if (!el.id) {
            let id = slugify(clean(el.textContent));
            for (let n = 2; used.has(id) || document.getElementById(id); n++) id = `${id}-${n}`;
            el.id = id;
        }
        used.add(el.id);
        return {id: el.id, label: clean(el.textContent) || el.id, level: Number(el.tagName.slice(1)) || 2};
    });
}

interface PageNavProps {
    items: PageNavItem[];
    /** Small heading above the links. */
    title?: string;
    /** Accessible name of the <nav> landmark. */
    ariaLabel?: string;
}

/**
 * The link panel on its own: a sticky list that scrolls the chosen heading to the top
 * of the viewport (below the site navbar) and highlights the section in view.
 * Most pages should use <PageWithNav>, which builds the items for you.
 */
export function PageNav({items, title = 'On this page', ariaLabel = 'Page sections'}: PageNavProps) {
    const [active, setActive] = useState<string | null>(null);
    const key = items.map(i => i.id).join('|');

    useEffect(() => {
        const headings = items
            .map(i => document.getElementById(i.id))
            .filter((el): el is HTMLElement => !!el);
        if (!headings.length || !('IntersectionObserver' in window)) return;

        // A heading becomes current once it crosses the band just below the site navbar.
        const observer = new IntersectionObserver(
            entries => {
                const hit = entries
                    .filter(e => e.isIntersecting)
                    .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
                if (hit) setActive(hit.target.id);
            },
            {rootMargin: '-80px 0px -65% 0px'},
        );
        headings.forEach(h => observer.observe(h));
        return () => observer.disconnect();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [key]);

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

    if (items.length < 2) return null;
    return (
        <nav className={styles.nav} aria-label={ariaLabel}>
            <p className={styles.navTitle}>{title}</p>
            <ul className={styles.navList}>
                {items.map(({id, label, level = 2}) => (
                    <li key={id}>
                        <a
                            href={`#${id}`}
                            onClick={e => go(e, id)}
                            aria-current={active === id ? 'true' : undefined}
                            className={clsx(styles.navLink, level > 2 && styles.navLinkNested, active === id && styles.navLinkActive)}
                            style={level > 3 ? {paddingLeft: `${0.5 + (level - 2) * 0.75}rem`} : undefined}
                        >
                            {label}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

interface PageWithNavProps {
    children: React.ReactNode;
    /**
     * Headings to link to, as a CSS selector searched inside the content. Headings without
     * an id are given one. Use 'h2, h3' for a two-level list. Default 'h2'.
     */
    selector?: string;
    /** Explicit links instead of discovering headings (also renders on the server). */
    items?: PageNavItem[];
    title?: string;
    ariaLabel?: string;
    /** Max width of the content column. Default '52rem'. */
    contentWidth?: string;
    className?: string;
}

/** Page layout: a sticky heading navigation on the left, `children` on the right. */
export default function PageWithNav({
    children,
    selector = 'h2',
    items,
    title,
    ariaLabel,
    contentWidth = '52rem',
    className,
}: PageWithNavProps) {
    const contentRef = useRef<HTMLDivElement>(null);
    const [found, setFound] = useState<PageNavItem[]>([]);

    useEffect(() => {
        if (items || !contentRef.current) return;
        const next = discoverItems(contentRef.current, selector);
        // Keep the old array when nothing changed so this effect can't re-trigger itself.
        setFound(prev => JSON.stringify(prev) === JSON.stringify(next) ? prev : next);
    }, [items, selector, children]);

    return (
        <div className={clsx(styles.layout, className)} style={{'--page-nav-content-width': contentWidth} as React.CSSProperties}>
            <PageNav items={items ?? found} title={title} ariaLabel={ariaLabel}/>
            <div ref={contentRef} className={styles.content}>{children}</div>
        </div>
    );
}

export {PageWithNav};
