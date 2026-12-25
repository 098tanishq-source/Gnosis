import { openTimeStreak } from './openTime';
import React, { useEffect, useState } from 'react';
import { ArrowUpRight, BookOpen, CheckCheck, ChevronLeft, ChevronRight, CircleHelp, FilePenLine, Pause, Play, RotateCcw, Target, Timer, Video } from 'lucide-react';
import { readHistory, result, statistics, storagePrefix } from '../quiz/history';
import { examSubjects } from '../quiz/quizConfig';
import './study.css';
import StudyCalendar from './StudyCalendar';

const blank = { elapsed: 0, start: null, topic: '' };
function FocusTimer({ uid }) {
  const key = 'gnosis.focus.v1.' + (uid ? 'user.' + uid : 'guest');
  function read() {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      if (Number.isFinite(value?.elapsed) && (value.start === null || Number.isFinite(value.start))) return value;
    } catch {}
    return blank;
  }
  const [session, setSession] = useState(read);
  const [now, setNow] = useState(Date.now);
  const [warning, setWarning] = useState(false);
  const running = session.start !== null;
  useEffect(() => {
    const sync = e => { if (!e.key || e.key === key) setSession(read()); };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [key]);
  useEffect(() => {
    if (!running) return;
    const tick = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(tick);
  }, [running]);
  function save(update) {
    const next = { ...session, ...update };
    setSession(next);
    try { localStorage.setItem(key, JSON.stringify(next)); setWarning(false); }
    catch { setWarning(true); }
  }
  const elapsed = time => session.elapsed + (running ? Math.max(0, time - session.start) : 0);
  const seconds = Math.floor(elapsed(now) / 1000);
  const clock = [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
    .map(n => String(n).padStart(2, '0')).join(':');
  return <section className="so-focus">
    <h3><Timer size={19}/>Time tracker</h3>
    <strong role="timer">{clock}</strong>
    <input aria-label="Study topic" placeholder="What are you studying?" maxLength={70}
      value={session.topic} onChange={e => save({ topic: e.target.value })}/>
    <div>
      <button onClick={() => {
        const time = Date.now();
        setNow(time);
        save({ elapsed: elapsed(time), start: running ? null : time });
      }}>{running ? <Pause size={16}/> : <Play size={16}/>}
        {running ? 'Pause' : session.elapsed ? 'Resume' : 'Start focus'}</button>
      <button aria-label="Reset timer" title="Reset timer" disabled={running || !session.elapsed}
        onClick={() => save({ elapsed: 0 })}><RotateCcw size={17}/></button>
    </div>
    {warning && <small>Timer changes could not be saved.</small>}
  </section>;
}

const shortDate = date => date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
function Activity({ history }) {
  const [offset, setOffset] = useState(0);
  const days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - offset * 7 - 6 + i);
    const count = history.reduce((sum, a) => new Date(a.ended).toDateString() === date.toDateString()
      ? sum + result(a).answered : sum, 0);
    return { date, count };
  });
  const max = Math.max(1, ...days.map(d => d.count));
  const answered = days.reduce((total, day) => total + day.count, 0);
  return <section className="so-activity">
    <div className="so-row"><h3>Quiz activity</h3>
      <div className="so-period">
        <button aria-label="Previous week" onClick={() => setOffset(offset + 1)}><ChevronLeft size={16}/></button>
        {shortDate(days[0].date)} – {shortDate(days[6].date)}
        <button aria-label="Next week" disabled={!offset} onClick={() => setOffset(offset - 1)}><ChevronRight size={16}/></button>
      </div>
    </div>
    <p>{offset === 0 ? 'Last 7 days' : 'Selected 7 days'} · {answered} {answered === 1 ? 'question' : 'questions'} answered</p>
    <div className="so-plot">{days.map(({ date, count }) =>
      <div key={date.toDateString()} tabIndex={0} role="group" aria-describedby={'activity-' + date.getDate()}>
        <small className="so-day-tip" role="tooltip" id={'activity-' + date.getDate()}>
          <strong>{date.toLocaleDateString('en-GB', { weekday:'short', day:'numeric', month:'short', year:'numeric' })}</strong>
          {count} {count === 1 ? 'question' : 'questions'} answered
        </small>
        <b>{count}</b><span><i style={{ height: count * 100 / max + '%' }}/></span>
        {date.toLocaleDateString('en', { weekday: 'short' })}
      </div>)}</div>
  </section>;
}

export default function StudyOverview({ uid, accountName, notes, open, bookmark, continueReading }) {
  const [savedName, setSavedName] = useState(() => {
    try { return JSON.parse(localStorage.getItem('gnosis_profile_' + (uid || 'guest')))?.name?.trim(); }
    catch { return ''; }
  });
  useEffect(() => {
    const key = 'gnosis_profile_' + (uid || 'guest');
    const update = event => {
      if (event.key === key || event.key === null) {
        try { setSavedName(JSON.parse(localStorage.getItem(key))?.name?.trim()); }
        catch { setSavedName(''); }
      }
    };
    window.addEventListener('storage', update);
    return () => window.removeEventListener('storage', update);
  }, [uid]);
  const name = savedName || accountName;
  const prefix = storagePrefix(uid);
  function load() {
    try { return readHistory(localStorage, prefix); }
    catch { return null; }
  }
  const [history, setHistory] = useState(load);
  const quizDays = React.useMemo(() => new Set((history || []).map(a => new Date(a.ended).toDateString())), [history]);
  const [streak, setStreak] = useState(() => openTimeStreak(uid, quizDays));
  useEffect(() => {
    const refresh = () => setStreak(openTimeStreak(uid, quizDays));
    refresh();
    window.addEventListener('gnosis-open-time', refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener('gnosis-open-time', refresh);
      window.removeEventListener('storage', refresh);
    };
  }, [uid, quizDays]);
  const [subject, setSubject] = useState('');
  useEffect(() => {
    const sync = e => { if (!e.key || e.key.startsWith(prefix)) setHistory(load()); };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [prefix]);
  const attempts = (history || []).filter(a => !subject || a.config.subject === subject);

  const stats = statistics(attempts);
  const metrics = [
    [CircleHelp, 'Quizzes attempted', attempts.length],
    [CheckCheck, 'Questions answered', stats.answered],
    [Target, 'Answer accuracy', stats.accuracy === null ? '—' : stats.accuracy + '%'],
    [FilePenLine, 'Study notes', notes.filter(n => !subject || n.subject === subject).length]
  ];
  return <main className="study-overview">
    <div className="so-welcome">
      <h2>{name ? 'Welcome back, ' + name : 'Welcome to Gnosis'}</h2>
      <p>Turn today’s questions into tomorrow’s understanding.</p>
      <span className="so-streak" title="Keep Gnosis open for 5 minutes or submit a quiz to earn today’s streak.">
        <span aria-hidden="true">🔥</span> {streak.count} day study streak
      </span>
    </div>
    <div className="so-row">
      <h2>Study overview</h2>
      <select aria-label="Filter overview by subject" value={subject} onChange={e => setSubject(e.target.value)}>
        <option value="">All subjects</option>
        {[...new Set([...Object.values(examSubjects).flat(), ...notes.map(n => n.subject).filter(Boolean)])]
          .map(name => <option key={name}>{name}</option>)}
      </select>
    </div>
    {!history && <p role="alert">Quiz history is unavailable on this device.</p>}
    <div className="so-metrics">{metrics.map(([Icon, label, value]) =>
      <section key={label}><span><Icon size={21}/></span><div><b>{value}</b>{label}</div></section>)}</div>
    <div className="so-grid">
      {bookmark && <section className="so-row" style={{gridColumn:'1/-1'}}><div><h3>{bookmark.chapterTitle}</h3><p>Class {bookmark.grade} · {bookmark.bookTitle} · Page {bookmark.page}</p></div>
        <button onClick={continueReading}>Continue reading</button></section>}
      <Activity history={attempts}/>
      <FocusTimer uid={uid}/>
      <StudyCalendar uid={uid} attempts={attempts}/>
      <section className="so-recent">
        <div className="so-row"><h3>Recent quizzes</h3>
          <button className="study-add" onClick={() => open('quiz')}>Open quiz <ArrowUpRight size={15}/></button>
        </div>
        {attempts.length === 0 && <div className="so-empty">
          <CircleHelp size={26}/><b>No quizzes yet{subject && ' for ' + subject}</b>
          <p>Submit a quiz to see your results here.</p>
        </div>}
        {attempts.slice(0, 3).map(a => <div className="so-attempt" key={a.id}>
          <div><b>{a.config.chapter}</b><p>{a.config.subject} · {a.config.exam} · {shortDate(new Date(a.ended))}</p></div>
          <span>{result(a).correct}/{a.items.length} correct</span>
        </div>)}
      </section>
      <section className="so-links"><h3>Study tools</h3>
        {[[BookOpen,'NCERT Hub','ncert'], [Video,'Hindi lectures','player'], [FilePenLine,'Keep notes','notes']].map(([Icon,label,view]) =>
          <button key={view} onClick={() => open(view)}><Icon size={18}/>{label}<ArrowUpRight size={16}/></button>)}
      </section>
    </div>
  </main>;
}
