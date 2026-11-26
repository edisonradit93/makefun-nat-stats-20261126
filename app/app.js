import {
  HORIZONS,
  KPI_DEFINITIONS,
  METHODOLOGIES,
  RELEASE_TICKER,
  STATISTICAL_RELEASES,
  TERRITORIES,
  TOPICS,
  getCpiBasketForTerritory,
  getEnergyMixForTerritory,
  getPyramidForTerritory,
  getSeriesForSelection,
  getTerritoryProfile,
} from './data.js';
import {
  renderHexMapSvg,
  renderHorizontalMixBarsSvg,
  renderMacroTrajectorySvg,
  renderPopulationPyramidSvg,
  renderSparklineSvg,
} from './charts.js';

const state = {
  tab: 'overview',
  region: 'all',
  horizon: 'all',
  mapMetric: 'gdpGrowth',
  mixMode: 'energy',
  activeSeries: ['gdpGrowth', 'cpiInflation', 'unemployment'],
  hoverIndex: null,
  search: '',
  statusFilter: 'all',
  sortKey: 'published',
  sortDir: 'desc',
  methodologyId: 'meth-gdp',
};

const TOPIC_SERIES_MAP = {
  overview: ['gdpGrowth', 'cpiInflation', 'unemployment'],
  economy: ['gdpGrowth', 'debtToGdp'],
  inflation: ['cpiInflation', 'gdpGrowth'],
  labour: ['unemployment', 'gdpGrowth'],
  demographics: ['populationM', 'unemployment'],
  energy: ['cleanPower', 'gdpGrowth'],
};

const SERIES_META = {
  gdpGrowth: { label: 'Real GDP Growth', color: '#0f4c81', unit: '%', primary: true, fillArea: true },
  cpiInflation: { label: 'CPI Inflation', color: '#b45309', unit: '%' },
  unemployment: { label: 'ILO Unemployment', color: '#0d7a5f', unit: '%', dashed: true },
  cleanPower: { label: 'Clean Power Share', color: '#047857', unit: '%', primary: true, fillArea: true },
  debtToGdp: { label: 'Debt-to-GDP', color: '#7c2d12', unit: '%' },
  populationM: { label: 'Population (M)', color: '#4338ca', unit: 'M' },
};

function readUrlState() {
  const params = new URLSearchParams(window.location.search);
  const tab = params.get('tab');
  const region = params.get('region');
  const horizon = params.get('horizon');
  if (tab && TOPICS.some((t) => t.id === tab)) state.tab = tab;
  if (region && (region === 'all' || TERRITORIES.some((t) => t.id === region))) state.region = region;
  if (horizon && HORIZONS.some((h) => h.id === horizon)) state.horizon = horizon;
  state.activeSeries = [...(TOPIC_SERIES_MAP[state.tab] || TOPIC_SERIES_MAP.overview)];
  if (state.tab === 'inflation') state.mixMode = 'cpi';
  if (state.tab === 'energy') state.mixMode = 'energy';
}

function syncUrlState() {
  const params = new URLSearchParams();
  if (state.tab !== 'overview') params.set('tab', state.tab);
  if (state.region !== 'all') params.set('region', state.region);
  if (state.horizon !== 'all') params.set('horizon', state.horizon);
  const query = params.toString();
  const nextUrl = query ? `${window.location.pathname}?${query}` : window.location.pathname;
  window.history.replaceState(null, '', nextUrl);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function renderTicker() {
  const el = document.getElementById('release-ticker');
  el.innerHTML = RELEASE_TICKER.map((item) => `
    <span class="ticker-item">
      <span class="ticker-code">${escapeHtml(item.code)}</span>
      <span>${escapeHtml(item.date)} · ${escapeHtml(item.title)}</span>
      <span class="ticker-tag ${item.tag === 'Scheduled' ? 'is-scheduled' : ''}">${escapeHtml(item.tag)}</span>
    </span>
  `).join('');
}

function renderTopicPills() {
  const container = document.getElementById('topic-pills');
  container.innerHTML = TOPICS.map((t) => `
    <button type="button" class="topic-pill ${state.tab === t.id ? 'is-active' : ''}" data-tab="${escapeHtml(t.id)}">
      ${escapeHtml(t.label)}
    </button>
  `).join('');
}

function renderControls() {
  const topic = TOPICS.find((t) => t.id === state.tab) ?? TOPICS[0];
  document.getElementById('active-topic-title').textContent = topic.label;
  document.getElementById('active-topic-summary').textContent = topic.summary;

  const horizonWrap = document.getElementById('horizon-switcher');
  horizonWrap.innerHTML = HORIZONS.map((h) => `
    <button type="button" class="seg-btn ${state.horizon === h.id ? 'is-active' : ''}" data-horizon="${escapeHtml(h.id)}">
      ${escapeHtml(h.label)}
    </button>
  `).join('');

  const regionSel = document.getElementById('region-select');
  regionSel.innerHTML = [
    '<option value="all">National (All 12 Territories)</option>',
    ...TERRITORIES.map((t) => `<option value="${escapeHtml(t.id)}">${escapeHtml(t.name)} (${escapeHtml(t.code)})</option>`),
  ].join('');
  regionSel.value = state.region;

  document.getElementById('reset-filters-btn').classList.toggle('hidden', state.region === 'all' && state.horizon === 'all');
}

function renderKpis(selection) {
  const grid = document.getElementById('kpi-grid');
  grid.innerHTML = KPI_DEFINITIONS.map((kpi) => {
    const series = selection.series[kpi.id];
    const latest = series.at(-1);
    const prev = series.at(-2) ?? latest;
    const yoyPrev = series.length >= 5 ? series.at(-5) : series[0];
    const qoqDelta = latest - prev;
    const yoyDelta = latest - yoyPrev;

    const sign = kpi.signed && latest > 0 ? '+' : '';
    const formatted = `${sign}${latest.toFixed(kpi.decimals)}${kpi.unit}`;
    const sparkSlice = series.slice(-12);

    const yoyText = selection.profile.isNational
      ? kpi.yoyLabel
      : `${yoyDelta >= 0 ? '+' : ''}${yoyDelta.toFixed(kpi.decimals)}${kpi.unit === 'M' ? 'M' : ' pp'} YoY`;
    const qoqText = selection.profile.isNational
      ? kpi.qoqLabel
      : `${qoqDelta >= 0 ? '+' : ''}${qoqDelta.toFixed(kpi.decimals)}${kpi.unit === 'M' ? 'M' : ' pp'} QoQ`;

    const isHighlighted = state.tab === kpi.topic;
    return `
      <article class="kpi-card ${isHighlighted ? 'is-highlighted' : ''}">
        <div class="kpi-top">
          <span class="kpi-label">${escapeHtml(kpi.label)}</span>
          <button type="button" class="kpi-meth-btn" data-meth="${escapeHtml(kpi.methodologyId)}" title="View methodology for ${escapeHtml(kpi.label)}">${escapeHtml(kpi.code)}</button>
        </div>
        <div class="kpi-value">${escapeHtml(formatted)}</div>
        <div class="kpi-deltas">
          <span class="${yoyDelta >= 0 ? 'delta-up' : 'delta-down'}">${escapeHtml(yoyText)}</span>
          <span class="delta-muted">${escapeHtml(qoqText)}</span>
        </div>
        ${renderSparklineSvg(sparkSlice, kpi.color, kpi.label)}
      </article>
    `;
  }).join('');
}

function renderMacroChart(selection) {
  const togglesEl = document.getElementById('series-toggles');
  const keys = Object.keys(SERIES_META);
  togglesEl.innerHTML = keys.map((k) => {
    const meta = SERIES_META[k];
    const active = state.activeSeries.includes(k);
    return `
      <button type="button" class="series-chip ${active ? 'is-active' : ''}" data-series="${escapeHtml(k)}">
        <span class="series-dot" style="background:${meta.color}"></span>
        ${escapeHtml(meta.label)}
      </button>
    `;
  }).join('');

  const seriesList = state.activeSeries.map((k) => ({
    key: k,
    ...SERIES_META[k],
    values: selection.series[k],
  }));

  document.getElementById('macro-chart-subtitle').textContent =
    `${selection.profile.name} · ${selection.horizon.description}`;

  const container = document.getElementById('macro-chart-container');
  container.innerHTML = renderMacroTrajectorySvg(selection.labels, seriesList, state.hoverIndex);
  updateMacroTooltip(selection, seriesList);
}

function updateMacroTooltip(selection, seriesList) {
  const idx = state.hoverIndex !== null && state.hoverIndex < selection.labels.length
    ? state.hoverIndex
    : selection.labels.length - 1;
  const label = selection.labels[idx];
  const bar = document.getElementById('macro-tooltip');
  bar.innerHTML = `
    <strong>${escapeHtml(label)}</strong>
    ${seriesList.map((s) => `
      <span>
        <span class="series-dot" style="display:inline-block;background:${s.color};margin-right:4px"></span>
        ${escapeHtml(s.label)}: <strong>${s.values[idx].toFixed(s.key === 'populationM' ? 2 : 1)}${s.unit}</strong>
      </span>
    `).join('')}
  `;
}

function renderHexMap() {
  const mapMetricSel = document.getElementById('map-metric-select');
  mapMetricSel.value = state.mapMetric;
  document.getElementById('hex-map-container').innerHTML = renderHexMapSvg(TERRITORIES, state.region, state.mapMetric);

  const vals = TERRITORIES.map((t) => t[state.mapMetric]);
  const minVal = Math.min(...vals);
  const maxVal = Math.max(...vals);
  const unit = state.mapMetric === 'populationM' ? 'M' : '%';
  const fmt = (v) => (state.mapMetric === 'populationM' ? v.toFixed(2) : v.toFixed(1));
  const swatches = state.mapMetric === 'cleanPower'
    ? ['#d1fae5', '#a7f3d0', '#6ee7b7', '#34d399', '#10b981']
    : state.mapMetric === 'cpiInflation'
      ? ['#fef3c7', '#fde68a', '#fcd34d', '#fbbf24', '#f59e0b']
      : ['#dbeafe', '#bfdbfe', '#93c5fd', '#60a5fa', '#2563eb'];
  document.getElementById('hex-map-legend').innerHTML = `
    <span>Range: ${fmt(minVal)}${unit} – ${fmt(maxVal)}${unit}</span>
    <span class="legend-swatches">
      <span>Low</span>
      ${swatches.map((c) => `<span class="legend-swatch" style="background:${c}"></span>`).join('')}
      <span>High</span>
    </span>
  `;

  const profile = getTerritoryProfile(state.region);
  const readout = document.getElementById('territory-readout');
  readout.innerHTML = `
    <div><strong>Territory:</strong> ${escapeHtml(profile.name)}</div>
    <div><strong>GVA / Capita:</strong> ${profile.gvaPerCapita.toLocaleString()} AUR</div>
    <div><strong>Median Age:</strong> ${profile.medianAge.toFixed(1)} yrs</div>
  `;
}

function renderSecondaryPanels() {
  const profile = getTerritoryProfile(state.region);
  const pyramidData = getPyramidForTerritory(state.region);
  document.getElementById('pyramid-subtitle').textContent = `${profile.name} · Resident Population ${profile.latest.populationM.toFixed(2)}M`;
  document.getElementById('median-age-badge').textContent = `Median Age ${profile.medianAge.toFixed(1)}`;
  document.getElementById('pyramid-container').innerHTML = renderPopulationPyramidSvg(pyramidData, profile.name);

  document.querySelectorAll('#mix-mode-switcher .seg-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.mix === state.mixMode);
  });

  if (state.mixMode === 'cpi') {
    const items = getCpiBasketForTerritory(state.region);
    document.getElementById('mix-panel-title').textContent = 'CPI Basket Price Drivers (COICOP)';
    document.getElementById('mix-panel-subtitle').textContent = `${profile.name} · Headline CPI ${profile.latest.cpiInflation.toFixed(1)}%`;
    document.getElementById('mix-bars-container').innerHTML = renderHorizontalMixBarsSvg(items, 'cpi');
  } else {
    const items = getEnergyMixForTerritory(state.region);
    document.getElementById('mix-panel-title').textContent = 'Electricity Generation Mix';
    document.getElementById('mix-panel-subtitle').textContent = `${profile.name} · Clean Power Share ${profile.latest.cleanPower.toFixed(1)}%`;
    document.getElementById('mix-bars-container').innerHTML = renderHorizontalMixBarsSvg(items, 'energy');
  }
}

function getFilteredReleases() {
  const q = state.search.trim().toLowerCase();
  const list = STATISTICAL_RELEASES.filter((r) => {
    const matchesTab = state.tab === 'overview' || r.topicId === state.tab;
    const matchesStatus = state.statusFilter === 'all' || r.status === state.statusFilter;
    const matchesQuery = !q || r.code.toLowerCase().includes(q) || r.title.toLowerCase().includes(q) || r.topic.toLowerCase().includes(q);
    return matchesTab && matchesStatus && matchesQuery;
  });

  list.sort((a, b) => {
    const va = String(a[state.sortKey] ?? '');
    const vb = String(b[state.sortKey] ?? '');
    const cmp = va.localeCompare(vb, undefined, { numeric: true });
    return state.sortDir === 'asc' ? cmp : -cmp;
  });
  return list;
}

function renderReleasesTable() {
  const rows = getFilteredReleases();
  document.getElementById('table-count-label').textContent = `${rows.length} of ${STATISTICAL_RELEASES.length} official releases`;
  document.querySelectorAll('.sort-btn').forEach((btn) => {
    btn.classList.toggle('is-sorted', btn.dataset.sort === state.sortKey);
  });
  const tbody = document.getElementById('releases-tbody');
  if (rows.length === 0) {
    tbody.innerHTML = '<tr><td colspan="8">No statistical releases match your current filter.</td></tr>';
    return;
  }
  tbody.innerHTML = rows.map((r) => `
    <tr>
      <td><code>${escapeHtml(r.code)}</code></td>
      <td>${escapeHtml(r.title)}</td>
      <td>${escapeHtml(r.topic)}</td>
      <td>${escapeHtml(r.period)}</td>
      <td>${escapeHtml(r.published)}</td>
      <td><strong>${escapeHtml(r.headlineValue)}</strong></td>
      <td><span class="status-pill ${r.status === 'Provisional' ? 'is-provisional' : ''}">${escapeHtml(r.status)}</span></td>
      <td><button type="button" class="btn btn-ghost" data-meth="${escapeHtml(r.methodologyId)}">Method</button></td>
    </tr>
  `).join('');
}

function exportReleases(format) {
  const rows = getFilteredReleases();
  let content = '';
  let mime = 'text/plain;charset=utf-8';
  let ext = format;

  if (format === 'json') {
    content = JSON.stringify({
      institution: 'Aurelia Statistical Office (ASO)',
      exportedAt: '2026-11-26',
      region: state.region,
      releases: rows,
    }, null, 2);
    mime = 'application/json;charset=utf-8';
  } else {
    const headers = ['code', 'title', 'topic', 'period', 'published', 'headlineValue', 'status', 'records'];
    const lines = [
      headers.join(','),
      ...rows.map((r) => headers.map((h) => `"${String(r[h] ?? '').replaceAll('"', '""')}"`).join(',')),
    ];
    content = lines.join('\n');
    mime = 'text/csv;charset=utf-8';
  }

  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `aso-statistical-releases.${ext}`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function renderMethodologyDrawer(methId) {
  const entry = METHODOLOGIES[methId] ?? METHODOLOGIES['meth-gdp'];
  state.methodologyId = entry.id;
  document.getElementById('drawer-code').textContent = entry.code;
  document.getElementById('drawer-title').textContent = entry.title;

  document.getElementById('drawer-tabs').innerHTML = Object.values(METHODOLOGIES).map((m) => `
    <button type="button" class="seg-btn ${m.id === entry.id ? 'is-active' : ''}" data-meth-tab="${escapeHtml(m.id)}">
      ${escapeHtml(m.code)}
    </button>
  `).join('');

  document.getElementById('drawer-body').innerHTML = `
    <div class="drawer-item-card"><strong>Statistical Standard</strong>${escapeHtml(entry.standard)}</div>
    <div class="drawer-item-card"><strong>Collection Frequency</strong>${escapeHtml(entry.frequency)}</div>
    <div class="drawer-item-card"><strong>Scope &amp; Coverage</strong>${escapeHtml(entry.coverage)}</div>
    <div class="drawer-item-card"><strong>Technical Notes</strong>${escapeHtml(entry.notes)}</div>
  `;
}

function renderAll() {
  const selection = getSeriesForSelection(state.region, state.horizon);
  renderTopicPills();
  renderControls();
  renderKpis(selection);
  renderMacroChart(selection);
  renderHexMap();
  renderSecondaryPanels();
  renderReleasesTable();
}

function bindEvents() {
  document.getElementById('topic-pills').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-tab]');
    if (!btn) return;
    state.tab = btn.dataset.tab;
    state.activeSeries = [...(TOPIC_SERIES_MAP[state.tab] || TOPIC_SERIES_MAP.overview)];
    if (state.tab === 'inflation') state.mixMode = 'cpi';
    if (state.tab === 'energy') state.mixMode = 'energy';
    state.hoverIndex = null;
    syncUrlState();
    renderAll();
  });

  document.getElementById('horizon-switcher').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-horizon]');
    if (!btn) return;
    state.horizon = btn.dataset.horizon;
    state.hoverIndex = null;
    syncUrlState();
    renderAll();
  });

  document.getElementById('region-select').addEventListener('change', (e) => {
    state.region = e.target.value;
    syncUrlState();
    renderAll();
  });

  document.getElementById('reset-filters-btn').addEventListener('click', () => {
    state.region = 'all';
    state.horizon = 'all';
    syncUrlState();
    renderAll();
  });

  document.getElementById('map-metric-select').addEventListener('change', (e) => {
    state.mapMetric = e.target.value;
    renderHexMap();
  });

  const hexContainer = document.getElementById('hex-map-container');
  hexContainer.addEventListener('click', (e) => {
    const tile = e.target.closest('[data-region]');
    if (!tile) return;
    const id = tile.dataset.region;
    state.region = state.region === id ? 'all' : id;
    syncUrlState();
    renderAll();
  });
  hexContainer.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const tile = e.target.closest('[data-region]');
    if (!tile) return;
    e.preventDefault();
    const id = tile.dataset.region;
    state.region = state.region === id ? 'all' : id;
    syncUrlState();
    renderAll();
  });

  document.getElementById('kpi-grid').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-meth]');
    if (!btn) return;
    renderMethodologyDrawer(btn.dataset.meth);
    document.getElementById('methodology-drawer').classList.remove('hidden');
  });

  document.getElementById('series-toggles').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-series]');
    if (!btn) return;
    const key = btn.dataset.series;
    if (state.activeSeries.includes(key)) {
      if (state.activeSeries.length > 1) {
        state.activeSeries = state.activeSeries.filter((k) => k !== key);
      }
    } else {
      state.activeSeries = [...state.activeSeries, key];
    }
    renderMacroChart(getSeriesForSelection(state.region, state.horizon));
  });

  const macroContainer = document.getElementById('macro-chart-container');
  macroContainer.addEventListener('pointermove', (e) => {
    const col = e.target.closest('.chart-hit-col');
    if (!col) return;
    const idx = Number(col.dataset.index);
    if (idx !== state.hoverIndex) {
      state.hoverIndex = idx;
      renderMacroChart(getSeriesForSelection(state.region, state.horizon));
    }
  });
  macroContainer.addEventListener('pointerleave', () => {
    if (state.hoverIndex !== null) {
      state.hoverIndex = null;
      renderMacroChart(getSeriesForSelection(state.region, state.horizon));
    }
  });
  macroContainer.addEventListener('focusin', (e) => {
    const col = e.target.closest('.chart-hit-col');
    if (!col) return;
    const idx = Number(col.dataset.index);
    if (idx !== state.hoverIndex) {
      state.hoverIndex = idx;
      const selection = getSeriesForSelection(state.region, state.horizon);
      const seriesList = state.activeSeries.map((k) => ({
        key: k,
        ...SERIES_META[k],
        values: selection.series[k],
      }));
      updateMacroTooltip(selection, seriesList);
    }
  });

  document.getElementById('mix-mode-switcher').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-mix]');
    if (!btn) return;
    state.mixMode = btn.dataset.mix;
    renderSecondaryPanels();
  });

  document.getElementById('release-search').addEventListener('input', (e) => {
    state.search = e.target.value;
    renderReleasesTable();
  });

  document.getElementById('release-status-filter').addEventListener('change', (e) => {
    state.statusFilter = e.target.value;
    renderReleasesTable();
  });

  document.querySelector('.data-table thead').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-sort]');
    if (!btn) return;
    const key = btn.dataset.sort;
    if (state.sortKey === key) {
      state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
    } else {
      state.sortKey = key;
      state.sortDir = 'asc';
    }
    renderReleasesTable();
  });

  document.getElementById('export-csv-btn').addEventListener('click', () => exportReleases('csv'));
  document.getElementById('export-json-btn').addEventListener('click', () => exportReleases('json'));

  const drawer = document.getElementById('methodology-drawer');
  document.getElementById('open-methodology-btn').addEventListener('click', () => {
    renderMethodologyDrawer(state.methodologyId);
    drawer.classList.remove('hidden');
  });
  document.getElementById('close-methodology-btn').addEventListener('click', () => {
    drawer.classList.add('hidden');
  });
  drawer.addEventListener('click', (e) => {
    if (e.target === drawer) drawer.classList.add('hidden');
    const tab = e.target.closest('[data-meth-tab]');
    if (tab) renderMethodologyDrawer(tab.dataset.methTab);
  });
  document.getElementById('releases-tbody').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-meth]');
    if (!btn) return;
    renderMethodologyDrawer(btn.dataset.meth);
    drawer.classList.remove('hidden');
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !drawer.classList.contains('hidden')) {
      drawer.classList.add('hidden');
    }
  });
}

readUrlState();
renderTicker();
bindEvents();
renderAll();
