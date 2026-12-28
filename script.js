'use strict';
const search = document.querySelector('#search');
const filters = [...document.querySelectorAll('.filter')];
const cards = [...document.querySelectorAll('.rule-card')];
const count = document.querySelector('#result');
const empty = document.querySelector('#empty');
const reset = document.querySelector('#reset');
const groups = [...document.querySelectorAll('.rule-group')];
const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const cardTexts = cards.map(card => normalize(card.textContent));
let active = 'all';
function update() {
  const terms = normalize(search.value).split(/\s+/).filter(Boolean);
  let visible = 0;
  cards.forEach((card, i) => {
    const categoryMatches = active === 'all' || card.dataset.tags.split(' ').includes(active);
    const searchMatches = terms.every(term => cardTexts[i].includes(term));
    card.hidden = !(categoryMatches && searchMatches);
    if (!card.hidden) visible++;
  });
  groups.forEach(group => { group.hidden = ![...group.querySelectorAll('.rule-card')].some(card => !card.hidden); });
  count.textContent = visible === 1 ? '1 regra' : visible + ' regras';
  empty.hidden = visible !== 0;
  reset.hidden = active === 'all' && terms.length === 0;
  filters.forEach(button => {
    const selected = active === button.dataset.filter;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
}
function clearFilters() {
  search.value = '';
  active = 'all';
  update();
  search.focus();
}
search.addEventListener('input', update);
filters.forEach(button => button.addEventListener('click', () => {active = button.dataset.filter; update();}));
reset.addEventListener('click', clearFilters);
document.querySelector('#reset-empty').addEventListener('click', clearFilters);
document.querySelector('#controls').hidden = false;
update();
