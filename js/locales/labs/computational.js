// Computational photography: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: '4a98b336',
  de: r`<p>Der winzige Sensor eines Smartphones sammelt wenig Licht, und doch sehen seine Nachtfotos sauber und scharf aus. Der Trick: Statt eines langen Fotos nimmt es viele kurze auf. Jedes davon ist scharf, weil der Hand keine Zeit zum Wackeln bleibt, und wenn man sie mittelt, sinkt das Rauschen fast so stark wie bei einer einzigen langen Belichtung.</p>
<p>Die winzigen Bewegungen der Hand helfen sogar: Jedes Bild landet an einer etwas anderen Stelle auf dem Pixelraster, sodass alle zusammen Details festhalten, die feiner sind als ein Pixel. Auch der unscharfe Hintergrund im „Porträtmodus“ ist berechnet: Das Smartphone schätzt, wie weit jeder Teil des Bildes entfernt ist, und macht die fernen Teile unscharf. Das misslingt dort, wo die Schätzung der Tiefe zu grob ist, etwa rund um die Haare.</p>`,
  fr: r`<p>Le minuscule capteur d’un téléphone recueille peu de lumière, et pourtant ses photos de nuit paraissent propres et nettes. L’astuce consiste à prendre beaucoup de photos courtes au lieu d’une seule longue : chacune est nette, parce que la main n’a pas le temps de trembler, et leur moyenne réduit le bruit presque autant que le ferait une longue pose.</p>
<p>Les petits mouvements de la main sont même utiles : chaque image tombe à un endroit légèrement différent de la grille des pixels, si bien qu’ensemble elles enregistrent des détails plus fins qu’un pixel. L’arrière-plan flou du « mode portrait » est lui aussi calculé : le téléphone estime à quelle distance se trouve chaque partie de l’image et rend floues les parties lointaines, ce qui échoue là où cette estimation est grossière, autour des cheveux.</p>`,
  es: r`<p>El diminuto sensor de un móvil recoge poca luz y, sin embargo, sus fotos nocturnas se ven limpias y nítidas. El truco es hacer muchas fotos cortas en lugar de una larga: cada una sale nítida porque a la mano no le da tiempo a temblar, y promediarlas reduce el ruido casi tanto como lo haría una sola exposición larga.</p>
<p>Los pequeños movimientos de la mano incluso ayudan: cada toma cae en un lugar un poco distinto de la cuadrícula de píxeles, así que juntas registran detalles más finos que un píxel. El fondo borroso del «modo retrato» también está calculado: el móvil estima a qué distancia está cada parte de la imagen y desenfoca las lejanas, lo que falla donde esa estimación es tosca, alrededor del pelo.</p>` },
// try 1
{ of: '75a80003',
  de: r`Stelle <strong>Bilder in der Serie</strong> erst auf 1, dann auf 16: Der Mittelwert der Serie wird so sauber wie die Langzeitbelichtung, aber ohne deren Verwacklung.`,
  fr: r`Réglez <strong>Images dans la rafale</strong> sur 1, puis sur 16 : la moyenne de la rafale devient aussi propre que la pose longue, sans son bougé.`,
  es: r`Pon <strong>Tomas en la ráfaga</strong> en 1 y luego en 16: el promedio de la ráfaga queda tan limpio como la exposición larga, pero sin su trepidación.` },
// try 2
{ of: 'd845b5f5',
  de: r`Vergleiche den Mittelwert der Serie mit der <strong>Superauflösung</strong> an den feinsten Balken.`,
  fr: r`Comparez la moyenne de la rafale à la fusion en <strong>super-résolution</strong> sur les barres les plus fines.`,
  es: r`Compara el promedio de la ráfaga con la fusión en <strong>superresolución</strong> en las barras más finas.` },
// try 3
{ of: '222d6ea9',
  de: r`Mach die <strong>Tiefenkarte</strong> gröber: Die Haare rund um den Kopf verschwinden in der Unschärfe, und ein Lichthof entsteht.`,
  fr: r`Rendez la <strong>carte de profondeur</strong> plus grossière : les cheveux autour de la tête se perdent dans le flou et un halo apparaît.`,
  es: r`Haz más tosco el <strong>mapa de profundidad</strong>: el pelo alrededor de la cabeza se pierde en el desenfoque y aparece un halo.` },
// rule
{ of: '1a700b94',
  de: r`\[\mathrm{SNR}_N = \sqrt{N}\;\mathrm{SNR}_1\]
<p>Mittelt man \(N\) deckungsgleich ausgerichtete Bilder, so verbessert sich das Signal-Rausch-Verhältnis um \(\sqrt N\), solange das Photonenrauschen überwiegt: 16 Bilder sind 4-mal sauberer, so gut wie eine 16-mal längere Belichtung, aber ohne deren Verwacklung. Jedes Bild bringt sein eigenes Ausleserauschen mit, daher fällt eine Serie bei sehr wenig Licht etwas hinter eine einzelne lange Belichtung zurück: Mit 20 Photonen pro weißem Pixel und 2 e⁻ Ausleserauschen erreichen 8 Bilder 92 % ihres Signal-Rausch-Verhältnisses.</p>`,
  fr: r`\[\mathrm{SNR}_N = \sqrt{N}\;\mathrm{SNR}_1\]
<p>Faire la moyenne de \(N\) images alignées améliore le rapport signal sur bruit d’un facteur \(\sqrt N\) tant que le bruit de photons domine : 16 images sont 4 fois plus propres, aussi bonnes qu’une pose 16 fois plus longue, mais sans son bougé. Chaque image ajoute son propre bruit de lecture ; en très faible lumière, une rafale reste donc un peu en deçà d’une seule longue pose : avec 20 photons par pixel blanc et 2 e⁻ de bruit de lecture, 8 images atteignent 92 % de son rapport signal sur bruit.</p>`,
  es: r`\[\mathrm{SNR}_N = \sqrt{N}\;\mathrm{SNR}_1\]
<p>Promediar \(N\) tomas alineadas mejora la relación señal-ruido en un factor \(\sqrt N\) mientras domina el ruido de los fotones: 16 tomas son 4 veces más limpias, tan buenas como una exposición 16 veces más larga pero sin su trepidación. Cada toma añade su propio ruido de lectura, así que con muy poca luz una ráfaga queda algo por detrás de una sola exposición larga: con 20 fotones por píxel blanco y 2 e⁻ de ruido de lectura, 8 tomas alcanzan el 92 % de su relación señal-ruido.</p>` },
// rule, limits
{ of: '69b4a5ef',
  de: 'Sie setzt eine perfekte Ausrichtung und eine unbewegte Szene voraus. Echte Verfahren verwerfen bewegte Teile, was dort einen Teil des Gewinns kostet, und Fehler bei der Ausrichtung verwischen feine Details. Für die Superauflösung müssen die Verschiebungen außerdem über das Pixel verteilt sein, und das Objektiv muss Details auflösen, die feiner sind als ein Pixel.',
  fr: 'Elle suppose un alignement parfait et une scène immobile ; les vraies fusions rejettent les parties en mouvement, ce qui y coûte une partie du gain, et les erreurs d’alignement rendent flous les détails fins. La super-résolution demande en outre que les décalages soient répartis sur le pixel et que l’objectif résolve des détails plus fins qu’un pixel.',
  es: 'Supone una alineación perfecta y una escena inmóvil; las fusiones reales descartan las partes en movimiento, lo que cuesta ahí parte de la ganancia, y los errores de alineación emborronan los detalles finos. La superresolución necesita además que los desplazamientos se repartan por el píxel y que el objetivo resuelva detalles más finos que un píxel.' },
// theory, title
{ of: 'e6f0a453',
  de: 'Wie die Bilder entstehen',
  fr: 'Comment les images sont faites',
  es: 'Cómo se hacen las imágenes' },
// theory
{ of: 'c875c3bd',
  de: r`<div class="theory-cols"><div>
<h3>Serien</h3>
<p>Eine hochaufgelöste Testtafel (ein Siemensstern und Balken bis hinab zu 2 Tafelpixeln) wird von Pixeln abgetastet, die vier Tafelpixel breit sind. Jedes Bild ist um einen zufälligen Bruchteil eines Pixels versetzt, wie es das Zittern der Hand bewirken würde. Jedes Pixel sammelt poissonverteilte Photonen (\(S\) pro weißem Pixel), dazu kommt gaußsches Ausleserauschen \(\sigma_r\). Die einfache Mittelung richtet die Bilder auf ganze Pixel aus und mittelt sie. Die Superauflösung setzt jeden Abtastwert an seine wahre Subpixelposition auf einem doppelt so feinen Raster und mittelt, was in jede Zelle fällt, so wie es Serienverfahren mit der von ihnen geschätzten Bewegung tun. Die Langzeitbelichtung sammelt dieselbe Lichtmenge in einem einzigen Bild, verwischt durch die Bewegung der Hand.</p>
</div><div>
<h3>Porträtmodus</h3>
<p>Ein Kopf mit feinen Haarsträhnen befindet sich in 2 m Entfernung vor einem Hintergrund aus Lichtern. Eine echte Optik macht nur den Hintergrund unscharf, Pixel für Pixel. Die berechnete Fassung geht vom scharfen Foto und einer Tiefenkarte mit verringerter Auflösung aus (wie sie Stereopixel oder ein neuronales Netz liefern), trennt sie mit einem Schwellenwert in Motiv und Hintergrund und zeichnet alles weich, was als Hintergrund markiert ist. Das trifft auch die scharfen Haarsträhnen, die der Karte entgehen; so entstehen Lichthöfe und verschmierte Kanten.</p>
<div class="callout">Smartphones verfeinern ihre Tiefenkarten mit bildgeführten Filtern und Segmentierung, was diese Fehler verringert, aber nicht beseitigt; die Simulation zeigt die unbehandelte Wirkung einer groben Karte.</div>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Rafales</h3>
<p>Une mire à haute résolution (une étoile de Siemens et des barres descendant jusqu’à 2 pixels de la mire) est échantillonnée par des pixels larges de quatre pixels de la mire, chaque image étant décalée au hasard d’une fraction de pixel, comme le ferait le tremblement de la main. Chaque pixel recueille des photons de loi de Poisson (\(S\) par pixel blanc), plus un bruit de lecture gaussien \(\sigma_r\). La moyenne aligne les images au pixel entier près, puis les moyenne ; la fusion en super-résolution place chaque échantillon à sa vraie position, à une fraction de pixel près, sur une grille deux fois plus fine et fait la moyenne de ce qui tombe dans chaque cellule, comme les méthodes par rafale avec le mouvement qu’elles estiment. La pose longue recueille la même lumière totale en une seule image, étalée par le mouvement de la main.</p>
</div><div>
<h3>Mode portrait</h3>
<p>Une tête aux fines mèches de cheveux se trouve à 2 m, devant un arrière-plan de lumières. Une vraie optique ne rend flou que l’arrière-plan, pixel par pixel. La version calculée part de la photo nette et d’une carte de profondeur à résolution réduite (comme celle que donnent des pixels stéréo ou un réseau de neurones), la sépare par un seuil en sujet et arrière-plan, et rend flou tout ce qui est marqué comme arrière-plan, y compris les mèches nettes que la carte a manquées ; il en résulte des halos et des bords bavés.</p>
<div class="callout">Les téléphones affinent leurs cartes de profondeur par des filtres guidés par l’image et par segmentation, ce qui réduit ces erreurs sans les supprimer ; la simulation montre l’effet brut d’une carte grossière.</div>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Ráfagas</h3>
<p>Una carta de prueba de alta resolución (una estrella de Siemens y barras de hasta 2 píxeles de la carta) se muestrea con píxeles de cuatro píxeles de la carta de ancho, y cada toma se desplaza al azar una fracción de píxel, como lo haría el temblor de la mano. Cada píxel recoge fotones con estadística de Poisson (\(S\) por píxel blanco) más un ruido de lectura gaussiano \(\sigma_r\). El promedio alinea las tomas a píxeles enteros y las promedia; la fusión en superresolución coloca cada muestra en su verdadera posición subpíxel sobre una cuadrícula el doble de fina y promedia lo que cae en cada celda, como hacen los métodos de ráfaga con el movimiento que estiman. La exposición larga recoge la misma luz total en una sola toma, emborronada por el movimiento de la mano.</p>
</div><div>
<h3>Modo retrato</h3>
<p>Una cabeza con finos mechones de pelo está a 2 m, delante de un fondo de luces. Una óptica real desenfoca solo el fondo, píxel a píxel. La versión calculada parte de la foto nítida y de un mapa de profundidad de resolución reducida (como el que dan los píxeles estéreo o una red neuronal), lo divide con un umbral en sujeto y fondo, y desenfoca todo lo marcado como fondo, incluidos los mechones nítidos que se le escapan; de ahí salen halos y bordes corridos.</p>
<div class="callout">Los móviles refinan sus mapas de profundidad con filtros guiados por la imagen y segmentación, lo que reduce estos errores pero no los elimina; la simulación muestra el efecto sin corregir de un mapa tosco.</div>
</div></div>` },
];
