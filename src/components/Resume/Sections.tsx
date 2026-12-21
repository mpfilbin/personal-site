import React from 'react';
import Pill from '../Pill';
import styles from './styles.module.css';
import resumeData from '@site/src/data/resume.json';
import {formatLocation, formatRange, formatDate} from './format';
import type {ResumeData} from './types';

export interface SectionProps {
    /** Resume document to render. Defaults to src/data/resume.json. */
    data?: ResumeData;
}

const defaultData = resumeData as ResumeData;

/** DOM id of a section heading, shared with the section navigation. */
export const sectionId = (title: string) => `resume-${title.toLowerCase().replace(/\W+/g, '-')}`;

function Section({title, children}: {title: string; children: React.ReactNode}) {
    const id = sectionId(title);
    return (
        <section className={styles.section} aria-labelledby={id}>
            <h2 id={id} className={styles.sectionTitle}>{title}</h2>
            {children}
        </section>
    );
}

function Link({href, children}: {href?: string; children: React.ReactNode}) {
    return href ? <a href={href} rel="noopener noreferrer">{children}</a> : <>{children}</>;
}

export function ResumeHeader({data = defaultData}: SectionProps) {
    const b = data.basics;
    if (!b) return null;
    const location = formatLocation(b.location);
    return (
        <header className={styles.header}>
            {b.image && <img className={styles.photo} src={b.image} alt={b.name ? `Portrait of ${b.name}` : ''}/>}
            <div>
                <h1 className={styles.name}>{b.name}</h1>
                {b.label && <p className={styles.label}>{b.label}</p>}
                <ul className={styles.contact}>
                    {location && <li>{location}</li>}
                    {b.email && <li><a href={`mailto:${b.email}`}>{b.email}</a></li>}
                    {b.phone && <li>{b.phone}</li>}
                    {b.url && <li><a href={b.url}>{b.url.replace(/^https?:\/\//, '')}</a></li>}
                    {b.profiles?.map(p => (
                        <li key={p.url ?? p.network}><Link href={p.url}>{p.network}</Link></li>
                    ))}
                </ul>
            </div>
        </header>
    );
}

export function ResumeSummary({data = defaultData}: SectionProps) {
    if (!data.basics?.summary) return null;
    return <Section title="Summary"><p>{data.basics.summary}</p></Section>;
}

export function ResumeWork({data = defaultData}: SectionProps) {
    if (!data.work?.length) return null;
    return (
        <Section title="Experience">
            {data.work.map((job, i) => (
                <article className={styles.entry} key={`${job.name}-${job.startDate}-${i}`}>
                    <div className={styles.entryHead}>
                        <h3 className={styles.entryTitle}>{job.position}</h3>
                        <span className={styles.entryMeta}>{formatRange(job.startDate, job.endDate)}</span>
                    </div>
                    <p className={styles.entrySub}>
                        <Link href={job.url}>{job.name}</Link>{job.location ? ` · ${job.location}` : ''}
                    </p>
                    {job.summary && <p>{job.summary}</p>}
                    {!!job.highlights?.length && (
                        <ul className={styles.highlights}>
                            {job.highlights.map((h, j) => <li key={j}>{h}</li>)}
                        </ul>
                    )}
                </article>
            ))}
        </Section>
    );
}

export function ResumeEducation({data = defaultData}: SectionProps) {
    if (!data.education?.length) return null;
    return (
        <Section title="Education">
            {data.education.map((e, i) => (
                <article className={styles.entry} key={`${e.institution}-${i}`}>
                    <div className={styles.entryHead}>
                        <h3 className={styles.entryTitle}><Link href={e.url}>{e.institution}</Link></h3>
                        <span className={styles.entryMeta}>{formatRange(e.startDate, e.endDate)}</span>
                    </div>
                    <p className={styles.entrySub}>
                        {[e.studyType, e.area].filter(Boolean).join(', ')}{e.score ? ` · ${e.score}` : ''}
                    </p>
                </article>
            ))}
        </Section>
    );
}

export function ResumeSkills({data = defaultData}: SectionProps) {
    if (!data.skills?.length) return null;
    return (
        <Section title="Skills">
            {data.skills.map((s, i) => (
                <div className={styles.skillRow} key={`${s.name}-${i}`}>
                    <span className={styles.skillName}>{s.name}</span>
                    <span className={styles.pills}>
                        {s.keywords?.map(k => <Pill key={k} variant="secondary">{k}</Pill>)}
                    </span>
                </div>
            ))}
        </Section>
    );
}

export function ResumeMemberships({data = defaultData}: SectionProps) {
    if (!data.memberships?.length) return null;
    return (
        <Section title="Memberships">
            <ul>
                {data.memberships.map((m, i) => (
                    <li key={`${m.organization}-${i}`}>
                        <Link href={m.url}>{m.organization}</Link>
                        {m.affiliationType ? `, ${m.affiliationType}` : ''}
                        {m.startDate ? ` (since ${formatDate(m.startDate)})` : ''}
                    </li>
                ))}
            </ul>
        </Section>
    );
}
