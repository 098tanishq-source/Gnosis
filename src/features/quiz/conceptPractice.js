import { biology11, biology12 } from './conceptsBiology.js';
import { chemistry11, chemistry12 } from './conceptsChemistry.js';
import { mathematics11, mathematics12 } from './conceptsMathematics.js';
import { physics11, physics12 } from './conceptsPhysics.js';
import { difficultyCounts, examSubjects } from './quizConfig.js';

const courseNotes = [
  ['11', 'Physics', physics11], ['12', 'Physics', physics12],
  ['11', 'Chemistry', chemistry11], ['12', 'Chemistry', chemistry12],
  ['11', 'Mathematics', mathematics11], ['12', 'Mathematics', mathematics12],
  ['11', 'Biology', biology11], ['12', 'Biology', biology12],
];

export const quizCurriculum = courseNotes.flatMap(([grade, subject, notes]) => notes.trim().split('\n').map(line => {
  const [chapter, definitions] = line.split(' :: ');
  const concepts = definitions.split(' | ').map(definition => {
    const separator = definition.indexOf(' = ');
    return { term: definition.slice(0, separator), meaning: definition.slice(separator + 3) };
  });
  return { grade, subject, chapter, concepts };
}));

const normalise = text => text.trim().toLowerCase().replaceAll('&', 'and');
const chapterNames = new Map(quizCurriculum.map(({ grade, subject, chapter }) => [`${grade}/${subject}/${normalise(chapter)}`, chapter]));
const chapterAliases = new Map([
  ['laws of motion and friction', 'laws of motion'],
  ['rotational motion', 'system of particles and rotational motion'],
  ['atomic structure', 'structure of atom'],
  ['classification of elements', 'classification of elements and periodicity in properties'],
  ['organic chemistry: hydrocarbons', 'hydrocarbons'],
  ['complex numbers', 'complex numbers and quadratic equations'],
  ['cell structure', 'cell: the unit of life'],
  ['principles of inheritance', 'principles of inheritance and variation'],
  ['ecosystems', 'ecosystem'],
]);

export function canonicalChapter({ grade, subject, chapter }) {
  const key = normalise(chapter);
  return chapterNames.get(`${grade}/${subject}/${chapterAliases.get(key) ?? key}`) ?? chapter;
}

function choose(items, size, start = 0) {
  if (size === 0) return [[]];
  return items.slice(start, items.length - size + 1).flatMap((item, index) =>
    choose(items, size - 1, start + index + 1).map(rest => [item, ...rest]));
}

const join = items => items.join(' · ');
const explain = items => items.map(({ term, meaning }) => `${term} — ${meaning}`).join('\n');
const swap = ([a, b, ...rest]) => [b, a, ...rest];

function recall(concepts, exam, index) {
  const focus = concepts[index % concepts.length];
  const others = concepts.filter(concept => concept !== focus).slice(0, 3);
  const askForTerm = (index < concepts.length) === (exam === 'NEET');
  const field = askForTerm ? 'term' : 'meaning';
  let text;
  if (exam === 'JEE') {
    text = askForTerm ? `Identify the quantity or concept from this description: ${focus.meaning}.`
      : `Which statement correctly describes ${focus.term}?`;
  } else if (exam === 'NEET') {
    text = askForTerm ? `Identify the textbook term: ${focus.meaning}.` : `Which description applies to ${focus.term}?`;
  } else {
    text = askForTerm ? `Name the term that matches this definition: ${focus.meaning}.` : `Which definition matches ${focus.term}?`;
  }
  return { text, choices: [focus, ...others].map(item => item[field]), explanation: explain([focus]) };
}

function orderedMatch(concepts, group, exam) {
  const reverse = exam === 'NEET';
  const clue = reverse ? 'meaning' : 'term';
  const answer = reverse ? 'term' : 'meaning';
  const correct = group.map(item => item[answer]);
  const extra = concepts.find(item => !group.includes(item))[answer];
  const text = reverse ? `Identify the terms for these descriptions, in order.\n${join(group.map(item => item[clue]))}`
    : `Choose the descriptions for these terms, in order.\n${join(group.map(item => item[clue]))}`;
  return { text, choices: [correct, swap(correct), [extra, ...correct.slice(1)], [...correct.slice(0, -1), extra]].map(join), explanation: explain(group) };
}

function statementCheck(concepts, group, index) {
  const outsiders = concepts.filter(item => !group.includes(item));
  const mask = index % (2 ** group.length);
  const numbers = group.map((_, i) => i + 1);
  const statements = group.map(({ term, meaning }, i) => `${i + 1}. ${term} — ${mask & (1 << i) ? meaning : outsiders[i].meaning}`);
  const option = bits => numbers.filter((_, i) => !(bits & (1 << i))).join(', ') || 'None';
  return { text: `Which statements are incorrect?\n${statements.join('\n')}`, choices: [0, 1, 2, 3].map(change => option(mask ^ change)), explanation: explain(group) };
}

export const conceptPractice = quizCurriculum.flatMap(({ grade, subject, chapter, concepts }) => {
  const pairs = choose(concepts, 2);
  const slug = chapter.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-');
  return Object.entries(examSubjects).filter(([, subjects]) => subjects.includes(subject)).flatMap(([exam]) =>
    ['Easy', 'Medium'].flatMap(difficulty => Array.from({ length: difficultyCounts[difficulty][0] }, (_, index) => {
      let item;
      if (difficulty === 'Easy') item = recall(concepts, exam, index);
      else if (exam === 'JEE') item = statementCheck(concepts, pairs[index], index);
      else item = orderedMatch(concepts, pairs[index], exam);
      const correct = (index + chapter.length + difficulty.length + exam.length) % item.choices.length;
      const options = item.choices.map((_, position) => item.choices[(position - correct + item.choices.length) % item.choices.length]);
      return { id: `concept-${grade}-${subject}-${slug}-${exam}-${difficulty}-${index}`, grade, subject, chapter,
        exam, difficulty, text: item.text, options, correct, explanation: item.explanation };
    })));
});
