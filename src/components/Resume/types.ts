/**
 * Types for the resume document. They mirror the hosted resume schema
 * (src/data/resume-schema.json). `memberships` is an extension that is not in
 * that schema; see scripts/validate-resume.mjs.
 */
export interface ResumeLocation {
    address?: string;
    postalCode?: string;
    city?: string;
    countryCode?: string;
    region?: string;
}

export interface ResumeProfile {
    network?: string;
    username?: string;
    url?: string;
}

export interface ResumeBasics {
    name?: string;
    label?: string;
    image?: string;
    email?: string;
    phone?: string;
    url?: string;
    summary?: string;
    location?: ResumeLocation;
    profiles?: ResumeProfile[];
}

export interface ResumeWork {
    name?: string;
    position?: string;
    url?: string;
    location?: string;
    startDate?: string;
    endDate?: string;
    summary?: string;
    highlights?: string[];
}

export interface ResumeEducation {
    institution?: string;
    url?: string;
    area?: string;
    studyType?: string;
    startDate?: string;
    endDate?: string;
    score?: string;
    courses?: string[];
}

export interface ResumeSkill {
    name?: string;
    level?: string;
    keywords?: string[];
}

export interface ResumeMembership {
    organization?: string;
    affiliationType?: string;
    url?: string;
    startDate?: string;
    endDate?: string;
}

export interface ResumeData {
    $schema?: string;
    basics?: ResumeBasics;
    work?: ResumeWork[];
    education?: ResumeEducation[];
    skills?: ResumeSkill[];
    memberships?: ResumeMembership[];
}
