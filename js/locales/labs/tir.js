// Total internal reflection: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: '76f1a12a',
  de: r`<p>Licht, das aus Glas austritt, wird vom Lot weggebrochen. Jenseits des Grenzwinkels (etwa 41° bei gewöhnlichem Glas) kommt es gar nicht mehr hinaus und wird vollständig reflektiert: besser als von jedem versilberten Spiegel. Ferngläser falten ihr Licht mit Prismen, die so arbeiten. Das klappt aber nur bei Strahlen, die jenseits des Grenzwinkels auf die Fläche treffen, und ein lichtstarkes Objektiv schickt manche Strahlen zu steil auf die Fläche. Bei gewöhnlichem Glas entweichen sie, und die Ränder des hellen Kreises, den du im Okular siehst, werden grau. Glas mit höherer Brechzahl hat einen kleineren Grenzwinkel und hält mehr von ihnen zurück. Ein Luftspalt, der dünner ist als eine Wellenlänge, lässt etwas Licht überspringen: Die Reflexion ist „verhindert“.</p>`,
  fr: r`<p>La lumière qui sort du verre s’écarte de la perpendiculaire. Au-delà de l’angle critique (environ 41° pour un verre ordinaire), elle ne peut plus sortir du tout et se réfléchit en totalité : mieux que sur n’importe quel miroir argenté. Les jumelles replient leur lumière avec des prismes qui fonctionnent ainsi. Cela ne marche que pour les rayons qui rencontrent la face au-delà de l’angle critique, et un objectif très ouvert en envoie certains trop près de la perpendiculaire : avec un verre ordinaire, ils s’échappent, et les bords du cercle clair que vous voyez dans l’oculaire deviennent gris. Un verre d’indice plus élevé a un angle critique plus petit et en retient davantage. Une lame d’air plus mince qu’une longueur d’onde laisse passer un peu de lumière de l’autre côté : la réflexion est dite « frustrée ».</p>`,
  es: r`<p>La luz que sale del vidrio se aleja de la perpendicular. Más allá del ángulo crítico (unos 41° en un vidrio corriente) ya no puede salir y se refleja toda: mejor que en cualquier espejo plateado. Los prismáticos pliegan su luz con prismas que funcionan así. Solo vale para los rayos que llegan a la cara más allá del ángulo crítico, y un objetivo luminoso envía algunos demasiado cerca de la perpendicular: con vidrio corriente se escapan, y los bordes del círculo brillante que ves en el ocular se vuelven grises. Un vidrio de índice más alto tiene un ángulo crítico menor y retiene más rayos. Una rendija de aire más fina que una longitud de onda deja que parte de la luz salte al otro lado: la reflexión queda «frustrada».</p>` },
// try 1
{ of: 'a72eb7c1',
  de: r`Vergleiche bei <strong>f/4</strong> die beiden Pupillen. Gehe dann auf <strong>f/6</strong>: Erholt sich N-BK7?`,
  fr: r`À <strong>f/4</strong>, comparez les deux pupilles. Passez ensuite à <strong>f/6</strong> : le N-BK7 s’en remet-il ?`,
  es: r`Con <strong>f/4</strong>, compara las dos pupilas. Después pasa a <strong>f/6</strong>: ¿se recupera el N-BK7?` },
// try 2
{ of: 'bc28853b',
  de: r`Stelle den Winkel an der Fläche auf <strong>45°</strong> und verkleinere den Luftspalt: Bei welchem Spalt kommt die Hälfte des Lichts hinüber?`,
  fr: r`Réglez l’angle sur la face à <strong>45°</strong> et amincissez la lame d’air : pour quelle épaisseur la moitié de la lumière traverse-t-elle ?`,
  es: r`Pon el ángulo en la cara en <strong>45°</strong> y estrecha la rendija de aire: ¿con qué rendija cruza la mitad de la luz?` },
// try 3
{ of: '836c9cdf',
  de: r`Finde den Winkel, bei dem sich die beiden Polarisationen um <strong>45°</strong> in der Phase unterscheiden: Warum nutzt ein Fresnel-Rhombus zwei solche Reflexionen?`,
  fr: r`Trouvez l’angle où les deux polarisations ont une différence de phase de <strong>45°</strong> : pourquoi un parallélépipède de Fresnel utilise-t-il deux réflexions de ce type ?`,
  es: r`Encuentra el ángulo en el que las dos polarizaciones difieren <strong>45°</strong> en fase: ¿por qué un rombo de Fresnel usa dos reflexiones así?` },
// rule
{ of: 'efb2630c',
  de: r`\[\sin\theta_c = \frac{1}{n}\]
<p>In Glas der Brechzahl \(n\) wird Licht, das jenseits von \(\theta_c\) auf die Oberfläche trifft, total reflektiert. Für N-BK7 (\(n = {nBK}\) bei 550 nm) ist \(\theta_c = {critBK}^\circ\), für N-BAK4 (\(n = {nBA}\)) sind es \({critBA}^\circ\). Ein Porroprisma trifft der Achsenstrahl unter 45°, im Glas bleibt also ein Spielraum von \(45^\circ - \theta_c\): Der Lichtkegel eines Objektivs wird in N-BK7 bis f/{fBK} und in N-BAK4 bis f/{fBA} noch ganz total reflektiert.</p>`,
  fr: r`\[\sin\theta_c = \frac{1}{n}\]
<p>Dans un verre d’indice \(n\), la lumière qui rencontre la surface au-delà de \(\theta_c\) est totalement réfléchie. Pour le N-BK7 (\(n = {nBK}\) à 550 nm), \(\theta_c = {critBK}^\circ\) ; pour le N-BAK4 (\(n = {nBA}\)), c’est \({critBA}^\circ\). Dans un prisme de Porro, le rayon axial rencontre les faces à 45°, et la marge à l’intérieur du verre est donc \(45^\circ - \theta_c\) : le cône d’un objectif reste totalement réfléchi jusqu’à f/{fBK} dans le N-BK7 et jusqu’à f/{fBA} dans le N-BAK4.</p>`,
  es: r`\[\sin\theta_c = \frac{1}{n}\]
<p>Dentro de un vidrio de índice \(n\), la luz que llega a la superficie más allá de \(\theta_c\) se refleja totalmente. Para N-BK7 (\(n = {nBK}\) a 550 nm) \(\theta_c = {critBK}^\circ\); para N-BAK4 (\(n = {nBA}\)) es \({critBA}^\circ\). En un prisma de Porro el rayo axial incide a 45°, así que el margen dentro del vidrio es \(45^\circ - \theta_c\): el cono de un objetivo sigue reflejándose por completo hasta f/{fBK} en N-BK7 y hasta f/{fBA} en N-BAK4.</p>` },
// rule, limits
{ of: 'c01e463b',
  de: 'Sie gilt nur für Strahlen in der Ebene aus Flächennormale und Achse; windschiefe Strahlen und der Feldwinkel verschieben den Spielraum. Die Totalreflexion ist nur dann total, wenn nichts die Fläche berührt: Schmutz, Klebstoff oder ein zweites Glas, das näher als etwa eine Wellenlänge liegt, lassen Licht durch (verhinderte Totalreflexion).',
  fr: 'Elle ne vaut que pour les rayons situés dans le plan de la normale à la face et de l’axe ; les rayons gauches et l’angle de champ décalent la marge. La réflexion totale n’est totale que si rien ne touche la face : de la saleté, de la colle ou un second verre à moins d’une longueur d’onde environ laissent passer de la lumière (RTI frustrée).',
  es: 'Solo vale para los rayos en el plano formado por la normal de la cara y el eje; los rayos oblicuos fuera de ese plano y el ángulo de campo desplazan el margen. La reflexión total solo es total si nada toca la cara: la suciedad, el pegamento o un segundo vidrio a menos de una longitud de onda aproximadamente dejan pasar luz (RTI frustrada).' },
// theory, title
{ of: 'f382f557',
  de: 'Reflexion ohne Ausweg',
  fr: 'Une réflexion sans issue',
  es: 'Una reflexión sin salida' },
// theory
{ of: 'a82f0686',
  de: r`<div class="theory-cols"><div>
<h3>Der Grenzwinkel und die evaneszente Welle</h3>
<p>Das Snelliussche Gesetz \(n\sin\theta = \sin\theta'\) hat in der Luft keine reelle Lösung mehr, sobald \(n\sin\theta > 1\) ist. Die durchgelassene Welle gibt es weiterhin, aber ihr Richtungskosinus senkrecht zur Fläche ist imaginär, \(\cos\theta' = i\sqrt{n^2\sin^2\theta - 1}\): Sie läuft an der Fläche entlang und klingt von ihr weg wie \(e^{-\kappa z}\) ab, mit</p>
\[\kappa = \frac{2\pi}{\lambda}\sqrt{n^2\sin^2\theta - 1}.\]
<p>Die Amplitude fällt auf der Strecke \(1/\kappa\) um den Faktor \(1/e\), die Intensität auf der Strecke \(1/2\kappa\): bei 45° in N-BK7 und 550 nm sind das 224 nm und 112 nm. Die evaneszente Welle trägt im Mittel keine Energie weg, also haben beide Fresnel-Koeffizienten den Betrag eins. Die Reflexion ist total und ganz ohne Verlust, während ein Metallspiegel immer einen Teil des Lichts absorbiert.</p>
<h3>Die Phase der Totalreflexion</h3>
<p>Die Phase des reflektierten Lichts ändert sich für die beiden Polarisationen unterschiedlich (Born &amp; Wolf §1.5.4):</p>
\[\tan\frac{\delta_s}{2} = \frac{\sqrt{n^2\sin^2\theta - 1}}{n\cos\theta},\qquad \tan\frac{\delta_p}{2} = \frac{n\sqrt{n^2\sin^2\theta - 1}}{\cos\theta}.\]
<p>Die Differenz \(\Delta = \delta_p - \delta_s\) mit \(\tan(\Delta/2) = \cos\theta\sqrt{\sin^2\theta - 1/n^2}/\sin^2\theta\) hat ihr Maximum bei \(\tan(\Delta_\text{max}/2) = (n^2 - 1)/2n\): {peak}° für \(n = 1{,}51\). Der Fresnel-Rhombus nutzt zwei Reflexionen mit je 45° Phasendifferenz (bei 48,6° oder 54,6° in Glas mit 1,51), um lineare in zirkulare Polarisation zu verwandeln, fast unabhängig von der Wellenlänge.</p>
<h3>Verhinderte Totalreflexion</h3>
<p>Bringt man einen zweiten Glasblock bis auf einen Bruchteil einer Wellenlänge heran, erreicht ihn die evaneszente Welle und wird wieder zu einer laufenden Welle: Licht tunnelt durch den Spalt, das optische Gegenstück zum quantenmechanischen Tunneln. Für einen Spalt \(d\) summiert die Seite die Mehrfachreflexionen im Spalt (die Airy-Summe) mit \(e^{2i\beta} = e^{-2\kappa d}\):</p>
\[r = r_{12}\,\frac{1 - e^{-2\kappa d}}{1 - r_{12}^2 e^{-2\kappa d}},\qquad T = 1 - |r|^2,\]
<p>also fällt \(T\) bei breiten Spalten wie \(e^{-2\kappa d}\). Unterhalb des Grenzwinkels beschreibt dieselbe Formel die gewöhnliche dünne Luftschicht. Bei 45° in N-BK7 durchquert die Hälfte des Lichts (über die Polarisationen gemittelt) einen Spalt von 163 nm, und ein Spalt von einem Mikrometer lässt noch 0,04 % durch. Court und von Willisen wandten die verhinderte Totalreflexion auf den Entwurf von Laserresonatoren an.</p>
</div><div>
<h3>Porroprismen</h3>
<p>Ein Paar rechtwinkliger Prismen richtet im Fernglas das Bild durch vier Totalreflexionen auf. Die Seite verfolgt jeden Strahl von der Pupille des Objektivs durch die Eintrittsfläche (Brechung) und über die vier Flächen (vektorielle Reflexion) und multipliziert die vier Reflexionsgrade: 1, wo die Reflexion total ist, sonst den Fresnel-Wert, wo der Einfallswinkel kleiner als der Grenzwinkel ist. Im ersten Prisma ist Licht, das entlang \(x\) polarisiert ist, an beiden Flächen p-polarisiert, im zweiten Prisma s-polarisiert; der erhaltene Anteil ist also \(\tfrac12(R_{p1}R_{p2}R_{s3}R_{s4} + R_{s1}R_{s2}R_{p3}R_{p4})\).</p>
<p>Ein Strahl, der zu einer Fläche hin geneigt ist, trifft die andere Fläche desselben Prismas unter einem kleineren Einfallswinkel. Jedes Prisma dunkelt daher zwei gegenüberliegende Seiten der Pupille ab, und das zweite, um 90° gedrehte Prisma die beiden anderen. Bei einem lichtstarken Objektiv und N-BK7 bekommt die helle Austrittspupille, die man hinter dem Okular sieht, einen eher quadratischen Umriss mit grauen Rändern. Die höhere Brechzahl von N-BAK4 senkt \(\theta_c\) um etwa 1,7° und hält die Pupille bis ungefähr f/3,3 rund. Das sind berechnete Folgen der Geometrie. Echte Ferngläser verlieren auch Licht an den acht Glas-Luft-Flächen und durch Vignettierung an den Prismengehäusen; beides lässt die Seite weg.</p>
<h3>Näherungen</h3>
<p>Eine Wellenlänge (550 nm); ebene Flächen unter genau 45°; Licht von einem Punkt auf der Achse oder unter einem einzigen Feldwinkel; Polarisation im zweiten Prisma ohne die kleine Drehung, die windschiefe Strahlen erfahren; keine Absorption im Glas und keine Vergütung. Die Seitenansicht zeigt nur Strahlen in einer Ebene.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>L’angle critique et l’onde évanescente</h3>
<p>La loi de Snell-Descartes \(n\sin\theta = \sin\theta'\) n’a plus de solution réelle dans l’air dès que \(n\sin\theta > 1\). L’onde transmise existe toujours, mais son cosinus directeur perpendiculaire à la surface est imaginaire, \(\cos\theta' = i\sqrt{n^2\sin^2\theta - 1}\) : elle se propage le long de la surface et décroît en s’en éloignant comme \(e^{-\kappa z}\), avec</p>
\[\kappa = \frac{2\pi}{\lambda}\sqrt{n^2\sin^2\theta - 1}.\]
<p>L’amplitude est divisée par e (facteur \(1/e\)) sur \(1/\kappa\) et l’intensité sur \(1/2\kappa\) : à 45° dans le N-BK7 et à 550 nm, cela fait 224 nm et 112 nm. L’onde évanescente n’emporte en moyenne aucune énergie, donc les deux coefficients de Fresnel ont pour module un : la réflexion est totale, sans aucune perte, alors qu’un miroir métallique absorbe toujours une partie de la lumière.</p>
<h3>La phase de la réflexion totale</h3>
<p>La phase de la lumière réfléchie change différemment pour les deux polarisations (Born &amp; Wolf §1.5.4) :</p>
\[\tan\frac{\delta_s}{2} = \frac{\sqrt{n^2\sin^2\theta - 1}}{n\cos\theta},\qquad \tan\frac{\delta_p}{2} = \frac{n\sqrt{n^2\sin^2\theta - 1}}{\cos\theta}.\]
<p>La différence \(\Delta = \delta_p - \delta_s\), avec \(\tan(\Delta/2) = \cos\theta\sqrt{\sin^2\theta - 1/n^2}/\sin^2\theta\), est maximale pour \(\tan(\Delta_\text{max}/2) = (n^2 - 1)/2n\) : {peak}° pour \(n = 1{,}51\). Le parallélépipède de Fresnel utilise deux réflexions de 45° de déphasage chacune (à 48,6° ou 54,6° dans un verre d’indice 1,51) pour transformer une polarisation linéaire en polarisation circulaire, presque indépendamment de la longueur d’onde.</p>
<h3>Réflexion totale interne frustrée</h3>
<p>Approchez un second bloc de verre à une fraction de longueur d’onde : l’onde évanescente l’atteint et redevient une onde progressive. La lumière traverse la lame par effet tunnel, l’analogue optique de l’effet tunnel quantique. Pour une lame d’épaisseur \(d\), la page additionne les réflexions multiples dans la lame (somme d’Airy) avec \(e^{2i\beta} = e^{-2\kappa d}\) :</p>
\[r = r_{12}\,\frac{1 - e^{-2\kappa d}}{1 - r_{12}^2 e^{-2\kappa d}},\qquad T = 1 - |r|^2,\]
<p>donc \(T\) décroît comme \(e^{-2\kappa d}\) pour les lames épaisses. Au-dessous de l’angle critique, la même formule est celle de la lame d’air mince ordinaire. À 45° dans le N-BK7, la moitié de la lumière (en moyenne sur les polarisations) traverse une lame de 163 nm, et une lame d’un micromètre laisse encore passer 0,04 %. Court et von Willisen ont appliqué la RTI frustrée à la conception de cavités laser.</p>
</div><div>
<h3>Prismes de Porro</h3>
<p>Dans des jumelles, une paire de prismes à angle droit redresse l’image par quatre réflexions totales. La page suit chaque rayon depuis la pupille de l’objectif à travers la face d’entrée (réfraction) et sur les quatre faces (réflexion vectorielle), et multiplie les quatre facteurs de réflexion : 1 là où la réflexion est totale, la valeur de Fresnel là où l’angle d’incidence est inférieur à l’angle critique. Dans le premier prisme, la lumière polarisée selon \(x\) est polarisée p sur les deux faces, et dans le second prisme elle est polarisée s ; la part conservée est donc \(\tfrac12(R_{p1}R_{p2}R_{s3}R_{s4} + R_{s1}R_{s2}R_{p3}R_{p4})\).</p>
<p>Un rayon incliné vers une face rencontre l’autre face du même prisme sous un angle d’incidence plus petit ; chaque prisme assombrit donc deux côtés opposés de la pupille, et le second prisme, tourné de 90°, les deux autres. Avec un objectif très ouvert et du N-BK7, la pupille de sortie claire que l’on voit derrière l’oculaire prend un contour presque carré aux bords gris. L’indice plus élevé du N-BAK4 abaisse \(\theta_c\) d’environ 1,7° et garde la pupille ronde jusqu’à f/3,3 environ. Ce sont des conséquences calculées de la géométrie ; les jumelles réelles perdent aussi de la lumière sur les huit surfaces air-verre et par vignettage dû aux boîtiers des prismes, ce que la page laisse de côté.</p>
<h3>Approximations</h3>
<p>Une seule longueur d’onde (550 nm) ; des faces planes à 45° exactement ; de la lumière venant d’un point sur l’axe ou à un seul angle de champ ; une polarisation traitée dans le second prisme sans la petite rotation que subissent les rayons gauches ; ni absorption dans le verre, ni traitement antireflet. La vue de côté ne montre que les rayons d’un seul plan.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>El ángulo crítico y la onda evanescente</h3>
<p>La ley de Snell \(n\sin\theta = \sin\theta'\) deja de tener solución real en el aire en cuanto \(n\sin\theta > 1\). La onda transmitida sigue existiendo, pero su coseno director perpendicular a la superficie es imaginario, \(\cos\theta' = i\sqrt{n^2\sin^2\theta - 1}\): viaja a lo largo de la superficie y decae al alejarse de ella como \(e^{-\kappa z}\), con</p>
\[\kappa = \frac{2\pi}{\lambda}\sqrt{n^2\sin^2\theta - 1}.\]
<p>La amplitud cae en un factor \(1/e\) en \(1/\kappa\) y la intensidad en \(1/2\kappa\): a 45° en N-BK7 y 550 nm son 224 nm y 112 nm. La onda evanescente no se lleva energía en promedio, así que los dos coeficientes de Fresnel tienen módulo uno: la reflexión es total, sin pérdida alguna, mientras que un espejo metálico siempre absorbe parte de la luz.</p>
<h3>La fase de la reflexión total</h3>
<p>La fase de la luz reflejada cambia de forma distinta para las dos polarizaciones (Born &amp; Wolf §1.5.4):</p>
\[\tan\frac{\delta_s}{2} = \frac{\sqrt{n^2\sin^2\theta - 1}}{n\cos\theta},\qquad \tan\frac{\delta_p}{2} = \frac{n\sqrt{n^2\sin^2\theta - 1}}{\cos\theta}.\]
<p>La diferencia \(\Delta = \delta_p - \delta_s\), con \(\tan(\Delta/2) = \cos\theta\sqrt{\sin^2\theta - 1/n^2}/\sin^2\theta\), alcanza su máximo en \(\tan(\Delta_\text{max}/2) = (n^2 - 1)/2n\): {peak}° para \(n = 1{,}51\). El rombo de Fresnel usa dos reflexiones de 45° de desfase cada una (a 48,6° o 54,6° en vidrio de 1,51) para convertir la polarización lineal en circular casi sin depender de la longitud de onda.</p>
<h3>Reflexión total interna frustrada</h3>
<p>Si se acerca un segundo bloque de vidrio a una fracción de longitud de onda, la onda evanescente lo alcanza y vuelve a ser una onda viajera: la luz atraviesa la rendija por efecto túnel, el análogo óptico del túnel cuántico. Para una rendija \(d\), la página suma las reflexiones múltiples en la rendija (la suma de Airy) con \(e^{2i\beta} = e^{-2\kappa d}\):</p>
\[r = r_{12}\,\frac{1 - e^{-2\kappa d}}{1 - r_{12}^2 e^{-2\kappa d}},\qquad T = 1 - |r|^2,\]
<p>de modo que \(T\) cae como \(e^{-2\kappa d}\) en las rendijas anchas. Por debajo del ángulo crítico, la misma fórmula es la de una lámina delgada de aire corriente. A 45° en N-BK7, la mitad de la luz (promediada sobre las polarizaciones) cruza una rendija de 163 nm, y una rendija de un micrómetro todavía deja pasar un 0,04 %. Court y von Willisen aplicaron la RTI frustrada al diseño de cavidades láser.</p>
</div><div>
<h3>Prismas de Porro</h3>
<p>En unos prismáticos, un par de prismas de ángulo recto endereza la imagen mediante cuatro reflexiones totales. La página sigue cada rayo desde la pupila del objetivo a través de la cara de entrada (refracción) y por las cuatro caras (reflexión vectorial), y multiplica las cuatro reflectancias: 1 donde la reflexión es total, y el valor de Fresnel donde el ángulo de incidencia es menor que el crítico. En el primer prisma, la luz polarizada según \(x\) tiene polarización p en ambas caras, y en el segundo prisma tiene polarización s, así que la fracción conservada es \(\tfrac12(R_{p1}R_{p2}R_{s3}R_{s4} + R_{s1}R_{s2}R_{p3}R_{p4})\).</p>
<p>Un rayo inclinado hacia una cara llega a la otra cara del mismo prisma con un ángulo de incidencia menor, de modo que cada prisma oscurece dos lados opuestos de la pupila, y el segundo prisma, girado 90°, los otros dos. Con un objetivo luminoso y N-BK7, la pupila de salida brillante que se ve tras el ocular toma un contorno casi cuadrado con bordes grises. El índice más alto del N-BAK4 baja \(\theta_c\) alrededor de 1,7° y mantiene redonda la pupila hasta cerca de f/3,3. Son consecuencias calculadas de la geometría; los prismáticos reales también pierden luz en las ocho superficies aire-vidrio y por el viñeteo de las monturas de los prismas, que la página no incluye.</p>
<h3>Aproximaciones</h3>
<p>Una sola longitud de onda (550 nm); caras planas a 45° exactos; luz de un punto en el eje o a un único ángulo de campo; polarización en el segundo prisma sin la pequeña rotación que adquieren los rayos oblicuos; sin absorción en el vidrio y sin recubrimientos. La vista lateral muestra solo rayos en un plano.</p>
</div></div>` },
];
