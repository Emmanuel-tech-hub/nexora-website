/* NEXORA · Stop follow-up emails. POST {api}/nexora-unsubscribe { t }.
 * Nothing happens until the person presses the button, so link scanners
 * that open the page cannot unsubscribe anyone by accident. */
(function () {
  'use strict';
  var CFG = window.RE_DEMO_CONFIG || {};
  var isLocal = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  var API = ((isLocal && CFG.localApiBase) || CFG.apiBase || '').replace(/\/+$/, '');
  var token = (new URLSearchParams(location.search).get('t') || '').trim();
  var $ = function (id) { return document.getElementById(id); };
  function show(id) { ['st-ask', 'st-done', 'st-error'].forEach(function (s) { $(s).hidden = s !== id; }); if (id !== 'st-ask') $(id).focus(); }
  function fail(title, msg) { $('err-title').textContent = title; $('err-msg').textContent = msg; show('st-error'); }

  if (!token || token.length < 16 || !API) {
    return fail('This link is not complete', 'Please open the unsubscribe link in your email again, or simply reply to any of our emails and we will stop them for you.');
  }
  var btn = $('un-btn'), alertBox = $('un-alert'), busy = false;
  btn.addEventListener('click', function () {
    if (busy) return;
    busy = true; btn.disabled = true; btn.classList.add('is-busy'); alertBox.hidden = true;
    btn.querySelector('.re-btn__label').textContent = 'Saving…';
    fetch(API + '/nexora-unsubscribe', { method: 'POST', mode: 'cors', cache: 'no-store', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ t: token }) })
      .then(function (r) { return r.text().then(function (t) { var j = {}; try { j = JSON.parse(t) || {}; } catch (e) {} return { status: r.status, json: j }; }); })
      .then(function (res) {
        var j = res.json;
        if (res.status === 200 && j.ok) {
          if (j.already) $('done-title').textContent = 'You were already unsubscribed';
          else if (j.first_name) $('done-title').textContent = 'Done, ' + j.first_name + '. You are unsubscribed';
          return show('st-done');
        }
        if (res.status === 404) return fail('We could not find your details', j.message || 'Reply to any of our emails and we will stop them for you.');
        throw new Error('bad status');
      })
      .catch(function () {
        busy = false; btn.disabled = false; btn.classList.remove('is-busy');
        btn.querySelector('.re-btn__label').textContent = 'Stop follow-up emails';
        alertBox.textContent = 'We could not save this just now. Please try again, or reply to any of our emails and we will stop them for you.';
        alertBox.hidden = false;
      });
  });
})();
