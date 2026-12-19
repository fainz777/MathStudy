module.exports = [
  {
    level: 'basic',
    recommended: true,
    problem: String.raw`Найдите расстояние между точками $A(-1;2)$ и $B(3;-1)$ и координаты середины отрезка $AB$.`,
    answer: String.raw`$AB=5$; середина $M(1;0{,}5)$.`,
    solution: String.raw`Расстояние:

$$AB=\sqrt{(3-(-1))^2+(-1-2)^2}=\sqrt{4^2+(-3)^2}=\sqrt{16+9}=5.$$

Координаты середины:

$$x_M=\frac{-1+3}{2}=1,\qquad y_M=\frac{2+(-1)}{2}=0{,}5.$$

Ответ: $AB=5$, $M(1;0{,}5)$.`
  },
  {
    level: 'basic',
    recommended: false,
    problem: String.raw`Даны векторы $\vec a=(2;-1)$ и $\vec b=(1;3)$. Найдите $\vec a+\vec b$ и скалярное произведение $\vec a\cdot\vec b$. Определите, острый, прямой или тупой угол образуют векторы.`,
    answer: String.raw`$\vec a+\vec b=(3;2)$; $\vec a\cdot\vec b=-1$; угол тупой.`,
    solution: String.raw`Сложение координат:

$$\vec a+\vec b=(2+1;-1+3)=(3;2).$$

Скалярное произведение:

$$\vec a\cdot\vec b=2\cdot1+(-1)\cdot3=2-3=-1.$$

Скалярное произведение отрицательно, значит, косинус угла отрицателен, и угол между векторами тупой.`
  },
  {
    level: 'advanced',
    recommended: true,
    problem: String.raw`Найдите расстояние от точки $M(3;5)$ до прямой $4x-3y+1=0$.`,
    answer: String.raw`$\dfrac25$.`,
    solution: String.raw`Расстояние от точки $(x_0;y_0)$ до прямой $Ax+By+C=0$:

$$d=\frac{\lvert Ax_0+By_0+C\rvert}{\sqrt{A^2+B^2}}.$$

Подставляем $A=4$, $B=-3$, $C=1$, $x_0=3$, $y_0=5$:

$$d=\frac{\lvert4\cdot3+(-3)\cdot5+1\rvert}{\sqrt{4^2+(-3)^2}}
=\frac{\lvert12-15+1\rvert}{5}
=\frac{2}{5}.$$`
  },
  {
    level: 'advanced',
    recommended: false,
    problem: String.raw`Найдите центр и радиус окружности
$$x^2+y^2-4x+6y-3=0.$$`,
    answer: String.raw`Центр $(2;-3)$, радиус $4$.`,
    solution: String.raw`Выделим полные квадраты. Сгруппируем слагаемые с $x$ и $y$:

$$(x^2-4x)+(y^2+6y)-3=0.$$

Дополним до квадратов:

$$(x^2-4x+4)+(y^2+6y+9)-3-4-9=0,$$

$$(x-2)^2+(y+3)^2-16=0.$$

Следовательно,

$$(x-2)^2+(y+3)^2=16.$$

Центр окружности — точка $(2;-3)$, радиус $R=\sqrt{16}=4$.`
  },
  {
    level: 'high',
    recommended: false,
    problem: String.raw`Докажите векторным методом, что сумма квадратов диагоналей параллелограмма равна сумме квадратов всех его сторон.`,
    answer: String.raw`Если стороны заданы векторами $\vec u$ и $\vec v$, то диагонали — $\vec u+\vec v$ и $\vec u-\vec v$, и равенство сводится к тождеству $\lvert a+b\rvert^2+\lvert a-b\rvert^2=2\lvert a\rvert^2+2\lvert b\rvert^2$.`,
    solution: String.raw`Обозначим векторы двух смежных сторон параллелограмма через $\vec u$ и $\vec v$. Тогда четыре стороны имеют длины $\lvert\vec u\rvert,\lvert\vec v\rvert,\lvert\vec u\rvert,\lvert\vec v\rvert$, а диагонали равны $\vec u+\vec v$ и $\vec u-\vec v$.

Сумма квадратов диагоналей:

$$\lvert\vec u+\vec v\rvert^2+\lvert\vec u-\vec v\rvert^2.$$

Используем $\lvert\vec a\pm\vec b\rvert^2=\lvert\vec a\rvert^2\pm2\vec a\cdot\vec b+\lvert\vec b\rvert^2$:

$$\lvert\vec u+\vec v\rvert^2=\lvert\vec u\rvert^2+2\vec u\cdot\vec v+\lvert\vec v\rvert^2,$$

$$\lvert\vec u-\vec v\rvert^2=\lvert\vec u\rvert^2-2\vec u\cdot\vec v+\lvert\vec v\rvert^2.$$

Складывая, получаем

$$2\lvert\vec u\rvert^2+2\lvert\vec v\rvert^2,$$

что в точности равно сумме квадратов четырёх сторон. Равенство доказано.`
  }
];
