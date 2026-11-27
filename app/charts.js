// Small SVG chart helpers for HomeLedger. No libraries, no network: every
// chart is an inline SVG string built from the numbers passed in.

// A stable palette, one colour per category, in CATEGORIES order.
export const PALETTE = [
  '#1E5B4A', '#C47A1A', '#7A9E7E', '#4A7FA5', '#B08968',
  '#8E6FB8', '#C0504D', '#5B8C5A', '#D9A441', '#6B7C93',
  '#3E7C59', '#A66A4F', '#9AA5B1',
];

// Donut chart of spending by category. `items` is [{ name, value, color }].
// Returns an SVG string with a legend-free centre label.
export function donutChart(items, size = 260) {
  const total = items.reduce((a, b) => a + b.value, 0);
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const inner = r - 34;
  let angle = -Math.PI / 2;
  const slices = [];
  for (const item of items) {
    if (item.value <= 0) continue;
    const frac = item.value / total;
    const a0 = angle;
    const a1 = angle + frac * Math.PI * 2;
    angle = a1;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1);
    const yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0);
    const yi0 = cy + inner * Math.sin(a0);
    slices.push(
      `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${item.color}"><title>${item.name}: $${item.value.toLocaleString('en-US')}</title></path>`,
    );
  }
  return `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Spending by category donut chart" class="chart-svg">${slices.join('')}<text x="${cx}" y="${cy - 6}" text-anchor="middle" class="donut-total">$${total.toLocaleString('en-US')}</text><text x="${cx}" y="${cy + 16}" text-anchor="middle" class="donut-label">spent</text></svg>`;
}

// Grouped vertical bar chart: income vs spending across months.
// `months` is [{ label, income, spending }]. Returns an SVG string.
export function groupedBarChart(months, width = 640, height = 300) {
  const padL = 52;
  const padB = 30;
  const padT = 14;
  const plotW = width - padL - 12;
  const plotH = height - padT - padB;
  const max = Math.max(...months.map((m) => Math.max(m.income, m.spending))) * 1.08;
  const y = (v) => padT + plotH - (v / max) * plotH;
  const groupW = plotW / months.length;
  const barW = Math.min(26, groupW / 3);
  const parts = [];
  // Gridlines and y labels.
  for (let i = 0; i <= 4; i++) {
    const v = (max / 1.08 / 4) * i;
    const yy = y(v);
    parts.push(`<line x1="${padL}" y1="${yy.toFixed(1)}" x2="${width - 12}" y2="${yy.toFixed(1)}" class="grid-line"/>`);
    parts.push(`<text x="${padL - 8}" y="${(yy + 4).toFixed(1)}" text-anchor="end" class="axis-label">$${Math.round(v).toLocaleString('en-US')}</text>`);
  }
  months.forEach((m, i) => {
    const gx = padL + i * groupW + groupW / 2;
    const ih = plotH - (y(m.income) - padT);
    const sh = plotH - (y(m.spending) - padT);
    parts.push(`<rect x="${(gx - barW - 3).toFixed(1)}" y="${y(m.income).toFixed(1)}" width="${barW}" height="${ih.toFixed(1)}" rx="3" fill="#1E5B4A"><title>${m.label} income $${m.income.toLocaleString('en-US')}</title></rect>`);
    parts.push(`<rect x="${(gx + 3).toFixed(1)}" y="${y(m.spending).toFixed(1)}" width="${barW}" height="${sh.toFixed(1)}" rx="3" fill="#C47A1A"><title>${m.label} spending $${m.spending.toLocaleString('en-US')}</title></rect>`);
    parts.push(`<text x="${gx.toFixed(1)}" y="${height - 10}" text-anchor="middle" class="axis-label">${m.label}</text>`);
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Monthly income versus spending bar chart" class="chart-svg">${parts.join('')}</svg>`;
}

// Horizontal bars for budget-vs-spent rows. Returns one row's bar HTML.
export function budgetBar(spent, budget) {
  const pct = budget > 0 ? Math.min(100, (spent / budget) * 100) : 0;
  const over = spent > budget;
  const cls = over ? 'bar-fill over' : 'bar-fill';
  return `<div class="bar-track" role="img" aria-label="Spent $${spent} of $${budget} budget"><div class="${cls}" style="width:${pct.toFixed(1)}%"></div></div>`;
}

// Progress ring for a savings goal. Returns an SVG string.
export function goalRing(pct, size = 92) {
  const r = (size - 12) / 2;
  const c = 2 * Math.PI * r;
  const off = c * (1 - Math.min(1, pct));
  const cx = size / 2;
  const cy = size / 2;
  return `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="${Math.round(pct * 100)} percent of goal saved" class="ring-svg"><circle cx="${cx}" cy="${cy}" r="${r}" class="ring-track"/><circle cx="${cx}" cy="${cy}" r="${r}" class="ring-fill" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}" transform="rotate(-90 ${cx} ${cy})"/><text x="${cx}" y="${cy + 5}" text-anchor="middle" class="ring-label">${Math.round(pct * 100)}%</text></svg>`;
}
