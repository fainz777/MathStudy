module.exports = [
  {
    level: 'basic',
    recommended: true,
    problem: String.raw`Сформулируйте отрицание утверждения: «Все натуральные числа делятся на 2». Определите, истинно ли исходное утверждение и истинно ли отрицание.`,
    answer: String.raw`Отрицание: «Существует натуральное число, которое не делится на 2». Исходное утверждение ложно (например, $3$ не делится на $2$), отрицание истинно.`,
    solution: String.raw`Утверждение имеет вид $\forall n\in\mathbb{N}\ P(n)$, где $P(n)$ — «$n$ делится на $2$». По правилу отрицания квантора всеобщности:

$$\neg\bigl(\forall n\in\mathbb{N}\ P(n)\bigr)\Leftrightarrow \exists n\in\mathbb{N}\ \neg P(n).$$

Получаем: «Существует натуральное число $n$, которое не делится на $2$». Это истинно: например, $n=3$. Исходное утверждение поэтому ложно.`
  },
  {
    level: 'basic',
    recommended: false,
    problem: String.raw`Пусть $U=\{1,2,3,4,5,6,7,8\}$, $A=\{1,2,4,6,8\}$, $B=\{2,3,4,7\}$. Найдите $A\cup B$, $A\cap B$, $A\setminus B$, $B\setminus A$ и дополнение $\overline{A}$ в универсальном множестве $U$.`,
    answer: String.raw`$A\cup B=\{1,2,3,4,6,7,8\}$; $A\cap B=\{2,4\}$; $A\setminus B=\{1,6,8\}$; $B\setminus A=\{3,7\}$; $\overline{A}=\{3,5,7\}$.`,
    solution: String.raw`- Объединение содержит все элементы, которые есть хотя бы в одном из множеств: добавляем к $A$ элементы $3$ и $7$ из $B$, получаем $\{1,2,3,4,6,7,8\}$.
- Пересечение содержит общие элементы: $2$ и $4$.
- Разность $A\setminus B$ оставляет только элементы $A$, которых нет в $B$: это $1$, $6$, $8$.
- Разность $B\setminus A$ оставляет из $B$ элементы, которых нет в $A$: это $3$ и $7$.
- Дополнение $\overline{A}=U\setminus A$ состоит из элементов $U$, не входящих в $A$: это $3$, $5$, $7$.`
  },
  {
    level: 'advanced',
    recommended: true,
    problem: String.raw`Докажите, что для любых множеств $A$, $B$ и $C$ выполняется равенство
$$A\setminus(B\cup C)=(A\setminus B)\cap(A\setminus C).$$`,
    answer: String.raw`Равенство доказывается методом «от элемента»: $x$ принадлежит левой части тогда и только тогда, когда $x\in A$ и $x\notin B\cup C$, а это равносильно тому, что $x\in A$, $x\notin B$ и $x\notin C$, то есть $x$ принадлежит правой части.`,
    solution: String.raw`Пусть $x$ — произвольный элемент. Тогда

$$x\in A\setminus(B\cup C)\iff x\in A\ \text{и}\ x\notin B\cup C.$$

По определению объединения $x\notin B\cup C$ равносильно тому, что одновременно $x\notin B$ и $x\notin C$. Поэтому

$$x\in A\setminus(B\cup C)\iff x\in A,\ x\notin B,\ x\notin C.$$

С другой стороны,

$$x\in (A\setminus B)\cap(A\setminus C)\iff x\in A\setminus B\ \text{и}\ x\in A\setminus C,$$

то есть снова $x\in A$, $x\notin B$ и $x\notin C$. Условия совпадают, поэтому каждый элемент принадлежит левой части тогда и только тогда, когда он принадлежит правой. Множества равны.`
  },
  {
    level: 'advanced',
    recommended: false,
    problem: String.raw`Запишите отрицание утверждения
$$\forall x\in\mathbb{R}\ \exists y\in\mathbb{R}\ :\ y^2=x.$$
Определите, истинно ли исходное утверждение и истинно ли его отрицание.`,
    answer: String.raw`Отрицание: $\exists x\in\mathbb{R}\ \forall y\in\mathbb{R}\ :\ y^2\ne x$. Исходное утверждение ложно (при $x=-1$ нет действительного $y$ с $y^2=-1$), отрицание истинно.`,
    solution: String.raw`Сначала переворачиваем кванторы и переносим отрицание на условие:

$$\neg\bigl(\forall x\in\mathbb{R}\ \exists y\in\mathbb{R}\ :\ y^2=x\bigr)
\iff
\exists x\in\mathbb{R}\ \forall y\in\mathbb{R}\ :\ y^2\ne x.$$

Исходное утверждение означало бы, что каждое действительное число является квадратом некоторого действительного числа. Это не так: для $x=-1$ уравнение $y^2=-1$ не имеет действительных решений, поскольку квадрат действительного числа неотрицателен. Значит, исходное утверждение ложно, а его отрицание истинно.`
  },
  {
    level: 'high',
    recommended: false,
    problem: String.raw`Докажите, что для любых множеств $A$ и $B$ равносильны три утверждения:
1. $A\subseteq B$;
2. $A\cup B=B$;
3. $A\cap B=A$.`,
    answer: String.raw`Доказываем по кругу: $1\Rightarrow2$, $2\Rightarrow3$, $3\Rightarrow1$. В каждом переходе используется определение подмножества и свойств объединения и пересечения.`,
    solution: String.raw`**$1\Rightarrow2$.** Пусть $A\subseteq B$. Всегда $B\subseteq A\cup B$. Покажем обратное включение. Если $x\in A\cup B$, то $x\in A$ или $x\in B$. В первом случае $x\in B$ по условию $A\subseteq B$, во втором — по предположению. Значит, $A\cup B\subseteq B$, поэтому $A\cup B=B$.

**$2\Rightarrow3$.** Пусть $A\cup B=B$. Тогда для любого $x\in A$ имеем $x\in A\cup B=B$, то есть $A\subseteq B$. Далее, $A\cap B\subseteq A$ всегда. Если $x\in A$, то $x\in B$ (по доказанному $A\subseteq B$), значит, $x\in A\cap B$. Поэтому $A\subseteq A\cap B$, и $A\cap B=A$.

**$3\Rightarrow1$.** Пусть $A\cap B=A$. Если $x\in A$, то $x\in A\cap B$, следовательно, $x\in B$. Значит, $A\subseteq B$.

Все три утверждения равносильны.`
  }
];
