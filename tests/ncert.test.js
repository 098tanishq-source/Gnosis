import assert from 'node:assert/strict';
import { open, readFile } from 'node:fs/promises';
import test from 'node:test';

const publicDir = new URL('../public/', import.meta.url);
const catalog = JSON.parse(await readFile(new URL('books/manifest.json', publicDir), 'utf8'));

test('the library lists complete English-medium volumes in source order', () => {
  assert.equal(new Set(catalog.map(book => book.id)).size, catalog.length);
  const subjects = ['Physics', 'Chemistry', 'Mathematics', 'Biology', 'Computer Science', 'English'];
  for (const grade of ['11', '12']) {
    const books = catalog.filter(book => book.classes.includes(grade));
    for (const subject of subjects) assert.ok(books.some(book => book.subject === subject), `${grade} ${subject}`);
    assert.ok(books.some(book => /Physical Education/.test(book.subject)), `${grade} Physical Education`);
  }
  for (const book of catalog) {
    assert.ok(book.classes.length && book.classes.every(grade => ['11', '12'].includes(grade)));
    const listing = new URL(book.source);
    if (book.fullBookPdf) {
      assert.equal(listing.hostname, 'cbseacademic.nic.in');
      assert.equal(book.chapters.length, 10);
    } else {
      // Hornbill's listing parameter is not its count: six reading and six writing PDFs are linked.
      const count = book.id === 'kehb1' ? 12 : Number(listing.searchParams.get(book.id).split('-')[1]);
      assert.equal(book.chapters.length, count);
    }
    book.chapters.forEach((chapter, index) => {
      assert.equal(chapter.id, book.id + String(index + 1).padStart(2, '0'));
      assert.ok(chapter.title.trim(), chapter.id);
      if (book.fullBookPdf) {
        assert.equal(chapter.source, book.source);
        assert.ok(chapter.page > (book.chapters[index - 1]?.page ?? 0));
      } else {
        assert.ok(['ncert.nic.in', 'obj.diksha.gov.in'].includes(new URL(chapter.source).hostname));
      }
    });
  }
});

test('each bundled chapter points to a complete PDF download', async () => {
  for (const chapter of catalog.flatMap(book => book.chapters).filter(chapter => chapter.file)) {
    const file = await open(new URL(chapter.file, publicDir));
    try {
      const header = Buffer.alloc(5);
      const tail = Buffer.alloc(1024);
      await file.read(header, 0, header.length, 0);
      await file.read(tail, 0, tail.length, Math.max(0, (await file.stat()).size - tail.length));
      assert.equal(header.toString(), '%PDF-', chapter.id);
      assert.ok(tail.includes('%%EOF'), chapter.id);
    } finally {
      await file.close();
    }
  }
});
