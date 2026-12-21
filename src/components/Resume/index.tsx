import React from 'react';
import styles from './styles.module.css';
import DownloadResumeButton from './DownloadResumeButton';
import ResumeNav from './ResumeNav';
import {
    ResumeEducation, ResumeHeader, ResumeMemberships, ResumeSkills, ResumeSummary, ResumeWork,
    type SectionProps,
} from './Sections';

export {
    DownloadResumeButton, ResumeNav, ResumeEducation, ResumeHeader, ResumeMemberships, ResumeSkills, ResumeSummary, ResumeWork,
};
export type {ResumeData} from './types';

interface ResumeProps extends SectionProps {
    /** Show the "Download PDF" button. Defaults to true. */
    showDownload?: boolean;
}

/** The whole resume. Use the individual section components to compose a custom layout. */
export function Resume({data, showDownload = true}: ResumeProps) {
    return (
        <div className={styles.layout}>
            <ResumeNav data={data}/>
            <article className={styles.resume}>
                {showDownload && <DownloadResumeButton data={data}/>}
                <ResumeHeader data={data}/>
                <ResumeSummary data={data}/>
                <ResumeWork data={data}/>
                <ResumeSkills data={data}/>
                <ResumeEducation data={data}/>
                <ResumeMemberships data={data}/>
            </article>
        </div>
    );
}

export default Resume;
