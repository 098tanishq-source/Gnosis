import React, { useEffect, useState } from 'react';
import { formatTime } from '../mock-test/model';

export default function QuizView({ attempt, update, submit }) {
  const [now, setNow] = useState(Date.now);
  const [showSolution, setShowSolution] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const { items, answers, flags, index, deadline, started, config } = attempt;
  const q = items[index];
  const answered = answers.filter(a => a !== null).length;
  useEffect(() => {
    const tick = () => {
      const current = Date.now();
      setNow(current);
      if (deadline !== null && current >= deadline) submit();
    };
    tick();
    const timer = setInterval(tick, 250);
    document.addEventListener('visibilitychange', tick);
    return () => { clearInterval(timer); document.removeEventListener('visibilitychange', tick); };
  }, [deadline, submit]);
  function goto(index) {
    setShowSolution(false);
    update({ ...attempt, index });
  }
  function handleSelectOption(optionIndex) {
    update({ ...attempt, answers: answers.map((a, i) => i === index ? optionIndex : a) });
  }
  function toggleReview() {
    update({ ...attempt, flags: flags.map((flag, i) => i === index ? !flag : flag) });
  }
  return <>
    <div className="q-banner"><div><small>{config.exam} · Class {config.grade} · {config.mode} Mode</small><h2>{config.subject}</h2></div>
      <div><small>{deadline ? 'Time remaining' : 'Elapsed time'}</small><strong role="timer">{formatTime(Math.max(0, deadline ? Math.ceil((deadline-now)/1000)*1000 : now-started))}</strong></div></div>
    <div className="q-layout"><section className="q-card">
      <small>Question {index + 1} of {items.length} · {q.chapter}</small><h3 className="q-question">{q.text}</h3>
      <div className="q-options">{q.options.map((opt, i) => <button key={i} aria-pressed={answers[index] === i} onClick={() => handleSelectOption(i)}>
        <b>{String.fromCharCode(65 + i)}</b>{opt}</button>)}</div>
      <div className="q-actions"><button aria-pressed={flags[index]} onClick={toggleReview}>{flags[index] ? 'Marked for review' : 'Mark for review'}</button>
        <button disabled={answers[index] === null} onClick={() => handleSelectOption(null)}>Clear answer</button>
        {config.mode === 'Practice' && <button aria-expanded={showSolution} onClick={() => setShowSolution(!showSolution)}>{showSolution ? 'Hide solution' : 'Show solution'}</button>}</div>
      {showSolution && <div className="q-solution"><b>{q.options[q.correct]}</b><p>{q.explanation}</p></div>}
      <div className="q-actions"><button disabled={index === 0} onClick={() => goto(index - 1)}>Previous</button>
        <button disabled={index === items.length - 1} onClick={() => goto(index + 1)}>Next</button></div>
    </section>
    <aside className="q-card"><h3>Question palette</h3><p>{answered} answered · {flags.filter(Boolean).length} marked</p>
      <div className="q-palette">{items.map((item, i) => <button key={item.id} aria-current={index === i ? 'step' : undefined}
        data-answered={answers[i] !== null} aria-label={'Question ' + (i + 1) + (answers[i] !== null ? ', answered' : ', unanswered') + (flags[i] ? ', marked for review' : '')}
        onClick={() => goto(i)}>{i + 1}{flags[i] && <sup>★</sup>}</button>)}</div>
      {confirm ? <div className="q-solution"><p>Submit with {items.length - answered} unanswered?</p><div className="q-actions"><button onClick={() => setConfirm(false)}>Keep working</button><button className="primary" onClick={submit}>Confirm submission</button></div></div>
        : <button className="primary" onClick={() => setConfirm(true)}>Submit Quiz</button>}
    </aside></div></>;
}
