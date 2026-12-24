// Pool caustics & apparent depth: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: '8da56381',
  de: r`<p>An einem sonnigen Tag überzieht ein bewegtes Netz aus hellen Linien den Boden eines Schwimmbeckens. Jede kleine Welle an der Oberfläche ist eine schwache Linse: Ihr gewölbter Kamm lenkt das Sonnenlicht auf einen Punkt zu, ihr Tal breitet es aus. Einige Dezimeter bis einige Meter tiefer kreuzt sich das Licht aus benachbarten Teilen der Welle und häuft sich zu hellen Linien.</p>
<p>Dieselbe Brechung lässt das Becken flacher aussehen, als es ist: Von senkrecht oben scheint eine Münze in 1 Meter Tiefe nur 75 cm tief zu liegen. Schräg betrachtet wirkt sie noch flacher und etwas verschmiert.</p>`,
  fr: r`<p>Par une journée ensoleillée, un filet mouvant de lignes claires couvre le fond d’une piscine. Chaque petite vague de la surface est une lentille faible : sa crête bombée dévie la lumière du Soleil vers un point, son creux l’étale. De quelques dizaines de centimètres à quelques mètres plus bas, la lumière venue de parties voisines de la vague se croise et s’accumule en lignes claires.</p>
<p>La même déviation fait paraître la piscine moins profonde qu’elle ne l’est : vue d’aplomb, une pièce à 1 mètre de fond semble n’être qu’à 75 cm. Vue de biais, elle semble encore moins profonde, et un peu étalée.</p>`,
  es: r`<p>En un día soleado, el fondo de una piscina se cubre de una red móvil de líneas brillantes. Cada pequeña ola de la superficie es una lente débil: su cresta curvada desvía la luz del Sol hacia un punto, y su valle la dispersa. Entre unas decenas de centímetros y unos metros más abajo, la luz de partes vecinas de la ola se cruza y se acumula en líneas brillantes.</p>
<p>Esa misma desviación hace que la piscina parezca menos profunda de lo que es: vista justo desde arriba, una moneda a 1 metro de profundidad parece estar a solo 75 cm. Mirada en oblicuo parece aún menos profunda, y algo borrosa.</p>` },
// try 1
{ of: 'a2cd3b92',
  de: r`Mach das <strong>Becken tiefer</strong>, von 0,3 m auf 3 m: Die Linien werden schärfer und gehen dann in ein feines, unruhiges Muster über. Wo sind sie am schärfsten?`,
  fr: r`Rendez la <strong>piscine plus profonde</strong>, de 0,3 m à 3 m : les lignes deviennent plus nettes, puis se changent en un motif fin et agité. Où sont-elles les plus nettes ?`,
  es: r`Haz la <strong>piscina más profunda</strong>, de 0,3 m a 3 m: las líneas se vuelven más nítidas y luego se convierten en un dibujo fino y enmarañado. ¿Dónde son más nítidas?` },
// try 2
{ of: '0ae09dd8',
  de: r`Stelle die <strong>Sonne</strong> tiefer: Das Netz streckt sich von der Sonne weg.`,
  fr: r`Abaissez le <strong>Soleil</strong> : le filet s’étire en s’éloignant du Soleil.`,
  es: r`Baja el <strong>Sol</strong>: la red se estira alejándose del Sol.` },
// try 3
{ of: '0736a023',
  de: r`Schalte <strong>Farben</strong> ein und mach die Wellen steiler: Die hellsten Linien bekommen farbige Ränder. Warum?`,
  fr: r`Activez <strong>Couleurs</strong> et rendez les vagues plus raides : les lignes les plus claires prennent des bords colorés. Pourquoi ?`,
  es: r`Activa <strong>Colores</strong> y haz las olas más empinadas: las líneas más brillantes adquieren bordes de color. ¿Por qué?` },
// rule
{ of: 'e603283a',
  de: r`\[D^* = \frac{n}{(n-1)\,A k^2}\]
<p>Ein Wellenkamm der Höhe \(A\) mit der Wellenzahl \(k = 2\pi/\Lambda\) ist eine schwache Linse mit dem Krümmungsradius \(1/(Ak^2)\). In Wasser (\(n = 1{,}33\)) bündelt er das Sonnenlicht in einer Tiefe von etwa dem Vierfachen dieses Radius. Bei 4 mm hohen und 30 cm langen Wellen sind das ungefähr 2,3 m: Am Boden eines tiefen Beckens sind die hellen Linien am schärfsten, in einem flachen sind sie weich. Senkrecht von oben erscheint alles nur \(1/n = 75\,\%\) so tief, wie es ist.</p>`,
  fr: r`\[D^* = \frac{n}{(n-1)\,A k^2}\]
<p>Une crête de hauteur \(A\) et de nombre d’onde \(k = 2\pi/\Lambda\) est une lentille faible de rayon de courbure \(1/(Ak^2)\) ; dans l’eau (\(n = 1{,}33\)), elle focalise la lumière du Soleil à une profondeur d’environ quatre fois ce rayon. Pour des rides hautes de 4 mm et longues de 30 cm, cela fait environ 2,3 m : les lignes claires sont les plus nettes au fond d’une piscine profonde, et douces dans une piscine peu profonde. À la verticale, les objets ne paraissent qu’à \(1/n = 75\,\%\) de leur profondeur réelle.</p>`,
  es: r`\[D^* = \frac{n}{(n-1)\,A k^2}\]
<p>Una cresta de altura \(A\) y número de onda \(k = 2\pi/\Lambda\) es una lente débil de radio de curvatura \(1/(Ak^2)\); en el agua (\(n = 1{,}33\)) enfoca la luz del Sol a una profundidad de unas cuatro veces ese radio. Para olas de 4 mm de alto y 30 cm de largo son unos 2,3 m: las líneas brillantes son más nítidas en el fondo de una piscina profunda, y suaves en una poco profunda. En vertical, las cosas parecen estar a solo \(1/n = 75\,\%\) de su profundidad real.</p>` },
// rule, limits
{ of: '197bda8f',
  de: 'Sie gilt für sanfte Wellen (Neigungen von wenigen Grad) und einen ebenen Boden. Steile oder brechende Wellen, Blasen und die Größe der Sonne selbst (ein halbes Grad; das verwischt Linien ab ein bis zwei Metern Tiefe um etwa einen Zentimeter) bleiben unberücksichtigt, ebenso das Licht, das der Boden zur Oberfläche zurückwirft.',
  fr: 'Elle vaut pour des vagues douces (pentes de quelques degrés) et un fond plat. Les vagues raides ou déferlantes, les bulles et la taille du Soleil lui-même (un demi-degré, ce qui étale les lignes d’environ un centimètre au-delà d’un ou deux mètres de profondeur) sont laissées de côté, tout comme la lumière que le fond renvoie vers la surface.',
  es: 'Vale para olas suaves (pendientes de unos pocos grados) y un fondo plano. Quedan fuera las olas empinadas o rompientes, las burbujas y el tamaño del propio Sol (medio grado, que a más de uno o dos metros de profundidad emborrona las líneas alrededor de un centímetro), así como la luz que el fondo refleja hacia la superficie.' },
// theory, title
{ of: '7023b741',
  de: 'Brechung an einer bewegten Oberfläche',
  fr: 'Réfraction à une surface en mouvement',
  es: 'Refracción en una superficie en movimiento' },
// theory
{ of: '7e3e0c25',
  de: r`<div class="theory-cols"><div>
<h3>Strahlen durch die Oberfläche</h3>
<p>Die Wasseroberfläche \(z = h(x, y, t)\) ist eine Summe laufender Wellen \(a_i\sin(\mathbf k_i\cdot\mathbf r - \omega_i t + \phi_i)\) mit der Dispersion von Tiefwasserwellen, \(\omega = \sqrt{gk}\). Ihre Einheitsnormale ist \(\mathbf m = (-h_x, -h_y, 1)/\sqrt{1 + h_x^2 + h_y^2}\). Sonnenlicht der Richtung \(\mathbf d\) tritt entlang \(\mathbf t = \mathbf d/n + (\cos i/n - \cos r)\,\mathbf m\) ein (das Snelliussche Gesetz in Vektorform) und trifft in der Tiefe \(D\) auf den Boden. Das Labor verfolgt sechzehn Strahlen je Bodenpixel und Wellenlänge (vier, solange sich die Wellen bewegen) und zählt, wo sie auftreffen. Die Wellenvektoren des Ausschnitts sind Vielfache von \(2\pi/L\); das Muster wiederholt sich daher nahtlos, und die mittlere Helligkeit bleibt die von glattem Wasser.</p>
<h3>Kaustiken</h3>
<p>Wo sich die Abbildung von Oberflächenpunkten auf Bodenpunkte faltet, kreuzen sich benachbarte Strahlen, und in der geometrischen Optik würde die Helligkeit unendlich: Das ist die Kaustik. Für eine einzelne Welle \(h = A\sin kx\) und die Sonne im Zenit liegt der Auftreffpunkt bei \(X \approx x + D\,\frac{n-1}{n}Ak\cos kx\); die erste Falte (\(dX/dx = 0\)) entsteht bei \(D^* = n/[(n-1)Ak^2]\). Unterhalb dieser Tiefe bilden die Faltenlinien das vertraute helle Netz. In Wirklichkeit halten Beugung und die Größe der Sonne die Helligkeit endlich (Katastrophenoptik).</p>
</div><div>
<h3>Scheinbare Tiefe</h3>
<p>Strahlen von einem Punkt in der Tiefe \(d\) verlassen das Wasser unter dem Winkel \(\theta_a\) mit \(\sin\theta_a = n\sin\theta_w\). Verlängert man sie rückwärts ins Wasser, so treffen sich benachbarte Strahlen in der Blickebene (tangential) in einer anderen Tiefe als solche quer dazu (sagittal):</p>
\[d'_t = \frac{d\cos^3\theta_a}{n\cos^3\theta_w},\qquad d'_s = d\,\frac{\tan\theta_w}{\tan\theta_a}.\]
<p>Senkrecht von oben sind beide gleich \(d/n\). Bei schrägem Blick ist das Bild astigmatisch; deshalb wirken die Fliesen am Beckenboden zur anderen Seite hin verzerrt und unscharf.</p>
<h3>Farbe</h3>
<p>Die Brechzahl von Wasser sinkt von 1,341 im Blauen auf 1,331 im Roten, sodass die Wellen blaues Licht in etwas geringerer Tiefe bündeln als rotes: Steile Wellen geben den hellsten Linien farbige Ränder. Außerdem absorbiert das Wasser auf dem Weg nach unten und wieder nach oben rotes Licht.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Des rayons à travers la surface</h3>
<p>La surface de l’eau \(z = h(x, y, t)\) est une somme d’ondes progressives \(a_i\sin(\mathbf k_i\cdot\mathbf r - \omega_i t + \phi_i)\) qui suivent la dispersion en eau profonde \(\omega = \sqrt{gk}\). Sa normale unitaire est \(\mathbf m = (-h_x, -h_y, 1)/\sqrt{1 + h_x^2 + h_y^2}\). La lumière du Soleil, de direction \(\mathbf d\), entre selon \(\mathbf t = \mathbf d/n + (\cos i/n - \cos r)\,\mathbf m\) (loi de Snell-Descartes sous forme vectorielle) et atteint le fond à la profondeur \(D\). Le laboratoire trace seize rayons par pixel du fond et par longueur d’onde (quatre quand les vagues bougent) et compte leurs points d’arrivée. Les vecteurs d’onde de la zone sont des multiples de \(2\pi/L\) : le motif se répète donc sans raccord, et la luminosité moyenne reste celle d’une eau plate.</p>
<h3>Caustiques</h3>
<p>Là où la correspondance entre les points de la surface et ceux du fond se replie, des rayons voisins se croisent et, en optique géométrique, la luminosité serait infinie : c’est la caustique. Pour une seule vague \(h = A\sin kx\) et le Soleil au zénith, le point d’arrivée est \(X \approx x + D\,\frac{n-1}{n}Ak\cos kx\) ; le premier pli (\(dX/dx = 0\)) apparaît à \(D^* = n/[(n-1)Ak^2]\). Au-dessous de cette profondeur, les lignes de pli forment le filet clair bien connu ; en réalité, la diffraction et la taille du Soleil leur gardent une luminosité finie (optique des catastrophes).</p>
</div><div>
<h3>Profondeur apparente</h3>
<p>Les rayons issus d’un point à la profondeur \(d\) quittent l’eau sous l’angle \(\theta_a\), avec \(\sin\theta_a = n\sin\theta_w\). Prolongés dans l’eau, les rayons voisins ne se rencontrent pas à la même profondeur selon qu’ils sont dans le plan de vue (tangentiel) ou en travers (sagittal) :</p>
\[d'_t = \frac{d\cos^3\theta_a}{n\cos^3\theta_w},\qquad d'_s = d\,\frac{\tan\theta_w}{\tan\theta_a}.\]
<p>À la verticale, les deux valent \(d/n\) ; de biais, l’image est astigmate. C’est pourquoi les carreaux du fond d’une piscine paraissent étirés et flous vers le bord opposé.</p>
<h3>Couleur</h3>
<p>L’indice de l’eau passe de 1,341 dans le bleu à 1,331 dans le rouge ; les vagues concentrent donc la lumière bleue un peu moins profond que la rouge, et les vagues raides donnent aux lignes les plus claires des bords colorés. L’eau absorbe aussi la lumière rouge, à la descente comme à la remontée.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Rayos a través de la superficie</h3>
<p>La superficie del agua \(z = h(x, y, t)\) es una suma de ondas viajeras \(a_i\sin(\mathbf k_i\cdot\mathbf r - \omega_i t + \phi_i)\) con la dispersión propia de aguas profundas, \(\omega = \sqrt{gk}\). Su normal unitaria es \(\mathbf m = (-h_x, -h_y, 1)/\sqrt{1 + h_x^2 + h_y^2}\). La luz del Sol, de dirección \(\mathbf d\), entra según \(\mathbf t = \mathbf d/n + (\cos i/n - \cos r)\,\mathbf m\) (la ley de Snell en forma vectorial) y llega al fondo a la profundidad \(D\). El laboratorio traza dieciséis rayos por píxel del fondo y longitud de onda (cuatro mientras las olas se mueven) y cuenta dónde caen. Los vectores de onda de la zona son múltiplos de \(2\pi/L\), así que el patrón se repite sin costuras y el brillo medio sigue siendo el del agua en calma.</p>
<h3>Cáusticas</h3>
<p>Donde se pliega la correspondencia entre puntos de la superficie y puntos del fondo, los rayos vecinos se cruzan y, en óptica geométrica, el brillo sería infinito: es la cáustica. Para una sola ola \(h = A\sin kx\) y el Sol en el cenit, el punto de llegada es \(X \approx x + D\,\frac{n-1}{n}Ak\cos kx\); el primer pliegue (\(dX/dx = 0\)) aparece en \(D^* = n/[(n-1)Ak^2]\). Por debajo de esa profundidad, las líneas de pliegue forman la conocida red brillante; en realidad, la difracción y el tamaño del Sol mantienen finito su brillo (óptica de catástrofes).</p>
</div><div>
<h3>Profundidad aparente</h3>
<p>Los rayos de un punto a la profundidad \(d\) salen del agua con el ángulo \(\theta_a\), donde \(\sin\theta_a = n\sin\theta_w\). Prolongados hacia atrás dentro del agua, los rayos vecinos se encuentran a profundidades distintas según estén en el plano de visión (tangencial) o sean transversales a él (sagital):</p>
\[d'_t = \frac{d\cos^3\theta_a}{n\cos^3\theta_w},\qquad d'_s = d\,\frac{\tan\theta_w}{\tan\theta_a}.\]
<p>En vertical, ambas valen \(d/n\); en oblicuo, la imagen es astigmática. Por eso las baldosas del fondo de una piscina parecen alargadas y borrosas cerca del lado opuesto.</p>
<h3>Color</h3>
<p>El índice del agua baja de 1,341 en el azul a 1,331 en el rojo, de modo que las olas enfocan la luz azul a una profundidad algo menor que la roja: las olas empinadas dan bordes de color a las líneas más brillantes. El agua también absorbe luz roja a lo largo del camino de bajada y de vuelta.</p>
</div></div>` },
];
