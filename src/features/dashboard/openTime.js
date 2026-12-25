const threshold = 300000;
const prefixFor = uid => 'gnosis.open.v1.' + (uid ? 'user.' + encodeURIComponent(uid) : 'guest') + ':';

export function trackOpenTime(uid) {
  const prefix = prefixFor(uid);
  let session;
  let start;
  function begin() {
    session = crypto.randomUUID();
    start = Date.now();
  }
  function record() {
    const end = Date.now();
    let from = start;
    while (from < end) {
      const midnight = new Date(from);
      midnight.setHours(24, 0, 0, 0);
      const until = Math.min(end, midnight.getTime());
      try {
        const key = prefix + new Date(from).toDateString() + ':' + session;
        localStorage.setItem(key, JSON.stringify([from, until]));
      } catch { return; }
      if (until === end) { start = from; break; }
      from = until;
    }
    window.dispatchEvent(new Event('gnosis-open-time'));
  }
  begin();
  const tick = setInterval(record, 5000);
  window.addEventListener('pagehide', record);
  window.addEventListener('pageshow', begin);
  return () => {
    clearInterval(tick);
    record();
    window.removeEventListener('pagehide', record);
    window.removeEventListener('pageshow', begin);
  };
}

export function openTimeStreak(uid, quizDays) {
  const prefix = prefixFor(uid);
  const days = new Map();
  try {
    for (const key of Object.keys(localStorage)) {
      if (!key.startsWith(prefix)) continue;
      const day = key.slice(prefix.length).split(':')[0];
      if (!days.has(day)) days.set(day, []);
      days.get(day).push(JSON.parse(localStorage.getItem(key)));
    }
  } catch { days.clear(); }
  function milliseconds(date) {
    let total = 0, covered = 0;
    for (const [start, end] of (days.get(date.toDateString()) || []).sort((a,b) => a[0]-b[0])) {
      total += Math.max(0, end - Math.max(start, covered));
      covered = Math.max(covered, end);
    }
    return total;
  }
  const qualifies = date => quizDays.has(date.toDateString()) || milliseconds(date) >= threshold;
  const day = new Date();
  const seconds = Math.min(300, Math.floor(milliseconds(day) / 1000));
  const quizToday = quizDays.has(day.toDateString());
  if (!qualifies(day)) day.setDate(day.getDate()-1);
  let count = 0;
  while (qualifies(day)) { count++; day.setDate(day.getDate()-1); }
  return { count, seconds, quizToday };
}
