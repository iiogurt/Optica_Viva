// Pinhole camera: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: 'ded1310a',
  de: r`<p>Eine Lochkamera ist eine dunkle Kiste mit einem winzigen Loch anstelle eines Objektivs. Das Licht von jedem Punkt der Szene geht als schmales Bündel durch das Loch und malt einen kleinen Fleck auf den Film. So entsteht ein Bild, das auf dem Kopf steht.</p>
<p>Ein großes Loch malt große Flecke, die sich überlappen: Das Bild ist unscharf. Ein kleineres Loch macht es schärfer, aber nur bis zu einem gewissen Punkt. Denn Licht, das sich durch ein sehr kleines Loch zwängt, breitet sich dahinter aus (Beugung), wie Wasser hinter einer engen Lücke. Das schärfste Bild liefert ein Loch dazwischen. Es bekommt weniger Licht als jede Kamera mit Objektiv: Belichtungen dauern Sekunden.</p>`,
  fr: r`<p>Un sténopé est une boîte noire percée d’un trou minuscule à la place de l’objectif. La lumière issue de chaque point de la scène traverse le trou en un étroit faisceau et peint une petite tache sur le film : il se forme une image, à l’envers.</p>
<p>Un grand trou peint de grandes taches qui se chevauchent : c’est flou. Un trou plus petit rend l’image plus nette, mais jusqu’à un certain point seulement, car la lumière qui se faufile par un très petit trou s’étale de l’autre côté (diffraction), comme l’eau après un passage étroit. L’image la plus nette vient d’un trou intermédiaire, qui reçoit moins de lumière que n’importe quel appareil à objectif : les poses durent des secondes.</p>`,
  es: r`<p>Una cámara estenopeica es una caja oscura con un orificio diminuto en lugar de un objetivo. La luz de cada punto de la escena pasa por el orificio en un haz estrecho y pinta una pequeña mancha en la película, y así se forma una imagen, cabeza abajo.</p>
<p>Un orificio grande pinta manchas grandes que se solapan: borroso. Hacerlo más pequeño da más nitidez, pero solo hasta cierto punto, porque la luz que se cuela por un orificio muy pequeño se abre al otro lado (difracción), como el agua tras un paso estrecho. La imagen más nítida la da un orificio intermedio, y recibe menos luz que cualquier cámara con objetivo: las exposiciones duran segundos.</p>` },
// try 1
{ of: '3294b3bc',
  de: r`Verkleinere die <strong>Lochblende</strong> von 1 mm auf 0,05 mm und beobachte dabei die Sterntafel: Wird sie immer schärfer?`,
  fr: r`Réduisez le <strong>sténopé</strong> de 1 mm à 0,05 mm en observant la mire en étoile : devient-elle toujours plus nette ?`,
  es: r`Reduce el <strong>estenopo</strong> de 1 mm a 0,05 mm mientras miras la carta de estrella: ¿se ve cada vez más nítida?` },
// try 2
{ of: '6e999357',
  de: r`Drücke <strong>Rayleighs Lochblende</strong> und verdopple dann den Abstand zum Film: Müsste sich das beste Loch auch verdoppeln?`,
  fr: r`Appuyez sur <strong>Sténopé de Rayleigh</strong>, puis doublez la distance au film : le meilleur trou doit-il doubler lui aussi ?`,
  es: r`Pulsa <strong>Estenopo de Rayleigh</strong> y luego duplica la distancia a la película: ¿debería duplicarse también el mejor orificio?` },
// try 3
{ of: '646e4223',
  de: r`Sieh dir die <strong>Kontrastkurve</strong> eines zu großen Lochs an: Warum erscheinen bei manchen feinen Speichen Schwarz und Weiß vertauscht?`,
  fr: r`Regardez la <strong>courbe de contraste</strong> d’un trou trop grand : pourquoi certains rayons fins de l’étoile apparaissent-ils avec le noir et le blanc inversés ?`,
  es: r`Mira la <strong>curva de contraste</strong> de un orificio demasiado grande: ¿por qué algunos radios finos de la estrella aparecen con el blanco y el negro intercambiados?` },
// rule
{ of: '6e039037',
  de: r`\[d_\text{opt} \approx 1{,}9\sqrt{f\lambda}\]
<p>Rayleighs Regel wägt den Schatten des Lochs, etwa \(d\) breit, gegen die Beugung ab, etwa \(2{,}44\lambda f/d\). Für einen Film 100 mm hinter dem Loch ergibt sie in grünem Licht (550 nm) \(1{,}9\sqrt{0{,}1\ \text{m}\times550\ \text{nm}} = 0{,}45\) mm. Das entspricht der Blendenzahl f/225 und bei Sonne einer Belichtung von etwa 2 s bei ISO 100, gegenüber 1/100 s bei f/16.</p>`,
  fr: r`\[d_\text{opt} \approx 1{,}9\sqrt{f\lambda}\]
<p>La règle de Rayleigh équilibre l’ombre du trou, large d’environ \(d\), et la diffraction, environ \(2{,}44\lambda f/d\). Pour un film placé 100 mm derrière le trou, en lumière verte (550 nm), elle donne \(1{,}9\sqrt{0{,}1\ \text{m}\times550\ \text{nm}} = 0{,}45\) mm, soit un nombre d’ouverture de f/225 et une pose au soleil d’environ 2 s à ISO 100, contre 1/100 s à f/16.</p>`,
  es: r`\[d_\text{opt} \approx 1{,}9\sqrt{f\lambda}\]
<p>La regla de Rayleigh equilibra la sombra del orificio, de ancho aproximado \(d\), con la difracción, de unos \(2{,}44\lambda f/d\). Para una película a 100 mm del orificio, con luz verde (550 nm), da \(1{,}9\sqrt{0{,}1\ \text{m}\times550\ \text{nm}} = 0{,}45\) mm, un número f de f/225 y una exposición al sol de unos 2 s a ISO 100, frente a 1/100 s a f/16.</p>` },
// rule, limits
{ of: '88f08722',
  de: 'Die Konstante hängt davon ab, was „am schärfsten“ bedeutet: Das exakte Beugungsbild ergibt 1,4 bis 1,7 für die Maße auf dieser Seite, und Rayleighs eigener Wert 1,9 stammt aus seinen Experimenten. Die Regel setzt ein Loch in einem dünnen, undurchsichtigen Blech voraus (eine dicke Platte dunkelt den Bildrand ab), Licht nahe der Achse (der Film ist im Vergleich zu seiner Größe weit vom Loch entfernt) und jeweils eine einzige Wellenlänge.',
  fr: 'La constante dépend de ce que l’on entend par « la plus nette » : la figure exacte donne 1,4 à 1,7 pour les critères de cette page, et le 1,9 de Rayleigh vient de ses expériences. La règle suppose un trou mince dans une feuille opaque (une plaque épaisse assombrit le bord de l’image), une lumière proche de l’axe (un film éloigné du trou par rapport à sa taille) et une seule longueur d’onde à la fois.',
  es: 'La constante depende de lo que signifique «más nítida»: el patrón exacto da de 1,4 a 1,7 para los criterios de esta página, y el 1,9 de Rayleigh salió de sus experimentos. La regla supone un orificio fino en una lámina opaca (una placa gruesa oscurece el borde de la imagen), luz cercana al eje (la película lejos del orificio en comparación con su tamaño) y una sola longitud de onda cada vez.' },
// theory, title
{ of: '7124df00',
  de: 'Schatten, Beugung und die Fresnel-Zonen',
  fr: 'L’ombre, la diffraction et les zones de Fresnel',
  es: 'La sombra, la difracción y las zonas de Fresnel' },
// theory
{ of: 'fca8994f',
  de: r`<div class="theory-cols"><div>
<h3>Das Feld hinter dem Loch</h3>
<p>Eine Punktquelle im Abstand \(u\) schickt eine Kugelwelle auf ein Loch vom Radius \(a\). In der Fresnel-Näherung ist das Feld auf dem Film, im Abstand \(f\) und im Radius \(r\) um das geometrische Bild des Punktes,</p>
\[U(r) = \frac{2\pi}{\lambda f}\int_0^a e^{i\pi\rho^2/\lambda z_e}\,J_0\!\left(\frac{2\pi r\rho}{\lambda f}\right)\rho\,d\rho,\qquad \frac1{z_e} = \frac1u + \frac1f,\]
<p>bezogen auf das Feld am Loch. Die quadratische Phase ist die einer Linse, die auf die falsche Entfernung fokussiert ist: Eine Lochblende ist eine einwandfreie Linse mit unendlicher Brennweite, defokussiert um genau den Betrag, den die Kamera braucht. Alles hängt von der Fresnel-Zahl \(N = a^2/\lambda z_e\) ab, der Zahl der Halbwellenzonen, die das Loch vom Bildpunkt aus gesehen überdeckt. Auf der Achse ist das Integral elementar,</p>
\[I(0) = \left(\frac{z_e}{f}\right)^2 4\sin^2\frac{\pi N}{2},\]
<p>am hellsten, wenn das Loch genau die erste Zone enthält (\(N = 1\), \(d = 2\sqrt{\lambda z_e}\)), und dunkel, wenn es zwei enthält. Für \(N \gg 1\) füllt das Muster den Schatten des Lochs mit der Breite \(d(1 + f/u)\); für \(N \ll 1\) ist es das Airy-Muster des Lochs mit \(2{,}44\lambda f/d\) bis zum ersten dunklen Ring. Die Seite integriert in \(q = \rho^2\). Dort ist die Fresnel-Phase linear, und jeder Schritt wird exakt integriert, mit einem Richardson-Schritt für den abgetasteten Bessel-Faktor.</p>
<h3>Die Übertragungsfunktion</h3>
<p>Als Pupille trägt das Loch die Phase \(\pi\rho^2/\lambda z_e\). Die Übertragungsfunktion ist die Überlappung zweier um \(s = \lambda f\nu\) verschobener Kopien. Darin unterscheiden sich die quadratischen Phasen um eine lineare, also gilt</p>
\[\mathrm{OTF}(\nu) = \frac1{\pi a^2}\iint_\text{overlap} e^{i2\pi x s/\lambda z_e}\,dx\,dy,\]
<p>ein eindimensionales Integral über die linsenförmige Überlappung. Die Funktion ist reell und wird jenseits ihrer ersten Nullstelle negativ. Feine Details werden dort mit vertauschtem Schwarz und Weiß wiedergegeben, die Scheinauflösung eines unscharfen Bildes. Die Seite prüft sie an der Hankel-Transformation des berechneten Musters auf \(10^{-4}\) genau.</p>
</div><div>
<h3>Welches Loch ist am schärfsten?</h3>
<p>Mit \(d = c\sqrt{f\lambda}\) (Motiv weit entfernt) ergibt das exakte Muster für jedes Maß der Schärfe ein anderes bestes \(c\):</p>
<ul>
<li>Das meiste Licht im Zentrum, gemessen am eingelassenen Licht, \(I(0)/\pi a^2 \propto \sin^2(\pi N/2)/N\), hat sein Maximum bei \(\tan x = 2x\) mit \(x = \pi N/2\): \(N = 0{,}742\), \(c = 1{,}72\).</li>
<li>Der kleinste Kreis mit der Hälfte des Lichts: \(c \approx 1{,}50\).</li>
<li>Die höchste Frequenz, die noch mit halbem Kontrast übertragen wird (MTF50): \(c \approx 1{,}38\).</li>
</ul>
<p>Rayleigh (1891) fand im Experiment \(c \approx 1{,}9\), geschrieben als \(f/d = 505\,k\,d\) mit \(d\) in Millimetern und \(k = 1 + f/u\) für ein Motiv im Abstand \(u\), also \(d \approx 1{,}9\sqrt{\lambda z_e}\). Young (1971) vermaß Bilder von Lochblenden und fand sie im Einklang mit dem Gleichgewicht zwischen geometrischer und Beugungsunschärfe. Die Unterschiede sind mäßig, weil sich die Unschärfe nahe am Optimum nur langsam ändert: Von \(1{,}4\) bis \(1{,}9\sqrt{f\lambda}\) wächst der Kreis mit der Hälfte des Lichts um etwa ein Viertel, und MTF50 fällt um etwa ein Siebtel.</p>
<h3>Licht</h3>
<p>Die Blendenzahl einer Lochblende, \(f/d\), liegt in den Hunderten. In der Sonne wird also \((N_f/16)^2\)-mal so lange belichtet wie bei f/16 (Sonnige-16-Regel: f/16 bei \(1/\text{ISO}\) Sekunden): Sekundenbruchteile bis Sekunden bei Tag, Minuten in Innenräumen. Die Schärfentiefe ist unbegrenzt in dem Sinn, dass nie etwas schärfer ist, als es die Lochblende zulässt; bei nahen Motiven ist \(z_e < f\), das beste Loch wird also etwas kleiner.</p>
<h3>Näherungen</h3>
<p>Skalare Fresnel-Beugung nahe der Achse; ein Loch in einem unendlich dünnen, undurchsichtigen Blech; jede Farbe bei einer einzigen Wellenlänge. Abseits der Achse sieht man das Loch schräg, als Ellipse, die weiter vom Film entfernt ist (das Licht nimmt mit \(\cos^4\) des Winkels ab, bei einer dicken Platte stärker); die Tafel wird behandelt, als läge jeder Punkt auf der Achse.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Le champ derrière le trou</h3>
<p>Une source ponctuelle à la distance \(u\) envoie une onde sphérique sur un trou de rayon \(a\). Dans l’approximation de Fresnel, le champ sur le film, à la distance \(f\) et au rayon \(r\) de l’image géométrique du point, est</p>
\[U(r) = \frac{2\pi}{\lambda f}\int_0^a e^{i\pi\rho^2/\lambda z_e}\,J_0\!\left(\frac{2\pi r\rho}{\lambda f}\right)\rho\,d\rho,\qquad \frac1{z_e} = \frac1u + \frac1f,\]
<p>rapporté au champ au niveau du trou. La phase quadratique est celle d’une lentille mise au point à la mauvaise distance : un sténopé est une lentille tout à fait correcte, de focale infinie, défocalisée exactement de la quantité dont l’appareil a besoin. Tout dépend du nombre de Fresnel \(N = a^2/\lambda z_e\), le nombre de zones demi-onde que couvre le trou vu du point image. Sur l’axe, l’intégrale est élémentaire,</p>
\[I(0) = \left(\frac{z_e}{f}\right)^2 4\sin^2\frac{\pi N}{2},\]
<p>maximale quand le trou contient exactement la première zone (\(N = 1\), \(d = 2\sqrt{\lambda z_e}\)) et nulle quand il en contient deux. Pour \(N \gg 1\), la figure remplit l’ombre du trou, large de \(d(1 + f/u)\) ; pour \(N \ll 1\), c’est la figure d’Airy du trou, avec \(2{,}44\lambda f/d\) jusqu’à son premier anneau sombre. La page intègre en \(q = \rho^2\), variable où la phase de Fresnel est linéaire et où chaque pas est intégré exactement, avec un pas de Richardson pour le facteur de Bessel échantillonné.</p>
<h3>La fonction de transfert</h3>
<p>En tant que pupille, le trou porte la phase \(\pi\rho^2/\lambda z_e\). La fonction de transfert est le recouvrement de deux copies décalées de \(s = \lambda f\nu\) ; les phases quadratiques y diffèrent d’une phase linéaire, donc</p>
\[\mathrm{OTF}(\nu) = \frac1{\pi a^2}\iint_\text{overlap} e^{i2\pi x s/\lambda z_e}\,dx\,dy,\]
<p>une intégrale à une dimension sur le recouvrement en forme de lentille. Elle est réelle et devient négative au-delà de son premier zéro : les détails fins sont alors reproduits avec le noir et le blanc inversés, c’est la fausse résolution d’une image floue. La page la vérifie contre la transformée de Hankel de la figure calculée, à \(10^{-4}\) près.</p>
</div><div>
<h3>Quel trou est le plus net ?</h3>
<p>Avec \(d = c\sqrt{f\lambda}\) (sujet lointain), la figure exacte donne un meilleur \(c\) différent pour chaque critère de netteté :</p>
<ul>
<li>Le plus de lumière au centre pour la lumière admise, \(I(0)/\pi a^2 \propto \sin^2(\pi N/2)/N\), est maximal là où \(\tan x = 2x\) avec \(x = \pi N/2\) : \(N = 0{,}742\), \(c = 1{,}72\).</li>
<li>Le plus petit cercle contenant la moitié de la lumière : \(c \approx 1{,}50\).</li>
<li>La fréquence la plus haute encore transmise à mi-contraste (MTF50) : \(c \approx 1{,}38\).</li>
</ul>
<p>Rayleigh (1891) a trouvé \(c \approx 1{,}9\) par l’expérience, sous la forme \(f/d = 505\,k\,d\) avec \(d\) en millimètres et \(k = 1 + f/u\) pour un sujet à la distance \(u\), soit \(d \approx 1{,}9\sqrt{\lambda z_e}\) ; Young (1971) a mesuré des images de sténopé et les a trouvées conformes à l’équilibre entre flou géométrique et flou de diffraction. Les écarts sont modestes, car le flou varie lentement près de l’optimum : de \(1{,}4\) à \(1{,}9\sqrt{f\lambda}\), le cercle contenant la moitié de la lumière grandit d’environ un quart et la MTF50 baisse d’environ un septième.</p>
<h3>Lumière</h3>
<p>Le nombre d’ouverture d’un sténopé, \(f/d\), se compte en centaines : au soleil, les poses sont donc \((N_f/16)^2\) fois plus longues qu’à f/16 (règle du f/16 ensoleillé : f/16 à \(1/\text{ISO}\) seconde), soit de quelques fractions de seconde à quelques secondes de jour, et des minutes en intérieur. La profondeur de champ est illimitée, en ce sens que rien n’est jamais plus net que le sténopé ne le permet ; pour les sujets proches, \(z_e < f\), et le meilleur trou rétrécit légèrement.</p>
<h3>Approximations</h3>
<p>Diffraction de Fresnel scalaire près de l’axe ; un trou dans une feuille opaque infiniment mince ; chaque couleur à une seule longueur d’onde. Hors de l’axe, le trou est vu de biais, comme une ellipse plus éloignée du film (la lumière décroît comme le \(\cos^4\) de l’angle, davantage avec une plaque épaisse) ; la mire est traitée comme si chaque point était sur l’axe.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>El campo detrás del orificio</h3>
<p>Una fuente puntual a la distancia \(u\) envía una onda esférica a un orificio de radio \(a\). En la aproximación de Fresnel, el campo en la película, a la distancia \(f\) y al radio \(r\) de la imagen geométrica del punto, es</p>
\[U(r) = \frac{2\pi}{\lambda f}\int_0^a e^{i\pi\rho^2/\lambda z_e}\,J_0\!\left(\frac{2\pi r\rho}{\lambda f}\right)\rho\,d\rho,\qquad \frac1{z_e} = \frac1u + \frac1f,\]
<p>relativo al campo en el orificio. La fase cuadrática es la de una lente enfocada a una distancia equivocada: un estenopo es una lente perfectamente válida, de distancia focal infinita, desenfocada exactamente en la cantidad que necesita la cámara. Todo depende del número de Fresnel \(N = a^2/\lambda z_e\), el número de zonas de media onda que abarca el orificio visto desde el punto imagen. En el eje la integral es elemental,</p>
\[I(0) = \left(\frac{z_e}{f}\right)^2 4\sin^2\frac{\pi N}{2},\]
<p>máxima cuando el orificio contiene exactamente la primera zona (\(N = 1\), \(d = 2\sqrt{\lambda z_e}\)) y nula cuando contiene dos. Para \(N \gg 1\) el patrón llena la sombra del orificio, de anchura \(d(1 + f/u)\); para \(N \ll 1\) es el patrón de Airy del orificio, con \(2{,}44\lambda f/d\) hasta su primer anillo oscuro. La página integra en \(q = \rho^2\), donde la fase de Fresnel es lineal y cada paso se integra exactamente, con un paso de Richardson para el factor de Bessel muestreado.</p>
<h3>La función de transferencia</h3>
<p>Como pupila, el orificio lleva la fase \(\pi\rho^2/\lambda z_e\). La función de transferencia es el solapamiento de dos copias desplazadas \(s = \lambda f\nu\); en él, las fases cuadráticas difieren en una fase lineal, de modo que</p>
\[\mathrm{OTF}(\nu) = \frac1{\pi a^2}\iint_\text{overlap} e^{i2\pi x s/\lambda z_e}\,dx\,dy,\]
<p>una integral unidimensional sobre el solapamiento en forma de lente. Es real y se hace negativa más allá de su primer cero: los detalles finos se reproducen entonces con el blanco y el negro intercambiados, la resolución espuria de una imagen desenfocada. La página la comprueba con la transformada de Hankel del patrón calculado, con una precisión de \(10^{-4}\).</p>
</div><div>
<h3>¿Qué orificio da más nitidez?</h3>
<p>Con \(d = c\sqrt{f\lambda}\) (motivo lejano), el patrón exacto da un mejor \(c\) distinto para cada criterio de nitidez:</p>
<ul>
<li>La mayor cantidad de luz en el centro por la luz que entra, \(I(0)/\pi a^2 \propto \sin^2(\pi N/2)/N\), tiene su máximo donde \(\tan x = 2x\) con \(x = \pi N/2\): \(N = 0{,}742\), \(c = 1{,}72\).</li>
<li>El círculo más pequeño con la mitad de la luz: \(c \approx 1{,}50\).</li>
<li>La frecuencia más alta que todavía se transmite a medio contraste (MTF50): \(c \approx 1{,}38\).</li>
</ul>
<p>Rayleigh (1891) halló \(c \approx 1{,}9\) por experimento, escrito como \(f/d = 505\,k\,d\) con \(d\) en milímetros y \(k = 1 + f/u\) para un motivo a la distancia \(u\), es decir, \(d \approx 1{,}9\sqrt{\lambda z_e}\); Young (1971) midió imágenes estenopeicas y las encontró compatibles con el equilibrio entre el desenfoque geométrico y el de difracción. Las diferencias son modestas, porque el desenfoque cambia despacio cerca del óptimo: de \(1{,}4\) a \(1{,}9\sqrt{f\lambda}\), el círculo con la mitad de la luz crece en torno a un cuarto y la MTF50 baja alrededor de un séptimo.</p>
<h3>Luz</h3>
<p>El número f de un estenopo, \(f/d\), se cuenta por centenares, así que las exposiciones al sol son \((N_f/16)^2\) veces más largas que a f/16 (regla del f/16 soleado: f/16 a \(1/\text{ISO}\) segundos): de fracciones de segundo a segundos de día, y minutos en interiores. La profundidad de campo es ilimitada en el sentido de que nada queda nunca más nítido de lo que permite el estenopo; con motivos cercanos \(z_e < f\), así que el mejor orificio se reduce un poco.</p>
<h3>Aproximaciones</h3>
<p>Difracción de Fresnel escalar cerca del eje; un orificio en una lámina opaca infinitamente fina; cada color con una sola longitud de onda. Fuera del eje el orificio se ve de lado, como una elipse más alejada de la película (la luz decae como el \(\cos^4\) del ángulo, y más con una placa gruesa); la carta se trata como si todos sus puntos estuvieran en el eje.</p>
</div></div>` },
];
