import React, { useCallback, useEffect, useState } from 'react';
import { ArrowRight, BookOpen, History, Play } from 'lucide-react';
import QuizView from './QuizView';
import QuizSetup from './QuizSetup';
import QuizResults, { AttemptTitle, Solution } from './QuizResults';
import { complete, createAttempt, readHistory, result, statistics, storagePrefix } from './model';
import './quiz.css';

function load(prefix) {
  let history = [], active = null, warning = '';
  try {
    history = readHistory(localStorage, prefix);
    active = JSON.parse(sessionStorage.getItem(prefix) || 'null');
    if (active && history.some(entry => entry.id === active.id)) active = null;
  } catch {
    warning = 'Some quiz records could not be loaded from this browser.';
  }
  return { history, active, warning };
}
export default function Quiz({ uid, practiceConfig }) {
  const prefix = storagePrefix(uid);
  const [initial] = useState(() => load(prefix));
  const [history, setHistory] = useState(initial.history);
  const [active, setActive] = useState(initial.active);
  const [warning, setWarning] = useState(initial.warning);
  const [page, setPage] = useState(initial.active ? 'active' : practiceConfig ? 'setup' : 'home');
  const [draft, setDraft] = useState(practiceConfig ? {config: practiceConfig} : null);
  const [selected, setSelected] = useState(null);
  useEffect(() => {
    const sync = e => {
      if (e.key && !e.key.startsWith(prefix)) return;
      try { setHistory(readHistory(localStorage, prefix)); }
      catch { setWarning('Quiz history could not be refreshed.'); }
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [prefix]);

  const finish = useCallback(() => {
    if (!active) return;
    const record = complete(active);
    try {
      localStorage.setItem(prefix + record.id, JSON.stringify(record));
      sessionStorage.removeItem(prefix);
    } catch { setWarning('Browser storage is unavailable. This result is available in this view only.'); }
    setHistory(previous => [record, ...previous.filter(a => a.id !== record.id)]);
    setActive(null);
    setSelected(record);
    setPage('results');
  }, [active, prefix]);
  function update(next) {
    if (active?.deadline && Date.now() >= active.deadline) { finish(); return; }
    try { sessionStorage.setItem(prefix, JSON.stringify(next)); }
    catch { setWarning('This browser cannot restore the active quiz after leaving.'); }
    setActive(next);
  }
  function prepare(config, items) {
    setDraft({config, items});
    setPage('instructions');
  }
  function retry(config, items) {
    prepare({ ...config, mode: 'Practice', retry: true, count: items.length }, items);
  }
  const stats = statistics(history);
  const home = () => setPage('home');
  return <main className="quiz-module">
    {warning && <p role="alert" className="q-card">{warning}</p>}
    {page === 'home' && <>
      <section className="q-banner"><div><small>Class 11 & 12 · JEE, NEET and Boards</small><h2>Quiz practice</h2><p>Build a quiz around the chapter you’re studying.</p></div>
        <button onClick={() => { setDraft(null); setPage('setup'); }}><Play size={16}/> Start New Quiz</button></section>
      <div className="q-links">{[[History, 'Quiz History', 'history'], [BookOpen, 'Error Booklet', 'booklet']].map(([Icon, label, target]) =>
        <button key={target} onClick={() => setPage(target)}><Icon size={21}/>{label}<ArrowRight size={16}/></button>)}</div>
      <section className="q-card"><h3>Your statistics</h3><div className="q-stats">
        {[[history.length, 'Quizzes attempted'], [stats.answered, 'Questions answered'], [stats.accuracy === null ? '—' : stats.accuracy + '%', 'Answer accuracy'], [stats.mistakes.length, 'Open mistakes']].map(([value,label]) =>
          <div key={label}><strong>{value}</strong><small>{label}</small></div>)}</div>
        <p>{uid ? 'Saved for your account in this browser.' : 'Guest practice is saved separately in this browser.'}</p></section></>}
    {page === 'setup' && <QuizSetup initial={draft?.config} prepare={prepare} back={home}/>}
    {page === 'instructions' && <section className="q-card"><small>Class {draft.config.grade} · {draft.config.exam} · {draft.config.difficulty}</small>
      <h2>Instructions</h2><h3>{draft.config.subject} · {draft.config.chapter}</h3>
      <p>{draft.items.length} questions · {draft.config.mode} Mode</p>
      <ul><li>Each correct answer earns 4 points. Each incorrect answer loses 1 point. Unanswered questions score 0.</li>
        <li>{draft.config.mode === 'Exam' ? 'You have ' + draft.items.length * 1.5 + ' minutes. The quiz submits automatically at the deadline. Solutions unlock after submission.' : 'Work at your own pace. You can reveal the worked solution during practice.'}</li>
        <li>Use the palette to revisit questions. Marked answers count towards your score.</li></ul>
      <div className="q-actions"><button onClick={draft.config.retry ? home : () => setPage('setup')}>Back</button><button className="primary" onClick={() => { update(createAttempt(draft.config, draft.items)); setPage('active'); }}>Start Quiz</button></div>
    </section>}
    {page === 'active' && active && <QuizView attempt={active} update={update} submit={finish}/>}
    {(page === 'results' || page === 'review') && <QuizResults attempt={selected} reviewing={page === 'review'} review={() => setPage('review')} retry={retry} back={home}/>}
    {page === 'history' && <section className="q-card"><div className="q-heading"><h2>Quiz History</h2><button onClick={home}>Quiz home</button></div>
      {!history.length && <p>Your submitted quizzes will appear here.</p>}
      {history.map(attempt => <div className="q-row" key={attempt.id}><div><strong><AttemptTitle attempt={attempt}/></strong>
        <p>{new Date(attempt.ended).toLocaleString()} · Class {attempt.config.grade} · {attempt.config.exam} · {attempt.config.mode} · {result(attempt).score}/{attempt.items.length * 4} points</p></div>
        <button onClick={() => { setSelected(attempt); setPage('results'); }}>View results</button></div>)}</section>}
    {page === 'booklet' && <section className="q-card"><div className="q-heading"><h2>Error Booklet</h2><button onClick={home}>Quiz home</button></div>
      {!stats.mistakes.length && <p>No unresolved mistakes.</p>}
      {stats.mistakes.map(({q, answer, config}) => <article key={q.id} className="q-entry"><small>Class {q.grade} · {q.subject} · {q.chapter}</small>
        <h3 className="q-question">{q.text}</h3><Solution q={q} answer={answer}/><button onClick={() => retry({ ...config, chapter: q.chapter, difficulty: q.difficulty }, [q])}>Reattempt question</button></article>)}</section>}
  </main>;
}
