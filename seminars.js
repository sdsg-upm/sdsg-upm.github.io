/* Group seminars by the scheduled calendar date in Malaysia (UTC+08:00).
   A past date does not assert that a seminar actually took place. */
(() => {
  'use strict';
  const source = document.getElementById('seminar-entries');
  const upcoming = document.getElementById('upcoming-list');
  const archive = document.getElementById('archive-list');
  if (!source || !upcoming || !archive) return;
  const cards = Array.from(source.querySelectorAll('.seminar-entry'));
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kuala_Lumpur', year: 'numeric', month: '2-digit', day: '2-digit'
  }).formatToParts(new Date());
  const fields = Object.fromEntries(parts.map(({type, value}) => [type, value]));
  const today = `${fields.year}-${fields.month}-${fields.day}`;
  const valid = card => /^\d{4}-\d{2}-\d{2}$/.test(card.dataset.date || '');
  const scheduled = cards.filter(valid);
  const future = scheduled.filter(card => card.dataset.date >= today)
    .sort((a, b) => a.dataset.date.localeCompare(b.dataset.date));
  const past = scheduled.filter(card => card.dataset.date < today)
    .sort((a, b) => b.dataset.date.localeCompare(a.dataset.date));
  for (const card of [...future, ...past]) {
    const status = card.querySelector('[data-seminar-status]');
    const isPast = card.dataset.date < today;
    if (status) status.textContent = isPast ? 'Past scheduled seminar' : card.dataset.date === today ? 'Scheduled for today' : 'Upcoming seminar';
    (isPast ? archive : upcoming).append(card);
  }
  document.getElementById('upcoming-empty').hidden = future.length > 0;
  document.getElementById('archive-empty').hidden = past.length > 0;
  document.getElementById('upcoming-group').hidden = false;
  document.getElementById('archive-group').hidden = false;
  // Entries with missing or malformed dates stay visible in the fallback list.
  source.hidden = source.children.length === 0;
})();
