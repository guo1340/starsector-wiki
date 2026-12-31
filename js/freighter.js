(() => {
  'use strict';
  const form = document.getElementById('fr-form');
  if (!form) return;
  const field = id => document.getElementById('fr-' + id);
  const fmt = n => n.toLocaleString('en-US', {maximumFractionDigits: 2});
  const signed = n => (n > 0 ? '+' : '') + fmt(n);
  const outcome = n => n === 0 ? 'breaks even against A' :
    'finishes ' + fmt(Math.abs(n)) + ' credits ' + (n > 0 ? 'ahead of A' : 'behind A');
  const inputs = [...form.querySelectorAll('input')];
  const cells = ['netA','netB','rateA','rateB','delta','count','floor','equal','calendar','advice'];
  const write = (key, value) => { field(key).textContent = value; };
  function compare() {
    const x = {};
    let error = '';
    for (const input of inputs) {
      const name = input.name;
      const min = name === 'trips' || name.startsWith('days') ? 1 : 0;
      const max = name === 'trips' ? 1000 : min ? 365 : 99999999;
      const raw = input.value.trim();
      const value = Number(raw);
      const valid = /^\d+$/.test(raw) && value >= min && value <= max;
      input.setAttribute('aria-invalid', String(!valid));
      if (!valid && !error) {
        const label = input.getAttribute('aria-label') || input.closest('label').textContent.trim();
        error = label + ' needs a whole number from ' + min + ' to ' + fmt(max) + '.';
      }
      x[name] = value;
    }
    field('error').hidden = !error;
    write('error', error);
    field('result').hidden = Boolean(error);
    if (error) {
      for (const cell of cells) write(cell, '—');
      return;
    }
    // Bounds keep the largest complete-trip total under 7.4e13 credits.
    const a = x.saleA - x.goodsA - x.costA;
    const b = x.saleB - x.goodsB - x.costB;
    const delta = b - a;
    const payback = !x.ship ? 'No outlay' : delta <= 0 ? 'Never' : fmt(Math.ceil(x.ship / delta));
    const floor = Math.max(0, x.goodsB + x.costB + a + Math.ceil(x.ship / x.trips));
    const days = x.trips * x.daysB;
    const runsA = Math.floor(days / x.daysA);
    const totalB = b * x.trips - x.ship;
    const dayDiff = b * x.daysA - a * x.daysB;
    write('netA', fmt(a));
    write('netB', fmt(b));
    write('rateA', fmt(a / x.daysA));
    write('rateB', fmt(b / x.daysB));
    write('delta', signed(delta));
    write('count', payback);
    write('floor', fmt(floor));
    write('equal', 'Equal trips · With ' + fmt(x.trips) + (x.trips === 1 ? ' trip' : ' trips') +
      ' each, B ' + outcome(totalB - a * x.trips) + ' after the purchase.');
    write('calendar', 'Equal time · In ' + fmt(days) + (days === 1 ? ' day' : ' days') +
      ', A completes ' + fmt(runsA) + (runsA === 1 ? ' trip' : ' trips') + ' for ' + fmt(a * runsA) +
      ' credits. B nets ' + fmt(totalB) + ' after the purchase and ' + outcome(totalB - a * runsA) + '.');
    write('advice', a < 0 || b < 0 ? 'A route is losing money before the purchase. Check prices and costs before repeating it.' :
      dayDiff < 0 ? 'B earns less per day. A can use the extra time for more trips.' :
      dayDiff === 0 ? 'Both earn the same daily rate before the purchase. Extra time alone gives B no rate advantage.' :
      'B earns more per day before the purchase. Check that the route will last long enough to repay the ship.');
  }
  form.addEventListener('submit', event => event.preventDefault());
  form.addEventListener('input', compare);
  form.addEventListener('reset', event => {
    event.preventDefault();
    for (const input of inputs) input.value = input.defaultValue;
    compare();
  });
  compare();
  field('fallback').hidden = true;
  form.hidden = false;
  field('reset').hidden = false;
})();
