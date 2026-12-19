module.exports = [
  {
    level: 'basic',
    recommended: false,
    problem: String.raw`Найдите наибольший общий делитель и наименьшее общее кратное чисел $126$ и $84$.`,
    answer: String.raw`$\gcd(126,84)=42$, $\operatorname{lcm}(126,84)=252$.`,
    solution: String.raw`Разложим числа на простые множители:

$$126=2\cdot3^2\cdot7,\qquad 84=2^2\cdot3\cdot7.$$

НОД берёт каждый общий простой множитель в наименьшей степени:

$$\gcd(126,84)=2^1\cdot3^1\cdot7^1=42.$$

НОК берёт каждый простой множитель в наибольшей степени:

$$\operatorname{lcm}(126,84)=2^2\cdot3^2\cdot7=252.$$

Проверка: $\gcd\cdot\operatorname{lcm}=42\cdot252=10584=126\cdot84$.`
  },
  {
    level: 'basic',
    recommended: true,
    problem: String.raw`Упростите:
1. $\sqrt{50}-\sqrt{18}$;
2. $(\sqrt5-\sqrt3)(\sqrt5+\sqrt3)$;
3. $\dfrac{1}{\sqrt5-\sqrt3}$.`,
    answer: String.raw`1. $2\sqrt2$; 2. $2$; 3. $\dfrac{\sqrt5+\sqrt3}{2}$.`,
    solution: String.raw`1. Вынесем квадраты из-под корня:

$$\sqrt{50}-\sqrt{18}=5\sqrt2-3\sqrt2=2\sqrt2.$$

2. Применим формулу разности квадратов:

$$(\sqrt5-\sqrt3)(\sqrt5+\sqrt3)=(\sqrt5)^2-(\sqrt3)^2=5-3=2.$$

3. Домножим числитель и знаменатель на сопряжённое выражение $\sqrt5+\sqrt3$:

$$\frac{1}{\sqrt5-\sqrt3}\cdot\frac{\sqrt5+\sqrt3}{\sqrt5+\sqrt3}
=\frac{\sqrt5+\sqrt3}{5-3}
=\frac{\sqrt5+\sqrt3}{2}.$$`
  },
  {
    level: 'advanced',
    recommended: false,
    problem: String.raw`Цена товара сначала выросла на $20\%$, а затем снизилась на $20\%$. Как изменилась цена по сравнению с первоначальной?`,
    answer: String.raw`Цена уменьшилась на $4\%$ по сравнению с первоначальной.`,
    solution: String.raw`Пусть первоначальная цена равна $a$. После повышения на $20\%$ она стала

$$a\cdot1{,}2.$$

Снижение на $20\%$ берётся уже от новой цены, поэтому итоговая цена равна

$$a\cdot1{,}2\cdot0{,}8=a\cdot0{,}96.$$

Значит, итоговая цена составляет $96\%$ первоначальной, то есть уменьшилась на $4\%$. Нельзя вычислять $20\%-20\%=0$: вторые $20\%$ взяты от другой величины.`
  },
  {
    level: 'advanced',
    recommended: true,
    problem: String.raw`Докажите, что $\sqrt2$ — иррациональное число.`,
    answer: String.raw`Предположение о рациональности $\sqrt2$ приводит к противоречию с несократимостью дроби.`,
    solution: String.raw`Предположим, что $\sqrt2$ рационально. Тогда его можно записать в виде несократимой дроби $\dfrac mn$, где $m,n\in\mathbb{N}$ и $\gcd(m,n)=1$:

$$\sqrt2=\frac mn.$$

Возведём обе части в квадрат:

$$2=\frac{m^2}{n^2}\quad\Longrightarrow\quad m^2=2n^2.$$

Правая часть чётна, значит, $m^2$ чётно. Если квадрат целого числа чётен, то и само число чётно: нечётный квадрат нечётён. Поэтому $m=2k$ для некоторого $k\in\mathbb{N}$. Подставим:

$$(2k)^2=2n^2\quad\Longrightarrow\quad4k^2=2n^2\quad\Longrightarrow\quad n^2=2k^2.$$

Теперь и $n^2$ чётно, значит, $n$ чётно. Получили, что $m$ и $n$ оба делятся на $2$, что противоречит несократимости дроби $\dfrac mn$. Следовательно, $\sqrt2$ не является рациональным числом.`
  },
  {
    level: 'high',
    recommended: false,
    problem: String.raw`Вычислите $(1-i\sqrt3)^6$.`,
    answer: String.raw`$64$.`,
    solution: String.raw`Запишем $z=1-i\sqrt3$ в тригонометрической форме. Его модуль:

$$r=\sqrt{1^2+(-\sqrt3)^2}=\sqrt{1+3}=2.$$

Аргумент определяется из условий $\cos\varphi=\dfrac12$, $\sin\varphi=-\dfrac{\sqrt3}{2}$, поэтому $\varphi=-\dfrac{\pi}{3}$. Значит,

$$z=2\left(\cos\left(-\frac{\pi}{3}\right)+i\sin\left(-\frac{\pi}{3}\right)\right).$$

По формуле Муавра:

$$z^6=2^6\left(\cos\left(-\frac{6\pi}{3}\right)+i\sin\left(-\frac{6\pi}{3}\right)\right)
=64\bigl(\cos(-2\pi)+i\sin(-2\pi)\bigr)=64(1+0i)=64.$$`
  }
];
