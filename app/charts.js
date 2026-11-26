// Small SVG chart helpers. No libraries: every chart is drawn by hand from
// the data, with labelled axes, gridlines and a readable value at each point.

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const stepRaw = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(stepRaw)));
  const norm = stepRaw / mag;
  const step = (norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10) * mag;
  const start = Math.floor(min / step) * step;
  const ticks = [];
  for (let v = start; v <= max + step * 0.5; v += step) ticks.push(v);
  return { ticks, step };
}

function fmtTick(v) {
  if (Math.abs(v) >= 100) return String(Math.round(v));
  if (Number.isInteger(v)) return String(v);
  return v.toFixed(1).replace(/\.0$/, '');
}

// A line chart. series: [{label, values, color}]; years along the x axis.
// highlightYear marks one year with a vertical band and a bold dot.
export function lineChart({ years, series, width = 640, height = 300, unit = '', highlightYear = null }) {
  const pad = { l: 56, r: 16, t: 16, b: 32 };
  const iw = width - pad.l - pad.r;
  const ih = height - pad.t - pad.b;
  const all = series.flatMap((s) => s.values);
  let lo = Math.min(...all);
  let hi = Math.max(...all);
  if (lo === hi) { lo -= 1; hi += 1; }
  const padY = (hi - lo) * 0.12;
  lo -= padY;
  hi += padY;
  const { ticks } = niceTicks(lo, hi, 4);
  const x = (i) => pad.l + (i / (years.length - 1)) * iw;
  const y = (v) => pad.t + ih - ((v - lo) / (hi - lo)) * ih;

  let s = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Line chart" xmlns="http://www.w3.org/2000/svg">`;
  for (const t of ticks) {
    const ty = y(t);
    s += `<line x1="${pad.l}" y1="${ty}" x2="${width - pad.r}" y2="${ty}" stroke="#e5e7eb" stroke-width="1"/>`;
    s += `<text x="${pad.l - 8}" y="${ty + 4}" text-anchor="end" font-size="11" fill="#6b7280">${fmtTick(t)}${unit}</text>`;
  }
  for (let i = 0; i < years.length; i++) {
    const show = i % 2 === 0 || i === years.length - 1;
    if (show) s += `<text x="${x(i)}" y="${height - 10}" text-anchor="middle" font-size="11" fill="#6b7280">${years[i]}</text>`;
  }
  if (highlightYear !== null) {
    const i = years.indexOf(highlightYear);
    if (i !== -1) {
      s += `<rect x="${x(i) - 14}" y="${pad.t}" width="28" height="${ih}" fill="#dbeafe" opacity="0.7"/>`;
      s += `<text x="${x(i)}" y="${pad.t + 12}" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">${highlightYear}</text>`;
    }
  }
  for (const ser of series) {
    const pts = ser.values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
    s += `<polyline points="${pts}" fill="none" stroke="${ser.color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
    ser.values.forEach((v, i) => {
      const hl = highlightYear !== null && years[i] === highlightYear;
      s += `<circle cx="${x(i)}" cy="${y(v)}" r="${hl ? 5.5 : 3.5}" fill="${ser.color}" stroke="#fff" stroke-width="1.5"><title>${years[i]}: ${v}${unit}</title></circle>`;
    });
  }
  s += '</svg>';
  return s;
}

// A horizontal bar chart. items: [{label, value}]; sorted by the caller.
export function barChart({ items, width = 640, unit = '', barColor = '#1d4ed8', maxValue = null }) {
  const rowH = 30;
  const height = items.length * rowH + 16;
  const labelW = 150;
  const pad = { l: labelW, r: 52, t: 8, b: 8 };
  const iw = width - pad.l - pad.r;
  const max = maxValue ?? Math.max(...items.map((d) => d.value));
  let s = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Bar chart" xmlns="http://www.w3.org/2000/svg">`;
  items.forEach((d, i) => {
    const y = pad.t + i * rowH;
    const bw = Math.max(2, (d.value / max) * iw);
    s += `<text x="${pad.l - 10}" y="${y + 15}" text-anchor="end" font-size="12" fill="#1f2937">${d.label}</text>`;
    s += `<rect x="${pad.l}" y="${y + 3}" width="${bw.toFixed(1)}" height="18" rx="3" fill="${barColor}"><title>${d.label}: ${d.value}${unit}</title></rect>`;
    s += `<text x="${pad.l + bw + 8}" y="${y + 17}" font-size="12" fill="#374151">${d.value}${unit}</text>`;
  });
  s += '</svg>';
  return s;
}
