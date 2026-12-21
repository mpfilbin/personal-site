import {type ReactNode, useMemo, useState} from 'react';
import Head from '@docusaurus/Head';
import Layout from '@theme/Layout';
import books from '@site/src/data/books.json';
import BookCard, {STATUS_LABEL, type Book, type BookStatus} from '@site/src/components/BookCard';
import styles from './books.module.css';

const ORDER: BookStatus[] = ['reading', 'read', 'want-to-read'];
const all = books as Book[];

const authorsOf = (b: Book): string[] =>
    b.authors ?? b.author.replace(/\s+et al\.?$/, '').split(/,\s*|\s+&\s+/).map(a => a.trim()).filter(Boolean);
const surname = (name: string) => name.replace(/\s+(Jr|Sr)\.?$/, '').split(' ').pop() ?? name;

export default function Books(): ReactNode {
    const [status, setStatus] = useState<'all' | BookStatus>('all');
    const [category, setCategory] = useState('all');
    const [author, setAuthor] = useState('all');
    const [query, setQuery] = useState('');

    const categories = useMemo(
        () => Array.from(new Set(all.flatMap(b => b.categories ?? []))).sort((a, b) => a.localeCompare(b)), []);

    const authors = useMemo(
        () => Array.from(new Set(all.flatMap(authorsOf)))
            .sort((a, b) => surname(a).localeCompare(surname(b)) || a.localeCompare(b)), []);

    const visible = useMemo(() => {
        const q = query.trim().toLowerCase();
        return all
            .filter(b => status === 'all' || b.status === status)
            .filter(b => category === 'all' || b.categories?.includes(category))
            .filter(b => author === 'all' || authorsOf(b).includes(author))
            .filter(b => !q || `${b.title} ${b.author}`.toLowerCase().includes(q))
            .sort((a, b) => ORDER.indexOf(a.status) - ORDER.indexOf(b.status)
                || (b.finished ?? '').localeCompare(a.finished ?? '')
                || a.title.localeCompare(b.title));
    }, [status, category, author, query]);

    const empty = all.length === 0;

    return (
        <Layout
            title="Bookshelf"
            description="Books I'm reading, have read and want to read, from software architecture to the history of computing.">
            {empty && <Head><meta name="robots" content="noindex"/></Head>}
            <main className="container margin-vert--lg">
                <h1>Bookshelf</h1>
                {empty ? (
                    <p>Books are coming soon.</p>
                ) : (
                    <>
                        <p className={styles.lead}>
                            What I'm reading, what I've finished and what's next.
                        </p>
                        <form className={styles.filters} role="search" aria-label="Filter books" onSubmit={e => e.preventDefault()}>
                            <label>
                                <span>Search</span>
                                <input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Title or author"/>
                            </label>
                            <label>
                                <span>Status</span>
                                <select value={status} onChange={e => setStatus(e.target.value as 'all' | BookStatus)}>
                                    <option value="all">All</option>
                                    {ORDER.map(s => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
                                </select>
                            </label>
                            {authors.length > 1 && (
                                <label>
                                    <span>Author</span>
                                    <select value={author} onChange={e => setAuthor(e.target.value)}>
                                        <option value="all">All authors</option>
                                        {authors.map(a => <option key={a} value={a}>{a}</option>)}
                                    </select>
                                </label>
                            )}
                            {categories.length > 0 && (
                                <label>
                                    <span>Category</span>
                                    <select value={category} onChange={e => setCategory(e.target.value)}>
                                        <option value="all">All categories</option>
                                        {categories.map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                </label>
                            )}
                        </form>
                        <p className={styles.count} role="status" aria-live="polite">
                            Showing {visible.length} of {all.length} books
                        </p>
                        {visible.length === 0
                            ? <p>No books match those filters.</p>
                            : <div className={styles.grid}>{visible.map(b => <BookCard key={`${b.title}-${b.author}`} book={b}/>)}</div>}
                    </>
                )}
            </main>
        </Layout>
    );
}
