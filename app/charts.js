/**
 * Aurelia Statistical Office (ASO) — Pure SVG Visualization Library
 * Zero external libraries or network assets. Every chart renders crisp vector markup.
 */

function escapeAttr(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

/**
 * Compact KPI sparkline SVG with area fill and terminal dot.
 */
export function renderSparklineSvg(values, color, label) {
  const w = 132;
  const h = 36;
  const padX = 4;
  const padY = 5;
  if (!values || values.length === 0) return '';

  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;

  const pts = values.map((v, i) => {
    const x = padX + (i / Math.max(1, values.length - 1)) * (w - padX * 2);
    const y = h - padY - ((v - min) / span) * (h - padY * 2);
    return [Number(x.toFixed(1)), Number(y.toFixed(1))];
  });

  const linePath = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x} ${y}`).join(' ');
  const areaPath = `${linePath} L${pts.at(-1)[0]} ${h - 2} L${pts[0][0]} ${h - 2} Z`;
  const [lastX, lastY] = pts.at(-1);

  return `
    <svg class="kpi-sparkline" viewBox="0 0 ${w} ${h}" role="img" aria-label="${escapeAttr(label)} trend sparkline">
      <path d="${areaPath}" fill="${color}" fill-opacity="0.12"></path>
      <path d="${linePath}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
      <circle cx="${lastX}" cy="${lastY}" r="3.2" fill="${color}" stroke="#ffffff" stroke-width="1.3"></circle>
    </svg>
  `;
}

/**
 * Multi-series Macroeconomic Trajectory SVG Chart with hoverable quarter columns.
 */
export function renderMacroTrajectorySvg(labels, seriesList, activeIndex = null) {
  const w = 720;
  const h = 310;
  const pad = { top: 22, right: 20, bottom: 42, left: 48 };
  const plotW = w - pad.left - pad.right;
  const plotH = h - pad.top - pad.bottom;

  const allVals = seriesList.flatMap((s) => s.values);
  let minY = Math.min(...allVals, 0);
  let maxY = Math.max(...allVals, 5);
  // Nice rounded padding
  const rawSpan = maxY - minY || 1;
  minY = Math.floor((minY - rawSpan * 0.08) * 2) / 2;
  maxY = Math.ceil((maxY + rawSpan * 0.08) * 2) / 2;
  const ySpan = maxY - minY || 1;

  const xFor = (i) => pad.left + (i / Math.max(1, labels.length - 1)) * plotW;
  const yFor = (v) => pad.top + ((maxY - v) / ySpan) * plotH;

  // 5 horizontal gridlines
  const tickCount = 5;
  const gridLines = [];
  for (let t = 0; t <= tickCount; t++) {
    const val = minY + (ySpan * t) / tickCount;
    const y = yFor(val);
    gridLines.push(`
      <line x1="${pad.left}" y1="${y.toFixed(1)}" x2="${w - pad.right}" y2="${y.toFixed(1)}"
        stroke="#e2e8f0" stroke-width="1" stroke-dasharray="${Math.abs(val) < 0.01 ? '' : '3 3'}"></line>
      <text x="${pad.left - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" class="svg-axis-label">${val.toFixed(1)}%</text>
    `);
  }

  // Zero baseline if within range
  let zeroLine = '';
  if (minY < 0 && maxY > 0) {
    const zy = yFor(0);
    zeroLine = `<line x1="${pad.left}" y1="${zy.toFixed(1)}" x2="${w - pad.right}" y2="${zy.toFixed(1)}" stroke="#94a3b8" stroke-width="1.2"></line>`;
  }

  // X-axis tick labels (up to 7 evenly spaced)
  const step = Math.max(1, Math.ceil((labels.length - 1) / 6));
  const xTicks = [];
  for (let i = 0; i < labels.length; i += step) {
    const x = xFor(i);
    xTicks.push(`<text x="${x.toFixed(1)}" y="${h - 14}" text-anchor="middle" class="svg-axis-label">${escapeAttr(labels[i])}</text>`);
  }
  if ((labels.length - 1) % step !== 0 && labels.length > 1) {
    const lastIdx = labels.length - 1;
    xTicks.push(`<text x="${xFor(lastIdx).toFixed(1)}" y="${h - 14}" text-anchor="end" class="svg-axis-label">${escapeAttr(labels[lastIdx])}</text>`);
  }

  // Render series paths
  const paths = seriesList.map((s) => {
    const coords = s.values.map((v, i) => [xFor(i), yFor(v)]);
    const d = coords.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
    const areaD = s.fillArea
      ? `<path d="${d} L${coords.at(-1)[0].toFixed(1)} ${yFor(Math.max(0, minY)).toFixed(1)} L${coords[0][0].toFixed(1)} ${yFor(Math.max(0, minY)).toFixed(1)} Z" fill="${s.color}" fill-opacity="0.08"></path>`
      : '';
    const lastPt = coords.at(-1);
    return `
      ${areaD}
      <path d="${d}" fill="none" stroke="${s.color}" stroke-width="${s.primary ? 2.8 : 2.1}" stroke-linecap="round" stroke-linejoin="round"
        ${s.dashed ? 'stroke-dasharray="6 4"' : ''}></path>
      <circle cx="${lastPt[0].toFixed(1)}" cy="${lastPt[1].toFixed(1)}" r="3.6" fill="${s.color}" stroke="#ffffff" stroke-width="1.5"></circle>
    `;
  }).join('');

  // Active crosshair & points
  const focusIdx = activeIndex !== null && activeIndex >= 0 && activeIndex < labels.length
    ? activeIndex
    : labels.length - 1;
  const cx = xFor(focusIdx);
  const crosshair = `
    <line class="chart-crosshair" x1="${cx.toFixed(1)}" y1="${pad.top}" x2="${cx.toFixed(1)}" y2="${h - pad.bottom}" stroke="#0f4c81" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.65"></line>
    ${seriesList.map((s) => {
      const cy = yFor(s.values[focusIdx]);
      return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="4.6" fill="${s.color}" stroke="#ffffff" stroke-width="2"></circle>`;
    }).join('')}
  `;

  // Invisible interactive hit columns for smooth pointer/keyboard inspection
  const colW = plotW / Math.max(1, labels.length);
  const hitCols = labels.map((lbl, i) => {
    const x = Math.max(pad.left, xFor(i) - colW / 2);
    const width = i === 0 || i === labels.length - 1 ? colW / 2 + 4 : colW;
    return `<rect class="chart-hit-col" data-index="${i}" x="${x.toFixed(1)}" y="${pad.top}" width="${Math.max(6, width).toFixed(1)}" height="${plotH}" fill="transparent" tabindex="0" role="button" aria-label="Inspect ${escapeAttr(lbl)}"></rect>`;
  }).join('');

  return `
    <svg class="macro-chart-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="Macroeconomic trajectory chart across selected time horizon">
      ${gridLines.join('')}
      ${zeroLine}
      ${xTicks.join('')}
      ${paths}
      ${crosshair}
      ${hitCols}
    </svg>
  `;
}

/**
 * Sequential color interpolation for the 12-Territory Hex-Tile Map.
 */
function hexColorForMetric(value, metricKey, min, max) {
  const ratio = max === min ? 0.5 : (value - min) / (max - min);
  // Lower unemployment/CPI/debt is favorable; higher GDP/cleanPower/population is positive growth
  const lowerBetter = metricKey === 'unemployment' || metricKey === 'debtToGdp';
  const score = lowerBetter ? 1 - ratio : ratio;

  if (metricKey === 'cleanPower') {
    const palette = ['#d1fae5', '#a7f3d0', '#6ee7b7', '#34d399', '#10b981'];
    return palette[Math.min(4, Math.max(0, Math.floor(score * 4.99)))];
  }
  if (metricKey === 'cpiInflation') {
    const palette = ['#fef3c7', '#fde68a', '#fcd34d', '#fbbf24', '#f59e0b'];
    return palette[Math.min(4, Math.max(0, Math.floor(ratio * 4.99)))];
  }
  const palette = ['#dbeafe', '#bfdbfe', '#93c5fd', '#60a5fa', '#2563eb'];
  return palette[Math.min(4, Math.max(0, Math.floor(score * 4.99)))];
}

function isDarkHex(hexColor) {
  return hexColor === '#2563eb' || hexColor === '#10b981';
}

/**
 * 12-Region Interactive Hex-Tile Map of Aurelia.
 */
export function renderHexMapSvg(territories, activeRegionId, metricKey) {
  const r = 38;
  const hexW = Math.sqrt(3) * r;
  const hexH = 2 * r;
  const startX = 76;
  const startY = 58;
  const colGap = hexW + 6;
  const rowGap = hexH * 0.77;

  const values = territories.map((t) => t[metricKey]);
  const min = Math.min(...values);
  const max = Math.max(...values);

  const tiles = territories.map((t) => {
    const oddOffset = t.hex.row % 2 === 1 ? colGap * 0.5 : 0;
    const cx = startX + t.hex.col * colGap + oddOffset;
    const cy = startY + t.hex.row * rowGap;

    const corners = [];
    for (let k = 0; k < 6; k++) {
      const angle = (Math.PI / 180) * (60 * k - 30);
      corners.push(`${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`);
    }

    const val = t[metricKey];
    const fill = hexColorForMetric(val, metricKey, min, max);
    const dark = isDarkHex(fill);
    const isSelected = activeRegionId === t.id;
    const suffix = metricKey === 'populationM' ? 'M' : '%';
    const formatted = metricKey === 'populationM' ? val.toFixed(2) : val.toFixed(1);
    const prefix = metricKey === 'gdpGrowth' && val > 0 ? '+' : '';

    return `
      <g class="hex-tile ${isSelected ? 'is-selected' : ''}" data-region="${escapeAttr(t.id)}"
         tabindex="0" role="button" aria-pressed="${isSelected ? 'true' : 'false'}"
         aria-label="${escapeAttr(t.name)}: ${prefix}${formatted}${suffix}">
        <polygon points="${corners.join(' ')}" fill="${fill}"
          stroke="${isSelected ? '#0f172a' : '#ffffff'}" stroke-width="${isSelected ? 3.2 : 2}"></polygon>
        <text x="${cx.toFixed(1)}" y="${(cy - 5).toFixed(1)}" text-anchor="middle"
          class="hex-code" fill="${dark ? '#ffffff' : '#0f172a'}">${escapeAttr(t.code)}</text>
        <text x="${cx.toFixed(1)}" y="${(cy + 13).toFixed(1)}" text-anchor="middle"
          class="hex-val" fill="${dark ? '#f8fafc' : '#1e293b'}">${prefix}${formatted}${suffix}</text>
      </g>
    `;
  }).join('');

  return `
    <svg class="hex-map-svg" viewBox="0 0 388 292" role="img" aria-label="Interactive 12-territory hex-tile map of Aurelia">
      ${tiles}
    </svg>
  `;
}

/**
 * Mirrored Horizontal Population Pyramid SVG.
 */
export function renderPopulationPyramidSvg(bands, regionName) {
  const w = 520;
  const rowH = 26;
  const padTop = 26;
  const padBottom = 20;
  const h = padTop + bands.length * rowH + padBottom;
  const center = w / 2;
  const axisGap = 32;
  const maxBarW = center - axisGap - 46;

  const maxPop = Math.max(...bands.flatMap((b) => [b.male, b.female]), 1);
  // Display from oldest (80+) at top to youngest (0–9) at bottom
  const ordered = [...bands].reverse();

  const rows = ordered.map((b, idx) => {
    const y = padTop + idx * rowH;
    const mW = (b.male / maxPop) * maxBarW;
    const fW = (b.female / maxPop) * maxBarW;
    const mX = center - axisGap - mW;
    const fX = center + axisGap;
    const formatK = (v) => (v >= 1000 ? `${(v / 1000).toFixed(2)}M` : `${v}k`);

    return `
      <g class="pyramid-row">
        <text x="${center}" y="${y + 15}" text-anchor="middle" class="svg-axis-label pyramid-band">${escapeAttr(b.band)}</text>
        <rect x="${mX.toFixed(1)}" y="${y + 4}" width="${Math.max(2, mW).toFixed(1)}" height="16" rx="2.5" fill="#1d4ed8" fill-opacity="0.86"></rect>
        <text x="${(mX - 6).toFixed(1)}" y="${y + 15}" text-anchor="end" class="svg-val-label">${formatK(b.male)}</text>
        <rect x="${fX.toFixed(1)}" y="${y + 4}" width="${Math.max(2, fW).toFixed(1)}" height="16" rx="2.5" fill="#0d9488" fill-opacity="0.86"></rect>
        <text x="${(fX + fW + 6).toFixed(1)}" y="${y + 15}" text-anchor="start" class="svg-val-label">${formatK(b.female)}</text>
      </g>
    `;
  }).join('');

  return `
    <svg class="pyramid-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="Population pyramid for ${escapeAttr(regionName)}">
      <text x="${center - axisGap - 8}" y="15" text-anchor="end" class="svg-header-label" fill="#1d4ed8">Male</text>
      <text x="${center}" y="15" text-anchor="middle" class="svg-header-label" fill="#475569">Age</text>
      <text x="${center + axisGap + 8}" y="15" text-anchor="start" class="svg-header-label" fill="#0d9488">Female</text>
      <line x1="${center - axisGap}" y1="${padTop}" x2="${center - axisGap}" y2="${h - padBottom}" stroke="#cbd5e1" stroke-width="1"></line>
      <line x1="${center + axisGap}" y1="${padTop}" x2="${center + axisGap}" y2="${h - padBottom}" stroke="#cbd5e1" stroke-width="1"></line>
      ${rows}
    </svg>
  `;
}

/**
 * Horizontal Bar Chart SVG for CPI Basket & Energy Mix breakdowns.
 */
export function renderHorizontalMixBarsSvg(items, mode) {
  const w = 480;
  const rowH = 32;
  const padTop = 8;
  const h = padTop + items.length * rowH + 8;
  const labelW = 176;
  const barStart = labelW + 10;
  const maxBarW = w - barStart - 92;

  const maxVal = mode === 'cpi'
    ? Math.max(...items.map((i) => i.rate), 4)
    : Math.max(...items.map((i) => i.share), 35);

  const rows = items.map((item, idx) => {
    const y = padTop + idx * rowH;
    const val = mode === 'cpi' ? item.rate : item.share;
    const barW = Math.max(4, (val / maxVal) * maxBarW);
    const color = mode === 'cpi'
      ? (item.rate >= 2.5 ? '#b45309' : '#0f4c81')
      : item.color;
    const rightText = mode === 'cpi'
      ? `${item.rate.toFixed(1)}% (${item.contribution.toFixed(2)} pp)`
      : `${item.share.toFixed(1)}% (${item.yoy})`;

    return `
      <g>
        <text x="${labelW}" y="${y + 18}" text-anchor="end" class="svg-bar-name">${escapeAttr(item.label)}</text>
        <rect x="${barStart}" y="${y + 6}" width="${maxBarW}" height="15" rx="3" fill="#f1f5f9"></rect>
        <rect x="${barStart}" y="${y + 6}" width="${barW.toFixed(1)}" height="15" rx="3" fill="${color}"></rect>
        <text x="${(barStart + maxBarW + 8).toFixed(1)}" y="${y + 18}" text-anchor="start" class="svg-val-label">${escapeAttr(rightText)}</text>
      </g>
    `;
  }).join('');

  return `
    <svg class="mix-bars-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${mode === 'cpi' ? 'CPI basket annual rates' : 'Electricity generation mix'}">
      ${rows}
    </svg>
  `;
}
