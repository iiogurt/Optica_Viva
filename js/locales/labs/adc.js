// Atmospheric dispersion & ADC: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: '1f42c8c7',
  de: r`<p>Die Atmosphäre biegt Sternenlicht, das schräg in sie eintritt; deshalb scheinen Sterne etwas höher am Himmel zu stehen als in Wirklichkeit. Wie ein schwaches Prisma biegt sie blaues Licht etwas stärker als rotes. Abseits des Zenits (des Punkts senkrecht über dir) wird darum jeder Stern zu einem winzigen senkrechten Regenbogen auseinandergezogen, der nur einen Bruchteil einer Bogensekunde lang ist.</p>
<p>Für scharfe Bilder und für Spektrografen mit schmalen Spalten ist das von Bedeutung. Große Teleskope heben es mit einem <strong>atmosphärischen Dispersionskorrektor</strong> auf: zwei Paaren von Glasprismen, die sich gegeneinander drehen und so einen gleich großen, umgekehrten Regenbogen erzeugen.</p>`,
  fr: r`<p>L’atmosphère dévie la lumière des étoiles qui y entre de biais : les étoiles paraissent donc un peu plus hautes dans le ciel qu’elles ne le sont. Comme un prisme faible, elle dévie le bleu un peu plus que le rouge. Loin du zénith (le point juste au-dessus de votre tête), chaque étoile est ainsi étirée en un minuscule arc-en-ciel vertical, long d’une fraction de seconde d’arc.</p>
<p>Pour des images nettes et pour les spectrographes à fente étroite, cet étalement compte. Les grands télescopes l’annulent avec un <strong>correcteur de dispersion atmosphérique</strong> : deux paires de prismes en verre qui tournent l’une par rapport à l’autre pour créer un arc-en-ciel égal et opposé.</p>`,
  es: r`<p>La atmósfera desvía la luz de las estrellas que entra en ella inclinada, así que las estrellas parecen estar un poco más altas en el cielo de lo que están. Como un prisma débil, desvía la luz azul un poco más que la roja. Por eso, lejos del cenit (el punto justo encima de ti), cada estrella se estira en un diminuto arcoíris vertical, de una fracción de segundo de arco de largo.</p>
<p>Para obtener imágenes nítidas y para los espectrógrafos de rendija estrecha, ese estiramiento importa. Los grandes telescopios lo anulan con un <strong>corrector de dispersión atmosférica</strong>: dos pares de prismas de vidrio que giran uno respecto al otro para crear un arcoíris igual y opuesto.</p>` },
// try 1
{ of: 'e062763f',
  de: r`Erhöhe die <strong>Zenitdistanz</strong> von 0° auf 70°: Der Regenbogen wächst zum Horizont hin schnell.`,
  fr: r`Augmentez la <strong>distance zénithale</strong> de 0° à 70° : l’arc-en-ciel grandit vite vers l’horizon.`,
  es: r`Aumenta la <strong>distancia cenital</strong> de 0° a 70°: el arcoíris crece deprisa hacia el horizonte.` },
// try 2
{ of: '1a518f2b',
  de: r`Schalte den <strong>Korrektor</strong> aus und wieder ein: Die Farben fallen wieder zu einem einzigen Bild zusammen.`,
  fr: r`Désactivez puis réactivez le <strong>correcteur</strong> : les couleurs se rassemblent en une seule image.`,
  es: r`Apaga y enciende el <strong>corrector</strong>: los colores vuelven a juntarse en una sola imagen.` },
// try 3
{ of: '6ef1afd4',
  de: r`Wechsle den <strong>Standort</strong> von Meereshöhe zum Mauna Kea: In der dünneren Luft ist der Effekt etwa ein Drittel kleiner.`,
  fr: r`Faites passer le <strong>site</strong> du niveau de la mer au Mauna Kea : dans l’air plus ténu, l’effet est environ un tiers plus faible.`,
  es: r`Cambia el <strong>lugar</strong> del nivel del mar a Mauna Kea: en el aire más tenue, el efecto es alrededor de un tercio menor.` },
// rule
{ of: '8a81f79d',
  de: r`\[R \approx (n-1)\tan z\]
<p>Die Refraktion hebt einen Stern mit der Zenitdistanz \(z\) um etwa \((n-1)\tan z\) an. Auf Meereshöhe ist \(n - 1 \approx 2{,}8 \times 10^{-4}\), sodass ein Stern bei 45° um 57″ höher erscheint. Blaues Licht hat ein etwas größeres \(n\): Zwischen 400 und 700 nm beträgt der Unterschied bei 45° 1,4″, schon das Mehrfache der Größe eines beugungsbegrenzten Bildes an einem großen Teleskop. Bei 60° ist er \(\sqrt3\)-mal so groß.</p>`,
  fr: r`\[R \approx (n-1)\tan z\]
<p>La réfraction relève une étoile de distance zénithale \(z\) d’environ \((n-1)\tan z\). Au niveau de la mer, \(n - 1 \approx 2{,}8 \times 10^{-4}\), donc à 45° une étoile monte de 57″. La lumière bleue a un \(n\) légèrement plus grand : entre 400 et 700 nm, l’écart à 45° est de 1,4″, déjà plusieurs fois la taille d’une image limitée par la diffraction sur un grand télescope. À 60°, il est \(\sqrt3\) fois plus grand.</p>`,
  es: r`\[R \approx (n-1)\tan z\]
<p>La refracción eleva una estrella con distancia cenital \(z\) en unos \((n-1)\tan z\). Al nivel del mar, \(n - 1 \approx 2{,}8 \times 10^{-4}\), así que a 45° una estrella sube 57″. La luz azul tiene un \(n\) algo mayor: entre 400 y 700 nm la diferencia a 45° es de 1,4″, ya varias veces el tamaño de una imagen limitada por difracción en un telescopio grande. A 60° es \(\sqrt3\) veces mayor.</p>` },
// rule, limits
{ of: 'c1e731ae',
  de: 'Die planparallele Formel gilt bis etwa 75° vom Zenit; näher am Horizont spielt die Krümmung der Atmosphäre eine Rolle. Die Brechzahl hängt von Druck, Temperatur und Feuchte ab, und ein Korrektor hebt die Dispersion pro Einstellung nur für eine einzige Zenitdistanz exakt auf.',
  fr: 'La formule plan-parallèle vaut jusqu’à environ 75° du zénith ; plus près de l’horizon, la courbure de l’atmosphère compte. L’indice de réfraction dépend de la pression, de la température et de l’humidité, et un correcteur n’annule exactement la dispersion que pour une seule distance zénithale par réglage.',
  es: 'La fórmula plano-paralela sirve hasta unos 75° del cenit; más cerca del horizonte importa la curvatura de la atmósfera. El índice de refracción depende de la presión, la temperatura y la humedad, y un corrector solo anula exactamente la dispersión para una distancia cenital en cada ajuste.' },
// theory, title
{ of: 'daae0513',
  de: 'Ein Prisma aus Luft',
  fr: 'Un prisme fait d’air',
  es: 'Un prisma hecho de aire' },
// theory
{ of: '3db04623',
  de: r`<div class="theory-cols"><div>
<h3>Die Refraktion und ihre Dispersion</h3>
<p>Licht, das schräg in die Atmosphäre eintritt, wird zur Senkrechten hin gebrochen. Bei einer planparallelen Atmosphäre zählt nur die Brechzahl am Teleskop, und die scheinbare Anhebung ist</p>
\[R \approx (n-1)\tan z,\]
<p>etwa 57″ bei 45° vom Zenit auf Meereshöhe. Nach Edléns Formel für Normluft,</p>
\[(n-1)\times10^8 = 8342{,}54 + \frac{2\,406\,147}{130-\sigma^2} + \frac{15\,998}{38{,}9-\sigma^2},\quad \sigma = 1/\lambda\ [\mu\text{m}^{-1}],\]
<p>skaliert mit Druck und Temperatur, ist \(n-1\) bei 400 nm etwa 2,5 % größer als bei 700 nm. Der Stern wird zu einem kurzen senkrechten Spektrum, mit dem blauen Ende zum Zenit hin, der Länge \([n(\lambda_1)-n(\lambda_2)]\tan z\). Bei 60° sind das 2,5″ auf Meereshöhe und 1,9″ am Paranal, wo die Luft dünner ist. Das Seeing beträgt an guten Standorten 0,5–0,8″, adaptive Optik erreicht 0,05″; die Verschmierung überwiegt also bald. In der Spektroskopie geht ein Teil des Lichts an einem schmalen Spalt vorbei, wenn der Spalt nicht entlang des parallaktischen Winkels liegt (Filippenko 1982).</p>
</div><div>
<h3>Der atmosphärische Dispersionskorrektor</h3>
<p>Ein ADC besteht aus zwei gleichen Prismendubletts in einem konvergenten oder kollimierten Strahl. Jedes Dublett verbindet zwei Gläser, deren Keilwinkel so gewählt sind, dass die Ablenkung bei einer mittleren Wellenlänge verschwindet, \(A_1(n_1-1) = A_2(n_2-1)\); übrig bleibt eine Dispersion \(\delta(\lambda) = A_1(n_1-1) - A_2(n_2-1)\). Dreht man die beiden Dubletts um \(\pm\theta\) um die Achse, so addieren sich ihre Dispersionen als Vektoren: \(2\delta\cos\theta\) in einer Richtung, während sich die dazu senkrechten Komponenten aufheben. Stellt man \(\cos\theta\) für jede Zenitdistanz passend ein, so hebt das die Dispersion der Atmosphäre auf. Weil Glas und Luft verschieden geformte Dispersionskurven haben, bleibt ein kleines <em>sekundäres Spektrum</em> übrig (die grüne Kurve). Gute Glaspaare drücken es auf wenige Hundertstel einer Bogensekunde. Die planparallele Formel ist unterhalb von 70° auf etwa 1 % genau. Wasserdampf, der die Refraktivität der Luft leicht senkt, wird vernachlässigt.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>La réfraction et sa dispersion</h3>
<p>La lumière qui entre obliquement dans l’atmosphère est déviée vers la verticale. Pour une atmosphère plan-parallèle, seul compte l’indice de réfraction au télescope, et le gain apparent de hauteur est</p>
\[R \approx (n-1)\tan z,\]
<p>soit environ 57″ à 45° du zénith au niveau de la mer. La formule d’Edlén pour l’air standard,</p>
\[(n-1)\times10^8 = 8342{,}54 + \frac{2\,406\,147}{130-\sigma^2} + \frac{15\,998}{38{,}9-\sigma^2},\quad \sigma = 1/\lambda\ [\mu\text{m}^{-1}],\]
<p>corrigée de la pression et de la température, donne un \(n-1\) environ 2,5 % plus grand à 400 nm qu’à 700 nm. L’étoile devient un court spectre vertical, l’extrémité bleue vers le zénith, de longueur \([n(\lambda_1)-n(\lambda_2)]\tan z\). À 60°, cela fait 2,5″ au niveau de la mer et 1,9″ à Paranal, où l’air est plus ténu. Le seeing des bons sites est de 0,5–0,8″ et l’optique adaptative atteint 0,05″ : l’étalement domine donc vite. En spectroscopie, une partie de la lumière manque une fente étroite, sauf si la fente est orientée selon l’angle parallactique (Filippenko 1982).</p>
</div><div>
<h3>Le correcteur de dispersion atmosphérique</h3>
<p>Un ADC est une paire de doublets de prismes identiques placés dans un faisceau convergent ou collimaté. Chaque doublet associe deux verres dont les angles au sommet sont choisis pour que la déviation s’annule à une longueur d’onde centrale, \(A_1(n_1-1) = A_2(n_2-1)\), ce qui laisse une dispersion \(\delta(\lambda) = A_1(n_1-1) - A_2(n_2-1)\). En tournant les deux doublets de \(\pm\theta\) autour de l’axe, on additionne leurs dispersions comme des vecteurs : \(2\delta\cos\theta\) dans une direction, tandis que les composantes perpendiculaires s’annulent. Il suffit de régler \(\cos\theta\) pour chaque distance zénithale afin d’annuler la dispersion de l’atmosphère. Comme les courbes de dispersion du verre et de l’air n’ont pas la même forme, il reste un petit <em>spectre secondaire</em> (la courbe verte). De bonnes paires de verres le ramènent à quelques centièmes de seconde d’arc. La formule plan-parallèle est exacte à environ 1 % près en dessous de 70°. La vapeur d’eau, qui abaisse légèrement la réfractivité, est négligée.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>La refracción y su dispersión</h3>
<p>La luz que entra oblicuamente en la atmósfera se desvía hacia la vertical. En una atmósfera plano-paralela solo importa el índice de refracción en el telescopio, y la elevación aparente es</p>
\[R \approx (n-1)\tan z,\]
<p>unos 57″ a 45° del cenit al nivel del mar. La fórmula de Edlén para el aire estándar,</p>
\[(n-1)\times10^8 = 8342{,}54 + \frac{2\,406\,147}{130-\sigma^2} + \frac{15\,998}{38{,}9-\sigma^2},\quad \sigma = 1/\lambda\ [\mu\text{m}^{-1}],\]
<p>escalada con la presión y la temperatura, da un \(n-1\) alrededor de un 2,5 % mayor a 400 nm que a 700 nm. La estrella se convierte en un corto espectro vertical, con el extremo azul hacia el cenit, de longitud \([n(\lambda_1)-n(\lambda_2)]\tan z\). A 60° son 2,5″ al nivel del mar y 1,9″ en Paranal, donde el aire es más tenue. El seeing en buenos lugares es de 0,5–0,8″ y la óptica adaptativa llega a 0,05″, así que ese estiramiento domina pronto. En espectroscopía, parte de la luz no entra por una rendija estrecha a menos que la rendija siga el ángulo paraláctico (Filippenko 1982).</p>
</div><div>
<h3>El corrector de dispersión atmosférica</h3>
<p>Un ADC es un par de dobletes de prismas idénticos en un haz convergente o colimado. Cada doblete combina dos vidrios con ángulos de ápice elegidos para que la desviación se anule a una longitud de onda central, \(A_1(n_1-1) = A_2(n_2-1)\), lo que deja una dispersión \(\delta(\lambda) = A_1(n_1-1) - A_2(n_2-1)\). Al girar los dos dobletes \(\pm\theta\) alrededor del eje, sus dispersiones se suman como vectores: \(2\delta\cos\theta\) en una dirección, mientras que las componentes perpendiculares se cancelan. Ajustando \(\cos\theta\) para cada distancia cenital se anula la dispersión de la atmósfera. Como las curvas de dispersión del vidrio y del aire tienen formas distintas, queda un pequeño <em>espectro secundario</em> (la curva verde). Los buenos pares de vidrios lo reducen a unas centésimas de segundo de arco. La fórmula plano-paralela tiene una exactitud de alrededor del 1 % por debajo de 70°. Se desprecia el vapor de agua, que reduce ligeramente la refractividad.</p>
</div></div>` },
];
