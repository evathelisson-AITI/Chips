// Deal review page. Served by curate.py on 127.0.0.1, or on the live site at
// /curator/ (Vercel function api/curator.py, password login). Feed text is
// untrusted: everything is inserted with textContent, and links only accept http(s).
'use strict';

const $ = id => document.getElementById(id);
let S = null;            // last state from the server
let tab = 'leads';
let openKey = null;      // the card whose form is open
let adding = false;
let confirming = null;   // {key, ver}: the lead whose publish summary is open
let formNote = null;     // what is still missing, shown on top of the open form
let showBackground = false;
let toastTimer = null;
let undoToken = null;    // token of the last save, sent back to undo it

function safeUrl(u) {
  try { const x = new URL(String(u || '')); return /^https?:$/.test(x.protocol) ? x.href : null; }
  catch { return null; }
}

function h(tag, attrs, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'text') el.textContent = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of kids.flat(Infinity)) if (c != null && c !== false) el.append(c instanceof Node ? c : String(c));
  return el;
}

function ext(href, text, cls) {
  const u = safeUrl(href);
  return u ? h('a', { href: u, target: '_blank', rel: 'noopener noreferrer', class: cls }, text) : null;
}

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
function fmtDate(s) {
  const m = /^(\d{4})-(\d{2})(?:-(\d{2}))?/.exec(s || '');
  if (!m) return s || '';
  return (m[3] ? +m[3] + ' ' : '') + MONTHS[+m[2] - 1] + ' ' + m[1];
}

const TIERS = { primary: 'Primary source', rating: 'Rating agency', press1: 'Reuters / Bloomberg / FT',
                press2: 'Trade press', other: 'Other outlet', spam: 'Spam outlet' };

// ------------------------------------------------------------ network
const LOCAL = /^(127\.0\.0\.1|localhost)$/.test(location.hostname);

async function api(path, body) {
  const opts = body === undefined ? { credentials: 'same-origin' } : {
    method: 'POST', body: JSON.stringify(body), credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json', 'X-Curator': '1' },
  };
  let res;
  try { res = await fetch('/api/curator?a=' + encodeURIComponent(path), opts); }
  catch {
    throw new Error(LOCAL ? 'Cannot reach curate.py. Is it still running in the terminal?'
                          : 'No connection. Check your internet and try again.');
  }
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && path !== 'login') { showLogin(); throw new Error(data.error || 'Please log in.'); }
  if (!res.ok) throw new Error(data.error || 'Something went wrong (' + res.status + '). Try again.');
  return data;
}

function showLogin() {
  S = null;
  $('login').classList.remove('hidden');
  for (const id of ['add', 'logout']) $(id).classList.add('hidden');
  document.querySelector('.tabs').classList.add('hidden');
  for (const id of ['list', 'help-leads', 'help-published']) $(id).classList.add('hidden');
  $('password').focus();
}

async function load() {
  try {
    S = await api('state');
    $('login').classList.add('hidden');
    $('list').classList.remove('hidden');
    document.querySelector('.tabs').classList.remove('hidden');
    render();
  } catch (e) {
    if (!$('login').classList.contains('hidden')) return;
    $('list').replaceChildren(h('p', { class: 'empty err', text: e.message }));
  }
}

function saved(r) {
  S = r.state;
  undoToken = r.undo || null;
}

async function send(action, body, after) {
  try {
    const r = await api(action, body);
    saved(r);
    if (after) after();
    render();
    toast(r.message);
    return true;
  } catch (e) {
    toast(e.message, true);
    return false;
  }
}

function toast(msg, isErr) {
  const t = $('toast');
  $('toast-msg').textContent = msg;
  t.classList.toggle('err', !!isErr);
  $('toast-undo').classList.toggle('hidden', !!isErr || !(S && (S.undo || undoToken)));
  t.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.add('hidden'), isErr ? 9000 : 7000);
}

// ------------------------------------------------------------ form
const EXTRA = ['collateral', 'amount_musd', 'amount_kind', 'lenders', 'rate', 'maturity', 'rating',
  'gpu_generation', 'vendor_role', 'announced', 'closed', 'parent_id'];
const COLLATERAL_OPTS = [
  ['gpu-lien', 'Lien on GPUs / GPU servers'],
  ['spv-owned-leased', 'Chips owned by an SPV and leased out'],
  ['contract-cashflows', 'Backed by compute contracts, not chips (related, not counted)'],
  ['none-or-unclear', 'No chip collateral shown (related, not counted)'],
];
function field(label, input, hint, wide) {
  return h('label', { class: 'f' + (wide ? ' wide' : '') },
    h('span', { class: 'fl', text: label }), input, hint ? h('span', { class: 'fh', text: hint }) : null);
}

function dealForm(item) {
  const d = item.draft;
  const key = item.kind + ':' + item.ref;
  const listId = s => 'dl-' + s;
  const inp = (name, attrs) => h('input', { name, value: d[name] || '', autocomplete: 'off', ...attrs });
  const verChoice = (v, title, sub) => h('label', { class: 'ver-opt ver-' + v.toLowerCase() },
    h('input', { type: 'radio', name: 'ver-' + key, value: v, checked: d.ver === v }),
    h('span', {}, h('b', { text: title }), h('small', { text: sub })));
  const err = h('p', { class: 'form-err', role: 'alert' });
  const isEdit = item.kind === 'published';

  const auto = Array.isArray(item.auto) ? item.auto : [];
  const autoNote = auto.length ? h('p', { class: 'auto-note', text: item.kind === 'published'
      ? `${auto.length} empty detail field${auto.length > 1 ? 's were' : ' was'} suggested from the stored text (highlighted). Check before saving.`
      : `Filled in automatically from the headlines and known sources (highlighted fields). Open the source, correct anything that differs, then choose VERIFIED or REPORTED.` }) : null;
  const form = h('form', { class: 'deal-form', novalidate: true },
    formNote ? h('p', { class: 'warn-note', text: formNote }) : null,
    autoNote,
    h('div', { class: 'grid' },
      field('Deal name', inp('name', { placeholder: 'Who borrowed what from whom, e.g. "IREN $2.4bn GPU financing (Blue Owl-led)"' }), null, true),
      field('Date', inp('date', { placeholder: 'YYYY-MM or YYYY-MM-DD', inputmode: 'numeric' }), 'Month is enough'),
      field('Type', inp('type', { list: listId('types'), placeholder: 'Pick or type' })),
      field('Amount', inp('amount', { placeholder: 'e.g. 2,400 M' }), 'USD millions, written like "2,400 M"'),
      field('Status', inp('status', { list: listId('statuses'), placeholder: 'Pick or type' })),
      field('Terms', h('textarea', { name: 'terms', rows: 3,
        placeholder: 'Lenders, rate, tenor, collateral, anything notable. Your own words, not copied text.' }, d.terms || ''), null, true),
      field('Source (as shown on the site)', inp('src', { placeholder: 'e.g. IREN press release, 09/2026' })),
      field('Link to the source', inp('url', { type: 'url', placeholder: 'https://…' }), 'Required for VERIFIED. Best: the filing or the issuer’s press release'),
    ),
    h('details', { class: 'extra', open: EXTRA.some(k => d[k]) },
      h('summary', { text: 'Structured details (optional, used for counts and totals)' }),
      h('div', { class: 'grid' },
        field('Collateral', h('select', { name: 'collateral' },
          h('option', { value: '', text: 'Not classified yet' }),
          COLLATERAL_OPTS.map(([v, label]) => h('option', { value: v, text: label, selected: d.collateral === v }))),
          'Only the first two count as chip-backed debt'),
        field('Amount in USD millions', inp('amount_musd', { placeholder: 'e.g. 2400', inputmode: 'decimal' }), 'A number; used for the total'),
        field('Amount is', inp('amount_kind', { list: listId('amount-kinds'), placeholder: 'committed, drawn, outstanding, up-to' })),
        field('Lenders', inp('lenders', { placeholder: 'e.g. Blackstone, Magnetar (lead)' })),
        field('Rate', inp('rate', { placeholder: 'e.g. SOFR+4.00%' })),
        field('Maturity', inp('maturity', { placeholder: 'e.g. 2031 or 5y' })),
        field('Rating', inp('rating', { placeholder: 'e.g. A3 (Moody’s)' })),
        field('Collateral GPUs', inp('gpu_generation', { placeholder: 'e.g. H100, GB200' })),
        field('Vendor role', inp('vendor_role', { placeholder: 'e.g. Nvidia anchor LP, backstop' })),
        field('Announced', inp('announced', { placeholder: 'YYYY-MM-DD' }), 'Day precision helps event studies'),
        field('Closed', inp('closed', { placeholder: 'YYYY-MM-DD' })),
        field('Related deal id', inp('parent_id', { placeholder: 'e.g. d86783e0f42' }), 'Upsize, refinancing or second tranche of'))),
    h('fieldset', { class: 'ver' },
      h('legend', { text: 'How did you check it?' }),
      verChoice('VERIFIED', 'VERIFIED', 'I read the primary source: a filing or the issuer’s own press release'),
      verChoice('REPORTED', 'REPORTED', 'Press coverage only (Reuters, Bloomberg, FT, trade press)')),
    err,
    h('div', { class: 'form-actions' },
      h('button', { type: 'submit', class: 'btn primary', text: isEdit ? 'Save changes' : 'Publish to site' }),
      h('button', { type: 'button', class: 'btn ghost', text: 'Cancel', onclick: () => { openKey = null; adding = false; formNote = null; render(); } })));

  form.addEventListener('submit', async ev => {
    ev.preventDefault();
    const fd = new FormData(form);
    const values = {};
    for (const k of ['date', 'name', 'type', 'amount', 'terms', 'status', 'src', 'url', ...EXTRA]) values[k] = String(fd.get(k) || '');
    values.ver = String(fd.get('ver-' + key) || '');
    if (!values.ver) { err.textContent = 'Choose VERIFIED or REPORTED.'; return; }
    if (values.ver === 'VERIFIED' && !values.url) { err.textContent = 'VERIFIED needs a link to the primary source.'; return; }
    err.textContent = '';
    const btn = form.querySelector('button[type=submit]');
    btn.disabled = true;
    try {
      const r = await api('approve', { kind: item.kind, ref: item.ref, also: item.also || [], form: values });
      saved(r); openKey = null; formNote = null; adding = false;
      render(); toast(r.message);
    } catch (e) {
      err.textContent = e.message;
    } finally { btn.disabled = false; }
  });
  // Highlight guessed fields until the curator touches them.
  for (const k of auto) {
    const el = form.querySelector(`[name="${k}"]`);
    if (!el) continue;
    el.classList.add('auto');
    el.title = 'Auto-filled: check against the source';
    const clear = () => el.classList.remove('auto');
    el.addEventListener('input', clear, { once: true });
    el.addEventListener('change', clear, { once: true });
  }
  return form;
}

// ------------------------------------------------------------ cards
const REQUIRED = [['name', 'deal name'], ['date', 'date'], ['type', 'type'], ['amount', 'amount'],
  ['status', 'status'], ['terms', 'terms'], ['src', 'source']];

// VERIFIED / REPORTED on a lead: show what will be published, then one more click.
// If something required is missing, open the form with the flag already chosen.
function choose(item, ver) {
  const key = item.kind + ':' + item.ref;
  item.draft.ver = ver;
  adding = false;
  formNote = null;
  const missing = REQUIRED.filter(([k]) => !item.draft[k]).map(([, label]) => label);
  if (ver === 'VERIFIED' && !item.draft.url) missing.push('link to the source');
  if (missing.length) {
    formNote = 'Almost there. Read the source, then fill in: ' + missing.join(', ') + '.';
    openKey = key; confirming = null; render(); focusForm(key);
    return;
  }
  confirming = { key, ver }; openKey = null; render();
  const el = document.querySelector(`[data-key="${CSS.escape(key)}"] .confirm .primary`);
  if (el) { el.focus({ preventScroll: true }); el.closest('.confirm').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
}

function confirmPanel(item, ver) {
  const d = item.draft;
  const collateral = (COLLATERAL_OPTS.find(([v]) => v === d.collateral) || [])[1];
  const rows = [['Deal', d.name], ['Date', fmtDate(d.date)], ['Type', d.type], ['Amount', d.amount], ['Status', d.status],
    ['Lenders', d.lenders], ['Rate', d.rate], ['Collateral', collateral || 'Not classified yet'], ['Terms', d.terms], ['Source', d.src]];
  const warn = ver === 'VERIFIED' && !item.primary_source
    ? 'The link below is a press article. VERIFIED means you read a filing or the company’s own release: change the link, or choose REPORTED.' : null;
  return h('div', { class: 'confirm', role: 'group', 'aria-label': 'Check before publishing' },
    h('h4', { text: 'Does this match the source?' }),
    h('p', { class: 'muted', text: 'These details were guessed from the headlines. Compare them with the source before you publish.' }),
    warn ? h('p', { class: 'warn-note', text: warn }) : null,
    h('dl', {}, rows.filter(([, v]) => v).map(([k, v]) => h('div', {}, h('dt', { text: k }), h('dd', { text: v })))),
    h('div', { class: 'links' }, ext(d.url, 'Open this source ↗', 'open')),
    h('div', { class: 'form-actions' },
      h('button', { type: 'button', class: 'btn primary', text: 'Yes, publish as ' + ver, onclick: async ev => {
        ev.target.disabled = true;
        const values = {};
        for (const k of ['date', 'name', 'type', 'amount', 'terms', 'status', 'src', 'url', ...EXTRA]) values[k] = String(d[k] || '');
        values.ver = ver;
        const ok = await send('approve', { kind: item.kind, ref: item.ref, also: item.also, form: values }, () => { confirming = null; });
        if (!ok) ev.target.disabled = false;
      } }),
      h('button', { type: 'button', class: 'btn', text: 'Change details', onclick: () => {
        const key = item.kind + ':' + item.ref;
        confirming = null; formNote = null; openKey = key; render(); focusForm(key);
      } }),
      h('button', { type: 'button', class: 'btn ghost', text: 'Cancel', onclick: () => { d.ver = ''; confirming = null; render(); } })));
}

function decideButton(cls, title, sub, onclick) {
  return h('button', { type: 'button', class: 'decide ' + cls, onclick }, h('b', { text: title }), h('small', { text: sub }));
}

function drop(item) {
  const key = item.kind + ':' + item.ref;
  send('reject', { kind: item.kind, ref: item.ref, also: item.also }, () => { if (openKey === key) openKey = null; });
}

function decisions(item) {
  const buttons = [
    decideButton('verified', 'VERIFIED', 'I read the filing or the company’s own release', () => choose(item, 'VERIFIED')),
    decideButton('reported', 'REPORTED', 'It is a real deal, but only the press says so', () => choose(item, 'REPORTED')),
    decideButton('no', 'Not a deal', 'Remove it from my list', () => drop(item)),
  ];
  if (item.section !== 'published' || !item.match) return h('div', { class: 'decisions' }, buttons);
  // Publishing it again would count the deal twice, so clearing it is the main choice here.
  return h('div', {},
    h('p', { class: 'match' }, 'Same deal as ', h('b', { text: item.match.name }), '?'),
    h('div', { class: 'decisions two' },
      decideButton('no', 'Yes, clear it', 'It is already on my site', () => drop(item)),
      decideButton('', 'Show my entry', 'To correct or complete it', () => {
        tab = 'published'; openKey = 'published:' + item.match.ref; confirming = null; formNote = null;
        render(); focusForm(openKey);
      })),
    h('details', { class: 'more' }, h('summary', { text: 'No, it is a different deal' }),
      h('div', { class: 'decisions' }, buttons)));
}

// Published tab: the current flag is pressed in; clicking the other one saves it.
function flagSwitch(item) {
  const btn = (ver, sub) => h('button', { type: 'button', class: 'flag ver-' + ver.toLowerCase() + (item.ver === ver ? ' on' : ''),
    'aria-pressed': String(item.ver === ver), title: sub, text: ver, onclick: () => {
      if (item.ver === ver) return;
      if (ver === 'VERIFIED' && !item.url) {
        item.draft.ver = ver;
        formNote = 'VERIFIED needs a link to the filing or the company’s own release. Add it, then save.';
        openKey = 'published:' + item.ref; render(); focusForm(openKey, 'url');
        return;
      }
      send('flag', { ref: item.ref, ver });
    } });
  return h('div', { class: 'flags', role: 'group', 'aria-label': 'How was this deal checked?' },
    btn('VERIFIED', 'You read the filing or the company’s own release'), btn('REPORTED', 'Press coverage only'));
}

function card(item) {
  const key = item.kind + ':' + item.ref;
  const open = openKey === key;
  const hint = item.hint || {};
  const pub = item.kind === 'published';
  const deciding = !pub && confirming && confirming.key === key;

  const meta = h('div', { class: 'meta-line' },
    h('span', { text: fmtDate(item.date) }),
    item.outlet ? h('span', { text: item.outlet }) : null,
    !pub && hint.tier ? h('span', { class: 'tier tier-' + hint.tier, text: TIERS[hint.tier] || hint.tier }) : null,
    item.followup ? h('span', { class: 'badge', text: 'Follow-up' }) : null);

  const primary = new Set(hint.primary_links || []);
  for (const s of item.sources) if (!pub && s.outlet === 'sec.gov') primary.add(s.url);
  const links = h('div', { class: 'links' },
    ext(item.url, pub ? 'Source ↗' : 'Open source ↗', 'open'),
    [...primary].filter(u => u !== item.url).map(u => ext(u, /sec\.gov/.test(u) ? 'SEC filing ↗' : 'Primary source ↗', 'primary-link')));

  let more = null;
  if (item.sources.length) {
    more = h('details', { class: 'more' },
      h('summary', { text: `${item.sources.length} other article${item.sources.length > 1 ? 's' : ''} on this story` }),
      h('ul', {}, item.sources.map(s => h('li', {},
        h('span', { class: 'muted', text: fmtDate(s.date) + ' · ' }),
        ext(s.url, (s.outlet || 'link') + (s.title ? ': ' + s.title : ''))))));
  }

  let search = null;
  if (!pub && (item.section === 'deal' || item.section === 'planned') && (hint.search_links || []).length) {
    search = h('div', { class: 'search' }, h('span', { class: 'muted', text: 'Find the primary source: ' }),
      hint.search_links.map((u, i) => [i ? ' · ' : '', ext(u, /sec\.gov/.test(u) ? 'SEC EDGAR' : 'Press-release wires')]));
  }

  const body = h('div', { class: 'card-main' },
    meta,
    h('h3', { text: pub ? item.name : (item.draft.name || item.name) }),
    pub ? h('p', { class: 'facts' },
      [item.type, item.amount, item.status].filter(Boolean).join(' · ')) : null,
    pub && item.terms ? h('p', { class: 'terms', text: item.terms }) : null,
    !pub && item.section !== 'deal' && item.reason && !item.match ? h('p', { class: 'why', text: item.reason }) : null,
    links, more, search,
    pub ? flagSwitch(item) : null);

  const actions = !pub ? null : h('div', { class: 'card-actions' },
    open ? null : h('button', { type: 'button', class: 'btn', text: 'Edit',
      onclick: () => { openKey = key; adding = false; formNote = null; render(); focusForm(key); } }),
    h('button', { type: 'button', class: 'btn ghost danger', text: 'Remove', onclick: () => {
      if (confirm('Take "' + item.name + '" off the site?')) drop(item);
    } }));

  return h('article', { class: 'card' + (open || deciding ? ' open' : ''), 'data-key': key },
    h('div', { class: 'card-row' }, body, actions),
    pub || open || deciding ? null : decisions(item),
    deciding ? confirmPanel(item, confirming.ver) : null,
    open ? dealForm(item) : null);
}

function clearButton(items) {
  const n = items.reduce((sum, i) => sum + 1 + i.also.length, 0);
  return h('button', { type: 'button', class: 'btn', text: `Clear all ${n} background leads`, onclick: () => {
    if (!confirm(`Remove these ${n} leads from your list? You can undo it right after.`)) return;
    const keys = items.flatMap(i => [i.ref, ...i.also]);
    send('reject', { kind: 'candidate', ref: keys[0], also: keys.slice(1), bulk: true });
  } });
}

function leadSections() {
  return S.sections.map(({ id, label }) => {
    const items = S.leads.filter(i => i.section === id);
    if (!items.length) return null;
    const title = [label + ' ', h('span', { class: 'count', text: items.length })];
    if (id !== 'background') return h('section', { class: 'group' }, h('h2', {}, title), items.map(card));
    const box = h('details', { class: 'group background', open: showBackground },
      h('summary', {}, h('h2', {}, title)),
      h('p', { class: 'help', text: 'Market totals, opinion and stock news. Skim the headlines, then clear them together.' }),
      items.some(i => i.kind === 'candidate') ? clearButton(items.filter(i => i.kind === 'candidate')) : null,
      items.map(card));
    box.addEventListener('toggle', () => { showBackground = box.open; });
    return box;
  });
}

function focusForm(key, name = 'name') {
  const el = document.querySelector(`[data-key="${CSS.escape(key)}"] input[name=${name}]`);
  if (el) { el.focus(); el.closest('.card').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
}

function newCard() {
  const item = { kind: 'new', ref: '', draft: { date: '', name: '', type: '', amount: '', terms: '', status: '', src: '', url: '', ver: '' } };
  for (const k of EXTRA) item.draft[k] = '';
  return h('article', { class: 'card open new-card', 'data-key': 'new:' },
    h('div', { class: 'card-row' }, h('div', { class: 'card-main' }, h('h3', { text: 'New deal' }),
      h('p', { class: 'muted', text: 'For a deal you found yourself. It goes straight into the published registry.' }))),
    dealForm(item));
}

// ------------------------------------------------------------ page
function datalists() {
  return [
    h('datalist', { id: 'dl-types' }, S.types.map(t => h('option', { value: t }))),
    h('datalist', { id: 'dl-statuses' }, S.statuses.map(t => h('option', { value: t }))),
    h('datalist', { id: 'dl-amount-kinds' }, (S.amount_kinds || []).map(t => h('option', { value: t }))),
  ];
}

function render() {
  if (!S) return;
  const web = S.mode === 'web';
  $('mode-label').textContent = web ? 'curator page' : 'local curator tool';
  $('add').classList.remove('hidden');
  $('logout').classList.toggle('hidden', !web);
  $('foot-web').classList.toggle('hidden', !web);
  $('foot-local').classList.toggle('hidden', web);
  $('n-leads').textContent = S.leads.filter(i => i.section !== 'background').length;
  $('n-published').textContent = S.published.length;
  $('updated').textContent = S.updated ? 'Data file: ' + S.updated : '';
  document.querySelectorAll('.tab').forEach(b => {
    const on = b.dataset.tab === tab;
    b.classList.toggle('on', on);
    b.setAttribute('aria-selected', on);
  });
  $('help-leads').classList.toggle('hidden', tab !== 'leads');
  $('help-published').classList.toggle('hidden', tab !== 'published');

  const items = tab === 'leads' ? S.leads : S.published;
  const kids = [...datalists()];
  if (adding) kids.push(newCard());
  if (!items.length) {
    kids.push(h('p', { class: 'empty', text: tab === 'leads'
      ? 'Nothing left to review. New leads appear here after the next weekly watch run (Mondays).'
      : 'No published deals yet.' }));
  }
  kids.push(...(tab === 'leads' ? leadSections() : items.map(card)).filter(Boolean));
  $('list').replaceChildren(...kids);
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.tab').forEach(b => b.addEventListener('click', () => {
    tab = b.dataset.tab; openKey = null; confirming = null; formNote = null; render();
  }));
  $('add').addEventListener('click', () => {
    adding = true; openKey = null; confirming = null; formNote = null; render();
    const el = document.querySelector('.new-card input[name=name]');
    if (el) { el.focus(); el.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
  });
  $('toast-undo').addEventListener('click', () => {
    $('toast').classList.add('hidden');
    send('undo', { token: undoToken });
  });
  $('login').addEventListener('submit', async ev => {
    ev.preventDefault();
    const btn = $('login').querySelector('button[type=submit]');
    btn.disabled = true;
    $('login-err').textContent = '';
    try {
      await api('login', { password: $('password').value });
      $('password').value = '';
      await load();
    } catch (e) {
      $('login-err').textContent = e.message;
    } finally { btn.disabled = false; }
  });
  $('logout').addEventListener('click', async () => {
    try { await api('logout', {}); } catch { /* the cookie is gone either way */ }
    $('list').replaceChildren();
    showLogin();
  });
  load();
});
