/* NEXORA · Book a call. Talks to the n8n Follow-Up & Booking Engine:
 *   GET  {api}/nexora-booking/slots?t=<token>
 *   POST {api}/nexora-booking/confirm  { t, start, name, email, phone, website }
 * The link token from the email is the only key. Server text is shown with
 * textContent only. Times come from the server already in Abidjan time. */
(function () {
  'use strict';
  var CFG = window.RE_DEMO_CONFIG || {};
  var isLocal = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  var API = ((isLocal && CFG.localApiBase) || CFG.apiBase || '').replace(/\/+$/, '');
  var token = (new URLSearchParams(location.search).get('t') || '').trim();

  var $ = function (id) { return document.getElementById(id); };
  var el = function (tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  var states = ['st-loading', 'bk-form', 'st-done', 'st-error'];
  function show(id) { states.forEach(function (s) { $(s).hidden = s !== id; }); }

  var data = null, dayIdx = 0, picked = null, busy = false, flash = '';

  function fail(title, msg, canRetry) {
    $('err-title').textContent = title;
    $('err-msg').textContent = msg;
    $('err-retry').hidden = !canRetry;
    show('st-error');
    $('st-error').focus();
  }

  function request(method, path, body) {
    var ctl = 'AbortController' in window ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 30000);
    return fetch(API + path, {
      method: method, mode: 'cors', cache: 'no-store', signal: ctl ? ctl.signal : undefined,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined
    }).then(function (r) {
      clearTimeout(timer);
      return r.text().then(function (t) {
        var j = null; try { j = t ? JSON.parse(t) : null; } catch (e) { j = null; }
        return { status: r.status, json: j || {} };
      });
    }, function (e) { clearTimeout(timer); throw e; });
  }

  // ------------------------------------------------------------------ load
  function load(keepPick) {
    if (!token || token.length < 16) {
      return fail('This booking link is not complete', 'Please open the "Book a call with our team" button in your email again. If it still does not work, reply to that email and we will arrange a call.', false);
    }
    if (!API) return fail('Online booking is not available', 'Please reply to our email and we will arrange a call.', false);
    show('st-loading');
    request('GET', '/nexora-booking/slots?t=' + encodeURIComponent(token)).then(function (res) {
      var j = res.json;
      if (res.status !== 200 || !j.ok) {
        if (res.status === 404) return fail('We could not open your booking', j.message || 'Please use the link in your email.', false);
        return fail('Booking is paused for now', j.message || 'Please try again in a few minutes, or reply to our email and we will arrange a call.', true);
      }
      data = j;
      if (j.tz_label) { $('bk-tz').hidden = false; $('bk-tz').querySelector('span').textContent = 'All times are ' + j.tz_label; }
      if (j.first_name) $('bk-title').textContent = j.first_name + ', book a call with our team';
      if (j.already_booked) return booked({ label: j.already_booked.label, tz_label: j.tz_label, ref: j.ref }, true);
      if (!j.days || !j.days.length) {
        return fail('No times are free right now', 'Our team\'s calendar is full for the coming days. Please reply to our email and we will find a time with you.', true);
      }
      render(keepPick);
      show('bk-form');
    }).catch(function () {
      fail('We could not reach our booking system', 'Please check your connection and try again. If it keeps happening, reply to our email and we will arrange a call.', true);
    });
  }

  // ------------------------------------------------------------------ render slots
  function render(keepPick) {
    var soon = $('bk-soon'); soon.textContent = '';
    if (flash) { var fa = el('div', 're-alert', flash); fa.setAttribute('role', 'alert'); fa.style.marginBottom = '18px'; soon.appendChild(fa); flash = ''; }
    var now = Date.now();
    var in24 = [];
    data.days.forEach(function (d) { d.slots.forEach(function (s) { if (Date.parse(s.start) - now <= 864e5) in24.push({ day: d, slot: s }); }); });

    if (in24.length) {
      var box = el('div', 're-soon');
      box.appendChild(el('h2', 're-sub', 'Available in the next 24 hours'));
      box.appendChild(el('p', 're-hint', 'The quickest way to talk to us. Or choose another day below.'));
      var grid = el('div', 're-times'); grid.setAttribute('role', 'group'); grid.setAttribute('aria-label', 'Times in the next 24 hours');
      in24.slice(0, 8).forEach(function (x) { grid.appendChild(timeBtn(x.slot, x.day, true)); });
      box.appendChild(grid);
      soon.appendChild(box);
    } else if (data.next_available) {
      var n = el('p', 're-note');
      n.appendChild(document.createTextNode('There are no free times in the next 24 hours. The next available time is '));
      n.appendChild(el('b', null, data.next_available.label));
      n.appendChild(document.createTextNode('. You can pick it or any other time below.'));
      soon.appendChild(n);
    }

    if (!keepPick || !picked || !findSlot(picked.start)) { picked = null; dayIdx = 0; }
    var days = $('bk-days'); days.textContent = '';
    data.days.forEach(function (d, i) {
      var b = el('button', 're-day'); b.type = 'button';
      var parts = String(d.label).split(' ');
      b.appendChild(el('span', null, parts[0].replace(/,$/, '')));
      b.appendChild(el('small', null, parts.slice(1).join(' ') + ' · ' + d.slots.length + (d.slots.length === 1 ? ' time' : ' times')));
      b.setAttribute('aria-label', d.label + ', ' + d.slots.length + ' times available');
      b.addEventListener('click', function () { dayIdx = i; drawDays(); drawTimes(); });
      days.appendChild(b);
    });
    drawDays(); drawTimes(); drawPicked();
  }

  function findSlot(start) {
    for (var i = 0; i < data.days.length; i++) for (var k = 0; k < data.days[i].slots.length; k++) if (data.days[i].slots[k].start === start) return { di: i, day: data.days[i], slot: data.days[i].slots[k] };
    return null;
  }

  function timeBtn(slot, day, withDay) {
    var b = el('button', 're-time', withDay ? shortDay(day.label) + ' ' + slot.time : slot.time); b.type = 'button';
    b.dataset.start = slot.start;
    b.setAttribute('aria-label', day.label + ' at ' + slot.time);
    b.setAttribute('aria-pressed', String(!!picked && picked.start === slot.start));
    b.addEventListener('click', function () { choose(slot.start); });
    return b;
  }
  function shortDay(label) { return String(label).split(' ')[0].slice(0, 3); }

  function drawDays() {
    Array.prototype.forEach.call($('bk-days').children, function (b, i) { b.setAttribute('aria-pressed', String(i === dayIdx)); });
  }
  function drawTimes() {
    var d = data.days[dayIdx], wrap = $('bk-times'); wrap.textContent = '';
    $('times-hint').textContent = d.label + ' · 30-minute call';
    d.slots.forEach(function (s) { wrap.appendChild(timeBtn(s, d, false)); });
  }
  function choose(start) {
    var f = findSlot(start); if (!f) return;
    picked = { start: start, label: f.day.label + ' at ' + f.slot.time };
    dayIdx = f.di; drawDays(); drawTimes();
    Array.prototype.forEach.call(document.querySelectorAll('.re-time'), function (b) { b.setAttribute('aria-pressed', String(b.dataset.start === start)); });
    drawPicked();
    $('bk-details').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function drawPicked() {
    var det = $('bk-details');
    if (!picked) { det.hidden = true; return; }
    det.hidden = false;
    var s = $('bk-picked').querySelector('span'); s.textContent = '';
    s.appendChild(document.createTextNode(picked.label));
    s.appendChild(el('small', null, '30-minute call · ' + (data.tz_label || 'Abidjan time')));
    var p = data.prefill || {};
    ['name', 'email', 'phone'].forEach(function (k) { if (!$(k).value && p[k]) $(k).value = p[k]; });
  }

  // ------------------------------------------------------------------ submit
  function setErr(k, msg) { $(k + '-err').textContent = msg || ''; $(k).classList.toggle('is-invalid', !!msg); }
  function check() {
    var ok = true;
    var name = $('name').value.trim(), email = $('email').value.trim(), phone = $('phone').value.trim();
    setErr('name', name.length < 2 ? 'Please enter your name.' : ''); if (name.length < 2) ok = false;
    var em = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email); setErr('email', em ? '' : 'Please enter a valid email address.'); if (!em) ok = false;
    var ph = phone.replace(/\D/g, '').length >= 8; setErr('phone', ph ? '' : 'Please enter a phone number we can call.'); if (!ph) ok = false;
    return ok;
  }
  function alertMsg(msg) { var a = $('bk-alert'); a.textContent = msg || ''; a.hidden = !msg; }
  function setBusy(on) { busy = on; var b = $('bk-submit'); b.disabled = on; b.classList.toggle('is-busy', on); b.querySelector('.re-btn__label').textContent = on ? 'Booking your call…' : 'Confirm my call'; }

  $('bk-form').addEventListener('submit', function (e) {
    e.preventDefault();
    if (busy || !picked) return;
    alertMsg('');
    if (!check()) { var bad = document.querySelector('.is-invalid'); if (bad) bad.focus(); return; }
    setBusy(true);
    request('POST', '/nexora-booking/confirm', {
      t: token, start: picked.start, name: $('name').value.trim(), email: $('email').value.trim(),
      phone: $('phone').value.trim(), website: $('website').value
    }).then(function (res) {
      setBusy(false);
      var j = res.json;
      if (res.status === 200 && j.ok && j.booked) return booked(j, false);
      if (res.status === 422 && j.errors) { Object.keys(j.errors).forEach(function (k) { if ($(k + '-err')) setErr(k, j.errors[k]); }); return alertMsg(j.message || 'Please check the highlighted fields.'); }
      if (res.status === 409 && j.error === 'already_booked') return fail('You already have a call booked', j.message, false);
      if (res.status === 409) { alertMsg(''); flash = j.message || 'That time has just been taken. Please choose another time.'; picked = null; window.scrollTo({ top: 0, behavior: 'smooth' }); return load(false); }
      if (res.status === 404) return fail('We could not open your booking', j.message || 'Please use the link in your email.', false);
      alertMsg(j.message || 'We could not complete the booking. Please try again, or reply to our email and we will arrange a call.');
    }).catch(function () {
      setBusy(false);
      alertMsg('We could not reach our booking system, so your call is not booked yet. Please check your connection and try again.');
    });
  });

  // ------------------------------------------------------------------ done
  function booked(j, earlier) {
    $('done-title').textContent = earlier ? 'You already have a call booked' : 'Your call is booked';
    $('done-lead').textContent = earlier
      ? 'Your call with our team is already in the calendar. If you need to change it, reply to your confirmation email.'
      : 'Thank you. A member of our team will call you at this time.';
    var dl = $('done-facts'); dl.textContent = '';
    var add = function (k, v) { if (!v) return; var r = el('div'); r.appendChild(el('dt', null, k)); r.appendChild(el('dd', null, v)); dl.appendChild(r); };
    add('When', j.label);
    add('Time zone', j.tz_label || (data && data.tz_label));
    add('Length', '30 minutes');
    add('With', j.consultant);
    add('Reference', j.ref);
    var note = $('done-note');
    if (!earlier) {
      note.hidden = false;
      note.textContent = j.confirmation_email === 'sent'
        ? 'We have sent a confirmation to your email, with a link to add the call to your calendar.'
        : 'Your call is booked, but we could not send the confirmation email. Please note the time above. Our team has the booking.';
    } else note.hidden = true;
    show('st-done');
    $('st-done').focus();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  $('err-retry').addEventListener('click', function () { load(false); });
  load(false);
})();
