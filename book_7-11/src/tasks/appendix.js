module.exports = [
  {
    level: 'basic',
    recommended: false,
    problem: String.raw`Решите уравнение $2x^2-7x+3=0$.`,
    answer: String.raw`$x_1=3$, $x_2=\dfrac12$.`,
    solution: String.raw`Дискриминант:

$$D=(-7)^2-4\cdot2\cdot3=49-24=25.$$

Корни:

$$x_{1,2}=\frac{7\pm5}{4}.$$

Получаем $x_1=\dfrac{12}{4}=3$ и $x_2=\dfrac{2}{4}=\dfrac12$.`
  },
  {
    level: 'basic',
    recommended: true,
    problem: String.raw`Решите уравнение $\log_3(x+2)=2$.`,
    answer: String.raw`$x=7$.`,
    solution: String.raw`Область определения: $x+2>0$. По определению логарифма:

$$x+2=3^2=9.$$

Отсюда

$$x=9-2=7.$$

Значение $x=7$ удовлетворяет условию $x+2>0$. Ответ: $x=7$.`
  },
  {
    level: 'basic',
    recommended: false,
    problem: String.raw`Бросают два кубика. Какова вероятность того, что хотя бы на одном кубике выпадет шестёрка?`,
    answer: String.raw`$\dfrac{11}{36}$.`,
    solution: String.raw`Вероятность того, что на одном броске не выпадет шестёрка, равна $\dfrac56$. Для двух независимых бросков вероятность отсутствия шестёрок:

$$\left(\frac56\right)^2=\frac{25}{36}.$$

Тогда вероятность хотя бы одной шестёрки:

$$P=1-\frac{25}{36}=\frac{11}{36}.$$

Или напрямую: всего исходов $36$, благоприятных $6+6-1=11$ (две шестёрки посчитаны один раз).`
  },
  {
    level: 'advanced',
    recommended: false,
    problem: String.raw`Решите неравенство
$$\frac{x-1}{x+2}\le0.$$`,
    answer: String.raw`$(-2;1]$.`,
    solution: String.raw`Область определения: $x\ne-2$. Нули числителя и знаменателя: $x=1$ и $x=-2$. Нанесём их на числовую прямую. На интервале $(1;+\infty)$ выражение положительно; при переходе через $1$ и $-2$ знак меняется.

- при $x<-2$: отрицательное делить на отрицательное — положительно;
- при $-2<x<1$: отрицательное делить на положительное — отрицательно;
- при $x>1$: положительное делить на положительное — положительно.

Неравенство $\le0$ выполняется на $(-2;1]$. Точка $-2$ исключена, точка $1$ включена.`
  },
  {
    level: 'advanced',
    recommended: true,
    problem: String.raw`Стороны треугольника равны $7$, $8$ и $9$. Найдите его площадь и радиус вписанной окружности.`,
    answer: String.raw`$S=12\sqrt5$, $r=\sqrt5$.`,
    solution: String.raw`Полупериметр:

$$p=\frac{7+8+9}{2}=12.$$

По формуле Герона:

$$S=\sqrt{12(12-7)(12-8)(12-9)}
=\sqrt{12\cdot5\cdot4\cdot3}
=\sqrt{720}=12\sqrt5.$$

Радиус вписанной окружности:

$$r=\frac Sp=\frac{12\sqrt5}{12}=\sqrt5.$$`
  },
  {
    level: 'advanced',
    recommended: false,
    problem: String.raw`Найдите площадь треугольника с вершинами $A(1;1)$, $B(4;5)$, $C(7;2)$.`,
    answer: String.raw`$\dfrac{21}{2}$.`,
    solution: String.raw`Используем формулу площади по координатам:

$$S=\frac12\left\lvert(x_B-x_A)(y_C-y_A)-(x_C-x_A)(y_B-y_A)\right\rvert.$$

Подставляем:

$$S=\frac12\left\lvert(4-1)(2-1)-(7-1)(5-1)\right\rvert.$$

$$S=\frac12\left\lvert3\cdot1-6\cdot4\right\rvert
=\frac12\left\lvert3-24\right\rvert
=\frac{21}{2}.$$`
  },
  {
    level: 'high',
    recommended: false,
    problem: String.raw`При каких значениях параметра $a$ уравнение
$$x^2-2(a+1)x+a^2=0$$
имеет два различных положительных корня?`,
    answer: String.raw`$a>-\dfrac12$ и $a\ne0$.`,
    solution: String.raw`Для двух различных положительных корней квадратного уравнения $x^2+px+q=0$ нужны три условия:

1. $D>0$;
2. сумма корней $x_1+x_2>0$;
3. произведение корней $x_1x_2>0$.

Вычислим дискриминант:

$$D=4(a+1)^2-4a^2=4\bigl((a+1)^2-a^2\bigr)=4(2a+1).$$

Условие $D>0$:

$$4(2a+1)>0\quad\Longrightarrow\quad a>-\frac12.$$

Сумма корней по теореме Виета:

$$x_1+x_2=2(a+1)>0\quad\Longrightarrow\quad a>-1.$$

Произведение:

$$x_1x_2=a^2>0\quad\Longrightarrow\quad a\ne0.$$

Пересекая условия, получаем

$$a>-\frac12,\qquad a\ne0.$$`
  },
  {
    level: 'high',
    recommended: false,
    problem: String.raw`В шар радиуса $R$ вписан прямой круговой цилиндр. Найдите наибольший возможный объём цилиндра.`,
    answer: String.raw`$V_{\max}=\dfrac{4\pi R^3}{3\sqrt3}$.`,
    solution: String.raw`Пусть радиус основания цилиндра равен $r$, а половина его высоты — $h$. Тогда по теореме Пифагора для осевого сечения:

$$r^2+h^2=R^2.$$

Объём цилиндра:

$$V=\pi r^2\cdot2h=2\pi(R^2-h^2)h=2\pi(R^2h-h^3).$$

Рассмотрим функцию $f(h)=R^2h-h^3$ при $0<h<R$:

$$f'(h)=R^2-3h^2.$$

Критическая точка:

$$R^2-3h^2=0\quad\Longrightarrow\quad h=\frac R{\sqrt3}.$$

При $0<h<R/\sqrt3$ производная положительна, при $h>R/\sqrt3$ — отрицательна, значит, это максимум. Тогда

$$r^2=R^2-h^2=R^2-\frac{R^2}{3}=\frac{2R^2}{3}.$$

Наибольший объём:

$$V_{\max}=2\pi\left(R^2\cdot\frac R{\sqrt3}-\frac{R^3}{3\sqrt3}\right)
=2\pi\cdot\frac{2R^3}{3\sqrt3}
=\frac{4\pi R^3}{3\sqrt3}.$$`
  }
];
