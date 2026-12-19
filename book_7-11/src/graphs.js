const { plotSVG, multiFigure, esc } = require('./plot');
const { staticDiagrams, wrapFigure } = require('./diagrams');

function chart(spec, caption) {
  return wrapFigure({
    caption,
    className: 'graph-figure',
    svg: plotSVG(spec)
  });
}

function multi(specs, caption, options = {}) {
  return `<figure class="figure graph-figure graph-figure--multi">
${multiFigure(specs, options)}
<figcaption>${esc(caption)}</figcaption>
</figure>`;
}

function piLabel(value) {
  const k = Math.round(value / (Math.PI / 2));
  const labels = {
    '-4': '−2π',
    '-3': '−3π/2',
    '-2': '−π',
    '-1': '−π/2',
    0: '0',
    1: 'π/2',
    2: 'π',
    3: '3π/2',
    4: '2π'
  };
  return labels[String(k)] ?? '';
}

const graphFigures = {
  'quadratic-cases': multi(
    [
      {
        ariaLabel: 'Парабола с двумя точками пересечения с осью x',
        caption: 'D > 0: два корня',
        xmin: -3,
        xmax: 3,
        ymin: -4,
        ymax: 4,
        curves: [{ f: 'x*x - 3', color: 'var(--graph-1)', label: '' }],
        points: [
          { x: -Math.sqrt(3), y: 0, label: 'x₁', dx: -8, dy: 18, anchor: 'middle' },
          { x: Math.sqrt(3), y: 0, label: 'x₂', dx: 8, dy: 18, anchor: 'middle' }
        ],
        legend: false,
        width: 310,
        height: 235,
        compact: true
      },
      {
        ariaLabel: 'Парабола, касающаяся оси x в одной точке',
        caption: 'D = 0: один корень',
        xmin: -2,
        xmax: 4,
        ymin: -1,
        ymax: 5,
        curves: [{ f: '(x - 1)*(x - 1)', color: 'var(--graph-2)', label: '' }],
        points: [{ x: 1, y: 0, label: 'x₀', dx: 0, dy: 20, anchor: 'middle' }],
        legend: false,
        width: 310,
        height: 235,
        compact: true
      },
      {
        ariaLabel: 'Парабола, не пересекающая ось x',
        caption: 'D < 0: действительных корней нет',
        xmin: -3,
        xmax: 3,
        ymin: -1,
        ymax: 8,
        curves: [{ f: 'x*x + 1', color: 'var(--graph-3)', label: '' }],
        points: [],
        legend: false,
        width: 310,
        height: 235,
        compact: true
      }
    ],
    'Расположение параболы y = ax² + bx + c относительно оси x в зависимости от знака дискриминанта.',
    { columns: 3, width: 310, height: 235 }
  ),

  'inequality-parabola': chart(
    {
      ariaLabel: 'Парабола и закрашенная область решений квадратного неравенства',
      xmin: -2.5,
      xmax: 3.5,
      ymin: -3.5,
      ymax: 4,
      curves: [{ f: 'x*x - x - 2', color: 'var(--graph-1)', label: '' }],
      shades: [
        {
          f: 'x*x - x - 2',
          a: -1,
          b: 2,
          baseline: 0,
          fill: 'var(--graph-2)',
          opacity: 0.26
        }
      ],
      points: [
        { x: -1, y: 0, label: '−1', dx: 0, dy: 20, anchor: 'middle' },
        { x: 2, y: 0, label: '2', dx: 0, dy: 20, anchor: 'middle' }
      ],
      xTicks: [-2, -1, 0, 1, 2, 3],
      yTicks: [-2, 0, 2, 4],
      legend: false
    },
    'Решение неравенства x² − x − 2 < 0: значения функции отрицательны между корнями −1 и 2, поэтому x ∈ (−1; 2).'
  ),

  'function-transformations': multi(
    [
      {
        ariaLabel: 'График функции y равно x в квадрате',
        caption: 'y = x² — исходный график',
        xmin: -2.5,
        xmax: 4.5,
        ymin: -2,
        ymax: 7,
        curves: [{ f: 'x*x', color: 'var(--graph-1)' }],
        legend: false,
        width: 340,
        height: 245,
        compact: true
      },
      {
        ariaLabel: 'График функции y равно x минус два в квадрате',
        caption: 'y = (x − 2)² — сдвиг на 2 вправо',
        xmin: -1.5,
        xmax: 5.5,
        ymin: -2,
        ymax: 7,
        curves: [{ f: '(x - 2)*(x - 2)', color: 'var(--graph-2)' }],
        legend: false,
        width: 340,
        height: 245,
        compact: true
      },
      {
        ariaLabel: 'График функции y равно x в квадрате плюс один',
        caption: 'y = x² + 1 — сдвиг на 1 вверх',
        xmin: -2.5,
        xmax: 2.5,
        ymin: -1,
        ymax: 7,
        curves: [{ f: 'x*x + 1', color: 'var(--graph-3)' }],
        legend: false,
        width: 340,
        height: 245,
        compact: true
      },
      {
        ariaLabel: 'График функции y равно x минус два в квадрате плюс один',
        caption: 'y = (x − 2)² + 1 — два сдвига',
        xmin: -1.5,
        xmax: 5.5,
        ymin: -1,
        ymax: 7,
        curves: [{ f: '(x - 2)*(x - 2) + 1', color: 'var(--graph-4)' }],
        legend: false,
        width: 340,
        height: 245,
        compact: true
      }
    ],
    'Преобразования графика квадратичной функции: горизонтальный и вертикальный сдвиги. При записи f(x − a) + b график переносится на a вправо и на b вверх.',
    { columns: 2, width: 340, height: 245 }
  ),

  'function-family': multi(
    [
      {
        ariaLabel: 'График линейной функции y равно x',
        caption: 'y = x',
        xmin: -4,
        xmax: 4,
        ymin: -4,
        ymax: 4,
        curves: [{ f: 'x', color: 'var(--graph-1)' }],
        legend: false,
        width: 320,
        height: 235,
        compact: true
      },
      {
        ariaLabel: 'График квадратичной функции y равно x в квадрате',
        caption: 'y = x²',
        xmin: -3.5,
        xmax: 3.5,
        ymin: -2,
        ymax: 8,
        curves: [{ f: 'x*x', color: 'var(--graph-2)' }],
        legend: false,
        width: 320,
        height: 235,
        compact: true
      },
      {
        ariaLabel: 'График функции квадратный корень из x',
        caption: 'y = √x',
        xmin: -1,
        xmax: 6,
        ymin: -1,
        ymax: 4,
        curves: [{ f: 'sqrt(x)', color: 'var(--graph-3)' }],
        legend: false,
        width: 320,
        height: 235,
        compact: true
      },
      {
        ariaLabel: 'График обратной пропорциональности y равно один делить на x',
        caption: 'y = 1/x',
        xmin: -4,
        xmax: 4,
        ymin: -4,
        ymax: 4,
        curves: [{ f: '1/x', color: 'var(--graph-4)' }],
        legend: false,
        width: 320,
        height: 235,
        compact: true
      }
    ],
    'Базовые элементарные функции, которые полезно узнавать по форме графика: линейная, квадратичная, корень, обратная пропорциональность.',
    { columns: 2, width: 320, height: 235 }
  ),

  'sequence-graphs': multi(
    [
      {
        ariaLabel: 'Точки арифметической прогрессии на прямой',
        caption: 'Арифметическая прогрессия: точки на прямой',
        xmin: 0.5,
        xmax: 5.5,
        ymin: 0,
        ymax: 13,
        curves: [{ f: '2*x + 1', color: 'var(--graph-1)', dash: '5 5', width: 1.6 }],
        points: [
          { x: 1, y: 3, r: 5, color: 'var(--graph-1)' },
          { x: 2, y: 5, r: 5, color: 'var(--graph-1)' },
          { x: 3, y: 7, r: 5, color: 'var(--graph-1)' },
          { x: 4, y: 9, r: 5, color: 'var(--graph-1)' },
          { x: 5, y: 11, r: 5, color: 'var(--graph-1)' }
        ],
        xTicks: [1, 2, 3, 4, 5],
        yTicks: [0, 4, 8, 12],
        legend: false,
        width: 340,
        height: 250,
        compact: true
      },
      {
        ariaLabel: 'Точки геометрической прогрессии на экспоненте',
        caption: 'Геометрическая прогрессия: точки на экспоненте',
        xmin: 0.5,
        xmax: 5.5,
        ymin: 0,
        ymax: 17,
        curves: [{ f: 'pow(2, x - 1)', color: 'var(--graph-2)', dash: '5 5', width: 1.6 }],
        points: [
          { x: 1, y: 1, r: 5, color: 'var(--graph-2)' },
          { x: 2, y: 2, r: 5, color: 'var(--graph-2)' },
          { x: 3, y: 4, r: 5, color: 'var(--graph-2)' },
          { x: 4, y: 8, r: 5, color: 'var(--graph-2)' },
          { x: 5, y: 16, r: 5, color: 'var(--graph-2)' }
        ],
        xTicks: [1, 2, 3, 4, 5],
        yTicks: [0, 5, 10, 15],
        legend: false,
        width: 340,
        height: 250,
        compact: true
      }
    ],
    'Дискретные графики последовательностей. Арифметическая прогрессия растёт линейно, геометрическая — экспоненциально.',
    { columns: 2, width: 340, height: 250 }
  ),

  'sine-cosine': chart(
    {
      ariaLabel: 'Графики синуса и косинуса на отрезке от минус двух пи до двух пи',
      xmin: -2 * Math.PI,
      xmax: 2 * Math.PI,
      ymin: -1.55,
      ymax: 1.55,
      curves: [
        { f: 'sin(x)', color: 'var(--graph-1)', label: 'y = sin x' },
        { f: 'cos(x)', color: 'var(--graph-2)', label: 'y = cos x' }
      ],
      xTicks: [
        -2 * Math.PI,
        -1.5 * Math.PI,
        -Math.PI,
        -0.5 * Math.PI,
        0,
        0.5 * Math.PI,
        Math.PI,
        1.5 * Math.PI,
        2 * Math.PI
      ],
      xTickFormat: piLabel,
      yTicks: [-1, 0, 1],
      ymin: -1.55,
      ymax: 1.55
    },
    'Графики y = sin x и y = cos x. Обе функции периодичны с периодом 2π и принимают значения от −1 до 1.'
  ),

  'exp-log': chart(
    {
      ariaLabel: 'Графики показательной функции с основанием два и логарифмической функции, симметричные относительно прямой y равно x',
      xmin: -3,
      xmax: 5,
      ymin: -3,
      ymax: 5,
      curves: [
        { f: 'pow(2, x)', color: 'var(--graph-1)', label: 'y = 2ˣ' },
        { f: 'log2(x)', color: 'var(--graph-2)', label: 'y = log₂ x' },
        { f: 'x', color: 'var(--graph-muted)', label: 'y = x', dash: '5 5', width: 1.6 }
      ],
      points: [{ x: 1, y: 0, label: '(1; 0)', dx: 8, dy: 20 }],
      legend: true
    },
    'Показательная и логарифмическая функции с одним основанием взаимно обратны: их графики симметричны относительно прямой y = x.'
  ),

  'derivative-secant': chart(
    {
      ariaLabel: 'График функции x в квадрате, секущая и касательная',
      xmin: -0.6,
      xmax: 3.1,
      ymin: -1,
      ymax: 5.2,
      curves: [{ f: 'x*x', color: 'var(--graph-1)' }],
      segments: [
        { from: [1, 1], to: [2, 4], color: 'var(--graph-2)', dash: '7 5' },
        { from: [0.6, 0.2], to: [2.2, 3.4], color: 'var(--graph-3)' }
      ],
      points: [
        { x: 1, y: 1, label: 'A', dx: -5, dy: 20, anchor: 'end', color: 'var(--graph-2)' },
        { x: 2, y: 4, label: 'B', dx: 8, dy: -8, color: 'var(--graph-2)' }
      ],
      legend: false
    },
    'Секущая AB (штриховая) и касательная в точке A (цветная) к графику y = x². При приближении B к A угловой коэффициент секущей стремится к f′(1) = 2.'
  ),

  'integral-area': chart(
    {
      ariaLabel: 'Криволинейная трапеция под графиком функции',
      xmin: 0,
      xmax: 3.2,
      ymin: 0,
      ymax: 4.6,
      curves: [{ f: '0.4*x*x + 1', color: 'var(--graph-1)' }],
      shades: [
        {
          f: '0.4*x*x + 1',
          a: 0,
          b: 2,
          baseline: 0,
          fill: 'var(--graph-2)',
          opacity: 0.25
        }
      ],
      points: [
        { x: 0, y: 1, r: 4.5, color: 'var(--graph-2)' },
        { x: 2, y: 2.6, r: 4.5, color: 'var(--graph-2)' }
      ],
      legend: false
    },
    'Криволинейная трапеция под графиком y = 0,4x² + 1 на отрезке [0; 2]. Её площадь равна определённому интегралу от 0 до 2 и вычисляется по формуле Ньютона — Лейбница.'
  ),

  'analytic-line': chart(
    {
      ariaLabel: 'Прямая и окружность на координатной плоскости',
      xmin: -1,
      xmax: 5,
      ymin: -2.2,
      ymax: 4.2,
      curves: [
        { f: '2*x - 1', color: 'var(--graph-1)', label: 'y = 2x − 1' },
        { f: '1 + sqrt(4 - (x-2)*(x-2))', color: 'var(--graph-2)', label: 'окружность' },
        { f: '1 - sqrt(4 - (x-2)*(x-2))', color: 'var(--graph-2)' }
      ],
      points: [
        { x: 2, y: 1, label: 'O', dx: 0, dy: 20, anchor: 'middle', color: 'var(--graph-2)' },
        { x: 0.4, y: -0.2, r: 4, color: 'var(--graph-3)' },
        { x: 2, y: 3, r: 4, color: 'var(--graph-3)' }
      ],
      xTicks: [-1, 0, 1, 2, 3, 4, 5],
      yTicks: [-2, 0, 2, 4]
    },
    'Прямая y = 2x − 1 и окружность (x − 2)² + (y − 1)² = 4. Они пересекаются в точках (0,4; −0,2) и (2; 3).'
  ),

  'motion-graph': chart(
    {
      ariaLabel: 'Графики движения двух автомобилей',
      xmin: 0,
      xmax: 6,
      ymin: 0,
      ymax: 360,
      curves: [
        { f: '50*x', color: 'var(--graph-1)', label: 'v = 50 км/ч' },
        { f: '60*(x - 0.8)', color: 'var(--graph-2)', label: 'v = 60 км/ч' }
      ],
      points: [{ x: 4.8, y: 240, label: 'встреча', dx: 8, dy: -10, color: 'var(--graph-3)' }],
      xTicks: [0, 1, 2, 3, 4, 5, 6],
      yTicks: [0, 60, 120, 180, 240, 300, 360]
    },
    'Графики расстояния от пункта отправления: первый автомобиль выехал в момент 0 со скоростью 50 км/ч, второй — через 0,8 ч со скоростью 60 км/ч. Второй догонит первого через 4,8 ч после старта первого, на расстоянии 240 км.'
  ),

  'appendix-functions': multi(
    [
      {
        ariaLabel: 'График линейной функции',
        caption: 'y = x',
        xmin: -4,
        xmax: 4,
        ymin: -4,
        ymax: 4,
        curves: [{ f: 'x', color: 'var(--graph-1)' }],
        legend: false,
        width: 300,
        height: 220,
        compact: true
      },
      {
        ariaLabel: 'График квадратичной функции',
        caption: 'y = x²',
        xmin: -3.5,
        xmax: 3.5,
        ymin: -2,
        ymax: 8,
        curves: [{ f: 'x*x', color: 'var(--graph-2)' }],
        legend: false,
        width: 300,
        height: 220,
        compact: true
      },
      {
        ariaLabel: 'График кубической функции',
        caption: 'y = x³',
        xmin: -2.3,
        xmax: 2.3,
        ymin: -7,
        ymax: 7,
        curves: [{ f: 'x*x*x', color: 'var(--graph-3)' }],
        legend: false,
        width: 300,
        height: 220,
        compact: true
      },
      {
        ariaLabel: 'График квадратного корня',
        caption: 'y = √x',
        xmin: -1,
        xmax: 6,
        ymin: -1,
        ymax: 4,
        curves: [{ f: 'sqrt(x)', color: 'var(--graph-4)' }],
        legend: false,
        width: 300,
        height: 220,
        compact: true
      },
      {
        ariaLabel: 'График обратной пропорциональности',
        caption: 'y = 1/x',
        xmin: -4,
        xmax: 4,
        ymin: -4,
        ymax: 4,
        curves: [{ f: '1/x', color: 'var(--graph-1)' }],
        legend: false,
        width: 300,
        height: 220,
        compact: true
      },
      {
        ariaLabel: 'График модуля',
        caption: 'y = |x|',
        xmin: -4,
        xmax: 4,
        ymin: -1,
        ymax: 5,
        curves: [{ f: 'abs(x)', color: 'var(--graph-2)' }],
        legend: false,
        width: 300,
        height: 220,
        compact: true
      }
    ],
    'Графическая шпаргалка: базовые алгебраические функции. По форме графика можно определить область определения, чётность, монотонность и поведение на бесконечности.',
    { columns: 3, width: 300, height: 220 }
  )
};

const figures = { ...staticDiagrams, ...graphFigures };

module.exports = { figures };
