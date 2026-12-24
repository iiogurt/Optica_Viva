// Star trackers: finding your way by the stars: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: 'ce9f175e',
  de: r`<p>Eine Raumsonde muss wissen, wohin sie zeigt, bevor sie ein Teleskop oder eine Antenne ausrichten kann. Ein Sternsensor ist eine kleine Kamera, die den Himmel fotografiert, die Sterne findet, ihr Muster wiedererkennt (so wie du ein Sternbild erkennst) und daraus die Blickrichtung berechnet.</p>
<p>Sterne sind so weit weg, dass ein scharfes Objektiv jeden auf ein einziges Pixel abbilden würde. Deshalb macht die Kamera sie absichtlich ein wenig unscharf und verteilt sie über einige Pixel. Daran, wie sich das Licht auf diese Pixel verteilt, lässt sich der Mittelpunkt auf ein Zehntel Pixel oder besser bestimmen. Viele Sterne zusammen legen die Blickrichtung auf etwa eine Bogensekunde fest. So groß erscheint eine Münze aus 4 Kilometern Entfernung.</p>`,
  fr: r`<p>Un engin spatial doit savoir dans quelle direction il est tourné avant de pouvoir pointer un télescope ou une antenne. Un viseur d’étoiles est une petite caméra qui photographie le ciel, repère les étoiles, reconnaît leur motif (comme vous reconnaissez une constellation) et en déduit la direction.</p>
<p>Les étoiles sont si lointaines qu’un objectif net placerait chacune sur un seul pixel. La caméra les rend donc volontairement un peu floues, sur quelques pixels : la façon dont la lumière se répartit entre eux permet de trouver le centre au dixième de pixel près, ou mieux. Ensemble, de nombreuses étoiles fixent la direction à environ une seconde d’arc près, la largeur d’une pièce de monnaie vue à 4 kilomètres.</p>`,
  es: r`<p>Una nave espacial tiene que saber hacia dónde apunta antes de poder dirigir un telescopio o una antena. Un sensor estelar es una pequeña cámara que fotografía el cielo, encuentra las estrellas, reconoce su patrón (como tú reconoces una constelación) y deduce de ellas la dirección.</p>
<p>Las estrellas están tan lejos que un objetivo nítido pondría cada una en un solo píxel. Por eso la cámara las desenfoca un poco a propósito, sobre unos cuantos píxeles: según cómo se reparta la luz entre ellos, el centro se puede hallar con una precisión de una décima de píxel o mejor. Muchas estrellas juntas fijan la dirección con un error de alrededor de un segundo de arco, el ancho de una moneda vista desde 4 kilómetros.</p>` },
// try 1
{ of: '4372e98b',
  de: r`Mach den Fleck <strong>schärfer</strong> (σ = 0,3 Pixel): Lässt sich ein schärferer Stern genauer orten? Schau dir die S-Kurve an.`,
  fr: r`Rendez la tache <strong>plus nette</strong> (σ = 0,3 pixel) : une étoile plus nette est-elle mieux localisée ? Regardez la courbe en S.`,
  es: r`Haz la mancha <strong>más nítida</strong> (σ = 0,3 píxeles): ¿se localiza mejor una estrella más nítida? Mira la curva en S.` },
// try 2
{ of: 'f47ec25f',
  de: r`Drehe die Raumsonde mit <strong>1° pro Sekunde</strong>: Was geschieht mit den schwachen Sternen und mit dem Ausrichtungsfehler?`,
  fr: r`Faites tourner l’engin à <strong>1° par seconde</strong> : que deviennent les étoiles faibles, et l’erreur de pointage ?`,
  es: r`Haz girar la nave a <strong>1° por segundo</strong>: ¿qué les pasa a las estrellas débiles y al error de apuntado?` },
// try 3
{ of: '465d83e6',
  de: r`Verkleinere das <strong>Bildfeld</strong> auf 5°: Die Pixel sehen feinere Winkel, aber wie viele Sterne bleiben übrig?`,
  fr: r`Réduisez le <strong>champ de vue</strong> à 5° : les pixels voient des angles plus fins, mais combien d’étoiles reste-t-il ?`,
  es: r`Reduce el <strong>campo de visión</strong> a 5°: los píxeles ven ángulos más finos, pero ¿cuántas estrellas quedan?` },
// rule
{ of: 'bc6ed9ed',
  de: r`\[\sigma_\perp \approx \frac{\sigma_c\,\text{IFOV}}{\sqrt N}, \qquad \sigma_\text{roll} \approx \frac{1}{\sqrt N}\arctan\frac{\sigma_c}{0{,}3825\,n}\]
<p>Bei einem Bildfeld von 15° auf 1024 Pixeln entfallen auf jedes Pixel 52,7″. Sind die Schwerpunkte auf 0,1 Pixel genau und stehen 25 Sterne zur Verfügung, so ist die Ausrichtung quer zur Sichtlinie auf \(52{,}7 \times 0{,}1/5 = 1{,}05''\) bekannt und der Rollwinkel auf etwa 10,5″, also zehnmal schlechter: Eine Drehung um die Mitte verschiebt die Sterne nur im Verhältnis zu ihrem Abstand von ihr, im Mittel das 0,38-Fache der Feldbreite.</p>`,
  fr: r`\[\sigma_\perp \approx \frac{\sigma_c\,\text{IFOV}}{\sqrt N}, \qquad \sigma_\text{roll} \approx \frac{1}{\sqrt N}\arctan\frac{\sigma_c}{0{,}3825\,n}\]
<p>Un champ de 15° sur 1024 pixels donne 52,7″ par pixel. Avec des centroïdes exacts à 0,1 pixel près et 25 étoiles, le pointage est connu à \(52{,}7 \times 0{,}1/5 = 1{,}05''\) près en travers de la ligne de visée, et le roulis à environ 10,5″ près, dix fois moins bien : une rotation autour du centre ne déplace les étoiles qu’en proportion de leur distance à ce centre, en moyenne 0,38 fois la largeur du champ.</p>`,
  es: r`\[\sigma_\perp \approx \frac{\sigma_c\,\text{IFOV}}{\sqrt N}, \qquad \sigma_\text{roll} \approx \frac{1}{\sqrt N}\arctan\frac{\sigma_c}{0{,}3825\,n}\]
<p>Un campo de 15° sobre 1024 píxeles da 52,7″ a cada píxel. Con centroides exactos a 0,1 píxeles y 25 estrellas, el apuntado se conoce con un error de \(52{,}7 \times 0{,}1/5 = 1{,}05''\) en dirección transversal a la línea de visión, y el alabeo con unos 10,5″, diez veces peor: un giro alrededor del centro solo desplaza las estrellas en proporción a su distancia a él, que en promedio es 0,38 veces el ancho del campo.</p>` },
// rule, limits
{ of: '3aba5188',
  de: 'Die Sternzahlen sind eine Anpassung an den Mittelwert über den ganzen Himmel (bis auf einen Faktor zwei), und die Faktoren für die galaktische Breite sind grob. Das Signal setzt eine sonnenähnliche Farbe, einen festen Dunkelstrom (100 e⁻/s) und eine feste Full-Well-Kapazität (20 000 e⁻) voraus, dazu kein Streulicht von Sonne, Erde oder Mond, keine Verzeichnung des Objektivs und keine Strahlungstreffer. Der Schwerpunkt wird als einfacher Massenschwerpunkt berechnet; echte Sternsensoren ziehen eine Schwelle ab und korrigieren die S-Kurve durch Kalibrierung. Liebes Formel mit dem mittleren Abstand ist eine einfache Abschätzung; eine Anpassung nach kleinsten Quadraten benutzt die tatsächlichen Sternpositionen.',
  fr: 'Les nombres d’étoiles sont un ajustement à la moyenne sur tout le ciel (à un facteur deux près), et les facteurs de latitude galactique sont grossiers. Le signal suppose une couleur semblable à celle du Soleil, un courant d’obscurité fixe (100 e⁻/s) et une capacité de puits fixe (20 000 e⁻), aucune lumière parasite du Soleil, de la Terre ou de la Lune, aucune distorsion de l’objectif et aucun impact de rayonnement. Les centroïdes sont de simples barycentres ; les vrais viseurs soustraient un seuil et corrigent la courbe en S par étalonnage. La formule de Liebe, fondée sur la distance moyenne, est une estimation simple ; un ajustement par moindres carrés utilise les positions réelles des étoiles.',
  es: 'Los recuentos de estrellas son un ajuste a la media de todo el cielo (con un margen de un factor dos), y los factores de latitud galáctica son aproximados. La señal supone un color parecido al del Sol, una corriente oscura fija (100 e⁻/s) y una capacidad de pozo fija (20 000 e⁻), sin luz parásita del Sol, la Tierra o la Luna, sin distorsión del objetivo y sin impactos de radiación. Los centroides se calculan con el simple centro de masas; los sensores reales restan un umbral y corrigen la curva en S mediante calibración. La fórmula de Liebe, basada en la distancia media, es una estimación sencilla; un ajuste por mínimos cuadrados usa las posiciones reales de las estrellas.' },
// theory, title
{ of: '4926c065',
  de: 'Von den Sternen zur Lage im Raum',
  fr: 'Des étoiles à l’attitude',
  es: 'De las estrellas a la actitud' },
// theory
{ of: '53aa7619',
  de: r`<div class="theory-cols"><div>
<h3>Schwerpunkte</h3>
<p>Der Schwerpunkt eines Flecks der Breite \(\sigma\) aus \(S\) Photoelektronen streut allein durch das Rauschen der Photonen um \(\sigma/\sqrt S\). Hinzu kommt das Ausleserauschen in jedem Pixel des Auswertefensters; darum schneiden schwache Sterne und große Fenster schlecht ab. Ein Fleck, der schärfer ist als etwa ein halbes Pixel, legt fast sein ganzes Licht in ein einziges Pixel, und der Schwerpunkt wird zur Pixelmitte hingezogen: So entsteht der S-förmige Fehler in Abhängigkeit von der Lage im Pixel. Eine Defokussierung auf \(\sigma \approx 0{,}5\)–1 Pixel beseitigt ihn größtenteils; ein größerer Fleck verteilt das Licht auf mehr verrauschte Pixel. Dreht sich die Raumsonde, verschmieren die Sterne zu Spuren, was das Licht weiter verteilt.</p>
<h3>Wie viele Sterne</h3>
<p>Die Zahl der Sterne, die heller sind als die Größenklasse \(m\), wächst je Größenklasse um einen Faktor von etwa 2,9 (hier \(N({<}m) \approx 4800\cdot10^{0{,}46(m-6)}\) über den ganzen Himmel). Entlang der Milchstraße sind es um ein Mehrfaches mehr als in Richtung der galaktischen Pole. Die Grenzgröße folgt aus dem Signal, das nötig ist, um fünf Standardabweichungen über dem Rauschen der Pixel unter dem Fleck zu liegen.</p>
</div><div>
<h3>Verloren im All</h3>
<p>Kennt der Sensor seine Lage überhaupt nicht, identifiziert er die Sterne anhand ihrer Geometrie: Die Winkel zwischen drei oder vier hellen Sternen werden mit einem Katalog von Sternpaaren verglichen (Dreiecks- und Pyramidenalgorithmen). Mindestens drei Sterne sind nötig; das Bildfeld muss also groß genug oder die Kamera empfindlich genug sein, auch in Richtung der galaktischen Pole. Ist die Lage einmal gefunden, verfolgt der Sensor die bekannten Sterne von Bild zu Bild.</p>
<h3>Lagebestimmung</h3>
<p>Die Richtungen der identifizierten Sterne in der Kamera und im Katalog werden durch eine Drehung aneinander angepasst (Wahbas Problem). Fehler quer zur Sichtlinie mitteln sich wie \(1/\sqrt N\) heraus. Der Rollwinkel ergibt sich aus der Verschiebung der Sterne um die Mitte und ist um ein Mehrfaches ungenauer; deshalb tragen Raumsonden oft zwei Sternsensoren im rechten Winkel zueinander. Gute Sternsensoren erreichen etwa 1″ quer zur Sichtlinie und 5–10″ im Rollwinkel, bei mehreren Messungen pro Sekunde.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Centroïdes</h3>
<p>Le barycentre d’une tache de largeur \(\sigma\) formée de \(S\) photoélectrons fluctue de \(\sigma/\sqrt S\) sous le seul effet de la statistique des photons ; le bruit de lecture de chaque pixel de la fenêtre s’y ajoute, ce qui explique les mauvais résultats des étoiles faibles et des grandes fenêtres. Une tache plus fine qu’un demi-pixel environ met presque toute sa lumière dans un seul pixel, et le barycentre est attiré vers le centre de ce pixel : c’est l’erreur en forme de S selon la position sous-pixel. Défocaliser jusqu’à \(\sigma \approx 0{,}5\)–1 pixel en supprime l’essentiel ; une tache plus grande étale la lumière sur davantage de pixels bruités. Quand l’engin tourne, les étoiles s’étirent en traînées, ce qui étale encore plus la lumière.</p>
<h3>Combien d’étoiles</h3>
<p>Le nombre d’étoiles plus brillantes que la magnitude \(m\) est multiplié par environ 2,9 à chaque magnitude (ici \(N({<}m) \approx 4800\cdot10^{0{,}46(m-6)}\) sur tout le ciel) ; il est plusieurs fois plus élevé le long de la Voie lactée que vers les pôles galactiques. La magnitude limite découle du signal nécessaire pour dépasser de cinq écarts types le bruit des pixels situés sous la tache.</p>
</div><div>
<h3>Perdu dans l’espace</h3>
<p>Sans aucune idée de son attitude, le viseur identifie les étoiles par leur géométrie : les angles entre trois ou quatre étoiles brillantes sont comparés à un catalogue de paires d’étoiles (algorithmes du triangle et de la pyramide). Il faut au moins trois étoiles ; le champ doit donc être assez large, ou la caméra assez sensible, même vers les pôles galactiques. Une fois accroché, le viseur suit les étoiles connues d’image en image.</p>
<h3>Attitude</h3>
<p>Les directions des étoiles identifiées, dans la caméra et dans le catalogue, sont mises en correspondance par une rotation (problème de Wahba). Les erreurs en travers de la ligne de visée se moyennent en \(1/\sqrt N\) ; le roulis est déterminé par le déplacement des étoiles autour du centre et il est plusieurs fois moins précis : les engins emportent donc souvent deux viseurs à angle droit. Les bons viseurs atteignent environ 1″ en travers et 5–10″ en roulis, à raison de plusieurs mesures par seconde.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Centroides</h3>
<p>El centro de masas de una mancha de anchura \(\sigma\) formada por \(S\) fotoelectrones fluctúa en \(\sigma/\sqrt S\) solo por la estadística de los fotones; a ello se suma el ruido de lectura de cada píxel de la ventana, y por eso las estrellas débiles y las ventanas grandes dan malos resultados. Una mancha más fina que medio píxel, aproximadamente, pone casi toda su luz en un solo píxel, y el centro de masas se ve atraído hacia el centro de ese píxel: es el error en forma de S según la posición subpíxel. Desenfocar hasta \(\sigma \approx 0{,}5\)–1 píxel elimina la mayor parte; una mancha mayor reparte la luz entre más píxeles ruidosos. Cuando la nave gira, las estrellas se alargan en trazos, lo que reparte la luz todavía más.</p>
<h3>Cuántas estrellas</h3>
<p>El número de estrellas más brillantes que la magnitud \(m\) se multiplica por unas 2,9 veces en cada magnitud (aquí \(N({<}m) \approx 4800\cdot10^{0{,}46(m-6)}\) en todo el cielo), y es varias veces mayor a lo largo de la Vía Láctea que hacia los polos galácticos. La magnitud límite se deduce de la señal necesaria para superar en cinco desviaciones típicas el ruido de los píxeles que hay bajo la mancha.</p>
</div><div>
<h3>Perdido en el espacio</h3>
<p>Si no tiene ninguna idea de su actitud, el sensor identifica las estrellas por su geometría: los ángulos entre tres o cuatro estrellas brillantes se comparan con un catálogo de pares de estrellas (algoritmos del triángulo y de la pirámide). Hacen falta al menos tres estrellas, así que el campo debe ser lo bastante amplio, o la cámara lo bastante sensible, incluso hacia los polos galácticos. Una vez que las ha reconocido, sigue las estrellas conocidas de una imagen a otra.</p>
<h3>Actitud</h3>
<p>Las direcciones de las estrellas identificadas en la cámara y en el catálogo se ajustan mediante una rotación (el problema de Wahba). Los errores transversales a la línea de visión se promedian y bajan como \(1/\sqrt N\); el alabeo se determina por el desplazamiento de las estrellas alrededor del centro y es varias veces peor, por lo que las naves suelen llevar dos sensores en ángulo recto. Los buenos sensores estelares alcanzan alrededor de 1″ en dirección transversal y 5–10″ en alabeo, con varias medidas por segundo.</p>
</div></div>` },
];
