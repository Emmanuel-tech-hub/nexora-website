/* NEXORA · Real estate enquiry demo.
 * Sends the enquiry to the n8n "Website Enquiry Webhook" and shows ONLY what the
 * workflow confirms in its reply. No success screen without a confirmed CRM save. */
(function () {
  'use strict';
  var CFG = window.RE_DEMO_CONFIG || {};
  var isLocal = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  var ENDPOINT = (isLocal && CFG.localWebhookUrl) || CFG.webhookUrl || '';
  var TIMEOUT_MS = 45000;
  var NO_ROOMS = ['Land', 'Commercial Property'];

  var form = document.getElementById('enquiry');
  var btn = document.getElementById('submit-btn');
  var alertBox = document.getElementById('form-alert');
  var busy = document.getElementById('state-busy');
  var done = document.getElementById('state-done');
  var rooms = document.getElementById('rooms');
  var bar = document.getElementById('re-progress-bar');
  var inFlight = false;

  document.querySelectorAll('[data-currency]').forEach(function (el) { el.textContent = CFG.currency || 'FCFA'; });

  /* ---------- helpers ---------- */
  var $ = function (name) { return form.elements[name]; };
  var val = function (name) {
    var el = $(name);
    if (!el) return '';
    if (el instanceof RadioNodeList) return el.value || '';
    if (el.type === 'checkbox') return el.checked;
    return (el.value || '').trim();
  };
  var digits = function (s) { return String(s).replace(/[^0-9]/g, ''); };
  var budgetNum = function (name) { var d = digits(val(name)); return d ? Number(d) : null; };
  var fmt = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); };
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setErr(name, msg) {
    var err = document.getElementById(name + '-err');
    if (err) err.textContent = msg || '';
    var el = $(name);
    var group = err && err.closest('[role=radiogroup]');
    if (group) group.classList.toggle('is-invalid-group', !!msg);
    else if (name === 'consent') form.querySelector('.re-consent').classList.toggle('is-invalid', !!msg);
    else if (el && el.classList) { el.classList.toggle('is-invalid', !!msg); el.setAttribute('aria-invalid', msg ? 'true' : 'false'); }
  }

  /* ---------- conditional rooms ---------- */
  function syncRooms() {
    var t = val('property_type');
    var show = !!t && NO_ROOMS.indexOf(t) === -1;
    rooms.hidden = !show;
    if (!show) form.querySelectorAll('#rooms input').forEach(function (i) { i.checked = false; });
    document.getElementById('furnishing-field').hidden = t === 'Land';
    if (t === 'Land') form.querySelectorAll('input[name=furnishing]').forEach(function (i) { i.checked = false; });
  }

  /* ---------- budget formatting (thousands separators while typing) ---------- */
  ['min_budget', 'max_budget'].forEach(function (n) {
    $(n).addEventListener('input', function (e) {
      var d = digits(e.target.value).slice(0, 13);
      e.target.value = d ? fmt(Number(d)) : '';
    });
  });
  function syncBudgetHint() {
    document.getElementById('budget-hint').textContent = val('intent') === 'Rent'
      ? 'Monthly rent you are comfortable with.' : val('intent') === 'Buy'
      ? 'Total purchase price you are considering.' : 'For rentals, enter the monthly rent.';
  }

  /* ---------- validation ---------- */
  var RULES = {
    full_name: function (v) { return v.length < 2 ? 'Please enter your full name.' : ''; },
    email: function (v) { return !v ? 'Please enter your email address.' : !EMAIL_RE.test(v) ? 'This email address does not look right.' : ''; },
    phone: function (v) {
      if (!v) return 'Please enter your phone number.';
      if (/[^0-9+()\-.\s]/.test(v)) return 'Use digits only (spaces, + and - are fine).';
      var n = digits(v).length; return n < 7 || n > 15 ? 'Phone numbers have 7 to 15 digits.' : '';
    },
    intent: function (v) { return v ? '' : 'Choose Buy or Rent.'; },
    property_type: function (v) { return v ? '' : 'Choose a property type.'; },
    timeline: function (v) { return v ? '' : 'Tell us when you are looking to move or buy.'; },
    consent: function (v) { return v ? '' : 'Please agree so an agent can contact you.'; },
  };
  function checkBudget() {
    var lo = budgetNum('min_budget'), hi = budgetNum('max_budget'), msg = '';
    if ((lo !== null && lo <= 0) || (hi !== null && hi <= 0)) msg = 'Budgets must be more than zero.';
    else if (lo !== null && hi !== null && lo > hi) msg = 'The minimum budget is higher than the maximum.';
    document.getElementById('budget-err').textContent = msg;
    ['min_budget', 'max_budget'].forEach(function (n) { $(n).classList.toggle('is-invalid', !!msg); });
    return msg;
  }
  function validate() {
    var first = null;
    Object.keys(RULES).forEach(function (name) {
      var msg = RULES[name](val(name));
      setErr(name, msg);
      if (msg && !first) first = name;
    });
    if (checkBudget() && !first) first = 'min_budget';
    return first;
  }

  /* live re-check once a field has been touched */
  form.addEventListener('change', function (e) {
    var n = e.target.name;
    if (n === 'property_type') syncRooms();
    if (n === 'intent') syncBudgetHint();
    if (RULES[n] && document.getElementById(n + '-err').textContent) setErr(n, RULES[n](val(n)));
    progress();
  });
  form.addEventListener('focusout', function (e) {
    var n = e.target.name;
    if (RULES[n] && e.target.type !== 'radio' && val(n) !== '') setErr(n, RULES[n](val(n)));
    if (n === 'min_budget' || n === 'max_budget') checkBudget();
  });
  form.addEventListener('input', progress);

  function progress() {
    var keys = Object.keys(RULES);
    var okCount = keys.filter(function (k) { return !RULES[k](val(k)); }).length;
    bar.style.width = Math.round(okCount / keys.length * 100) + '%';
  }

  /* ---------- payload: same field names as the n8n workflow ---------- */
  function payload() {
    return {
      full_name: val('full_name'),
      email: val('email').toLowerCase(),
      phone: val('phone'),
      intent: val('intent'),
      preferred_location: val('preferred_location'),
      property_type: val('property_type'),
      min_budget: budgetNum('min_budget'),
      max_budget: budgetNum('max_budget'),
      bedrooms: rooms.hidden ? '' : val('bedrooms'),
      bathrooms: rooms.hidden ? '' : val('bathrooms'),
      furnishing: val('furnishing'),
      timeline: val('timeline'),
      additional_info: val('additional_info'),
      consent: val('consent') === true,
      submittedAt: new Date().toISOString(),
      formMode: CFG.formMode === 'test' ? 'test' : 'live',
    };
  }

  /* ---------- UI states ---------- */
  function show(which) {
    form.hidden = which !== 'form';
    busy.hidden = which !== 'busy';
    done.hidden = which !== 'done';
    window.scrollTo({ top: document.querySelector('.re-card-wrap').offsetTop - 80, behavior: 'smooth' });
  }
  function showAlert(html) { alertBox.innerHTML = html; alertBox.hidden = false; alertBox.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
  function setBusy(on) {
    inFlight = on;
    btn.disabled = on;
    btn.classList.toggle('is-busy', on);
    btn.querySelector('.re-btn__label').textContent = on ? 'Sending…' : 'Send my enquiry';
  }
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  function step(kind, title, detail) {
    var icon = kind === 'ok' ? 'i-check' : kind === 'no' ? 'i-x' : 'i-minus';
    if (kind === 'skip') kind = 'na'; // '.skip' is the site's skip-link class
    return '<li class="' + kind + '"><span class="dot"><svg class="ic"><use href="#' + icon + '"/></svg></span><span><b>' + title + '</b>' + (detail ? '<small>' + detail + '</small>' : '') + '</span></li>';
  }

  function renderSuccess(r, sent) {
    var s = r.steps || {};
    done.querySelector('[data-out=first_name]').textContent = sent.full_name.split(/\s+/)[0];
    done.querySelector('[data-out=lead_id]').textContent = r.lead_id || '—';
    document.getElementById('done-lead').textContent = r.is_resubmission
      ? 'We already had this enquiry from a few minutes ago, so nothing was duplicated. An agent will contact you soon.'
      : 'Your enquiry has been received. An agent will contact you soon.';

    var html = '';
    html += step('ok', 'Enquiry received and checked', 'All required details were valid.');
    if (r.classification) {
      html += step('ok', 'Lead qualified <span class="re-pill re-pill--' + esc(r.classification) + '">' + esc(r.classification) + ' · ' + esc(r.score) + '/100</span>',
        'Scored on timeline, budget, requirements and detail.');
    }
    html += step('ok', s.crm_action === 'updated' ? 'Existing customer record updated in the CRM' : 'New lead saved to the CRM',
      'Google Sheets · Leads tab · reference ' + esc(r.lead_id) + (r.is_repeat && r.enquiry_id !== r.lead_id ? ' (this enquiry: ' + esc(r.enquiry_id) + ')' : ''));
    html += s.enquiry_logged ? step('ok', 'Enquiry added to the activity log', 'Full submission kept in the Enquiry Log tab.')
      : step('no', 'Activity log not updated', 'The lead itself is saved; the team was alerted.');
    html += s.acknowledgement === 'sent' ? step('ok', 'Confirmation email sent to ' + esc(sent.email), 'Accepted by the mail server just now.')
      : s.acknowledgement === 'failed' ? step('no', 'Confirmation email could not be sent', 'The lead is saved and the team was alerted.')
      : step('skip', 'Confirmation email not needed', r.is_resubmission ? 'Already sent for this enquiry a few minutes ago.' : 'No email was sent for this enquiry.');
    html += s.sales_alert === 'sent' ? step('ok', 'Sales team notified', esc(r.classification) + ' lead alert sent with the recommended next action.')
      : s.sales_alert === 'failed' ? step('no', 'Sales alert could not be sent', 'The lead is saved; the administrator was alerted.')
      : step('skip', 'Sales team already notified', 'Duplicate enquiries do not trigger a second alert.');
    var stepsEl = document.getElementById('steps'); if (stepsEl) stepsEl.innerHTML = html;
    Array.prototype.forEach.call(document.querySelectorAll('#steps li'), function (li, i) { li.style.animationDelay = (0.15 + i * 0.22) + 's'; });
    show('done');
    done.focus({ preventScroll: true });
  }

  /* ---------- submit ---------- */
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (inFlight) return;                      // no double submissions
    alertBox.hidden = true;
    var bad = validate();
    if (bad) {
      var el = $(bad); var target = el instanceof RadioNodeList ? el[0] : el;
      (target.closest('.re-field') || target).scrollIntoView({ block: 'center', behavior: 'smooth' });
      setTimeout(function () { target.focus({ preventScroll: true }); }, 350);
      return;
    }
    if (val('company_website')) { showAlert('Your enquiry could not be sent.'); return; } // spam trap
    if (!ENDPOINT) { showAlert('<b>This form is not connected yet.</b> The webhook address is missing from the configuration.'); return; }

    var sent = payload();
    setBusy(true);
    show('busy');
    var ctrl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, TIMEOUT_MS);

    fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(sent),
      signal: ctrl ? ctrl.signal : undefined,
    }).then(function (res) {
      return res.text().then(function (t) {
        var data = null; try { data = JSON.parse(t); } catch (x) { /* not JSON */ }
        return { status: res.status, data: data };
      });
    }).then(function (r) {
      clearTimeout(timer);
      setBusy(false);
      var d = r.data;
      if (r.status === 200 && d && d.ok === true && d.steps && d.steps.crm_saved === true && d.lead_id) {
        renderSuccess(d, sent);
        return;
      }
      show('form');
      if (d && d.validation_errors && d.validation_errors.length) {
        showAlert('<b>Please check your details:</b><ul>' + d.validation_errors.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ul>');
      } else if (r.status === 404) {
        showAlert('<b>The enquiry service is offline right now.</b> Your details are still here. Please try again in a moment.');
      } else {
        showAlert('<b>Your enquiry was not saved.</b> ' + esc((d && d.message) || 'Something went wrong on our side.') + ' Your details are still here, so you can try again.');
      }
    }).catch(function (err) {
      clearTimeout(timer);
      setBusy(false);
      show('form');
      showAlert(err && err.name === 'AbortError'
        ? '<b>We could not confirm your enquiry in time.</b> Please try again. If it did go through, our system recognises the repeat and will not create a duplicate.'
        : '<b>We could not reach the enquiry service.</b> Check your connection and try again. Your details are still here.');
    });
  });

  document.getElementById('again-btn').addEventListener('click', function () {
    form.reset();
    syncRooms(); syncBudgetHint(); progress();
    form.querySelectorAll('.re-err').forEach(function (p) { p.textContent = ''; });
    form.querySelectorAll('.is-invalid, .is-invalid-group').forEach(function (n) { n.classList.remove('is-invalid', 'is-invalid-group'); });
    show('form');
  });

  syncRooms(); syncBudgetHint(); progress();
})();
