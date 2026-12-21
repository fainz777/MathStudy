// Статические геометрические и схематические SVG-иллюстрации.

const { esc } = require('./plot');

function wrapFigure({ title, caption, svg, className = 'diagram-figure' }) {
  return `<figure class="figure ${className}">
${svg}
<figcaption>${esc(caption)}</figcaption>
</figure>`;
}

function numberLineSVG() {
  const xmin = -5;
  const xmax = 5;
  const left = 72;
  const right = 588;
  const y = 108;
  const toX = (value) => left + ((value - xmin) / (xmax - xmin)) * (right - left);
  const ticks = [];
  for (let t = xmin; t <= xmax; t += 1) {
    const x = toX(t);
    ticks.push(
      `<line x1="${x}" y1="${y - 7}" x2="${x}" y2="${y + 7}" class="d-stroke"/>` +
        `<text x="${x}" y="${y + 30}" class="d-small" text-anchor="middle">${String(t).replace('-', '−')}</text>`
    );
  }
  const start = toX(-1);
  const end = toX(3);
  return `<svg class="diagram-svg" viewBox="0 0 660 205" role="img" aria-label="Числовая прямая с промежутком от минус одного до трёх" xmlns="http://www.w3.org/2000/svg">
  <title>Числовая прямая и промежуток [−1; 3]</title>
  <line x1="${left - 12}" y1="${y}" x2="${right + 12}" y2="${y}" class="d-stroke"/>
  <polygon points="${right + 12},${y} ${right + 2},${y - 6} ${right + 2},${y + 6}" class="d-arrow"/>
  <text x="${right + 20}" y="${y - 12}" class="d-label">x</text>
  ${ticks.join('\n')}
  <line x1="${start}" y1="${y}" x2="${end}" y2="${y}" class="d-interval"/>
  <circle cx="${start}" cy="${y}" r="7" class="d-point"/>
  <circle cx="${end}" cy="${y}" r="7" class="d-point"/>
  <text x="${(start + end) / 2}" y="${y - 24}" class="d-label" style="fill:var(--graph-1)" text-anchor="middle">[−1; 3]</text>
  <circle cx="${toX(1.5)}" cy="${y}" r="4.5" class="d-point-secondary"/>
  <text x="${toX(1.5)}" y="${y + 55}" class="d-small" text-anchor="middle">1,5</text>
</svg>`;
}

const staticDiagrams = {
  venn: wrapFigure({
    title: 'Диаграмма Венна',
    caption:
      'Диаграмма Венна для трёх множеств A, B и C внутри универсального множества U. Области пересечения показывают элементы, принадлежащие одновременно нескольким множествам.',
    svg: `<svg class="diagram-svg" viewBox="0 0 540 350" role="img" aria-label="Диаграмма Венна с тремя пересекающимися множествами" xmlns="http://www.w3.org/2000/svg">
  <title>Диаграмма Венна</title>
  <rect x="28" y="20" width="484" height="310" rx="18" class="d-universe"/>
  <text x="52" y="50" class="d-label d-muted">U</text>
  <circle cx="220" cy="145" r="98" class="d-set d-set-a"/>
  <circle cx="320" cy="145" r="98" class="d-set d-set-b"/>
  <circle cx="270" cy="230" r="98" class="d-set d-set-c"/>
  <text x="120" y="82" class="d-label">A</text>
  <text x="420" y="82" class="d-label">B</text>
  <text x="270" y="318" class="d-label">C</text>
</svg>`
  }),

  'number-line': wrapFigure({
    title: 'Числовая прямая',
    caption:
      'Числовая прямая: закрашенный промежуток [−1; 3] и отмеченная точка 1,5. Длина промежутка равна 4.',
    svg: numberLineSVG()
  }),

  'square-identity': wrapFigure({
    title: 'Квадрат суммы',
    caption:
      'Геометрическая иллюстрация формулы (a + b)² = a² + 2ab + b²: квадрат со стороной a + b разбит на два квадрата и два одинаковых прямоугольника.',
    svg: `<svg class="diagram-svg" viewBox="0 0 580 500" role="img" aria-label="Квадрат со стороной a плюс b, разбитый на четыре части" xmlns="http://www.w3.org/2000/svg">
  <title>Геометрическая иллюстрация квадрата суммы</title>
  <rect x="110" y="48" width="200" height="200" class="d-area-a"/>
  <rect x="310" y="48" width="160" height="200" class="d-area-b"/>
  <rect x="110" y="248" width="200" height="160" class="d-area-b"/>
  <rect x="310" y="248" width="160" height="160" class="d-area-c"/>
  <rect x="110" y="48" width="360" height="360" class="d-stroke"/>
  <line x1="310" y1="48" x2="310" y2="408" class="d-stroke-soft"/>
  <line x1="110" y1="248" x2="470" y2="248" class="d-stroke-soft"/>
  <text x="210" y="158" class="d-formula" text-anchor="middle">a²</text>
  <text x="390" y="158" class="d-formula" text-anchor="middle">ab</text>
  <text x="210" y="338" class="d-formula" text-anchor="middle">ab</text>
  <text x="390" y="338" class="d-formula" text-anchor="middle">b²</text>
  <text x="210" y="438" class="d-label" text-anchor="middle">a</text>
  <text x="390" y="438" class="d-label" text-anchor="middle">b</text>
  <text x="290" y="472" class="d-label" text-anchor="middle">a + b</text>
  <text x="84" y="158" class="d-label" text-anchor="middle">a</text>
  <text x="84" y="338" class="d-label" text-anchor="middle">b</text>
  <text x="58" y="248" class="d-label" text-anchor="middle" transform="rotate(-90 58 248)">a + b</text>
</svg>`
  }),

  'unit-circle': wrapFigure({
    title: 'Единичная окружность',
    caption:
      'Единичная окружность: косинус угла α — абсцисса точки P, синус — её ордината. Знаки функций определяются четвертью.',
    svg: `<svg class="diagram-svg" viewBox="0 0 620 470" role="img" aria-label="Единичная окружность с углом альфа и проекциями точки P" xmlns="http://www.w3.org/2000/svg">
  <title>Единичная окружность</title>
  <line x1="60" y1="230" x2="560" y2="230" class="d-stroke"/>
  <line x1="300" y1="380" x2="300" y2="55" class="d-stroke"/>
  <polygon points="560,230 549,224 549,236" class="d-arrow"/>
  <polygon points="300,55 294,66 306,66" class="d-arrow"/>
  <text x="572" y="224" class="d-label">x</text>
  <text x="312" y="52" class="d-label">y</text>
  <circle cx="300" cy="230" r="160" class="d-stroke-strong"/>
  <line x1="300" y1="230" x2="438.56" y2="150" class="d-accent"/>
  <line x1="438.56" y1="150" x2="438.56" y2="230" class="d-dash-accent"/>
  <line x1="438.56" y1="150" x2="300" y2="150" class="d-dash-accent"/>
  <path d="M 361.7 230 A 61.7 61.7 0 0 0 353.5 199.2" class="d-accent-thin"/>
  <circle cx="438.56" cy="150" r="5.5" class="d-point"/>
  <circle cx="300" cy="230" r="4" class="d-point-secondary"/>
  <text x="449" y="143" class="d-label">P</text>
  <text x="378" y="182" class="d-small d-accent">α</text>
  <text x="369" y="260" class="d-small">cos α</text>
  <text x="310" y="143" class="d-small">sin α</text>
  <text x="464" y="226" class="d-small">1</text>
  <text x="132" y="226" class="d-small">−1</text>
  <text x="304" y="72" class="d-small">1</text>
  <text x="304" y="404" class="d-small">−1</text>
  <text x="392" y="98" class="d-small d-muted">I</text>
  <text x="188" y="98" class="d-small d-muted">II</text>
  <text x="188" y="370" class="d-small d-muted">III</text>
  <text x="392" y="370" class="d-small d-muted">IV</text>
</svg>`
  }),

  'triangle-elements': wrapFigure({
    title: 'Элементы треугольника',
    caption:
      'Треугольник ABC: стороны a = BC, b = AC, c = AB; углы α, β, γ при соответствующих вершинах. Против большей стороны лежит больший угол.',
    svg: `<svg class="diagram-svg" viewBox="0 0 560 360" role="img" aria-label="Треугольник с обозначенными сторонами и углами" xmlns="http://www.w3.org/2000/svg">
  <title>Элементы треугольника</title>
  <polygon points="80,300 470,300 240,60" class="d-triangle"/>
  <circle cx="80" cy="300" r="4" class="d-point"/>
  <circle cx="470" cy="300" r="4" class="d-point"/>
  <circle cx="240" cy="60" r="4" class="d-point"/>
  <text x="64" y="324" class="d-label">A</text>
  <text x="484" y="324" class="d-label">B</text>
  <text x="240" y="46" class="d-label">C</text>
  <text x="366" y="190" class="d-label">a</text>
  <text x="142" y="190" class="d-label">b</text>
  <text x="275" y="324" class="d-label">c</text>
  <text x="112" y="280" class="d-accent">α</text>
  <text x="430" y="280" class="d-accent">β</text>
  <text x="240" y="106" class="d-accent">γ</text>
  <path d="M 104 300 A 24 24 0 0 1 118 280" class="d-accent-thin"/>
  <path d="M 446 300 A 24 24 0 0 0 432 280" class="d-accent-thin"/>
  <path d="M 226 86 A 26 26 0 0 1 250 86" class="d-accent-thin"/>
</svg>`
  }),

  'circle-angles': wrapFigure({
    title: 'Вписанный и центральный углы',
    caption:
      'Центральный угол AOB и вписанный угол ACB опираются на одну и ту же дугу AB. Центральный угол всегда в два раза больше вписанного: ∠AOB = 2∠ACB.',
    svg: `<svg class="diagram-svg" viewBox="0 0 560 390" role="img" aria-label="Окружность с центральным и вписанным углами, опирающимися на одну дугу" xmlns="http://www.w3.org/2000/svg">
  <title>Центральный и вписанный углы</title>
  <circle cx="280" cy="190" r="140" class="d-stroke-strong"/>
  <path d="M 148.4 237.9 A 140 140 0 0 0 411.6 237.9" class="d-accent-thin"/>
  <line x1="280" y1="190" x2="148.4" y2="237.9" class="d-accent"/>
  <line x1="280" y1="190" x2="411.6" y2="237.9" class="d-accent"/>
  <line x1="280" y1="50" x2="148.4" y2="237.9" class="d-stroke"/>
  <line x1="280" y1="50" x2="411.6" y2="237.9" class="d-stroke"/>
  <circle cx="280" cy="190" r="4" class="d-point-secondary"/>
  <circle cx="148.4" cy="237.9" r="5" class="d-point"/>
  <circle cx="411.6" cy="237.9" r="5" class="d-point"/>
  <circle cx="280" cy="50" r="5" class="d-point"/>
  <text x="264" y="184" class="d-label">O</text>
  <text x="124" y="252" class="d-label">A</text>
  <text x="420" y="252" class="d-label">B</text>
  <text x="280" y="36" class="d-label">C</text>
  <text x="278" y="218" class="d-accent">α</text>
  <text x="280" y="98" class="d-accent">β</text>
</svg>`
  }),

  quadrilaterals: wrapFigure({
    title: 'Параллелограмм и трапеция',
    caption:
      'Параллелограмм (слева) имеет попарно параллельные противоположные стороны; трапеция (справа) — ровно одну пару параллельных сторон, их называют основаниями.',
    svg: `<svg class="diagram-svg" viewBox="0 0 700 320" role="img" aria-label="Параллелограмм и трапеция с обозначениями вершин" xmlns="http://www.w3.org/2000/svg">
  <title>Параллелограмм и трапеция</title>
  <polygon points="60,250 260,250 330,105 130,105" class="d-triangle"/>
  <polygon points="430,250 670,250 620,105 480,105" class="d-triangle"/>
  <text x="46" y="274" class="d-label">A</text>
  <text x="268" y="274" class="d-label">B</text>
  <text x="340" y="103" class="d-label">C</text>
  <text x="118" y="103" class="d-label">D</text>
  <text x="416" y="274" class="d-label">A</text>
  <text x="678" y="274" class="d-label">B</text>
  <text x="632" y="103" class="d-label">C</text>
  <text x="468" y="103" class="d-label">D</text>
  <text x="195" y="90" class="d-small">a</text>
  <text x="95" y="186" class="d-small">b</text>
  <text x="550" y="90" class="d-small">a</text>
  <text x="555" y="190" class="d-small">b</text>
</svg>`
  }),

  parallelepiped: wrapFigure({
    title: 'Параллелепипед',
    caption:
      'Прямоугольный параллелепипед. Сплошные линии изображают видимые рёбра, штриховые — невидимые. Объём равен abc, площадь поверхности — 2(ab + bc + ac).',
    svg: `<svg class="diagram-svg" viewBox="0 0 600 370" role="img" aria-label="Прямоугольный параллелепипед с обозначениями вершин" xmlns="http://www.w3.org/2000/svg">
  <title>Прямоугольный параллелепипед</title>
  <polygon points="100,280 360,280 460,230 200,230" class="d-face"/>
  <polygon points="100,280 360,280 360,120 100,120" class="d-face-light"/>
  <polygon points="360,280 460,230 460,70 360,120" class="d-face"/>
  <polygon points="100,120 360,120 460,70 200,70" class="d-face-light"/>
  <line x1="100" y1="280" x2="200" y2="230" class="d-dash"/>
  <line x1="200" y1="230" x2="460" y2="230" class="d-dash"/>
  <line x1="200" y1="230" x2="200" y2="70" class="d-dash"/>
  <line x1="100" y1="120" x2="360" y2="120" class="d-stroke"/>
  <line x1="360" y1="120" x2="360" y2="280" class="d-stroke"/>
  <line x1="100" y1="120" x2="100" y2="280" class="d-stroke"/>
  <line x1="360" y1="120" x2="460" y2="70" class="d-stroke"/>
  <line x1="460" y1="70" x2="460" y2="230" class="d-stroke"/>
  <line x1="100" y1="120" x2="200" y2="70" class="d-stroke"/>
  <line x1="200" y1="70" x2="460" y2="70" class="d-stroke"/>
  <text x="86" y="304" class="d-label">A</text>
  <text x="366" y="304" class="d-label">B</text>
  <text x="474" y="244" class="d-label">C</text>
  <text x="184" y="244" class="d-label">D</text>
  <text x="86" y="116" class="d-label">A₁</text>
  <text x="366" y="116" class="d-label">B₁</text>
  <text x="474" y="66" class="d-label">C₁</text>
  <text x="184" y="66" class="d-label">D₁</text>
</svg>`
  }),

  'pyramid-prism': wrapFigure({
    title: 'Призма и пирамида',
    caption:
      'Треугольная призма (слева) и четырёхугольная пирамида (справа). У призмы два параллельных основания, у пирамиды — одно основание и общая вершина.',
    svg: `<svg class="diagram-svg" viewBox="0 0 760 360" role="img" aria-label="Треугольная призма и четырёхугольная пирамида" xmlns="http://www.w3.org/2000/svg">
  <title>Призма и пирамида</title>
  <polygon points="60,285 250,285 170,225" class="d-face"/>
  <polygon points="60,285 250,285 250,130 60,130" class="d-face-light"/>
  <polygon points="250,285 170,225 170,70 250,130" class="d-face"/>
  <polygon points="60,130 250,130 170,70" class="d-face-light"/>
  <line x1="60" y1="285" x2="170" y2="225" class="d-dash"/>
  <line x1="60" y1="130" x2="170" y2="70" class="d-stroke"/>
  <line x1="170" y1="70" x2="250" y2="130" class="d-stroke"/>
  <line x1="170" y1="70" x2="170" y2="225" class="d-stroke"/>
  <text x="46" y="308" class="d-label">A</text>
  <text x="256" y="308" class="d-label">B</text>
  <text x="164" y="216" class="d-label">C</text>
  <text x="46" y="126" class="d-label">A₁</text>
  <text x="256" y="126" class="d-label">B₁</text>
  <text x="164" y="58" class="d-label">C₁</text>

  <line x1="470" y1="275" x2="525" y2="225" class="d-dash"/>
  <line x1="525" y1="225" x2="700" y2="275" class="d-dash"/>
  <line x1="470" y1="275" x2="610" y2="90" class="d-stroke"/>
  <line x1="610" y1="90" x2="700" y2="275" class="d-stroke"/>
  <line x1="470" y1="275" x2="700" y2="275" class="d-stroke"/>
  <line x1="610" y1="90" x2="525" y2="225" class="d-dash"/>
  <text x="455" y="296" class="d-label">A</text>
  <text x="706" y="296" class="d-label">B</text>
  <text x="704" y="225" class="d-label">C</text>
  <text x="512" y="218" class="d-label">D</text>
  <text x="606" y="76" class="d-label">S</text>
</svg>`
  }),

  'solids-revolution': wrapFigure({
    title: 'Тела вращения',
    caption:
      'Цилиндр, конус и шар. Объёмы: Vцил = πR²h, Vкон = ⅓πR²h, Vшара = 4/3πR³; площадь поверхности шара — 4πR².',
    svg: `<svg class="diagram-svg" viewBox="0 0 780 320" role="img" aria-label="Цилиндр, конус и шар" xmlns="http://www.w3.org/2000/svg">
  <title>Цилиндр, конус и шар</title>
  <ellipse cx="145" cy="78" rx="80" ry="23" class="d-stroke"/>
  <line x1="65" y1="78" x2="65" y2="232" class="d-stroke"/>
  <line x1="225" y1="78" x2="225" y2="232" class="d-stroke"/>
  <ellipse cx="145" cy="232" rx="80" ry="23" class="d-stroke"/>
  <line x1="145" y1="78" x2="145" y2="232" class="d-dash"/>
  <text x="153" y="166" class="d-small">h</text>
  <text x="145" y="50" class="d-small">R</text>
  <text x="145" y="306" class="d-label" text-anchor="middle">цилиндр</text>

  <ellipse cx="390" cy="232" rx="86" ry="24" class="d-stroke"/>
  <line x1="390" y1="60" x2="304" y2="232" class="d-stroke"/>
  <line x1="390" y1="60" x2="476" y2="232" class="d-stroke"/>
  <line x1="390" y1="60" x2="390" y2="232" class="d-dash"/>
  <text x="400" y="158" class="d-small">h</text>
  <text x="390" y="286" class="d-label" text-anchor="middle">конус</text>

  <circle cx="650" cy="155" r="96" class="d-stroke-strong"/>
  <ellipse cx="650" cy="155" rx="96" ry="30" class="d-dash"/>
  <ellipse cx="650" cy="155" rx="30" ry="96" class="d-dash"/>
  <line x1="650" y1="155" x2="746" y2="155" class="d-dash"/>
  <text x="700" y="145" class="d-small">R</text>
  <text x="650" y="292" class="d-label" text-anchor="middle">шар</text>
</svg>`
  }),

  'vector-addition': wrapFigure({
    title: 'Сложение векторов',
    caption:
      'Сложение векторов по правилу параллелограмма: если отложить векторы a и b от одной точки, то диагональ построенного на них параллелограмма изображает сумму a + b.',
    svg: `<svg class="diagram-svg" viewBox="0 0 560 390" role="img" aria-label="Сложение векторов по правилу параллелограмма" xmlns="http://www.w3.org/2000/svg">
  <title>Сложение векторов по правилу параллелограмма</title>
  <defs>
    <marker id="vec-arrow-a" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" class="d-arrow"/></marker>
    <marker id="vec-arrow-b" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" class="d-arrow"/></marker>
    <marker id="vec-arrow-c" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" class="d-arrow"/></marker>
  </defs>
  <line x1="80" y1="310" x2="280" y2="235" class="d-accent" marker-end="url(#vec-arrow-a)"/>
  <line x1="80" y1="310" x2="215" y2="130" class="d-stroke" marker-end="url(#vec-arrow-b)"/>
  <line x1="80" y1="310" x2="415" y2="55" class="d-accent-strong" marker-end="url(#vec-arrow-c)"/>
  <line x1="280" y1="235" x2="415" y2="55" class="d-dash"/>
  <line x1="215" y1="130" x2="415" y2="55" class="d-dash"/>
  <circle cx="80" cy="310" r="4.5" class="d-point-secondary"/>
  <text x="64" y="332" class="d-label">O</text>
  <text x="286" y="228" class="d-accent">a</text>
  <text x="205" y="147" class="d-label">b</text>
  <text x="415" y="46" class="d-label">a + b</text>
</svg>`
  }),

  'probability-tree': wrapFigure({
    title: 'Дерево вероятностей',
    caption:
      'Дерево вероятностей для двух событий. Вероятность пути равна произведению вероятностей его ветвей; вероятность события B находится суммированием вероятностей соответствующих путей.',
    svg: `<svg class="diagram-svg" viewBox="0 0 760 390" role="img" aria-label="Дерево вероятностей с двумя уровнями ветвления" xmlns="http://www.w3.org/2000/svg">
  <title>Дерево вероятностей</title>
  <line x1="100" y1="195" x2="300" y2="95" class="d-stroke"/>
  <line x1="100" y1="195" x2="300" y2="295" class="d-stroke"/>
  <line x1="300" y1="95" x2="580" y2="40" class="d-stroke"/>
  <line x1="300" y1="95" x2="580" y2="150" class="d-stroke"/>
  <line x1="300" y1="295" x2="580" y2="250" class="d-stroke"/>
  <line x1="300" y1="295" x2="580" y2="350" class="d-stroke"/>
  <circle cx="100" cy="195" r="5" class="d-point-secondary"/>
  <circle cx="300" cy="95" r="5" class="d-point"/>
  <circle cx="300" cy="295" r="5" class="d-point"/>
  <circle cx="580" cy="40" r="5" class="d-point-secondary"/>
  <circle cx="580" cy="150" r="5" class="d-point-secondary"/>
  <circle cx="580" cy="250" r="5" class="d-point-secondary"/>
  <circle cx="580" cy="350" r="5" class="d-point-secondary"/>
  <text x="82" y="188" class="d-label">O</text>
  <text x="210" y="155" class="d-small d-accent">0,6</text>
  <text x="210" y="255" class="d-small d-accent">0,4</text>
  <text x="300" y="76" class="d-label">A</text>
  <text x="300" y="330" class="d-label">Ā</text>
  <text x="425" y="55" class="d-small d-accent">0,7</text>
  <text x="425" y="135" class="d-small d-accent">0,3</text>
  <text x="425" y="260" class="d-small d-accent">0,2</text>
  <text x="425" y="332" class="d-small d-accent">0,8</text>
  <text x="598" y="44" class="d-label">B</text>
  <text x="598" y="154" class="d-label">B̄</text>
  <text x="598" y="254" class="d-label">B</text>
  <text x="598" y="354" class="d-label">B̄</text>
  <text x="660" y="44" class="d-small">A ∩ B</text>
  <text x="660" y="154" class="d-small">A ∩ B̄</text>
  <text x="660" y="254" class="d-small">Ā ∩ B</text>
  <text x="660" y="354" class="d-small">Ā ∩ B̄</text>
</svg>`
  }),

  'complex-plane': wrapFigure({
    title: 'Комплексная плоскость',
    caption:
      'Комплексная плоскость: числу z = 3 + 2i соответствует точка (3; 2), сопряжённое число z̄ = 3 − 2i симметрично относительно оси Re. Модуль r — длина вектора, φ — аргумент.',
    svg: `<svg class="diagram-svg" viewBox="0 0 560 400" role="img" aria-label="Комплексная плоскость с точкой z = 3 + 2i, сопряжённой точкой и аргументом" xmlns="http://www.w3.org/2000/svg">
  <title>Комплексная плоскость</title>
  <defs>
    <marker id="complex-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" class="d-arrow"/></marker>
  </defs>
  <line x1="55" y1="210" x2="530" y2="210" class="d-stroke-soft" marker-end="url(#complex-arrow)"/>
  <line x1="280" y1="375" x2="280" y2="30" class="d-stroke-soft" marker-end="url(#complex-arrow)"/>
  <line x1="330" y1="204" x2="330" y2="216" class="d-stroke-soft"/>
  <line x1="380" y1="204" x2="380" y2="216" class="d-stroke-soft"/>
  <line x1="430" y1="204" x2="430" y2="216" class="d-stroke-soft"/>
  <line x1="480" y1="204" x2="480" y2="216" class="d-stroke-soft"/>
  <line x1="274" y1="160" x2="286" y2="160" class="d-stroke-soft"/>
  <line x1="274" y1="110" x2="286" y2="110" class="d-stroke-soft"/>
  <line x1="274" y1="260" x2="286" y2="260" class="d-stroke-soft"/>
  <line x1="274" y1="310" x2="286" y2="310" class="d-stroke-soft"/>
  <line x1="430" y1="110" x2="430" y2="210" class="d-dash"/>
  <line x1="430" y1="110" x2="280" y2="110" class="d-dash"/>
  <line x1="430" y1="310" x2="430" y2="210" class="d-dash"/>
  <line x1="280" y1="210" x2="430" y2="110" class="d-accent" marker-end="url(#complex-arrow)"/>
  <line x1="280" y1="210" x2="430" y2="310" class="d-stroke" stroke-dasharray="5 5"/>
  <path d="M 365 210 A 85 85 0 0 0 350.8 162.8" class="d-accent" fill="none"/>
  <circle cx="430" cy="110" r="5.5" class="d-point"/>
  <circle cx="430" cy="310" r="5.5" class="d-point-secondary"/>
  <text x="249" y="233" class="d-label">O</text>
  <text x="536" y="205" class="d-label">Re</text>
  <text x="287" y="24" class="d-label">Im</text>
  <text x="330" y="233" class="d-small" text-anchor="middle">1</text>
  <text x="380" y="233" class="d-small" text-anchor="middle">2</text>
  <text x="430" y="233" class="d-small" text-anchor="middle">3</text>
  <text x="480" y="233" class="d-small" text-anchor="middle">4</text>
  <text x="264" y="164" class="d-small" text-anchor="end">1</text>
  <text x="264" y="114" class="d-small" text-anchor="end">2</text>
  <text x="264" y="264" class="d-small" text-anchor="end">−1</text>
  <text x="264" y="314" class="d-small" text-anchor="end">−2</text>
  <text x="447" y="104" class="d-label">z = 3 + 2i</text>
  <text x="447" y="338" class="d-label">z̄ = 3 − 2i</text>
  <text x="347" y="197" class="d-accent">φ</text>
  <text x="392" y="142" class="d-accent">r</text>
</svg>`
  })
};

module.exports = { staticDiagrams, wrapFigure };
