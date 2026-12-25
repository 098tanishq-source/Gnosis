import React, { useEffect, useState } from 'react';
import { CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react';
import { result } from '../quiz/history';

const keyFor = date => [date.getFullYear(), date.getMonth() + 1, date.getDate()].join('-');
const label = date => date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

export default function StudyCalendar({ uid, attempts }) {
  const [selected, select] = useState(() => new Date());
  const [draft, setDraft] = useState('');
  const [editing, setEditing] = useState(null);
  const [plans, setPlans] = useState({});
  const [error, setError] = useState('');
  const prefix = 'gnosis.planner.v1.' + (uid ? 'user.' + encodeURIComponent(uid) : 'guest') + ':';
  useEffect(() => {
    function load() {
      try {
        const entries = Object.keys(localStorage).filter(k => k.startsWith(prefix))
          .map(k => [k.slice(prefix.length), JSON.parse(localStorage.getItem(k))]);
        setPlans(Object.fromEntries(entries));
      } catch { setError('Saved plans could not be loaded.'); }
    }
    load();
    const sync = event => { if (!event.key || event.key.startsWith(prefix)) load(); };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [prefix]);
  const dayKey = keyFor(selected);
  const tasks = plans[dayKey] || [];
  const year = selected.getFullYear(), month = selected.getMonth();
  const dates = Array.from({ length: new Date(year, month + 1, 0).getDate() }, (_, i) => new Date(year, month, i + 1));
  const quizzes = new Map();
  for (const attempt of attempts) {
    const key = keyFor(new Date(attempt.ended));
    if (!quizzes.has(key)) quizzes.set(key, []);
    quizzes.get(key).push(attempt);
  }
  function choose(date) { select(date); setDraft(''); setEditing(null); }
  function saveEdit(event) {
    event.preventDefault();
    const text = editing.text.trim();
    const destination = new Date(editing.date + 'T12:00:00');
    if (!text || !Number.isFinite(destination.getTime())) return;
    const targetDay = keyFor(destination);
    if (targetDay === dayKey) {
      if (save(list => list.map(item => item.id === editing.id ? { ...item, text } : item))) setEditing(null);
      return;
    }
    try {
      const source = JSON.parse(localStorage.getItem(prefix + dayKey) || '[]');
      const task = source.find(item => item.id === editing.id);
      if (!task) { setError('This task has already been moved or deleted.'); setEditing(null); return; }
      const targetKey = prefix + targetDay;
      const prior = localStorage.getItem(targetKey);
      const target = JSON.parse(prior || '[]').filter(item => item.id !== task.id);
      target.push({ ...task, text });
      const remaining = source.filter(item => item.id !== task.id);
      localStorage.setItem(targetKey, JSON.stringify(target));
      try {
        localStorage.setItem(prefix + dayKey, JSON.stringify(remaining));
      } catch (error) {
        if (prior === null) localStorage.removeItem(targetKey);
        else localStorage.setItem(targetKey, prior);
        throw error;
      }
      setPlans(previous => ({ ...previous, [dayKey]: remaining, [targetDay]: target }));
      setError('');
      choose(destination);
    } catch { setError('Could not move this task. Please try again.'); }
  }
  function save(change) {
    try {
      const key = prefix + dayKey;
      const next = change(JSON.parse(localStorage.getItem(key) || '[]'));
      localStorage.setItem(key, JSON.stringify(next));
      setPlans(previous => ({ ...previous, [dayKey]: next }));
      setError('');
      return true;
    } catch { setError('Could not save this plan on this device.'); return false; }
  }
  return <section className="study-calendar">
    <div className="sc-month">
      <div className="so-row"><h3><CalendarDays size={18}/> Study calendar</h3><button onClick={() => choose(new Date())}>Today</button></div>
      <div className="so-row sc-nav"><b>{selected.toLocaleDateString('en-GB',{ month:'long', year:'numeric' })}</b><div>
        {[-1,1].map(step => <button key={step} aria-label={step < 0 ? 'Previous month' : 'Next month'} onClick={() => choose(new Date(year, month + step, 1))}>
          {step < 0 ? <ChevronLeft size={16}/> : <ChevronRight size={16}/>}</button>)}</div></div>
      <div className="sc-days">{['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d => <small key={d}>{d}</small>)}
        {dates.map((date,i) => {
          const key = keyFor(date), active = quizzes.has(key) || !!plans[key]?.length;
          return <button key={key} aria-label={label(date) + (active ? ', has activity' : '')} aria-pressed={key === dayKey}
            aria-current={key === keyFor(new Date()) ? 'date' : undefined} data-activity={active}
            style={i === 0 ? {gridColumnStart:(date.getDay()+6)%7+1} : undefined} onClick={() => choose(date)}>{i+1}</button>;
        })}
      </div>
    </div>
    <div className="sc-agenda"><h3>{selected.toLocaleDateString('en-GB',{ weekday:'long',day:'numeric',month:'long' })}</h3>
      <h4>Study plan</h4>
      {tasks.map(task => editing?.id === task.id ? (
        <form key={task.id} className="sc-edit" onSubmit={saveEdit}>
          <input autoFocus aria-label="Edit study task" maxLength={140} value={editing.text}
            onChange={event => setEditing({ ...editing, text: event.target.value })}
            onKeyDown={event => { if (event.key === 'Escape') setEditing(null); }}/>
          <label>Task date <input type="date" required value={editing.date}
            onChange={event => setEditing({ ...editing, date: event.target.value })}/></label>
          <button disabled={!editing.text.trim() || !editing.date}>Save</button>
          <button type="button" onClick={() => setEditing(null)}>Cancel</button>
        </form>
      ) : (
        <div className="sc-task" key={task.id}>
          <label><input type="checkbox" checked={task.done} onChange={() => save(list => list.map(t => t.id === task.id ? {...t, done:!t.done} : t))}/><span>{task.text}</span></label>
          <div>
            <button aria-label={'Edit ' + task.text} onClick={() => setEditing({
              id: task.id, text: task.text, date: dayKey.split('-').map(part => part.padStart(2,'0')).join('-')
            })}>Edit</button>
            <button className="sc-delete" aria-label={'Delete ' + task.text} onClick={() => {
              if (window.confirm('Delete this study task?\n' + task.text)) save(list => list.filter(item => item.id !== task.id));
            }}>Delete</button>
          </div>
        </div>
      ))}
      <form onSubmit={e => { e.preventDefault(); if (draft.trim() && save(list => [...list,{ id:crypto.randomUUID(), text:draft.trim(), done:false }])) setDraft(''); }}>
        <input aria-label="Study task" maxLength={140} placeholder="e.g. Revise Gravitation" value={draft} onChange={e => setDraft(e.target.value)}/>
        <button disabled={!draft.trim()}>Add</button></form>
      {error && <p role="alert">{error}</p>}
      <h4>Quiz results</h4>
      <div key={dayKey} className="sc-results" role="region" aria-label="Quiz results for selected date" tabIndex={0}>
      {(quizzes.get(dayKey) || []).map(a => <div className="so-attempt" key={a.id}><b>{a.config.chapter}</b><span>{result(a).correct}/{a.items.length} correct</span></div>)}
      {!quizzes.has(dayKey) && <p>No quiz results for this date.</p>}
      </div>
    </div>
  </section>;
}
