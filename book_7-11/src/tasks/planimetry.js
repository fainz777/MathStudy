module.exports = [
  {
    level: 'basic',
    recommended: true,
    problem: String.raw`В прямоугольном треугольнике катеты равны $6$ и $8$. Найдите его площадь, радиус описанной окружности и радиус вписанной окружности.`,
    answer: String.raw`$S=24$, $R=5$, $r=2$.`,
    solution: String.raw`Площадь прямоугольного треугольника:

$$S=\frac12\cdot6\cdot8=24.$$

Гипотенуза:

$$c=\sqrt{6^2+8^2}=\sqrt{36+64}=10.$$

Радиус описанной окружности равен половине гипотенузы:

$$R=\frac c2=5.$$

Радиус вписанной окружности:

$$r=\frac{a+b-c}{2}=\frac{6+8-10}{2}=2.$$`
  },
  {
    level: 'basic',
    recommended: false,
    problem: String.raw`Центральный угол равен $120^\circ$. Найдите вписанный угол, опирающийся на ту же дугу.`,
    answer: String.raw`$60^\circ$.`,
    solution: String.raw`Вписанный угол равен половине центрального угла, опирающегося на ту же дугу:

$$\beta=\frac12\cdot120^\circ=60^\circ.$$`
  },
  {
    level: 'advanced',
    recommended: true,
    problem: String.raw`В треугольнике $ABC$ стороны $AB=5$, $AC=7$, угол $\angle A=60^\circ$. Найдите сторону $BC$.`,
    answer: String.raw`$BC=\sqrt{39}$.`,
    solution: String.raw`По теореме косинусов для стороны $BC$:

$$BC^2=AB^2+AC^2-2\cdot AB\cdot AC\cdot\cos\angle A.$$

Подставляем данные:

$$BC^2=5^2+7^2-2\cdot5\cdot7\cdot\cos60^\circ
=25+49-70\cdot\frac12
=74-35=39.$$

Следовательно, $BC=\sqrt{39}$.`
  },
  {
    level: 'advanced',
    recommended: false,
    problem: String.raw`Из точки $P$ к окружности проведены касательная $PA=6$ и секущая, пересекающая окружность в точках $B$ и $C$ (точка $B$ лежит между $P$ и $C$). Известно, что $PB=3$. Найдите $BC$.`,
    answer: String.raw`$BC=9$.`,
    solution: String.raw`По теореме о касательной и секущей:

$$PA^2=PB\cdot PC.$$

Подставляем:

$$6^2=3\cdot PC\quad\Longrightarrow\quad PC=\frac{36}{3}=12.$$

Так как $B$ лежит между $P$ и $C$, то $BC=PC-PB=12-3=9$.`
  },
  {
    level: 'high',
    recommended: false,
    problem: String.raw`Докажите, что площадь треугольника равна
$$S=\frac{abc}{4R},$$
где $a,b,c$ — его стороны, а $R$ — радиус описанной окружности.`,
    answer: String.raw`Следует из формулы $S=\dfrac12ab\sin\gamma$ и теоремы синусов $\dfrac{c}{\sin\gamma}=2R$.`,
    solution: String.raw`По формуле площади треугольника через две стороны и угол между ними:

$$S=\frac12ab\sin\gamma.$$

По теореме синусов для стороны $c$:

$$\frac{c}{\sin\gamma}=2R\quad\Longrightarrow\quad\sin\gamma=\frac{c}{2R}.$$

Подставим это в формулу площади:

$$S=\frac12ab\cdot\frac{c}{2R}=\frac{abc}{4R}.$$

Равенство доказано.`
  }
];
