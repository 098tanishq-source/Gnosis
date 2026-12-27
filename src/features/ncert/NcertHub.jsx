import React, { lazy, Suspense, useEffect, useState } from 'react';
import { BookOpen, Search } from 'lucide-react';
import './library.css';

const BookReader = lazy(() => import('./BookReader'));
const base = import.meta.env.BASE_URL;
const normalize = value => value.normalize('NFKC').toLocaleLowerCase().trim();

function Cover({ book }) {
  const [failed, setFailed] = useState(false);
  return <span className="nc-cover">{failed || !book.cover ? <BookOpen size={36} /> :
    <img src={book.cover.startsWith('https://') ? book.cover : base + book.cover} alt="" loading="lazy" onError={() => setFailed(true)} />}</span>;
}

export default function NcertHub({ watch, practice, resume, readingKey }) {
  const [grade, setGrade] = useState(resume?.grade || '11');
  const [query, setQuery] = useState('');
  const [catalog, setCatalog] = useState(null);
  const [error, setError] = useState(false);
  const [request, setRequest] = useState(0);
  const [selection, setSelection] = useState(null);
  useEffect(() => {
    const controller = new AbortController();
    setError(false);
    fetch(base + 'books/manifest.json', { signal: controller.signal })
      .then(response => { if (!response.ok) throw Error(); return response.json(); })
      .then(data => {
        setCatalog(data);
        const book = resume && data.find(b => b.id === resume.bookId && b.classes.includes(resume.grade));
        const chapter = book?.chapters.find(ch => ch.id === resume.chapterId);
        if (chapter) setSelection({book, chapter, page:resume.page});
      }).catch(() => { if (!controller.signal.aborted) setError(true); });
    return () => controller.abort();
  }, [request]);

  const term = normalize(query);
  const books = (catalog || []).filter(book => book.classes.includes(grade));
  const results = books.map(book => {
    const chapters = term ? book.chapters.filter(ch => normalize(ch.title).includes(term)) : [];
    return {book, chapters, visible: chapters.length || normalize(book.title + ' ' + book.subject).includes(term)};
  }).filter(row => row.visible);

  if (selection) return <Suspense fallback={<p role="status">Opening book…</p>}>
    <BookReader watch={watch} practice={practice} readingKey={readingKey} resumePage={selection.page} book={selection.book} initialChapter={selection.chapter} grade={grade} back={() => setSelection(null)} />
  </Suspense>;
  return <main className="nc-library">
    <header className="nc-mast"><div><small>Gnosis / NCERT</small><h2>Textbook library</h2></div><BookOpen size={32} /></header>
    <div className="nc-tools"><div className="nc-grades" role="group" aria-label="Select class">{['11','12'].map(n =>
      <button key={n} aria-pressed={n === grade} onClick={() => setGrade(n)}>Class {n}</button>)}</div>
      <label className="nc-search"><Search size={17}/><input type="search" aria-label="Search library" placeholder="Search books, subjects or chapters" value={query} onChange={e => setQuery(e.target.value)}/></label></div>
    {error ? <p role="alert">The library could not be loaded. <button onClick={() => setRequest(request + 1)}>Retry</button></p> :
      !catalog ? <p role="status">Loading the catalogue…</p> :
      <><div className="nc-count" role="status">{results.length} {results.length === 1 ? 'book' : 'books'} · Class {grade}</div>
        {results.length === 0 && <p>No books or chapters match your search.</p>}
        <div className="nc-grid">{results.map(({book, chapters}) => <article key={book.id} className="nc-book">
          <button className="nc-booklink" onClick={() => setSelection({book, chapter:null})}>
            <Cover book={book}/><span><small>{book.subject}</small><strong>{book.title}</strong>
            <span>{book.chapters.length} chapters in library</span></span></button>
          {chapters.map(ch => <button className="nc-hit" key={ch.id} onClick={() => setSelection({book,chapter:ch})}>{ch.title} →</button>)}
        </article>)}</div></>}
  </main>;
}
