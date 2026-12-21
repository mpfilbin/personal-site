// Downloads a cover image from Open Library for each book in src/data/books.json that has an ISBN
// and no cover yet, saving it to static/img/books/<isbn>.jpg. Covers are committed, so the site
// never depends on Open Library at runtime.
import {existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs';

const books = JSON.parse(readFileSync(new URL('../src/data/books.json', import.meta.url), 'utf8'));
const outDir = new URL('../static/img/books/', import.meta.url);
mkdirSync(outDir, {recursive: true});

let fetched = 0, missing = 0;
for (const {isbn, title} of books) {
    if (!isbn) continue;
    const file = new URL(`${isbn}.jpg`, outDir);
    if (existsSync(file)) continue;
    // default=false makes Open Library answer 404 instead of a blank placeholder image.
    const res = await fetch(`https://covers.openlibrary.org/b/isbn/${isbn}-M.jpg?default=false`);
    if (!res.ok) { console.warn(`no cover for "${title}" (${isbn}): HTTP ${res.status}`); missing++; continue; }
    writeFileSync(file, Buffer.from(await res.arrayBuffer()));
    console.log(`saved cover for "${title}"`);
    fetched++;
}
console.log(`${fetched} saved, ${missing} without a cover`);
