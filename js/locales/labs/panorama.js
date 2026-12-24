// Panorama & parallax: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: '941484fc',
  de: r`<p>Halte einen Finger hoch und schließe abwechselnd das eine und das andere Auge: Der Finger springt vor dem Hintergrund hin und her. Dieser Sprung heißt <strong>Parallaxe</strong>. Er entsteht, weil du von zwei leicht verschiedenen Punkten aus schaust.</p>
<p>Ein Panorama wird aus mehreren Fotos zusammengesetzt, zwischen denen die Kamera gedreht wird. Dreht sie sich um den falschen Punkt, entsteht jedes Foto an einem etwas anderen Ort, und nahe Dinge springen von Bild zu Bild genauso. Wo die Fotos überlappen, sind sie dann doppelt zu sehen oder zerschnitten. Dreht man die Kamera um einen besonderen Punkt im Objektiv, den <strong>parallaxenfreien Punkt</strong>, verschwindet der Sprung.</p>`,
  fr: r`<p>Levez un doigt et fermez un œil, puis l’autre : le doigt saute devant l’arrière-plan. Ce saut est la <strong>parallaxe</strong> ; il vient de ce que l’on regarde depuis deux points légèrement différents.</p>
<p>Un panorama est assemblé à partir de plusieurs photos prises en faisant tourner l’appareil. Si l’appareil tourne autour du mauvais point, chaque photo est prise d’un endroit un peu différent, et les objets proches sautent de la même façon d’une image à l’autre. Là où les photos se recouvrent, ils apparaissent alors en double ou sont coupés en deux. Tourner autour d’un point particulier situé dans l’objectif, le <strong>point sans parallaxe</strong>, fait disparaître ce saut.</p>`,
  es: r`<p>Levanta un dedo y cierra primero un ojo y luego el otro: el dedo salta sobre el fondo. Ese salto es el <strong>paralaje</strong>, y se debe a que miras desde dos puntos ligeramente distintos.</p>
<p>Una panorámica se une a partir de varias fotos hechas girando la cámara. Si la cámara gira alrededor del punto equivocado, cada foto se hace desde un lugar un poco distinto y los objetos cercanos saltan de una toma a otra de la misma manera. Donde las fotos se solapan, salen entonces dobles o cortados por la mitad. Girar alrededor de un punto especial dentro del objetivo, el <strong>punto sin paralaje</strong>, hace desaparecer el salto.</p>` },
// try 1
{ of: '0dc5fb37',
  de: r`Zeige die <strong>Differenz der Bilder</strong> an und schiebe den Pupillenversatz auf <strong>0 mm</strong>: Das Geisterbild des nahen Pfostens verschwindet.`,
  fr: r`Affichez la <strong>Différence des images</strong> et amenez le décalage de la pupille à <strong>0 mm</strong> : l’image fantôme du poteau proche disparaît.`,
  es: r`Muestra la <strong>Diferencia entre tomas</strong> y lleva el desplazamiento de la pupila a <strong>0 mm</strong>: la imagen fantasma del poste cercano desaparece.` },
// try 2
{ of: '8271457a',
  de: 'Stelle den Versatz wieder auf 60 mm und verschiebe den nahen Pfosten von 1 m auf 10 m: Je weiter das Objekt entfernt ist, desto kleiner ist der Fehler.',
  fr: 'Remettez le décalage à 60 mm et déplacez le poteau proche de 1 m à 10 m : plus l’objet est loin, plus l’erreur est petite.',
  es: 'Vuelve a poner el desplazamiento en 60 mm y lleva el poste cercano de 1 m a 10 m: cuanto más lejos está el objeto, menor es el error.' },
// try 3
{ of: '86e09390',
  de: r`Halbiere die <strong>Drehung zwischen den beiden Bildern</strong>: Kleinere Drehungen ergeben weniger Parallaxe pro Nahtstelle, aber du brauchst mehr Bilder.`,
  fr: r`Divisez par deux la <strong>rotation entre les deux images</strong> : des rotations plus petites donnent moins de parallaxe par raccord, mais il faut plus d’images.`,
  es: r`Reduce a la mitad el <strong>giro entre las dos tomas</strong>: los giros más pequeños dan menos paralaje en cada unión, pero necesitas más tomas.` },
// text
{ of: '84a7b409',
  de: 'Parallaxenfreier Punkt und Knotenpunkt der Objektive aus der Bibliothek (paraxial, mm hinter dem vorderen Scheitel)',
  fr: 'Point sans parallaxe et point nodal des objectifs de la bibliothèque (paraxial, mm derrière le sommet avant)',
  es: 'Punto sin paralaje y punto nodal de los objetivos de la biblioteca (paraxial, mm por detrás del vértice delantero)' },
// text
{ of: 'a963d50d',
  de: 'Objektiv',
  fr: 'Objectif',
  es: 'Objetivo' },
// text
{ of: 'b8a88d4b',
  de: 'Eintrittspupille',
  fr: 'Pupille d’entrée',
  es: 'Pupila de entrada' },
// text
{ of: 'bd608f9a',
  de: 'Vorderer Knotenpunkt',
  fr: 'Point nodal objet',
  es: 'Punto nodal anterior' },
// text
{ of: '81a75162',
  de: 'Differenz',
  fr: 'Écart',
  es: 'Diferencia' },
// text
{ of: '84c3a243',
  de: 'Beide fallen nur zusammen, wenn die Blende in der vorderen Hauptebene liegt. Beim Doppel-Gauß liegen sie 8 mm auseinander; dreht man, wie oft empfohlen, um den Knotenpunkt, bleibt also Parallaxe übrig.',
  fr: 'Les deux ne coïncident que si le diaphragme se trouve dans le plan principal objet. Pour le double-Gauss, ils sont à 8 mm l’un de l’autre ; tourner autour du point nodal, comme on le recommande souvent, laisse donc de la parallaxe.',
  es: 'Los dos solo coinciden cuando el diafragma está en el plano principal anterior. En el doble Gauss están a 8 mm uno de otro; girar alrededor del punto nodal, como se recomienda a menudo, sigue dejando paralaje.' },
// rule
{ of: '5cc7984e',
  de: r`\[\Delta\varphi \approx \frac{2e\,\sin(\Delta/2)}{d}\]
<p>Dreht man die Kamera um \(\Delta\) um einen Punkt im Abstand \(e\) von der Eintrittspupille, verschiebt sich die Pupille seitlich um etwa \(2e\sin(\Delta/2)\). Ein Objekt im Abstand \(d\) verschiebt sich dann um diesen Betrag geteilt durch \(d\), im Bogenmaß (rad). Liegt die Pupille 60 mm vor der Stativschraube, dreht man um 40° und steht ein Pfosten 1 m entfernt, so sind das etwa 0,04 rad (2,4°): rund 170 Pixel bei einem 24-mm-Objektiv und 6-µm-Pixeln. Bei allem, was mehr als einige hundert Meter entfernt ist, schadet derselbe Versatz nicht.</p>`,
  fr: r`\[\Delta\varphi \approx \frac{2e\,\sin(\Delta/2)}{d}\]
<p>Faire tourner l’appareil de \(\Delta\) autour d’un point situé à la distance \(e\) de la pupille d’entrée déplace la pupille latéralement d’environ \(2e\sin(\Delta/2)\). Un objet à la distance \(d\) se décale alors de cette longueur divisée par \(d\), en radians. Avec la pupille 60 mm en avant de la vis du trépied, des rotations de 40° et un poteau à 1 m, cela fait environ 0,04 rad (2,4°) : à peu près 170 pixels avec un objectif de 24 mm et des pixels de 6 µm. Le même décalage est sans conséquence pour tout ce qui est à plus de quelques centaines de mètres.</p>`,
  es: r`\[\Delta\varphi \approx \frac{2e\,\sin(\Delta/2)}{d}\]
<p>Girar la cámara un ángulo \(\Delta\) alrededor de un punto situado a una distancia \(e\) de la pupila de entrada mueve la pupila hacia un lado unos \(2e\sin(\Delta/2)\). Un objeto a la distancia \(d\) se desplaza entonces esa cantidad dividida por \(d\), en radianes. Con la pupila 60 mm por delante del tornillo del trípode, giros de 40° y un poste a 1 m, son unos 0,04 rad (2,4°): alrededor de 170 píxeles con un objetivo de 24 mm y píxeles de 6 µm. El mismo desplazamiento es inofensivo para todo lo que está a más de unos cientos de metros.</p>` },
// rule, limits
{ of: 'c86bd4a6',
  de: 'Sie setzt voraus, dass die seitliche Verschiebung klein gegenüber dem Abstand ist. Fisheyes und manche Weitwinkelobjektive haben keinen einzelnen parallaxenfreien Punkt, weil ihre Eintrittspupille mit dem Blickwinkel wandert. Alles, was sich zwischen den Aufnahmen bewegt, verursacht Fehler beim Zusammensetzen, wie sorgfältig du auch drehst.',
  fr: 'Elle suppose que le décalage latéral est petit devant la distance. Les fisheyes et certains objectifs grand-angle n’ont pas de point sans parallaxe unique, car leur pupille d’entrée se déplace avec l’angle de visée. Tout ce qui bouge entre les prises de vue provoque des erreurs d’assemblage, quel que soit le soin apporté à la rotation.',
  es: 'Supone que el desplazamiento lateral es pequeño comparado con la distancia. Los ojos de pez y algunos objetivos gran angular no tienen un único punto sin paralaje, porque su pupila de entrada se mueve con el ángulo de visión. Todo lo que se mueve entre una toma y otra provoca errores de unión, por mucho cuidado que pongas al girar.' },
// theory, title
{ of: '6850ab68',
  de: 'Wohin mit der Drehachse?',
  fr: 'Où placer l’axe de rotation',
  es: 'Dónde poner el eje de giro' },
// theory
{ of: 'acbb8a80',
  de: r`<div class="theory-cols"><div>
<h3>Die Eintrittspupille ist das Zentrum der Perspektive</h3>
<p>Jeder bildgebende Strahl geht auf der Objektseite durch die Eintrittspupille: das Bild der Aperturblende, von vorn gesehen. Der Hauptstrahl jedes Bildpunkts zielt auf ihre Mitte. Zwei Fotos zeigen nur dann dieselbe Perspektive und lassen sich ohne Parallaxe zusammensetzen, wenn ihre Eintrittspupillen zusammenfallen. Eine Drehung der Kamera um jeden anderen Punkt bringt die Pupille an die Stelle</p>
\[\mathbf p_k = \mathbf R(\theta_k)\,\mathbf e,\]
<p>und die Richtungen, in denen ein Objekt im Abstand \(d\) geradeaus dann erscheint, unterscheiden sich zwischen zwei um \(\pm\Delta/2\) gedrehten Bildern um</p>
\[\Delta\varphi = 2\arctan\frac{e\sin(\Delta/2)}{d - e\cos(\Delta/2)} \approx \frac{2e\sin(\Delta/2)}{d}.\]
<p>Der Hintergrund (hier 60 m entfernt) verschiebt sich weit weniger. Die Stitching-Software richtet den Hintergrund aus. Nahe Objekte liegen dann um die Differenz falsch und erscheinen in der Überblendung doppelt oder zerschnitten. Die Testsuite prüft diese Formel exakt gegen die Geometrie des Raycastings.</p>
<h3>„Knotenpunkt“ ist eine falsche Bezeichnung</h3>
<p>Panoramaköpfe werden oft auf den „Knotenpunkt“ oder „Nodalpunkt“ eingestellt. Die Knotenpunkte sind ein anderes Paar von Kardinalpunkten: Ein Strahl, der auf den vorderen zielt, verlässt den hinteren unter demselben Winkel, und in Luft fallen sie mit den Hauptpunkten zusammen. Sie bestimmen den Bildmaßstab, nicht die Perspektive. Die Tabelle berechnet beides für die Objektive der Bibliothek aus ihren paraxialen Matrizen: \(z_{EP} = B/A\) für das Bild der Blende, \(z_H = (D-1)/C\) für den vorderen Hauptpunkt. Beide stimmen nur überein, wenn die Blende in der Hauptebene liegt, wie bei einer dünnen Linse.</p>
</div><div>
<h3>Wie genau muss der Drehpunkt sitzen?</h3>
<p>Damit der Fehler unter einem Pixel der Winkelgröße \(p/f\) bleibt, darf die Pupille höchstens</p>
\[e_\text{max} = \frac{p}{f}\,\frac{d}{2\sin(\Delta/2)}\]
<p>von der Achse entfernt sein. Mit 6-µm-Pixeln, einem 24-mm-Objektiv, Schritten von 40° und einem Objekt in 1 m sind das 0,37 mm. Panoramaköpfe werden deshalb mit Probeaufnahmen zweier fluchtender Pfosten justiert. Bei fernen Szenen lockert sich die Forderung proportional zum Abstand; darum gelingen Landschaftspanoramen aus der Hand, während Innenräume misslingen.</p>
<h3>Weitwinkel und Fisheyes</h3>
<p>Für Bündel abseits der Achse wandert und kippt die Eintrittspupille eines echten Objektivs mit dem Feldwinkel (Aberration der Pupille). Besonders stark bewegt sie sich bei Fisheyes, deren Pupille zum Feldrand hin um mehrere Millimeter nach vorn wandert. Der parallaxenfreie Punkt ist dann nur für einen bestimmten Feldwinkel definiert, meist für die Überlappungszone. Diese Seite verwendet eine feste Pupille pro Bild, also die paraxiale Näherung.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>La pupille d’entrée est le centre de la perspective</h3>
<p>Tout rayon qui forme l’image passe, côté objet, par la pupille d’entrée : l’image du diaphragme d’ouverture vue de l’avant. Le rayon principal de chaque point image vise son centre. Deux photos n’ont une perspective identique, et ne peuvent être assemblées sans parallaxe, que si leurs pupilles d’entrée coïncident. Faire tourner l’appareil autour de tout autre point amène la pupille en</p>
\[\mathbf p_k = \mathbf R(\theta_k)\,\mathbf e,\]
<p>et un objet situé droit devant à la distance \(d\) apparaît alors, dans deux images orientées à \(\pm\Delta/2\), dans des directions qui diffèrent de</p>
\[\Delta\varphi = 2\arctan\frac{e\sin(\Delta/2)}{d - e\cos(\Delta/2)} \approx \frac{2e\sin(\Delta/2)}{d}.\]
<p>L’arrière-plan (ici à 60 m) se déplace beaucoup moins. Le logiciel d’assemblage aligne l’arrière-plan ; les objets proches sont donc mal placés, de la différence entre les deux, et apparaissent en double ou coupés dans le fondu. La suite de tests vérifie exactement cette formule par rapport à la géométrie du lancer de rayons.</p>
<h3>« Point nodal » est un terme impropre</h3>
<p>On règle souvent les têtes panoramiques sur le « point nodal ». Les points nodaux sont une autre paire de points cardinaux : un rayon qui vise le premier ressort du second sous le même angle, et dans l’air ils coïncident avec les points principaux. Ils déterminent l’échelle de l’image, pas la perspective. Le tableau calcule les deux pour les objectifs de la bibliothèque à partir de leurs matrices paraxiales : \(z_{EP} = B/A\) pour l’image du diaphragme, \(z_H = (D-1)/C\) pour le point principal objet. Ils ne concordent que si le diaphragme se trouve dans le plan principal, comme dans une lentille mince.</p>
</div><div>
<h3>Avec quelle précision faut-il placer le pivot ?</h3>
<p>Pour que l’erreur reste inférieure à un pixel de taille angulaire \(p/f\), la pupille doit se trouver à moins de</p>
\[e_\text{max} = \frac{p}{f}\,\frac{d}{2\sin(\Delta/2)}\]
<p>de l’axe. Avec des pixels de 6 µm, un objectif de 24 mm, des pas de 40° et un objet à 1 m, cela fait 0,37 mm. On règle donc les têtes panoramiques avec des photos d’essai de deux poteaux alignés. Pour les scènes lointaines, l’exigence se relâche proportionnellement à la distance ; c’est pourquoi les panoramas de paysage à main levée réussissent et ceux d’intérieur échouent.</p>
<h3>Grands-angles et fisheyes</h3>
<p>Pour les faisceaux hors axe, la pupille d’entrée d’un vrai objectif se déplace et s’incline avec l’angle de champ (aberration pupillaire). Elle se déplace fortement dans les fisheyes, dont la pupille avance de plusieurs millimètres vers le bord du champ. Le point sans parallaxe est alors défini pour un angle de champ particulier, en général celui de la zone de recouvrement. Cette page utilise une pupille fixe par image, c’est-à-dire l’approximation paraxiale.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>La pupila de entrada es el centro de la perspectiva</h3>
<p>Todo rayo que forma la imagen pasa, en el lado del objeto, por la pupila de entrada: la imagen del diafragma de apertura vista desde delante. El rayo principal de cada punto de la imagen apunta a su centro. Dos fotografías muestran la misma perspectiva, y se pueden unir sin paralaje, solo si sus pupilas de entrada coinciden. Girar la cámara alrededor de cualquier otro punto lleva la pupila a</p>
\[\mathbf p_k = \mathbf R(\theta_k)\,\mathbf e,\]
<p>y un objeto situado justo enfrente a la distancia \(d\) aparece entonces, en dos tomas giradas \(\pm\Delta/2\), en direcciones que difieren en</p>
\[\Delta\varphi = 2\arctan\frac{e\sin(\Delta/2)}{d - e\cos(\Delta/2)} \approx \frac{2e\sin(\Delta/2)}{d}.\]
<p>El fondo (aquí a 60 m) se mueve mucho menos. El programa de unión alinea el fondo, así que los objetos cercanos quedan mal colocados en la diferencia y aparecen dobles o cortados en la fusión. El conjunto de pruebas comprueba esta fórmula de forma exacta con la geometría del trazado de rayos.</p>
<h3>«Punto nodal» es un nombre equivocado</h3>
<p>Los cabezales panorámicos se ajustan a menudo al «punto nodal». Los puntos nodales son otro par de puntos cardinales: un rayo dirigido al anterior sale del posterior con el mismo ángulo, y en el aire coinciden con los puntos principales. Determinan la escala de la imagen, no la perspectiva. La tabla calcula ambos para los objetivos de la biblioteca a partir de sus matrices paraxiales: \(z_{EP} = B/A\) para la imagen del diafragma, \(z_H = (D-1)/C\) para el punto principal anterior. Solo coinciden cuando el diafragma está en el plano principal, como en una lente delgada.</p>
</div><div>
<h3>¿Con qué precisión hay que colocar el pivote?</h3>
<p>Para que el error quede por debajo de un píxel de tamaño angular \(p/f\), la pupila debe estar a menos de</p>
\[e_\text{max} = \frac{p}{f}\,\frac{d}{2\sin(\Delta/2)}\]
<p>del eje. Con píxeles de 6 µm, un objetivo de 24 mm, pasos de 40° y un objeto a 1 m, son 0,37 mm. Por eso los cabezales panorámicos se ajustan con fotos de prueba de dos postes alineados. En escenas lejanas la exigencia se relaja en proporción a la distancia; por eso las panorámicas de paisajes a pulso salen bien y las de interiores fallan.</p>
<h3>Grandes angulares y ojos de pez</h3>
<p>Para los haces fuera del eje, la pupila de entrada de un objetivo real se mueve y se inclina con el ángulo de campo (aberración de la pupila). Se mueve mucho en los ojos de pez, cuya pupila avanza varios milímetros hacia el borde del campo. El punto sin paralaje queda entonces definido para un ángulo de campo concreto, normalmente el de la zona de solape. Esta página usa una pupila fija por toma, es decir, la aproximación paraxial.</p>
</div></div>` },
];
