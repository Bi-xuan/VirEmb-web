(() => {
  const view = document.querySelector('.heart-scene');
  if (!view) return;
  const buttons = view.querySelectorAll('[data-heart]');
  buttons.forEach(button => button.addEventListener('click', () => {
    const key = button.dataset.heart;
    buttons.forEach(b => b.setAttribute('aria-pressed', String(button === b)));
    view.querySelector('#heart-score').textContent = key === 'first' ? '73.0' : '75.5';
    view.querySelector('.score-caption').textContent = button.textContent + ' submission · out of 100';
    view.querySelectorAll('[data-first]').forEach(row => {
      row.querySelector('b').textContent = row.dataset[key];
      row.querySelector('i').style.setProperty('--value', row.dataset[key] + '%');
    });
  }));
})();
