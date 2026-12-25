import React, { useState } from 'react';
import { ArrowLeft, BookOpen, Download, List, CirclePlay } from 'lucide-react';
import { quizCurriculum, canonicalChapter } from '../quiz/conceptPractice';
import { hindiLectures } from '../player/hindiLectures';
import PdfPage from './PdfPage';

export default function BookReader({ book, grade, initialChapter, back, watch, practice, readingKey, resumePage }) {
  const [chapter, setChapter] = useState(initialChapter);
  const [showList, setShowList] = useState(!initialChapter);
  const [failed, setFailed] = useState(false);
  const [imported, setImported] = useState(null);
  const localUrl = imported?.url;
  React.useEffect(() => () => {
    if (localUrl) URL.revokeObjectURL(localUrl);
  }, [localUrl]);
  function open(next) {
    setFailed(false);
    setChapter(next);
    setShowList(false);
  }
  const localPdf = imported && (book.fullBookPdf || imported.chapterId === chapter?.id) ? imported : null;
  const url = localPdf?.url || (chapter?.file && import.meta.env.BASE_URL + chapter.file);
  const subject = book.subject === 'Maths' ? 'Mathematics' : book.subject;
  const config = chapter && {grade, subject, exam:'Boards', chapter:canonicalChapter({grade, subject, chapter:chapter.title})};
  const match = config && quizCurriculum.find(c => c.grade === grade && c.subject === subject && c.chapter.toLowerCase() === config.chapter.toLowerCase());
  const normalize = title => title.toLowerCase().replaceAll('&', 'and').replace(/[^a-z0-9]/g, '');
  const lecture = chapter && hindiLectures.find(item => item.grade === Number(grade) && item.subject === subject &&
    (normalize(item.title) === normalize(chapter.title) ||
     (item.title === 'Chemical Bonding' && normalize(chapter.title) === 'chemicalbondingandmolecularstructure')));
  const filename = chapter && ('Class ' + grade + ' - ' + book.title + ' - ' + chapter.title)
    .replace(/[<>:"/\\|?*]/g, '-').slice(0, 170) + '.pdf';
  return <main className="nc-library nc-reader">
    <header className="nc-readerbar">
      <button onClick={back}><ArrowLeft size={16}/>Back to Library</button>
      <div><small>Class {grade} · {book.title}</small><h2>{chapter?.title || 'Chapters'}</h2></div>
      {lecture && <button className="nc-lecture" onClick={() => watch(lecture)}><CirclePlay size={18}/> Watch lecture</button>}
      {match && <button onClick={() => practice({...config,chapter:match.chapter})}>Practice this chapter</button>}
      {url && !failed && <a className="nc-download" href={url} download={localPdf?.name || filename}><Download size={16}/> {book.fullBookPdf ? 'Download Book PDF' : 'Download PDF'}</a>}
    </header>
    <button className="nc-toggle" aria-expanded={showList} onClick={() => setShowList(!showList)}><List size={16}/>Chapters</button>
    <div className="nc-reading"><nav aria-label="Book chapters" className={'nc-chapters ' + (showList ? 'open' : '')}>
      <div className="nc-chapters-heading">
        <span className="nc-chapters-icon"><BookOpen size={18} aria-hidden="true" /></span>
        <div><h3>Book contents</h3><p>{book.chapters.length} {book.chapters.length === 1 ? 'chapter' : 'chapters'}</p></div>
      </div>
      <ol className="nc-chapter-list">
        {book.chapters.map((ch, index) => <li key={ch.id}>
          <button type="button" aria-current={ch === chapter ? 'page' : undefined} onClick={() => open(ch)}>
            <span className="nc-chapter-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <span className="nc-chapter-title">{ch.title}</span>
          </button>
        </li>)}
      </ol>
    </nav>
      <section className="nc-paper">{!chapter ? <div className="nc-empty"><BookOpen/><p>Select a chapter to start reading.</p></div> :
        !url || failed ? <div className="nc-empty" role="status"><BookOpen/><p>{failed ? 'This chapter PDF could not be opened.' : 'An authorized inline copy of this chapter is unavailable.'}</p>
          <a href={chapter.source || book.source} target="_blank" rel="noreferrer">{book.fullBookPdf ? 'Get the official book PDF' : 'Get the official chapter PDF'}</a>
          <label>{book.fullBookPdf ? 'Open your book PDF here' : 'Open your chapter PDF here'}<br/>
            <input type="file" accept="application/pdf,.pdf" onChange={event => {
              const file = event.target.files?.[0];
              if (!file) return;
              setImported({ url: URL.createObjectURL(file), name: file.name, chapterId: chapter.id });
              setFailed(false);
            }}/>
          </label></div> :
        <PdfPage key={chapter.id + url} url={url} title={chapter.title} initialPage={(chapter === initialChapter && resumePage) || chapter.page} onPage={page => {
          try { localStorage.setItem(readingKey, JSON.stringify({ grade, bookId:book.id, bookTitle:book.title, chapterId:chapter.id, chapterTitle:chapter.title, page })); } catch {}
        }} onError={() => setFailed(true)}/>}</section>
    </div>
    {chapter?.file && <small className="nc-credit">© NCERT · <a href={chapter.source}>{chapter.license ? 'DIKSHA source' : 'NCERT source'}</a>
      {chapter.license && <> · <a href={chapter.licenseUrl}>{chapter.license}</a></>} · Original PDF</small>}
  </main>;
}
