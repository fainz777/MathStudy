// Генерация статических SVG-графиков на этапе сборки.
// Никаких внешних библиотек и сетевых запросов в итоговом файле.

let uidCounter = 0;

function esc(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function niceStep(range, target = 8) {
  const raw = Math.abs(range) / Math.max(1, target);
  const power = Math.pow(10, Math.floor(Math.log10(raw)));
  const fraction = raw / power;
  let nice;
  if (fraction <= 1) nice = 1;
  else if (fraction <= 2) nice = 2;
  else if (fraction <= 5) nice = 5;
  else nice = 10;
  return nice * power;
}

function formatNumber(value) {
  if (!Number.isFinite(value)) return '';
  const rounded = Math.round(value * 1000) / 1000;
  if (rounded === 0) return '0';
  let text = String(rounded);
  text = text.replace('-', '−');
  return text.replace('.', ',');
}

function compileFunction(expression) {
  try {
    return new Function(
      'x',
      `const {sin, cos, tan, asin, acos, atan, sqrt, abs, exp, log, log2, log10, pow, PI, E} = Math;
       const cot = (v) => 1 / Math.tan(v);
       return (${expression});`
    );
  } catch (error) {
    throw new Error(`Не удалось скомпилировать функцию «${expression}»: ${error.message}`);
  }
}

function buildTicks(min, max, custom, target = 8) {
  if (Array.isArray(custom) && custom.length) return custom;
  const step = niceStep(max - min, target);
  const start = Math.ceil(min / step - 1e-9) * step;
  const ticks = [];
  for (let value = start; value <= max + step * 1e-6; value += step) {
    const rounded = Math.round(value * 1e9) / 1e9;
    if (rounded >= min - 1e-9 && rounded <= max + 1e-9) ticks.push(rounded);
  }
  return ticks;
}

function sampleCurve(fn, xmin, xmax, ymin, ymax, samples = 1400) {
  const segments = [];
  let current = [];
  let previous = null;
  const jumpLimit = Math.max(1, (ymax - ymin)) * 2.2;

  for (let i = 0; i <= samples; i += 1) {
    const x = xmin + (xmax - xmin) * (i / samples);
    let y;
    try {
      y = fn(x);
    } catch (error) {
      y = NaN;
    }

    if (!Number.isFinite(y)) {
      if (current.length) segments.push(current);
      current = [];
      previous = null;
      continue;
    }

    if (previous && Math.abs(y - previous.y) > jumpLimit) {
      if (current.length) segments.push(current);
      current = [];
    }

    current.push({ x, y });
    previous = { x, y };
  }

  if (current.length) segments.push(current);
  return segments;
}

function pathFromSamples(segments, xToPx, yToPx) {
  return segments
    .map((segment) => {
      if (!segment.length) return '';
      const commands = segment.map((point, index) => {
        const px = xToPx(point.x).toFixed(2);
        const py = yToPx(point.y).toFixed(2);
        return `${index === 0 ? 'M' : 'L'}${px} ${py}`;
      });
      return commands.join(' ');
    })
    .filter(Boolean)
    .join(' ');
}

function plotSVG(spec, options = {}) {
  uidCounter += 1;
  const id = `plot-${uidCounter}`;
  const width = spec.width || options.width || 560;
  const height = spec.height || options.height || 360;
  const compact = Boolean(spec.compact || options.compact);
  const margin = compact
    ? { top: 14, right: 14, bottom: 30, left: 36 }
    : { top: 20, right: 22, bottom: 42, left: 48 };

  const xmin = spec.xmin ?? -5;
  const xmax = spec.xmax ?? 5;
  const ymin = spec.ymin ?? -4;
  const ymax = spec.ymax ?? 6;

  const plotWidth = width - margin.left - margin.right;
  const plotHeight = height - margin.top - margin.bottom;
  const xToPx = (x) => margin.left + ((x - xmin) / (xmax - xmin)) * plotWidth;
  const yToPx = (y) => margin.top + ((ymax - y) / (ymax - ymin)) * plotHeight;

  const xTicks = buildTicks(xmin, xmax, spec.xTicks, compact ? 6 : 8);
  const yTicks = buildTicks(ymin, ymax, spec.yTicks, compact ? 5 : 7);
  const xTickFormat = spec.xTickFormat || formatNumber;
  const yTickFormat = spec.yTickFormat || formatNumber;

  const parts = [];
  parts.push(
    `<svg class="plot-svg${compact ? ' plot-svg--compact' : ''}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(spec.ariaLabel || spec.caption || 'График функции')}" xmlns="http://www.w3.org/2000/svg">`
  );
  parts.push(`<title>${esc(spec.ariaLabel || spec.caption || 'График функции')}</title>`);
  parts.push(
    `<defs><clipPath id="${id}-clip"><rect x="${margin.left}" y="${margin.top}" width="${plotWidth}" height="${plotHeight}"/></clipPath></defs>`
  );
  parts.push(
    `<rect x="${margin.left}" y="${margin.top}" width="${plotWidth}" height="${plotHeight}" class="plot-area"/>`
  );

  // Сетка
  for (const tick of xTicks) {
    const px = xToPx(tick);
    if (px < margin.left - 0.1 || px > width - margin.right + 0.1) continue;
    parts.push(
      `<line x1="${px.toFixed(2)}" y1="${margin.top}" x2="${px.toFixed(2)}" y2="${margin.top + plotHeight}" class="plot-gridline"/>`
    );
  }
  for (const tick of yTicks) {
    const py = yToPx(tick);
    if (py < margin.top - 0.1 || py > margin.top + plotHeight + 0.1) continue;
    parts.push(
      `<line x1="${margin.left}" y1="${py.toFixed(2)}" x2="${margin.left + plotWidth}" y2="${py.toFixed(2)}" class="plot-gridline"/>`
    );
  }

  // Заливки под графиками/между графиком и прямой
  const shadeList = spec.shades || [];
  for (const shade of shadeList) {
    const a = shade.a ?? xmin;
    const b = shade.b ?? xmax;
    const baseline = shade.baseline ?? 0;
    const samples = 140;
    const upper = [];
    const lower = [];
    const fn = compileFunction(shade.f);
    for (let i = 0; i <= samples; i += 1) {
      const x = a + (b - a) * (i / samples);
      const y = fn(x);
      if (!Number.isFinite(y)) continue;
      upper.push([x, y]);
      lower.push([x, baseline]);
    }
    if (upper.length) {
      const path = [];
      upper.forEach(([x, y], index) => path.push(`${index === 0 ? 'M' : 'L'}${xToPx(x).toFixed(2)} ${yToPx(y).toFixed(2)}`));
      lower
        .slice()
        .reverse()
        .forEach(([x, y]) => path.push(`L${xToPx(x).toFixed(2)} ${yToPx(y).toFixed(2)}`));
      path.push('Z');
      parts.push(
        `<path d="${path.join(' ')}" class="plot-shade" style="fill:${shade.fill || 'var(--graph-shade)'};opacity:${shade.opacity ?? 0.28};" clip-path="url(#${id}-clip)"/>`
      );
    }
  }

  // Вертикальные и горизонтальные пунктирные линии
  for (const line of spec.vlines || []) {
    const px = xToPx(line.x);
    parts.push(
      `<line x1="${px.toFixed(2)}" y1="${margin.top}" x2="${px.toFixed(2)}" y2="${margin.top + plotHeight}" class="plot-guide"${line.label ? ` data-label="${esc(line.label)}"` : ''}/>`
    );
    if (line.label) {
      parts.push(
        `<text x="${(px + 6).toFixed(2)}" y="${(margin.top + 16).toFixed(2)}" class="plot-note">${esc(line.label)}</text>`
      );
    }
  }
  for (const line of spec.hlines || []) {
    const py = yToPx(line.y);
    parts.push(
      `<line x1="${margin.left}" y1="${py.toFixed(2)}" x2="${margin.left + plotWidth}" y2="${py.toFixed(2)}" class="plot-guide"/>`
    );
    if (line.label) {
      parts.push(
        `<text x="${(margin.left + 7).toFixed(2)}" y="${(py - 6).toFixed(2)}" class="plot-note">${esc(line.label)}</text>`
      );
    }
  }

  // Кривые
  const curves = spec.curves || [];
  let legendIndex = 0;
  const legendItems = [];
  for (const curve of curves) {
    const fn = compileFunction(curve.f);
    const segments = sampleCurve(fn, xmin, xmax, ymin, ymax, curve.samples || 1400);
    const d = pathFromSamples(segments, xToPx, yToPx);
    if (!d) continue;
    const color = curve.color || 'var(--graph-1)';
    const widthValue = curve.width || 2.6;
    const dash = curve.dash ? ` stroke-dasharray="${curve.dash}"` : '';
    parts.push(
      `<path d="${d}" class="plot-curve" style="stroke:${color};stroke-width:${widthValue};"${dash} clip-path="url(#${id}-clip)"/>`
    );
    if (curve.label) {
      legendIndex += 1;
      legendItems.push({ label: curve.label, color, index: legendIndex });
    }
  }

  // Отрезки и прямые
  for (const segment of spec.segments || []) {
    const color = segment.color || 'var(--graph-2)';
    const dash = segment.dash ? ` stroke-dasharray="${segment.dash}"` : '';
    parts.push(
      `<line x1="${xToPx(segment.from[0]).toFixed(2)}" y1="${yToPx(segment.from[1]).toFixed(2)}" x2="${xToPx(segment.to[0]).toFixed(2)}" y2="${yToPx(segment.to[1]).toFixed(2)}" class="plot-segment" style="stroke:${color};"${dash}/>`
    );
  }

  // Точки
  for (const point of spec.points || []) {
    const [x, y] = Array.isArray(point) ? point : [point.x, point.y];
    const label = Array.isArray(point) ? null : point.label;
    const px = xToPx(x);
    const py = yToPx(y);
    parts.push(
      `<circle cx="${px.toFixed(2)}" cy="${py.toFixed(2)}" r="${point.r || 4.5}" class="plot-point" style="fill:${point.color || 'var(--graph-2)'}"/>`
    );
    if (label) {
      const anchor = point.anchor || 'start';
      const dx = point.dx ?? 8;
      const dy = point.dy ?? -8;
      parts.push(
        `<text x="${(px + dx).toFixed(2)}" y="${(py + dy).toFixed(2)}" class="plot-label" text-anchor="${anchor}">${esc(label)}</text>`
      );
    }
  }

  // Оси
  const xAxisY = yToPx(Math.min(Math.max(0, ymin), ymax));
  const yAxisX = xToPx(Math.min(Math.max(0, xmin), xmax));
  parts.push(
    `<line x1="${margin.left}" y1="${xAxisY.toFixed(2)}" x2="${margin.left + plotWidth}" y2="${xAxisY.toFixed(2)}" class="plot-axis"/>`
  );
  parts.push(
    `<line x1="${yAxisX.toFixed(2)}" y1="${margin.top}" x2="${yAxisX.toFixed(2)}" y2="${margin.top + plotHeight}" class="plot-axis"/>`
  );
  // Стрелки осей
  parts.push(`<polygon points="${(margin.left + plotWidth - 9)},${(xAxisY - 4).toFixed(2)} ${(margin.left + plotWidth)},${xAxisY.toFixed(2)} ${(margin.left + plotWidth - 9)},${(xAxisY + 4).toFixed(2)}" class="plot-arrow"/>`);
  parts.push(`<polygon points="${(yAxisX - 4).toFixed(2)},${margin.top + 9} ${yAxisX.toFixed(2)},${margin.top} ${(yAxisX + 4).toFixed(2)},${margin.top + 9}" class="plot-arrow"/>`);

  // Подписи осей
  parts.push(
    `<text x="${margin.left + plotWidth - 8}" y="${(xAxisY - 12).toFixed(2)}" class="plot-axis-name" text-anchor="end">x</text>`
  );
  parts.push(
    `<text x="${(yAxisX + 12).toFixed(2)}" y="${margin.top + 10}" class="plot-axis-name">y</text>`
  );

  // Деления и числа
  for (const tick of xTicks) {
    const px = xToPx(tick);
    if (px < margin.left - 0.1 || px > width - margin.right + 0.1) continue;
    parts.push(
      `<line x1="${px.toFixed(2)}" y1="${xAxisY}" x2="${px.toFixed(2)}" y2="${(xAxisY + 4).toFixed(2)}" class="plot-axis"/>`
    );
    if (Math.abs(tick) > 1e-9) {
      parts.push(
        `<text x="${px.toFixed(2)}" y="${(margin.top + plotHeight + 20).toFixed(2)}" class="plot-tick" text-anchor="middle">${esc(xTickFormat(tick))}</text>`
      );
    }
  }
  for (const tick of yTicks) {
    const py = yToPx(tick);
    if (py < margin.top - 0.1 || py > margin.top + plotHeight + 0.1) continue;
    parts.push(
      `<line x1="${yAxisX}" y1="${py.toFixed(2)}" x2="${(yAxisX - 4).toFixed(2)}" y2="${py.toFixed(2)}" class="plot-axis"/>`
    );
    if (Math.abs(tick) > 1e-9) {
      parts.push(
        `<text x="${(margin.left - 8).toFixed(2)}" y="${(py + 4).toFixed(2)}" class="plot-tick" text-anchor="end">${esc(yTickFormat(tick))}</text>`
      );
    }
  }
  if (xmin <= 0 && xmax >= 0 && ymin <= 0 && ymax >= 0) {
    parts.push(
      `<text x="${(yAxisX - 7).toFixed(2)}" y="${(xAxisY + 17).toFixed(2)}" class="plot-tick" text-anchor="end">0</text>`
    );
  }

  // Легенда
  if (legendItems.length && spec.legend !== false) {
    const boxWidth = Math.min(190, Math.max(...legendItems.map((item) => item.label.length * 7 + 32)));
    const boxHeight = 18 + legendItems.length * 18;
    const boxX = margin.left + plotWidth - boxWidth - 8;
    const boxY = margin.top + 8;
    parts.push(
      `<rect x="${boxX.toFixed(2)}" y="${boxY.toFixed(2)}" width="${boxWidth}" height="${boxHeight}" rx="7" class="plot-legend-bg"/>`
    );
    legendItems.forEach((item, index) => {
      const y = boxY + 23 + index * 18;
      parts.push(
        `<line x1="${(boxX + 10).toFixed(2)}" y1="${y.toFixed(2)}" x2="${(boxX + 29).toFixed(2)}" y2="${y.toFixed(2)}" class="plot-legend-line" style="stroke:${item.color};"/>`
      );
      parts.push(
        `<text x="${(boxX + 36).toFixed(2)}" y="${(y + 4).toFixed(2)}" class="plot-legend-text">${esc(item.label)}</text>`
      );
    });
  }

  parts.push('</svg>');
  return parts.join('');
}

function multiFigure(specs, options = {}) {
  const columns = options.columns || 2;
  const items = specs
    .map(
      (spec) =>
        `<div class="plot-grid-item">${plotSVG(
          { ...spec, width: spec.width || options.width || 360, height: spec.height || options.height || 260 },
          { compact: spec.compact ?? options.compact ?? false }
        )}${spec.caption ? `<p class="plot-mini-caption">${esc(spec.caption)}</p>` : ''}</div>`
    )
    .join('');
  return `<div class="plot-grid" style="--plot-cols:${columns};">${items}</div>`;
}

module.exports = { plotSVG, multiFigure, esc, formatNumber };

