import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { questions } from '../src/features/quiz/questions.js';
import { hardQuestions } from '../src/features/quiz/hardQuestions.js';
import { allChapters, availableQuestionCounts, chaptersFor, complete, createAttempt, examSubjects, mixed, pool, readHistory, result, sample, statistics, storagePrefix } from '../src/features/quiz/model.js';

test('every class and exam offers playable subject pools with valid answer keys', () => {
  assert.equal(new Set(questions.map(q => q.id)).size, questions.length);
  for (const grade of ['11','12']) {
    for (const [exam, subjects] of Object.entries(examSubjects)) {
      for (const subject of subjects) {
        const config = { grade, exam, subject, chapter: allChapters, difficulty: mixed };
        const items = pool(config);
        assert.ok(items.length >= 2);
        for (const q of items) {
          assert.equal(q.exam, exam);
          assert.ok(pool({ ...config, chapter: q.chapter, difficulty: q.difficulty }).includes(q));
          assert.equal(q.subject, subject);
          assert.equal(q.grade, grade);
          assert.equal(new Set(q.options).size, 4);
          assert.ok(q.options[q.correct] && q.explanation);
        }
        assert.equal(new Set(sample(items, 2)).size, 2);
      }
    }
  }
  assert.deepEqual(pool({ grade: '11', exam: 'NEET', subject: 'Mathematics' }), []);
});

test('each NCERT chapter has full Easy and Medium sets with distinct prompts by exam', () => {
  const books = JSON.parse(readFileSync(new URL('../public/books/manifest.json', import.meta.url), 'utf8'));
  for (const grade of ['11', '12']) {
    for (const subject of examSubjects.Boards) {
      const chapters = books.filter(book => book.subject === subject && book.classes.includes(grade))
        .flatMap(book => book.chapters.map(chapter => chapter.title));
      for (const [exam, subjects] of Object.entries(examSubjects)) {
        if (!subjects.includes(subject)) continue;
        assert.deepEqual(chaptersFor({ grade, exam, subject }), chapters);
      }
      for (const chapter of chapters) {
        const promptsByExam = new Map();
        for (const [exam, subjects] of Object.entries(examSubjects)) {
          if (!subjects.includes(subject)) continue;
          for (const [difficulty, expected] of Object.entries({ Easy: [10], Medium: [20] })) {
            const items = pool({ grade, subject, chapter, exam, difficulty });
            assert.deepEqual(availableQuestionCounts(difficulty, items.length), expected, `${grade}/${subject}/${chapter}/${exam}`);
            for (const { text } of items) {
              assert.equal(promptsByExam.get(text) ?? exam, exam, text);
              promptsByExam.set(text, exam);
            }
          }
        }
      }
    }
  }
  assert.deepEqual(availableQuestionCounts('Hard', 24), [20]);
  assert.deepEqual(availableQuestionCounts('Easy', 9), []);
});

test('completed Hard chapters offer 20, 25 and 30 without repeated question templates', () => {
  const scopes = new Map(hardQuestions.map(({ grade, exam, subject, chapter }) =>
    [`${grade}/${exam}/${subject}/${chapter}`, { grade, exam, subject, chapter }]));
  assert.ok(scopes.size >= 48);
  const prompts = hardQuestions.map(({ text }) => text.toLowerCase().replace(/\s+/g, ' ').trim());
  assert.equal(new Set(prompts).size, prompts.length);
  assert.ok(hardQuestions.every(question => question.options.every(option => typeof option === 'string' && option.trim())));
  for (const { grade, exam, subject, chapter } of scopes.values()) {
    assert.ok(chaptersFor({ grade, exam, subject }).includes(chapter), chapter);
    const items = pool({ grade, exam, subject, chapter, difficulty: 'Hard' });
    assert.equal(items.length, 30, `${grade}/${exam}/${subject}/${chapter}`);
    assert.deepEqual(availableQuestionCounts('Hard', items.length), [20, 25, 30], `${grade}/${exam}/${subject}/${chapter}`);
    assert.equal(new Set(items.map(question => question.text)).size, items.length);
    assert.ok(items.every(question => question.id.startsWith('hard-')));
    for (const size of [20, 25, 30]) {
      const attempt = sample(items, size);
      assert.equal(attempt.length, size);
      assert.equal(new Set(attempt.map(question => question.id)).size, size);
    }
  }
  const allHard = questions.filter(question => question.difficulty === 'Hard');
  assert.ok(allHard.every(item => !item.id.startsWith('concept-')));
  assert.ok(allHard.filter(item => item.id.startsWith('exam-practice-')).every(item => item.id.endsWith('-0')));
});

test('exam deadline, negative marking, unanswered items and mistake resolution', () => {
  const items = questions.slice(0, 3);
  const active = createAttempt({mode: 'Exam'}, items, 1000);
  active.answers = [items[0].correct, (items[1].correct + 1) % 4, null];
  const record = complete(active, active.deadline + 10000);
  assert.equal(record.timedOut, true);
  assert.deepEqual(result(record), { answered: 2, correct: 1, score: 3, totalTime: 270000 });
  assert.equal(statistics([record]).mistakes[0].q.id, items[1].id);
  const retry = createAttempt({mode: 'Practice'}, [items[1]], record.ended);
  assert.equal(retry.deadline, null);
  assert.equal(statistics([record, complete(retry, record.ended + 1)]).mistakes.length, 1);
  retry.answers[0] = items[1].correct;
  assert.deepEqual(statistics([complete(retry, record.ended + 5), record]), {
    answered: 3, correct: 2, accuracy: 67, mistakes: [],
  });
  assert.equal(statistics([]).accuracy, null);
});

test('persisted attempts are isolated by UID and from guest records', () => {
  const keys = ['learner', 'learner:2', undefined].map(storagePrefix);
  const record = complete(createAttempt({mode: 'Practice'}, questions.slice(0, 2)));
  const entries = keys.map((prefix, i) => [prefix + record.id, JSON.stringify({...record, id: i})]);
  const storage = { length: entries.length, key: i => entries[i][0], getItem: key => new Map(entries).get(key) };
  keys.forEach((prefix, i) => assert.deepEqual(readHistory(storage, prefix).map(a => a.id), [i]));
});
