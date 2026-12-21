import React, {useState} from 'react';
import styles from './styles.module.css';
import resumeData from '@site/src/data/resume.json';
import type {ResumeData} from './types';

interface Props {
    data?: ResumeData;
    /** Name of the downloaded file. */
    fileName?: string;
    children?: React.ReactNode;
}

/**
 * Generates the PDF in the visitor's browser when clicked. The PDF renderer is
 * loaded on demand so it never weighs down the initial page load.
 */
export default function DownloadResumeButton({
    data = resumeData as ResumeData,
    fileName,
    children = 'Download PDF',
}: Props) {
    const [busy, setBusy] = useState(false);
    const [failed, setFailed] = useState(false);

    async function download() {
        setBusy(true);
        setFailed(false);
        try {
            const [{pdf}, {default: ResumePdf}] = await Promise.all([
                import('@react-pdf/renderer'),
                import('./ResumePdf'),
            ]);
            const blob = await pdf(<ResumePdf data={data}/>).toBlob();
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = fileName ?? `${(data.basics?.name ?? 'resume').replace(/\s+/g, '-')}-Resume.pdf`;
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(url), 10_000);
        } catch (e) {
            console.error('Resume PDF generation failed', e);
            setFailed(true);
        } finally {
            setBusy(false);
        }
    }

    return (
        <div className={styles.actions}>
            <button type="button" className="button button--primary" onClick={download} disabled={busy}>
                {busy ? 'Generating PDF…' : children}
            </button>
            {failed && <span role="alert" className={styles.error}>Sorry, the PDF could not be generated.</span>}
        </div>
    );
}
