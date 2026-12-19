module.exports = [
  {
    level: 'basic',
    recommended: true,
    problem: String.raw`Найдите значения $\sin\alpha$, $\cos\alpha$ и $\operatorname{tg}\alpha$ для $\alpha=\dfrac{5\pi}{6}$.`,
    answer: String.raw`$\sin\alpha=\dfrac12$, $\cos\alpha=-\dfrac{\sqrt3}{2}$, $\operatorname{tg}\alpha=-\dfrac{\sqrt3}{3}$.`,
    solution: String.raw`Угол $\dfrac{5\pi}{6}=\dfrac{\pi}{2}+\dfrac{\pi}{3}$ лежит во II четверти. По формулам приведения:

$$\sin\frac{5\pi}{6}=\sin\left(\pi-\frac{\pi}{6}\right)=\sin\frac{\pi}{6}=\frac12,$$

$$\cos\frac{5\pi}{6}=-\cos\frac{\pi}{6}=-\frac{\sqrt3}{2}.$$

Тогда

$$\operatorname{tg}\frac{5\pi}{6}=\frac{\sin\alpha}{\cos\alpha}=\frac{\frac12}{-\frac{\sqrt3}{2}}=-\frac1{\sqrt3}=-\frac{\sqrt3}{3}.$$`
  },
  {
    level: 'basic',
    recommended: false,
    problem: String.raw`Упростите выражение
$$\sin\left(\frac{\pi}{2}-x\right)+\cos(\pi-x).$$`,
    answer: String.raw`$0$.`,
    solution: String.raw`По формулам приведения:

$$\sin\left(\frac{\pi}{2}-x\right)=\cos x,\qquad \cos(\pi-x)=-\cos x.$$

Следовательно,

$$\sin\left(\frac{\pi}{2}-x\right)+\cos(\pi-x)=\cos x-\cos x=0.$$`
  },
  {
    level: 'advanced',
    recommended: true,
    problem: String.raw`Решите уравнение
$$2\sin^2x-\sin x-1=0.$$`,
    answer: String.raw`$x=\dfrac{\pi}{2}+2\pi k$ или $x=(-1)^{k+1}\dfrac{\pi}{6}+\pi k$, $k\in\mathbb{Z}$.`,
    solution: String.raw`Обозначим $t=\sin x$. Тогда уравнение примет вид

$$2t^2-t-1=0.$$

Корни:

$$t=\frac{1\pm3}{4},$$

то есть $t=1$ или $t=-\dfrac12$.

Случай $\sin x=1$ даёт

$$x=\frac{\pi}{2}+2\pi k.$$

Случай $\sin x=-\dfrac12$ даёт

$$x=(-1)^{k+1}\frac{\pi}{6}+\pi k.$$

Оба случая допустимы, поскольку $\lvert t\rvert\le1$.`
  },
  {
    level: 'advanced',
    recommended: false,
    problem: String.raw`Решите уравнение
$$\sin x+\cos x=1.$$`,
    answer: String.raw`$x=2\pi k$ или $x=\dfrac{\pi}{2}+2\pi k$, $k\in\mathbb{Z}$.`,
    solution: String.raw`Свернём сумму по формуле вспомогательного угла:

$$\sin x+\cos x=\sqrt2\sin\left(x+\frac{\pi}{4}\right).$$

Тогда

$$\sqrt2\sin\left(x+\frac{\pi}{4}\right)=1
\quad\Longrightarrow\quad
\sin\left(x+\frac{\pi}{4}\right)=\frac1{\sqrt2}.$$

Отсюда

$$x+\frac{\pi}{4}=\frac{\pi}{4}+2\pi k
\quad\text{или}\quad
x+\frac{\pi}{4}=\frac{3\pi}{4}+2\pi k.$$

Следовательно,

$$x=2\pi k
\quad\text{или}\quad
x=\frac{\pi}{2}+2\pi k.$$

Иных решений нет, поскольку все преобразования равносильны.`
  },
  {
    level: 'high',
    recommended: false,
    problem: String.raw`При каких значениях параметра $a$ уравнение
$$\sin^2x-(a+1)\sin x+a=0$$
имеет ровно одно решение на отрезке $[0;2\pi]$?`,
    answer: String.raw`$a=1$ или $\lvert a\rvert>1$, то есть $a\in(-\infty;-1)\cup\{1\}\cup(1;+\infty)$.`,
    solution: String.raw`Разложим левую часть на множители:

$$\sin^2x-(a+1)\sin x+a=(\sin x-1)(\sin x-a).$$

Значит, уравнение равносильно совокупности

$$\sin x=1\quad\text{или}\quad\sin x=a.$$

На отрезке $[0;2\pi]$ уравнение $\sin x=1$ имеет единственное решение $x=\dfrac{\pi}{2}$.

Теперь исследуем второе уравнение:

- если $\lvert a\rvert>1$, то $\sin x=a$ решений не имеет, и остаётся только $x=\dfrac{\pi}{2}$;
- если $a=1$, то оба множителя дают одно и то же условие $\sin x=1$, и решение снова единственно;
- если $a=-1$, то добавляется $x=\dfrac{3\pi}{2}$, итого два решения;
- если $-1<a<1$ и $a\ne1$, то уравнение $\sin x=a$ имеет два решения на $[0;2\pi]$, и всего их три.

Итак, ровно одно решение будет при $a=1$ или при $\lvert a\rvert>1$. Ответ:

$$a\in(-\infty;-1)\cup\{1\}\cup(1;+\infty).$$`
  }
];
