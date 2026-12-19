module.exports = [
  {
    level: 'basic',
    recommended: true,
    problem: String.raw`Решите уравнение $2x^2+3x-5=0$.`,
    answer: String.raw`$x_1=1$, $x_2=-\dfrac52$.`,
    solution: String.raw`Вычислим дискриминант:

$$D=3^2-4\cdot2\cdot(-5)=9+40=49.$$

Тогда

$$x_{1,2}=\frac{-3\pm7}{4}.$$

Получаем $x_1=\dfrac{4}{4}=1$, $x_2=\dfrac{-10}{4}=-\dfrac52$. Проверка по теореме Виета: $x_1+x_2=-\dfrac32$, $x_1x_2=-\dfrac52$, что совпадает с коэффициентами уравнения.`
  },
  {
    level: 'basic',
    recommended: false,
    problem: String.raw`Решите систему уравнений
$$\begin{cases}x-y=1,\\xy=6.\end{cases}$$`,
    answer: String.raw`$(3;2)$ и $(-2;-3)$.`,
    solution: String.raw`Из первого уравнения $x=y+1$. Подставим во второе:

$$(y+1)y=6\quad\Longrightarrow\quad y^2+y-6=0.$$

Корни: $y=2$ или $y=-3$. Тогда $x=y+1$ даёт $x=3$ или $x=-2$. Получаем два решения: $(3;2)$ и $(-2;-3)$. Проверка: $3-2=1$, $3\cdot2=6$; $(-2)-(-3)=1$, $(-2)(-3)=6$.`
  },
  {
    level: 'advanced',
    recommended: false,
    problem: String.raw`Решите уравнение
$$\frac{2}{x-1}-\frac{1}{x+1}=\frac{1}{x^2-1}.$$`,
    answer: String.raw`$x=-2$.`,
    solution: String.raw`Область определения: $x\ne1$ и $x\ne-1$. Умножим обе части на $x^2-1=(x-1)(x+1)$:

$$2(x+1)-(x-1)=1.$$

Раскрываем скобки:

$$2x+2-x+1=1\quad\Longrightarrow\quad x+3=1\quad\Longrightarrow\quad x=-2.$$

Значение $x=-2$ не обращает знаменатели в нуль, поэтому подходит. Проверка: $\dfrac{2}{-3}-\dfrac{1}{-1}=-\dfrac23+1=\dfrac13$; правая часть $\dfrac{1}{3}$. Ответ $x=-2$.`
  },
  {
    level: 'advanced',
    recommended: true,
    problem: String.raw`Решите уравнение $\sqrt{x+4}=x-2$.`,
    answer: String.raw`$x=5$.`,
    solution: String.raw`Правая часть должна быть неотрицательной: $x-2\ge0$, то есть $x\ge2$. Возведём обе части в квадрат:

$$x+4=(x-2)^2=x^2-4x+4.$$

Перенесём всё в одну часть:

$$x^2-5x=0\quad\Longrightarrow\quad x(x-5)=0.$$

Корни $x=0$ и $x=5$. Условию $x\ge2$ удовлетворяет только $x=5$. Проверка: $\sqrt{9}=3$, $5-2=3$. Ответ $x=5$.`
  },
  {
    level: 'high',
    recommended: false,
    problem: String.raw`При каких значениях параметра $a$ уравнение
$$(a-1)x^2-2ax+a+1=0$$
имеет ровно один действительный корень?`,
    answer: String.raw`$a=1$.`,
    solution: String.raw`Рассмотрим два случая.

1. $a=1$. Тогда коэффициент при $x^2$ равен нулю, и уравнение становится линейным:

$$-2x+2=0\quad\Longrightarrow\quad x=1.$$

Один корень — подходит.

2. $a\ne1$. Это квадратное уравнение. Его дискриминант:

$$D=(-2a)^2-4(a-1)(a+1)=4a^2-4(a^2-1)=4>0.$$

Значит, при любом $a\ne1$ уравнение имеет два различных действительных корня. Ровно один корень при этом невозможен.

Ответ: $a=1$.`
  }
];
