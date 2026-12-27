import React, { useState } from 'react';
import { allChapters, availableQuestionCounts, chaptersFor, examSubjects, mixed, pool, sample } from './model';

const fields = [
  ['grade', 'Class'], ['exam', 'Exam'], ['subject', 'Subject'], ['chapter', 'Chapter'],
  ['difficulty', 'Difficulty'], ['count', 'Number of questions'], ['mode', 'Mode'],
];
export default function QuizSetup({ prepare, back, initial }) {
  const [config, setConfig] = useState(initial || {});
  const candidates = pool(config);
  const chapters = chaptersFor(config);
  const options = {
    grade: ['11', '12'], exam: Object.keys(examSubjects), subject: examSubjects[config.exam] || [],
    chapter: [allChapters, ...chapters], difficulty: ['Easy', 'Medium', 'Hard', mixed],
    count: availableQuestionCounts(config.difficulty, candidates.length).map(String), mode: ['Practice', 'Exam'],
  };
  const fixedCount = options.count.length === 1 ? options.count[0] : undefined;
  const count = fixedCount ?? config.count;
  const canStart = options.count.includes(String(count)) && options.mode.includes(config.mode);
  function change(index, value) {
    const next = Object.fromEntries(fields.slice(0, index).map(([key]) => [key, config[key]]));
    setConfig({ ...next, [fields[index][0]]: value });
  }
  return <form className="q-card" onSubmit={event => {
    event.preventDefault();
    if (!canStart) return;
    prepare({ ...config, count }, sample(candidates, Number(count)));
  }}>
    <h2>Start New Quiz</h2>
    <div className="q-fields">{fields.map(([key, label], i) => {
      const previous = key === 'mode' ? count : config[fields[i - 1]?.[0]];
      return <label key={key}>{label}
        <select required disabled={i > 0 && (!previous || !options[key].length)} value={(key === 'count' ? count : config[key]) || ''} onChange={event => change(i, event.target.value)}>
          {!(key === 'count' && fixedCount) && <option value="">Select {label.toLowerCase()}</option>}
          {options[key].map(value => <option key={value} value={value}>{value}{key === 'mode' ? ' Mode' : ''}</option>)}
        </select>
      </label>;
    })}</div>
    {config.difficulty && <p role="status">{fixedCount && `${fixedCount} questions per quiz. `}{candidates.length} available in this question pool.
      {!options.count.length && (config.difficulty === 'Hard'
        ? ' This chapter does not yet have enough distinct Hard questions for a full quiz. Try All chapters or choose another level.'
        : ' This pool is too small for the selected level. Try Mixed or All chapters.')}</p>}
    <div className="q-actions"><button type="button" onClick={back}>Cancel</button><button className="primary" disabled={!canStart}>Instructions</button></div>
  </form>;
}
