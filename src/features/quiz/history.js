import { analyse } from '../mock-test/model.js';
export function result(attempt) {
  return analyse(attempt.answers, [attempt.ended - attempt.started], attempt.items);
}
export function statistics(history) {
  const mistakes = new Map();
  let answered = 0, correct = 0;
  for (const attempt of [...history].sort((a, b) => a.ended - b.ended)) {
    const summary = result(attempt);
    answered += summary.answered;
    correct += summary.correct;
    attempt.items.forEach((q, i) => {
      const answer = attempt.answers[i];
      if (answer === q.correct) mistakes.delete(q.id);
      else if (answer !== null) mistakes.set(q.id, { q, answer, config: attempt.config });
    });
  }
  return { answered, correct, accuracy: answered ? Math.round(100 * correct / answered) : null, mistakes: [...mistakes.values()] };
}
export function storagePrefix(uid) {
  return 'gnosis.quiz.v1.' + (uid ? 'user.' + encodeURIComponent(uid) : 'guest') + ':';
}
export function readHistory(storage, prefix) {
  const history = [];
  for (let i = 0; i < storage.length; i++) {
    const key = storage.key(i);
    if (!key?.startsWith(prefix)) continue;
    const attempt = JSON.parse(storage.getItem(key));
    history.push(attempt);
  }
  return history.sort((a, b) => b.ended - a.ended);
}
