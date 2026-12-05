(() => {
  'use strict';
  const filters = document.querySelector('.filters');
  const member = document.getElementById('member-filter');
  const year = document.getElementById('year-filter');
  const papers = [...document.querySelectorAll('.publication')];
  const count = document.getElementById('pub-count');
  const empty = document.getElementById('no-results');
  if (!filters || !member || !year || !count || !empty) return;
  function update() {
    let shown = 0;
    for (const paper of papers) {
      const names = paper.dataset.member.split(' ');
      const matchesMember = member.value === 'all' || (member.value === 'joint' ? names.length > 1 : names.includes(member.value));
      const matchesYear = year.value === 'all' || paper.dataset.year === year.value;
      paper.hidden = !(matchesMember && matchesYear);
      if (!paper.hidden) shown++;
    }
    count.textContent = `${shown} of ${papers.length} articles`;
    empty.hidden = shown !== 0;
  }
  filters.hidden = false;
  member.addEventListener('change', update);
  year.addEventListener('change', update);
  update();
})();
