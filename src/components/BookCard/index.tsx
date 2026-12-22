import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Pill from '../Pill';
import Rating from '../Rating';
import styles from './styles.module.css';

export type BookStatus = 'reading' | 'read' | 'want-to-read';

export interface Book {
    title: string;
    /** Display string, e.g. "Mark Richards & Neal Ford". */
    author: string;
    /** Individual authors, used for the author filter. Falls back to splitting `author`. */
    authors?: string[];
    /** Year of the edition you link to, or a short string like "1999 / 2018". */
    year?: string | number;
    status: BookStatus;
    categories?: string[];
    rating?: number;
    note?: string;
    url?: string;
    isbn?: string;
    finished?: string;
}

export const STATUS_LABEL: Record<BookStatus, string> = {
    reading: 'Reading now',
    read: 'Read',
    'want-to-read': 'Want to read',
};

const STATUS_VARIANT: Record<BookStatus, string> = {reading: 'warning', read: 'success', 'want-to-read': 'secondary'};

function Cover({book}: {book: Book}) {
    const src = useBaseUrl(`/img/books/${book.isbn}.jpg`);
    const [failed, setFailed] = React.useState(!book.isbn);
    if (failed) {
        return <div className={styles.placeholder} aria-hidden="true"><span>{book.title}</span></div>;
    }
    return <img className={styles.cover} src={src} alt={`Cover of ${book.title}`} loading="lazy" onError={() => setFailed(true)}/>;
}

export default function BookCard({book}: {book: Book}) {
    const title = book.url
        ? <a href={book.url} target="_blank" rel="noopener noreferrer">{book.title}</a>
        : book.title;
    return (
        <article className={styles.card}>
            <Cover book={book}/>
            <div className={styles.body}>
                <h3 className={styles.title}>{title}</h3>
                <p className={styles.author}>by {book.author}</p>
                {(book.year || book.isbn) && (
                    <p className={styles.details}>
                        {book.year && <span>{book.year}</span>}
                        {book.isbn && <span>ISBN {book.isbn}</span>}
                    </p>
                )}
                <div className={styles.meta}>
                    <Pill variant={STATUS_VARIANT[book.status]}>{STATUS_LABEL[book.status]}</Pill>
                    {book.categories?.map(c => <Pill key={c} variant="neutral">{c}</Pill>)}
                </div>
                {book.status === 'read' && book.rating !== undefined && (
                    <Rating rating={book.rating} size={16}/>
                )}
                {book.note && <p className={styles.note}>{book.note}</p>}
            </div>
        </article>
    );
}
