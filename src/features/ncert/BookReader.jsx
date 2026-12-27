import React, { useState } from 'react';
import { ArrowLeft, BookOpen, Download, List, CirclePlay, ExternalLink } from 'lucide-react';
import { quizCurriculum, canonicalChapter } from '../quiz/conceptPractice';
import { hindiLectures } from '../player/hindiLectures';

export default function BookReader({ book, grade, initialChapter, back, watch, practice, readingKey, resumePage }) {
  const [chapter, setChapter] = useState(initialChapter);
  const [showList, setShowList] = useState(!initialChapter);
  const [imported, setImported] = useState(null);

  const localUrl = imported?.url;
  React.useEffect(() => () => {
    if (localUrl) URL.revokeObjectURL(localUrl);
  }, [localUrl]);

  function open(next) {
    setChapter(next);
    setShowList(false);
    if (readingKey) {
      try {
        localStorage.setItem(
          readingKey,
          JSON.stringify({
            grade,
            bookId: book.id,
            bookTitle: book.title,
            chapterId: next.id,
            chapterTitle: next.title,
            page: 1,
          })
        );
      } catch {}
    }
  }

  const localPdf = imported && (book.fullBookPdf || imported.chapterId === chapter?.id) ? imported : null;
  // Prioritize uploaded local PDF, then the official DIKSHA PDF URL directly (bypasses 132-byte Git LFS stubs)
  const pdfUrl = localPdf?.url || chapter?.source || (chapter?.file && import.meta.env.BASE_URL + chapter.file);

  const subject = book.subject === 'Maths' ? 'Mathematics' : book.subject;
  const config = chapter && {
    grade,
    subject,
    exam: 'Boards',
    chapter: canonicalChapter({ grade, subject, chapter: chapter.title }),
  };
  const match =
    config &&
    quizCurriculum.find(
      (c) =>
        c.grade === grade &&
        c.subject === subject &&
        c.chapter.toLowerCase() === config.chapter.toLowerCase()
    );
  const normalize = (title) => title.toLowerCase().replaceAll('&', 'and').replace(/[^a-z0-9]/g, '');
  const lecture =
    chapter &&
    hindiLectures.find(
      (item) =>
        item.grade === Number(grade) &&
        item.subject === subject &&
        (normalize(item.title) === normalize(chapter.title) ||
          (item.title === 'Chemical Bonding' && normalize(chapter.title) === 'chemicalbondingandmolecularstructure'))
    );
  const filename =
    chapter &&
    ('Class ' + grade + ' - ' + book.title + ' - ' + chapter.title)
      .replace(/[<>:"/\\|?*]/g, '-')
      .slice(0, 170) + '.pdf';

  return (
    <main className="nc-library nc-reader">
      <header className="nc-readerbar">
        <button onClick={back}>
          <ArrowLeft size={16} /> Back to Library
        </button>
        <div>
          <small>
            Class {grade} · {book.title}
          </small>
          <h2>{chapter?.title || 'Chapters'}</h2>
        </div>
        {lecture && (
          <button className="nc-lecture" onClick={() => watch(lecture)}>
            <CirclePlay size={18} /> Watch lecture
          </button>
        )}
        {match && (
          <button onClick={() => practice({ ...config, chapter: match.chapter })}>
            Practice this chapter
          </button>
        )}
        {pdfUrl && (
          <a
            className="nc-download"
            href={pdfUrl}
            target="_blank"
            rel="noreferrer"
            download={localPdf?.name || filename}
          >
            <Download size={16} /> {book.fullBookPdf ? 'Download Book PDF' : 'Download PDF'}
          </a>
        )}
      </header>

      <button className="nc-toggle" aria-expanded={showList} onClick={() => setShowList(!showList)}>
        <List size={16} /> Chapters
      </button>

      <div className="nc-reading">
        <nav aria-label="Book chapters" className={'nc-chapters ' + (showList ? 'open' : '')}>
          <div className="nc-chapters-heading">
            <span className="nc-chapters-icon">
              <BookOpen size={18} aria-hidden="true" />
            </span>
            <div>
              <h3>Book contents</h3>
              <p>
                {book.chapters.length} {book.chapters.length === 1 ? 'chapter' : 'chapters'}
              </p>
            </div>
          </div>
          <ol className="nc-chapter-list">
            {book.chapters.map((ch, index) => (
              <li key={ch.id}>
                <button
                  type="button"
                  aria-current={ch === chapter ? 'page' : undefined}
                  onClick={() => open(ch)}
                >
                  <span className="nc-chapter-number" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="nc-chapter-title">{ch.title}</span>
                </button>
              </li>
            ))}
          </ol>
        </nav>

        <section className="nc-paper" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {!chapter ? (
            <div className="nc-empty">
              <BookOpen />
              <p>Select a chapter to start reading.</p>
            </div>
          ) : (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px', color: '#52525b' }}>
                <span>Reading directly from official NCERT / DIKSHA source</span>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <a
                    href={pdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: '#14532d', fontWeight: 700 }}
                  >
                    <ExternalLink size={13} /> Open in new tab
                  </a>
                  <label style={{ cursor: 'pointer', color: '#14532d', fontWeight: 700 }}>
                    Or load local PDF
                    <input
                      type="file"
                      accept="application/pdf,.pdf"
                      style={{ display: 'none' }}
                      onChange={(event) => {
                        const file = event.target.files?.[0];
                        if (!file) return;
                        setImported({ url: URL.createObjectURL(file), name: file.name, chapterId: chapter.id });
                      }}
                    />
                  </label>
                </div>
              </div>

              <iframe
                key={chapter.id + pdfUrl}
                src={pdfUrl}
                title={chapter.title}
                style={{
                  width: '100%',
                  height: '78vh',
                  border: '1px solid #e4e4e7',
                  borderRadius: '14px',
                  backgroundColor: '#f4f4f5',
                }}
              />
            </>
          )}
        </section>
      </div>

      {chapter?.source && (
        <small className="nc-credit">
          © NCERT · <a href={chapter.source} target="_blank" rel="noreferrer">{chapter.license ? 'DIKSHA source' : 'NCERT source'}</a>
          {chapter.license && (
            <>
              {' '}
              · <a href={chapter.licenseUrl} target="_blank" rel="noreferrer">{chapter.license}</a>
            </>
          )}{' '}
          · Original PDF
        </small>
      )}
    </main>
  );
}