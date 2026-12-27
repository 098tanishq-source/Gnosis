import React from 'react';
import { formatTime } from '../mock-test/model';
import { result } from './model';

export function AttemptTitle({ attempt }) {
  return <>{attempt.config.subject} · {attempt.config.chapter}</>;
}
export function Solution({ q, answer }) {
  return <div className="q-solution"><p>Your answer · {answer === null ? 'Unanswered' : q.options[answer]}</p>
    <b>Correct answer · {q.options[q.correct]}</b><p>{q.explanation}</p></div>;
}
export default function QuizResults({ attempt, reviewing, review, retry, back }) {
  const { answered, correct, score, totalTime } = result(attempt);
  const wrong = attempt.items.filter((q, i) => attempt.answers[i] !== null && attempt.answers[i] !== q.correct);
  return <>
    <div className="q-banner"><div><small>{attempt.timedOut ? 'Time expired · Automatically submitted' : 'Quiz submitted'}</small>
      <h2>{reviewing ? 'Review Solutions' : 'Results'}</h2><p><AttemptTitle attempt={attempt}/></p></div>
      <div><small>Score</small><strong>{score} / {attempt.items.length * 4}</strong></div></div>
    <section className="q-card"><h3>Attempt summary</h3><p>{correct} correct · {wrong.length} incorrect · {attempt.items.length - answered} unanswered · {formatTime(totalTime)} elapsed</p>
      <div className="q-actions">{!reviewing && <button className="primary" onClick={review}>Review Solutions</button>}
      <button disabled={!wrong.length} onClick={() => retry(attempt.config, wrong)}>Reattempt Wrong Questions ({wrong.length})</button>
      <button onClick={back}>Quiz home</button></div></section>
    {reviewing && attempt.items.map((q, i) => <article key={q.id} className="q-card">
      <small>Question {i + 1} · {attempt.answers[i] === null ? 'Unanswered' : attempt.answers[i] === q.correct ? 'Correct' : 'Incorrect'}{attempt.flags[i] ? ' · Marked for review' : ''}</small>
      <h3 className="q-question">{q.text}</h3><Solution q={q} answer={attempt.answers[i]}/></article>)}
  </>;
}
