# Adding books

Edit `books.json` — a list of objects. Fields:

| field        | required | notes |
|--------------|----------|-------|
| `title`      | yes      | |
| `author`     | yes      | |
| `authors`    | no       | list of individual authors (`["Mark Richards", "Neal Ford"]`) for the author filter; if omitted, `author` is split on commas and `&` |
| `year`       | no       | publication year of the edition you link to (a string like `"1999 / 2018"` also works); shown on the card |
| `status`     | yes      | `"reading"`, `"read"` or `"want-to-read"` |
| `categories` | no       | list of tags, e.g. `["History of computing", "Architecture"]`; they become filters |
| `rating`     | no       | 0–5, halves allowed; shown for books you've read |
| `note`       | no       | your one-line take |
| `url`        | no       | link to the book on a bookstore, or to a review |
| `isbn`       | no       | ISBN-13 without dashes; shown on the card and used to name/fetch the cover |
| `finished`   | no       | `"2025-11"`; sorts the read list newest first |

Example:

```json
{
  "title": "Example Book",
  "author": "A. Author",
  "authors": ["A. Author"],
  "year": 2024,
  "status": "read",
  "categories": ["History of computing"],
  "rating": 4.5,
  "note": "One line on why it's worth reading.",
  "url": "https://example.com/book",
  "isbn": "9780000000000",
  "finished": "2025-11"
}
```

Then run `npm run books:covers` to download covers for any new ISBNs into `static/img/books/`.
While the list is empty, the page is left out of the sitemap and marked `noindex` (it stays in the navbar).
