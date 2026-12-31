(() => {
  const panel = document.getElementById('destroyer');
  if (!panel) return;
  const fields = Array.from(panel.querySelectorAll('input'));
  const result = panel.querySelector('#ship-answer');
  const options = panel.querySelector('.ship-options');
  const ships = [
    {name:'Hammerhead', crew:50, dp:10},
    {name:'Enforcer', crew:60, dp:9}
  ];
  const balance = (n, unit) => Math.abs(n).toLocaleString('en-US') + ' ' + unit + (n < 0 ? ' short' : ' left');
  function update() {
    if (fields.some(field => !field.validity.valid)) {
      result.textContent = 'Enter whole numbers from 0 to 1,000,000 in all three fields.';
      options.hidden = true;
      return;
    }
    const [spare, reserve, points] = fields.map(field => field.valueAsNumber);
    const fits = ships.filter((ship, i) => {
      const crew = spare - reserve - ship.crew;
      const dp = points - ship.dp;
      const ok = crew >= 0 && dp >= 0;
      const row = options.children[i];
      row.classList.toggle('fits', ok);
      row.querySelector('p').textContent = (ok ? 'Fits. ' : 'Shortfall. ') +
        balance(crew, 'crew') + ' after reserve · ' + balance(dp, 'DP') + '.';
      return ok;
    });
    options.hidden = false;
    result.textContent = fits.length === 2 ? 'Either ship fits individually.' : fits.length === 1 ?
      'Only the ' + fits[0].name + ' fits.' : reserve > spare ?
      'Neither fits. Your reserve alone exceeds your spare crew.' : 'Neither ship fits both limits.';
  }
  panel.addEventListener('input', update);
  panel.querySelector('button').addEventListener('click', () => {
    fields.forEach(field => field.value = field.defaultValue);
    update();
  });
  update();
  panel.hidden = false;
})();
