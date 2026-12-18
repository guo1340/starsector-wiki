(() => {
  'use strict';
  const rates = ['outbound', 'inbound', 'days', 'fuelRate', 'supplyRate'];
  const whole = ['fuel', 'supplies', 'fuelReserve', 'supplyReserve', 'extraFuel', 'extraSupplies'];
  const countOK = n => Number.isInteger(n) && n >= 0 && n <= 999999;
  const rateOK = n => Number.isFinite(n) && n >= 0 && n <= 9999 &&
    n === Math.round(n * 100) / 100;

  function plan(input) {
    if (!input || !rates.every(key => rateOK(input[key])) || !whole.every(key => countOK(input[key]))) {
      throw new RangeError('Invalid route, rate or inventory value.');
    }
    // Multiply integer hundredths to avoid rounding up exact whole-unit totals.
    // The largest product, (999900 + 999900) * 999900, fits a safe integer.
    const scaled = key => Math.round(input[key] * 100);
    const path = scaled('outbound') + scaled('inbound');
    const travelFuel = path * scaled('fuelRate') / 10000;
    const travelSupplies = scaled('days') * scaled('supplyRate') / 10000;
    const fuelNeeded = Math.ceil(travelFuel) + input.extraFuel + input.fuelReserve;
    const suppliesNeeded = Math.ceil(travelSupplies) + input.extraSupplies + input.supplyReserve;
    // Use unrounded consumption so fractional margins carry through a detour.
    const margin = (stock, fixed, rate, length) => {
      if (!rate || stock < fixed) return null;
      const hundredths = Math.floor((stock - fixed) * 10000 / rate) - length;
      return hundredths < 0 ? null : Math.floor(hundredths / 100);
    };
    return {
      extraLY: margin(input.fuel, input.extraFuel + input.fuelReserve, scaled('fuelRate'), path),
      extraDays: margin(input.supplies, input.extraSupplies + input.supplyReserve, scaled('supplyRate'), scaled('days')),
      distance: path / 100, travelFuel, travelSupplies, fuelNeeded, suppliesNeeded,
      buyFuel: Math.max(0, fuelNeeded - input.fuel),
      buySupplies: Math.max(0, suppliesNeeded - input.supplies),
      spareFuel: Math.max(0, input.fuel - fuelNeeded),
      spareSupplies: Math.max(0, input.supplies - suppliesNeeded)
    };
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { plan };
  if (typeof document === 'undefined') return;
  const form = document.getElementById('fleet-form');
  if (!form) return;
  const result = document.getElementById('fleet-result');
  const error = document.getElementById('fleet-error');
  const status = document.getElementById('fleet-status');
  const note = document.getElementById('fleet-note');
  const outputs = result.querySelectorAll('[data-result]');
  function update() {
    const values = {};
    const invalid = [];
    for (const key of [...rates, ...whole]) {
      const input = form.elements[key];
      const raw = input.value.trim();
      const n = Number(raw);
      const ok = rates.includes(key)
        ? /^(?:\d+|\d*\.\d{1,2})$/.test(raw) && rateOK(n)
        : /^\d+$/.test(raw) && countOK(n);
      input.setAttribute('aria-invalid', String(!ok));
      if (!ok) invalid.push(input);
      values[key] = n;
    }
    result.hidden = invalid.length > 0;
    error.hidden = !result.hidden;
    if (result.hidden) {
      const first = invalid[0];
      const rule = rates.includes(first.name)
        ? 'Enter 0 to 9999 with up to two decimal places.'
        : 'Enter a whole number from 0 to 999999.';
      error.textContent = first.labels[0].textContent.trim() + ' · ' + rule;
      return;
    }
    error.textContent = '';
    const p = plan(values);
    for (const field of outputs) field.textContent = String(p[field.dataset.result]);
    const need = [];
    if (p.buyFuel) need.push(p.buyFuel + ' fuel');
    if (p.buySupplies) need.push(p.buySupplies === 1 ? '1 unit of supplies' : p.buySupplies + ' supplies');
    status.textContent = need.length ? 'Load ' + need.join(' and ') : 'Stock covers this plan';
    result.dataset.state = need.length ? 'short' : 'ready';
    const room = document.getElementById('fleet-margin');
    room.hidden = !!need.length || p.extraLY === null || p.extraDays === null;
    room.textContent = room.hidden ? '' : `With reserves intact: up to ${p.extraLY} extra whole LY and ${p.extraDays} extra full days. A detour must fit both limits at unchanged rates and extra costs.`;
    note.textContent = (p.distance && (!values.days || !values.fuelRate)) || (values.days && !values.supplyRate)
      ? 'Check your days and rates. A zero input excludes that cost.'
      : 'Check tank and cargo space separately. Rerun the estimate if your rates change.';
  }
  form.addEventListener('input', update);
  form.addEventListener('change', update);
  form.addEventListener('reset', () => setTimeout(update, 0));
  form.addEventListener('keydown', event => {
    if (event.key === 'Enter' && event.target.tagName === 'INPUT') {
      event.preventDefault();
      form.requestSubmit();
    }
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    update();
    form.querySelector('[aria-invalid="true"]')?.focus();
  });
  update();
  form.hidden = false;
})();
