import { questions } from './questions.js';
import { difficultyCounts, examSubjects } from './quizConfig.js';
import { canonicalChapter, quizCurriculum } from './conceptPractice.js';

export { examSubjects } from './quizConfig.js';

const bankBySubject = new Map();
for (const question of questions) {
  const key = `${question.grade}/${question.exam}/${question.subject}`;
  if (!bankBySubject.has(key)) bankBySubject.set(key, []);
  bankBySubject.get(key).push(question);
}
export const allChapters = 'All chapters';
export const mixed = 'Mixed';
export function chaptersFor({ grade, exam, subject }) {
  if (!examSubjects[exam]?.includes(subject)) return [];
  return quizCurriculum.filter(entry => entry.grade === grade && entry.subject === subject).map(entry => entry.chapter);
}
export function pool({ grade, exam, subject, chapter, difficulty }) {
  const selected = chapter && chapter !== allChapters ? canonicalChapter({ grade, subject, chapter }) : null;
  const matching = bankBySubject.get(`${grade}/${exam}/${subject}`) ?? [];
  return matching.filter(q => (!selected || selected === q.chapter)
    && (!difficulty || difficulty === mixed || difficulty === q.difficulty));
}
export function availableQuestionCounts(difficulty, available) {
  const counts = { ...difficultyCounts, Mixed: [5, 10, 20, 25, 30] };
  if (difficulty === mixed && available > 0 && available < 5) return [available];
  return (counts[difficulty] || []).filter(count => count <= available);
}
export function sample(items, count) {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, count);
}
export function createAttempt(config, items, now = Date.now()) {
  return { id: crypto.randomUUID(), config, items, answers: items.map(() => null),
    flags: items.map(() => false), index: 0, started: now,
    deadline: config.mode === 'Exam' ? now + items.length * 90000 : null };
}
export function complete(attempt, now = Date.now()) {
  const ended = Math.min(now, attempt.deadline ?? now);
  return { ...attempt, ended, timedOut: attempt.deadline !== null && now >= attempt.deadline };
}
export { result, statistics, storagePrefix, readHistory } from './history.js';
