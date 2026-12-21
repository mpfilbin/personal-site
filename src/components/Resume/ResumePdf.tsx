import React from 'react';
import {Document, Link, Page, StyleSheet, Text, View} from '@react-pdf/renderer';
import {formatLocation, formatRange, formatDate} from './format';
import type {ResumeData} from './types';

const ink = '#1a1a1a';
const muted = '#555555';
const accent = '#295d7f';

const s = StyleSheet.create({
    page: {paddingTop: 40, paddingBottom: 44, paddingHorizontal: 46, fontFamily: 'Helvetica', fontSize: 9.5, color: ink, lineHeight: 1.35},
    name: {fontSize: 22, fontFamily: 'Helvetica-Bold', lineHeight: 1.2},
    label: {fontSize: 11.5, color: accent, marginTop: 3},
    contact: {flexDirection: 'row', flexWrap: 'wrap', marginTop: 6, color: muted, fontSize: 9},
    contactItem: {marginRight: 12, color: muted, textDecoration: 'none'},
    sectionTitle: {
        fontSize: 10.5, fontFamily: 'Helvetica-Bold', color: accent, textTransform: 'uppercase',
        letterSpacing: 1, borderBottomWidth: 1, borderBottomColor: accent, paddingBottom: 2, marginTop: 14, marginBottom: 7,
    },
    entry: {marginBottom: 9},
    row: {flexDirection: 'row', justifyContent: 'space-between'},
    title: {fontFamily: 'Helvetica-Bold', fontSize: 10.5},
    meta: {color: muted, fontSize: 9},
    sub: {color: muted, marginBottom: 2},
    bullet: {flexDirection: 'row', marginTop: 1.5},
    bulletDot: {width: 10},
    bulletText: {flex: 1},
    skillRow: {flexDirection: 'row', marginBottom: 2.5},
    skillName: {width: 120, fontFamily: 'Helvetica-Bold'},
    skillList: {flex: 1},
    footer: {position: 'absolute', bottom: 22, left: 46, right: 46, textAlign: 'center', fontSize: 8, color: muted},
});

function Bullets({items}: {items?: string[]}) {
    return <>{items?.map((t, i) => (
        <View style={s.bullet} key={i} wrap={false}>
            <Text style={s.bulletDot}>•</Text>
            <Text style={s.bulletText}>{t}</Text>
        </View>
    ))}</>;
}

/**
 * Print-style, single-column layout (no photo or colour blocks), so it prints
 * cleanly and parses well in applicant tracking systems.
 */
export default function ResumePdf({data}: {data: ResumeData}) {
    const b = data.basics ?? {};
    const contact = [
        formatLocation(b.location),
        b.email,
        b.phone,
        b.url?.replace(/^https?:\/\//, ''),
        ...(b.profiles ?? []).map(p => p.url?.replace(/^https?:\/\/(www\.)?/, '')),
    ].filter(Boolean) as string[];

    return (
        <Document title={`${b.name ?? 'Resume'} – Resume`} author={b.name} subject={b.label}>
            <Page size="LETTER" style={s.page}>
                <View>
                    <Text style={s.name}>{b.name}</Text>
                    {b.label && <Text style={s.label}>{b.label}</Text>}
                    <View style={s.contact}>
                        {contact.map(c => <Text key={c} style={s.contactItem}>{c}</Text>)}
                    </View>
                </View>

                {b.summary && (<>
                    <Text style={s.sectionTitle}>Summary</Text>
                    <Text>{b.summary}</Text>
                </>)}

                {!!data.work?.length && (<>
                    <Text style={s.sectionTitle}>Experience</Text>
                    {data.work.map((j, i) => (
                        <View style={s.entry} key={i}>
                            <View style={s.row} wrap={false}>
                                <Text style={s.title}>{j.position}</Text>
                                <Text style={s.meta}>{formatRange(j.startDate, j.endDate)}</Text>
                            </View>
                            <Text style={s.sub}>
                                {j.url ? <Link src={j.url} style={{color: muted, textDecoration: 'none'}}>{j.name}</Link> : j.name}
                                {j.location ? ` · ${j.location}` : ''}
                            </Text>
                            {j.summary && <Text>{j.summary}</Text>}
                            <Bullets items={j.highlights}/>
                        </View>
                    ))}
                </>)}

                {!!data.education?.length && (<>
                    <Text style={s.sectionTitle}>Education</Text>
                    {data.education.map((e, i) => (
                        <View style={s.entry} key={i} wrap={false}>
                            <View style={s.row}>
                                <Text style={s.title}>{e.institution}</Text>
                                <Text style={s.meta}>{formatRange(e.startDate, e.endDate)}</Text>
                            </View>
                            <Text style={s.sub}>{[e.studyType, e.area].filter(Boolean).join(', ')}</Text>
                        </View>
                    ))}
                </>)}

                {!!data.skills?.length && (<>
                    <Text style={s.sectionTitle}>Skills</Text>
                    {data.skills.map((k, i) => (
                        <View style={s.skillRow} key={i} wrap={false}>
                            <Text style={s.skillName}>{k.name}</Text>
                            <Text style={s.skillList}>{k.keywords?.join(', ')}</Text>
                        </View>
                    ))}
                </>)}

                {!!data.memberships?.length && (<>
                    <Text style={s.sectionTitle}>Memberships</Text>
                    {data.memberships.map((m, i) => (
                        <Text key={i} style={{marginBottom: 2}}>
                            {m.organization}{m.affiliationType ? `, ${m.affiliationType}` : ''}
                            {m.startDate ? ` (since ${formatDate(m.startDate)})` : ''}
                        </Text>
                    ))}
                </>)}

                <Text style={s.footer} fixed render={({pageNumber, totalPages}) =>
                    totalPages > 1 ? `${b.name ?? ''} · Page ${pageNumber} of ${totalPages}` : ''}/>
            </Page>
        </Document>
    );
}
