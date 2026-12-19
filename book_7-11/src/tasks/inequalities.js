module.exports = [
  {
    level: 'basic',
    recommended: false,
    problem: String.raw`Решите неравенство
$$\frac{2x-1}{3}-\frac{x+2}{2}<1.$$`,
    answer: String.raw`$x<14$.`,
    solution: String.raw`Умножим обе части на положительное число $6$:

$$2(2x-1)-3(x+2)<6.$$

Раскрываем скобки:

$$4x-2-3x-6<6\quad\Longrightarrow\quad x-8<6\quad\Longrightarrow\quad x<14.$$

Ответ: $(-\infty;14)$.`
  },
  {
    level: 'basic',
    recommended: true,
    problem: String.raw`Решите неравенство $x^2-4x+3\ge0$.`,
    answer: String.raw`$x\le1$ или $x\ge3$, то есть $(-\infty;1]\cup[3;+\infty)$.`,
    solution: String.raw`Найдём корни квадратного трёхчлена:

$$x^2-4x+3=(x-1)(x-3).$$

Парабола $y=x^2-4x+3$ направлена ветвями вверх и пересекает ось $x$ в точках $1$ и $3$. Она лежит выше оси или на оси вне интервала между корнями, поэтому

$$x\le1\quad\text{или}\quad x\ge3.$$

Ответ: $(-\infty;1]\cup[3;+\infty)$.`
  },
  {
    level: 'advanced',
    recommended: true,
    problem: String.raw`Решите неравенство
$$\frac{x-2}{x+1}\le2.$$`,
    answer: String.raw`$(-\infty;-4]\cup(-1;+\infty)$.`,
    solution: String.raw`Область определения: $x\ne-1$. Перенесём $2$ в левую часть и приведём к общему знаменателю:

$$\frac{x-2}{x+1}-2\le0,$$

$$\frac{x-2-2(x+1)}{x+1}\le0,$$

$$\frac{-x-4}{x+1}\le0.$$

Умножим обе части неравенства на $-1$ и изменим его знак:

$$\frac{x+4}{x+1}\ge0.$$

Нули: $x=-4$ (числитель) и $x=-1$ (знаменатель, выколота). На интервале $(-1;+\infty)$ выражение положительно; при переходе через $-1$ и $-4$ знак меняется. Поэтому решение:

$$(-\infty;-4]\cup(-1;+\infty).$$

Точка $x=-1$ исключена, а $x=-4$ включена.`
  },
  {
    level: 'advanced',
    recommended: false,
    problem: String.raw`Решите неравенство $\sqrt{x+3}<x-1$.`,
    answer: String.raw`$\left(\dfrac{3+\sqrt{17}}2;+\infty\right)$.`,
    solution: String.raw`Правая часть должна быть положительной: $x-1>0$, то есть $x>1$. При этом $x+3>0$ автоматически. Возводим обе части в квадрат:

$$x+3<(x-1)^2=x^2-2x+1.$$

Перенесём всё в одну часть:

$$x^2-3x-2>0.$$

Корни уравнения $x^2-3x-2=0$:

$$x_{1,2}=\frac{3\pm\sqrt{17}}2.$$

Неравенство $x^2-3x-2>0$ выполняется вне интервала между корнями:

$$x<\frac{3-\sqrt{17}}2\quad\text{или}\quad x>\frac{3+\sqrt{17}}2.$$

С учётом условия $x>1$ остаётся только

$$x>\frac{3+\sqrt{17}}2.$$

Ответ: $\left(\dfrac{3+\sqrt{17}}2;+\infty\right)$.`
  },
  {
    level: 'high',
    recommended: false,
    problem: String.raw`Докажите, что для любых положительных чисел $a$, $b$, $c$ выполняется неравенство
$$\frac{a}{b+c}+\frac{b}{c+a}+\frac{c}{a+b}\ge\frac32.$$`,
    answer: String.raw`Неравенство доказывается применением неравенства Коши — Буняковского в форме Энгеля и оценки $(a+b+c)^2\ge3(ab+bc+ca)$.`,
    solution: String.raw`По неравенству Коши — Буняковского в форме Энгеля:

$$\sum_{\text{цикл}}\frac{a}{b+c}
=\sum_{\text{цикл}}\frac{a^2}{a(b+c)}
\ge
\frac{(a+b+c)^2}{a(b+c)+b(c+a)+c(a+b)}.$$

Знаменатель равен

$$ab+ac+bc+ab+ac+bc=2(ab+bc+ca).$$

Кроме того,

$$(a+b+c)^2=a^2+b^2+c^2+2(ab+bc+ca)\ge3(ab+bc+ca),$$

так как $a^2+b^2+c^2\ge ab+bc+ca$. Значит,

$$\frac{a}{b+c}+\frac{b}{c+a}+\frac{c}{a+b}
\ge\frac{3(ab+bc+ca)}{2(ab+bc+ca)}=\frac32.$$

Равенство достигается при $a=b=c$.`
  }
];
