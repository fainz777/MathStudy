module.exports = [
  {
    level: 'basic',
    recommended: false,
    problem: String.raw`Найдите неопределённый интеграл
$$\int(3x^2-2x+5)\,dx.$$`,
    answer: String.raw`$x^3-x^2+5x+C$.`,
    solution: String.raw`Интегрируем почленно по таблице:

$$\int3x^2\,dx=3\cdot\frac{x^3}{3}=x^3,$$

$$\int(-2x)\,dx=-\frac{2x^2}{2}=-x^2,$$

$$\int5\,dx=5x.$$

Складывая и добавляя произвольную постоянную, получаем

$$\int(3x^2-2x+5)\,dx=x^3-x^2+5x+C.$$`
  },
  {
    level: 'basic',
    recommended: true,
    problem: String.raw`Вычислите определённый интеграл
$$\int_0^1 x^2\,dx.$$`,
    answer: String.raw`$\dfrac13$.`,
    solution: String.raw`Первообразная $x^2$ равна $\dfrac{x^3}{3}$. По формуле Ньютона — Лейбница:

$$\int_0^1 x^2\,dx=\left.\frac{x^3}{3}\right|_0^1=\frac{1^3}{3}-\frac{0^3}{3}=\frac13.$$`
  },
  {
    level: 'advanced',
    recommended: false,
    problem: String.raw`Вычислите
$$\int_0^2 (x+1)^2\,dx.$$`,
    answer: String.raw`$\dfrac{26}{3}$.`,
    solution: String.raw`Первообразная $(x+1)^2$ равна $\dfrac{(x+1)^3}{3}$ (это можно проверить дифференцированием). Тогда

$$\int_0^2 (x+1)^2\,dx
=\left.\frac{(x+1)^3}{3}\right|_0^2
=\frac{3^3}{3}-\frac{1^3}{3}
=\frac{27}{3}-\frac13
=\frac{26}{3}.$$`
  },
  {
    level: 'advanced',
    recommended: true,
    problem: String.raw`Найдите площадь фигуры, ограниченной линиями $y=x^2$ и $y=x$.`,
    answer: String.raw`$\dfrac16$.`,
    solution: String.raw`Найдём точки пересечения:

$$x^2=x\quad\Longrightarrow\quad x(x-1)=0,$$

то есть $x=0$ и $x=1$. На отрезке $[0;1]$ выполняется $x\ge x^2$, поэтому площадь равна

$$S=\int_0^1 (x-x^2)\,dx
=\left(\frac{x^2}{2}-\frac{x^3}{3}\right)\Big|_0^1
=\frac12-\frac13=\frac16.$$`
  },
  {
    level: 'high',
    recommended: false,
    problem: String.raw`Найдите площадь фигуры, ограниченной параболами
$$y=4-x^2\quad\text{и}\quad y=x^2.$$`,
    answer: String.raw`$\dfrac{16\sqrt2}{3}$.`,
    solution: String.raw`Найдём точки пересечения:

$$4-x^2=x^2\quad\Longrightarrow\quad 2x^2=4\quad\Longrightarrow\quad x=\pm\sqrt2.$$

На отрезке $[-\sqrt2;\sqrt2]$ верхняя кривая — $y=4-x^2$ (например, при $x=0$: $4>0$). Поэтому

$$S=\int_{-\sqrt2}^{\sqrt2}\bigl((4-x^2)-x^2\bigr)\,dx
=\int_{-\sqrt2}^{\sqrt2}(4-2x^2)\,dx.$$

Функция чётная, поэтому

$$S=2\int_0^{\sqrt2}(4-2x^2)\,dx
=2\left(4x-\frac{2x^3}{3}\right)\Bigg|_0^{\sqrt2}.$$

При $x=\sqrt2$:

$$4\sqrt2-\frac{2(\sqrt2)^3}{3}
=4\sqrt2-\frac{2\cdot2\sqrt2}{3}
=4\sqrt2-\frac{4\sqrt2}{3}
=\frac{8\sqrt2}{3}.$$

Умножая на $2$, получаем

$$S=\frac{16\sqrt2}{3}.$$`
  }
];
