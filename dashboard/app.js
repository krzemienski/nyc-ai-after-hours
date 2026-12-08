(() => {
  'use strict';

  const PRIORITY_BEATS = new Set(['orchestration', 'workflows', 'skills']);
  const state = {
    status: null,
    batches: [],
    currentBatchFile: '',
    currentBatch: null,
    catalog: [],
    pollTimer: null,
  };

  const $ = id => document.getElementById(id);

  function el(tag, attrs = {}, ...children) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === 'class') node.className = v;
      else if (k === 'hidden') node.hidden = Boolean(v);
      else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2), v);
      else if (v !== undefined && v !== null) node.setAttribute(k, String(v));
    }
    for (const child of children) {
      if (child === null || child === undefined) continue;
      node.append(typeof child === 'string' ? document.createTextNode(child) : child);
    }
    return node;
  }

  async function api(path, options = {}) {
    const res = await fetch(path, {
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
      ...options,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || `Request failed (${res.status})`);
    }
    return data;
  }

  function showNotice(targetId, text, kind = 'info') {
    const box = $(targetId);
    box.hidden = false;
    box.className = `notice ${kind}`;
    box.textContent = text;
  }

  function selectedBeats() {
    return Array.from(document.querySelectorAll('#beats-grid input[type="checkbox"]:checked')).map(i => i.value);
  }

  function formPayload() {
    return {
      beats: selectedBeats(),
      days: Number($('days').value || 90),
      slice_days: Number($('slice-days').value || 30),
      total_budget_usd: Number($('budget').value || 12),
      searches: Number($('searches').value || 5),
      leads_per_cell: Number($('leads').value || 20),
      model: $('model').value.trim() || 'sonnet',
      prompt: $('custom-prompt').value.trim(),
      approve_cost: $('approve-cost').checked,
    };
  }

  function updateCliPreview() {
    const p = formPayload();
    const parts = ['python3 research/research.py'];
    if (p.beats.length && state.status && p.beats.length < Object.keys(state.status.beats).length) {
      for (const b of p.beats) parts.push(`--beat ${b}`);
    }
    if (p.days !== 90) parts.push(`--days ${p.days}`);
    if (p.slice_days !== 30) parts.push(`--slice-days ${p.slice_days}`);
    if (p.searches !== 5) parts.push(`--searches ${p.searches}`);
    if (p.leads_per_cell !== 20) parts.push(`--leads-per-cell ${p.leads_per_cell}`);
    if (p.model && p.model !== 'sonnet') parts.push(`--model ${p.model}`);
    if (p.prompt) parts.push(`--prompt ${JSON.stringify(p.prompt)}`);
    parts.push(`--total-budget-usd ${p.total_budget_usd}`);
    parts.push(p.approve_cost ? '--approve-cost' : '--plan');
    $('cli-preview').textContent = parts.join(' ');
  }

  function renderBeats(beats) {
    const grid = $('beats-grid');
    grid.replaceChildren();
    for (const [key, desc] of Object.entries(beats)) {
      const cb = el('input', { type: 'checkbox', value: key, id: `beat-${key}` });
      cb.checked = true;
      cb.addEventListener('change', updateCliPreview);
      const label = el(
        'label',
        { class: 'beat-item', for: `beat-${key}` },
        cb,
        el(
          'span',
          {},
          el('span', { class: `beat-name${PRIORITY_BEATS.has(key) ? ' priority' : ''}` }, key),
          el('span', { class: 'beat-desc' }, desc)
        )
      );
      grid.append(label);
    }
  }

  function renderPlan(plan) {
    const container = $('plan-container');
    const rows = [
      ['Date window (NY)', `${plan.from} through ${plan.through}`],
      ['Baseline catalog', `${plan.baseline_count} events`],
      ['Selected beats', (plan.beats || []).join(', ')],
      ['Coverage cells', `${plan.cells} cells (max ${plan.max_sdk_calls} SDK calls)`],
      ['Total budget', `$${Number(plan.total_budget_usd).toFixed(2)} ($${Number(plan.per_call_budget_usd).toFixed(3)} / call)`],
      ['Search / lead targets', `${plan.search_target_per_cell} searches, max ${plan.lead_limit_per_cell} leads / cell`],
      ['Model', plan.model],
      ['Custom prompt', plan.prompt || 'None (default beat prompts)'],
    ];
    const table = el(
      'table',
      { class: 'plan-table' },
      el(
        'tbody',
        {},
        ...rows.map(([k, v]) => el('tr', {}, el('th', {}, k), el('td', {}, String(v))))
      )
    );
    container.replaceChildren(table);
  }

  function renderRunSnapshot(run) {
    const active = run.state === 'running';
    $('btn-stop').hidden = !active;
    $('btn-run').disabled = active;
    const elapsed = run.elapsed_seconds !== null && run.elapsed_seconds !== undefined ? ` · ${run.elapsed_seconds}s` : '';
    const exit = run.exit_code !== null && run.exit_code !== undefined ? ` · exit ${run.exit_code}` : '';
    const batch = run.latest_batch ? ` · saved ${run.latest_batch}` : '';
    $('run-meta').textContent = `State: ${run.state}${elapsed}${exit}${batch}`;
    $('run-logs').textContent = (run.logs && run.logs.length) ? run.logs.join('\n') : 'No log output yet.';
    $('run-logs').scrollTop = $('run-logs').scrollHeight;

    if (active && !state.pollTimer) {
      state.pollTimer = setInterval(pollRunStatus, 2000);
    } else if (!active && state.pollTimer) {
      clearInterval(state.pollTimer);
      state.pollTimer = null;
      loadStatus();
      loadBatches();
    }
  }

  async function pollRunStatus() {
    try {
      const snap = await api('/api/run/status');
      renderRunSnapshot(snap);
    } catch {
      // Transient polling errors do not disrupt the UI.
    }
  }

  async function loadStatus() {
    const data = await api('/api/status');
    const firstLoad = !state.status;
    state.status = data;

    const keyEl = $('stat-key');
    if (data.has_api_key) {
      const host = data.base_url ? ` · ${data.base_url.replace(/^https?:\/\//, '')}` : '';
      keyEl.textContent = `${data.auth_var || 'Configured'}${host}`;
    } else {
      keyEl.textContent = 'Not set in env';
    }
    keyEl.className = `stat-value ${data.has_api_key ? 'ok' : 'warn'}`;

    const sdkEl = $('stat-sdk');
    sdkEl.textContent = data.has_sdk ? 'Installed' : 'Not installed';
    sdkEl.className = `stat-value ${data.has_sdk ? 'ok' : 'warn'}`;

    $('stat-catalog').textContent = `${data.catalog_count} events`;

    const qEl = $('stat-queue');
    qEl.textContent = `${data.pending_count} pending (${data.batch_count} batches)`;
    qEl.className = `stat-value ${data.pending_count > 0 ? 'warn' : 'ok'}`;

    if (firstLoad) {
      renderBeats(data.beats);
      $('model').value = data.default_model || 'sonnet';
      updateCliPreview();
    }
    renderRunSnapshot(data.run);
  }

  async function runPlan() {
    try {
      const payload = formPayload();
      if (!payload.beats.length) {
        showNotice('run-feedback', 'Select at least one beat first.', 'warn');
        return;
      }
      const { plan } = await api('/api/plan', { method: 'POST', body: JSON.stringify(payload) });
      renderPlan(plan);
      showNotice('run-feedback', 'Plan generated with zero API calls. Review the cell and budget breakdown on the right.', 'ok');
    } catch (err) {
      showNotice('run-feedback', err.message, 'warn');
    }
  }

  async function startResearch(evt) {
    evt.preventDefault();
    try {
      const payload = formPayload();
      if (!payload.beats.length) {
        showNotice('run-feedback', 'Select at least one beat before running.', 'warn');
        return;
      }
      const { run } = await api('/api/run', { method: 'POST', body: JSON.stringify(payload) });
      showNotice('run-feedback', 'Claude Agent SDK research run started. Streaming logs on the right.', 'ok');
      renderRunSnapshot(run);
    } catch (err) {
      showNotice('run-feedback', err.message, 'warn');
    }
  }

  async function stopResearch() {
    try {
      const { run } = await api('/api/run/stop', { method: 'POST', body: '{}' });
      renderRunSnapshot(run);
      showNotice('run-feedback', 'Stop signal sent to the active researcher process.', 'warn');
    } catch (err) {
      showNotice('run-feedback', err.message, 'warn');
    }
  }

  async function loadBatches() {
    const { batches } = await api('/api/batches');
    state.batches = batches;
    const sel = $('batch-select');
    const prev = state.currentBatchFile;
    sel.replaceChildren();
    if (!batches.length) {
      sel.append(el('option', { value: '' }, 'No batches in research-output/ yet'));
      state.currentBatchFile = '';
      state.currentBatch = null;
      renderBatch();
      return;
    }
    for (const b of batches) {
      const label = `${b.filename} · ${b.pending_count} pending / ${b.candidate_count} total${b.partial ? ' (partial)' : ''}`;
      sel.append(el('option', { value: b.filename }, label));
    }
    state.currentBatchFile = batches.some(b => b.filename === prev) ? prev : batches[0].filename;
    sel.value = state.currentBatchFile;
    await loadBatchDetail(state.currentBatchFile);
  }

  async function loadBatchDetail(filename) {
    if (!filename) {
      state.currentBatch = null;
      renderBatch();
      return;
    }
    const { batch } = await api(`/api/batches/${encodeURIComponent(filename)}`);
    state.currentBatch = batch;
    renderBatch();
  }

  function renderBatch() {
    const summary = $('batch-summary');
    const list = $('candidate-list');
    summary.replaceChildren();
    list.replaceChildren();

    if (!state.currentBatch) {
      summary.append(
        el(
          'div',
          { class: 'notice info' },
          'No research batch files found in research-output/. Run the researcher from Tab 1 or locally via CLI to generate candidates for review.'
        )
      );
      return;
    }

    const batch = state.currentBatch;
    const candidates = batch.candidates || [];
    const filter = $('status-filter').value;
    const cost = typeof batch.known_cost_usd === 'number' ? `$${batch.known_cost_usd.toFixed(2)}` : 'unreported';
    const plan = batch.plan || {};

    summary.append(
      el(
        'div',
        { class: `notice ${batch.partial ? 'warn' : 'info'}` },
        `Window ${plan.from || '?'}–${plan.through || '?'} · ${candidates.length} candidates · ${(batch.rejected || []).length} auto-rejected · known cost ${cost}${batch.partial ? ' · PARTIAL RUN (some cells failed)' : ''}`
      )
    );

    const indexed = candidates
      .map((entry, idx) => ({ entry, idx }))
      .filter(({ entry }) => filter === 'all' || (entry.review_status || 'pending') === filter);

    if (!indexed.length) {
      list.append(el('div', { class: 'notice info' }, `No candidates match filter "${filter}".`));
      return;
    }

    for (const { entry, idx } of indexed) {
      list.append(buildCandidateCard(entry, idx));
    }
  }

  function makeInput(labelText, value, type = 'text', extraClass = '') {
    const input = type === 'textarea' ? el('textarea', {}) : el('input', { type });
    input.value = value || '';
    return {
      wrapper: el('div', { class: `field ${extraClass}`.trim() }, el('label', {}, labelText), input),
      input,
    };
  }

  function makeSelect(labelText, options, selected) {
    const sel = el('select', {}, ...options.map(v => el('option', { value: v }, v)));
    sel.value = options.includes(selected) ? selected : options[0];
    return { wrapper: el('div', { class: 'field' }, el('label', {}, labelText), sel), input: sel };
  }

  function buildCandidateCard(entry, idx) {
    const ev = entry.event || {};
    const status = entry.review_status || 'pending';
    const att = ev.attendance || {};

    const card = el('article', { class: 'candidate-card' });
    card.append(
      el(
        'div',
        { class: 'candidate-head' },
        el('div', {}, el('span', { class: 'meta' }, `${entry.beat || 'beat'} · ${entry.organizer || 'organizer'} · ${entry.platform || 'platform'}`), el('h3', { style: 'margin:.25rem 0 0;color:var(--nk-ink)' }, ev.title || 'Untitled candidate')),
        el('span', { class: `badge ${status}` }, status)
      )
    );

    const links = el('div', { class: 'links' });
    if (ev.url) links.append(el('a', { href: ev.url, target: '_blank', rel: 'noopener noreferrer' }, 'Open RSVP / organizer URL'));
    if (entry.source && entry.source !== ev.url) {
      links.append(el('a', { href: entry.source, target: '_blank', rel: 'noopener noreferrer' }, 'Open primary source'));
    }
    card.append(links);

    if (entry.evidence) {
      card.append(el('div', { class: 'evidence-block' }, `Evidence: ${entry.evidence}`));
    }

    if (entry.possible_duplicates && entry.possible_duplicates.length) {
      const dupText = entry.possible_duplicates.map(d => `${d.date} ${d.time} — ${d.title}`).join(' | ');
      card.append(el('div', { class: 'dup-block' }, `Possible duplicate(s): ${dupText}`));
    }

    const fTitle = makeInput('Title', ev.title, 'text', 'span-2');
    const fDate = makeInput('Date (YYYY-MM-DD)', ev.date);
    const fEnd = makeInput('End date (optional)', ev.end || '');
    const fTime = makeInput('Time (NY local)', ev.time);
    const fCategory = makeInput('Category', ev.category);
    const fVenue = makeInput('Venue', ev.venue);
    const fAddress = makeInput('Published street address (blank if private)', ev.address || '');
    const fStatus = makeInput('Status label', ev.status);
    const fChecked = makeInput('Checked date', ev.checked || '');
    const fUrl = makeInput('Canonical RSVP URL', ev.url, 'url');
    const fSource = makeInput('Supporting source URL (optional)', entry.source || ev.source || '', 'url');
    const fReg = makeSelect('Attendance: registration', ['open', 'approval', 'waitlist', 'sold_out', 'unconfirmed'], att.registration || 'unconfirmed');
    const fPrice = makeSelect('Attendance: price', ['free', 'paid', 'unconfirmed'], att.price || 'unconfirmed');
    const fAge = makeSelect('Attendance: age', ['unconfirmed', 'all_ages', '21+'], att.age || 'unconfirmed');
    const fDesc = makeInput('Description', ev.description, 'textarea', 'span-2');

    const editGrid = el(
      'div',
      { class: 'edit-grid' },
      fTitle.wrapper, fDate.wrapper, fEnd.wrapper, fTime.wrapper, fCategory.wrapper,
      fVenue.wrapper, fAddress.wrapper, fStatus.wrapper, fChecked.wrapper,
      fUrl.wrapper, fSource.wrapper, fReg.wrapper, fPrice.wrapper, fAge.wrapper,
      fDesc.wrapper
    );
    card.append(editGrid);

    const feedback = el('div', { class: 'notice info', hidden: true });
    card.append(feedback);

    const approveBtn = el('button', {
      class: 'btn approve',
      type: 'button',
      onclick: async () => {
        try {
          const updatedEvent = {
            title: fTitle.input.value.trim(),
            date: fDate.input.value.trim(),
            end: fEnd.input.value.trim(),
            time: fTime.input.value.trim(),
            category: fCategory.input.value.trim(),
            venue: fVenue.input.value.trim(),
            address: fAddress.input.value.trim(),
            status: fStatus.input.value.trim(),
            checked: fChecked.input.value.trim(),
            url: fUrl.input.value.trim(),
            source: fSource.input.value.trim(),
            description: fDesc.input.value.trim(),
            attendance: {
              registration: fReg.input.value,
              price: fPrice.input.value,
              age: fAge.input.value,
            },
          };
          const res = await api(
            `/api/batches/${encodeURIComponent(state.currentBatchFile)}/candidates/${idx}/approve`,
            { method: 'POST', body: JSON.stringify({ event: updatedEvent }) }
          );
          feedback.hidden = false;
          feedback.className = 'notice ok';
          feedback.textContent = `Approved and saved to dist/events.json (${res.catalog_count} total events).`;
          await Promise.all([loadStatus(), loadBatchDetail(state.currentBatchFile), loadCatalog()]);
        } catch (err) {
          feedback.hidden = false;
          feedback.className = 'notice warn';
          feedback.textContent = err.message;
        }
      },
    }, status === 'approved' ? 'Approved in catalog' : 'Approve to catalog');
    if (status === 'approved') approveBtn.disabled = true;

    const rejectBtn = el('button', {
      class: 'btn danger',
      type: 'button',
      onclick: async () => {
        try {
          await api(
            `/api/batches/${encodeURIComponent(state.currentBatchFile)}/candidates/${idx}/reject`,
            { method: 'POST', body: JSON.stringify({}) }
          );
          await Promise.all([loadStatus(), loadBatchDetail(state.currentBatchFile)]);
        } catch (err) {
          feedback.hidden = false;
          feedback.className = 'notice warn';
          feedback.textContent = err.message;
        }
      },
    }, 'Reject');
    if (status === 'rejected') rejectBtn.disabled = true;

    card.append(el('div', { class: 'actions-row' }, approveBtn, rejectBtn));
    return card;
  }

  async function loadCatalog() {
    const { count, events } = await api('/api/catalog');
    state.catalog = events;
    renderCatalog(count);
  }

  function renderCatalog() {
    const needle = $('catalog-search').value.trim().toLowerCase();
    const filtered = state.catalog.filter(ev => {
      if (!needle) return true;
      return [ev.date, ev.title, ev.category, ev.venue, ev.status, ev.description]
        .join(' ')
        .toLowerCase()
        .includes(needle);
    });
    $('catalog-count').textContent = `${filtered.length} of ${state.catalog.length} published events shown`;
    const body = $('catalog-body');
    body.replaceChildren();
    for (const ev of filtered) {
      const titleLink = el('a', { href: ev.url, target: '_blank', rel: 'noopener noreferrer' }, ev.title);
      body.append(
        el(
          'tr',
          {},
          el('td', { class: 'meta' }, `${ev.date}${ev.end ? '–' + ev.end : ''}\n${ev.time}`),
          el('td', {}, titleLink),
          el('td', {}, ev.category),
          el('td', {}, ev.venue),
          el('td', {}, ev.status),
          el('td', { class: 'meta' }, ev.checked || '')
        )
      );
    }
  }

  function bindTabs() {
    const tabs = [
      ['tab-run', 'panel-run'],
      ['tab-review', 'panel-review'],
      ['tab-catalog', 'panel-catalog'],
    ];
    for (const [tabId, panelId] of tabs) {
      $(tabId).addEventListener('click', () => {
        for (const [tId, pId] of tabs) {
          const active = tId === tabId;
          $(tId).setAttribute('aria-selected', String(active));
          $(pId).hidden = !active;
        }
        if (tabId === 'tab-review') loadBatches();
        if (tabId === 'tab-catalog') loadCatalog();
      });
    }
  }

  function bindEvents() {
    bindTabs();
    $('btn-plan').addEventListener('click', runPlan);
    $('run-form').addEventListener('submit', startResearch);
    $('btn-stop').addEventListener('click', stopResearch);
    $('beats-all').addEventListener('click', () => {
      document.querySelectorAll('#beats-grid input[type="checkbox"]').forEach(cb => { cb.checked = true; });
      updateCliPreview();
    });
    $('beats-priority').addEventListener('click', () => {
      document.querySelectorAll('#beats-grid input[type="checkbox"]').forEach(cb => {
        cb.checked = PRIORITY_BEATS.has(cb.value);
      });
      updateCliPreview();
    });
    for (const id of ['days', 'slice-days', 'budget', 'searches', 'leads', 'model', 'custom-prompt', 'approve-cost']) {
      $(id).addEventListener('input', updateCliPreview);
      $(id).addEventListener('change', updateCliPreview);
    }
    $('batch-select').addEventListener('change', e => {
      state.currentBatchFile = e.target.value;
      loadBatchDetail(state.currentBatchFile);
    });
    $('status-filter').addEventListener('change', renderBatch);
    $('btn-refresh-batches').addEventListener('click', loadBatches);
    $('catalog-search').addEventListener('input', renderCatalog);
    $('btn-refresh-catalog').addEventListener('click', loadCatalog);
  }

  async function init() {
    bindEvents();
    await Promise.all([loadStatus(), loadBatches(), loadCatalog()]);
  }

  init().catch(err => {
    showNotice('run-feedback', `Dashboard failed to initialize: ${err.message}`, 'warn');
  });
})();
