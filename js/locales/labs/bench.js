// Spectral optics bench: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: '49bfd666',
  de: r`<p>Weißes Licht ist eine Mischung aus allen Farben. Glas bremst jede Farbe etwas unterschiedlich stark, Violett am meisten und Rot am wenigsten. Trifft Licht schräg auf Glas, so knickt deshalb jede Farbe um einen anderen Winkel ab, und ein Prisma fächert weißes Licht zu einem Regenbogen an der Wand auf.</p>
<p>Dasselbe geschieht, nur unauffälliger, in jeder Linse: Blaues Licht wird etwas weiter vorn scharf als rotes. Darum zeigen billige Objektive Farbsäume. Hier wird jedes Lichtteilchen einzeln durch das Glas verfolgt, jedes mit nur einer Farbe, und der Schirm zeigt, wo sie landen.</p>`,
  fr: r`<p>La lumière blanche est un mélange de toutes les couleurs. Le verre ralentit chaque couleur un peu différemment, le violet le plus et le rouge le moins. Quand la lumière entre en biais dans le verre, chaque couleur est donc déviée d’un angle différent, et un prisme étale la lumière blanche en arc-en-ciel sur le mur.</p>
<p>La même chose se produit, plus discrètement, dans toute lentille : le bleu converge un peu plus près que le rouge, et c’est pourquoi les objectifs bon marché montrent des franges colorées. Ici, chaque grain de lumière est suivi à travers le verre, une couleur à la fois, et l’écran montre où il arrive.</p>`,
  es: r`<p>La luz blanca es una mezcla de todos los colores. El vidrio frena cada color de forma un poco distinta: el violeta, el que más; el rojo, el que menos. Por eso, cuando la luz entra inclinada en el vidrio, cada color se desvía un ángulo diferente, y un prisma abre la luz blanca en un arcoíris sobre la pared.</p>
<p>Lo mismo ocurre, con más discreción, en cualquier lente: la luz azul se enfoca un poco más cerca que la roja, y por eso los objetivos baratos muestran franjas de color. Aquí se sigue cada mota de luz a través del vidrio, un color cada vez, y la pantalla muestra dónde caen.</p>` },
// try 1
{ of: 'aa053652',
  de: r`Wechsle beim <strong>Prisma</strong> das Glas von <strong>N-BK7</strong> zu <strong>N-SF11</strong>: Wird der Regenbogen breiter oder schmaler? Sage es voraus und prüfe dann.`,
  fr: r`Avec le <strong>Prisme</strong>, passez du verre <strong>N-BK7</strong> au <strong>N-SF11</strong> : l’arc-en-ciel devient-il plus large ou plus étroit ? Prédisez, puis vérifiez.`,
  es: r`Con el <strong>Prisma</strong>, cambia el vidrio de <strong>N-BK7</strong> a <strong>N-SF11</strong>: ¿el arcoíris se ensancha o se estrecha? Predícelo y luego compruébalo.` },
// try 2
{ of: '5a1d8438',
  de: r`Drehe das Prisma mit <strong>Prismendrehung</strong>: Bei einem bestimmten Winkel ist die Ablenkung am kleinsten, und dort sind die Farben am schärfsten.`,
  fr: r`Tournez le prisme avec <strong>Rotation du prisme</strong> : la déviation est la plus faible à un certain angle, et c’est là que les couleurs sont les plus nettes.`,
  es: r`Gira el prisma con <strong>Giro del prisma</strong>: la desviación es mínima en un ángulo determinado, y ahí los colores son más nítidos.` },
// try 3
{ of: '91a5da1e',
  de: r`Wähle die <strong>Glaskugel</strong> und fahre mit dem <strong>Schirmabstand</strong> durch den Fokus: Ein heller Ring mit farbigen Rändern erscheint.`,
  fr: r`Choisissez la <strong>Boule de verre</strong> et faites varier la <strong>Distance de l’écran</strong> de part et d’autre du foyer : un anneau brillant aux bords colorés apparaît.`,
  es: r`Elige la <strong>Esfera de vidrio</strong> y mueve la <strong>Distancia de la pantalla</strong> hasta atravesar el foco: aparece un anillo brillante con bordes de colores.` },
// rule
{ of: '6d15eea9',
  de: r`\[D_\text{min} = 2\arcsin\!\left(n\sin\tfrac{A}{2}\right) - A\]
<p>Ein Prisma mit dem Scheitelwinkel \(A\) lenkt das Licht am wenigsten ab, wenn der Strahl symmetrisch hindurchgeht. Für ein 60°-Prisma aus N-BK7 (\(n_d = 1{,}517\)) sind das 38,7°. Blaues Licht der F-Linie (\(n_F = 1{,}522\)) wird etwa 0,7° stärker abgelenkt als rotes der C-Linie; in 2 m Entfernung ist das Bündel also zu einem etwa 2,5 cm breiten Spektrum aufgefächert.</p>`,
  fr: r`\[D_\text{min} = 2\arcsin\!\left(n\sin\tfrac{A}{2}\right) - A\]
<p>Un prisme d’angle au sommet \(A\) dévie le moins la lumière quand le rayon le traverse symétriquement. Pour un prisme de 60° en N-BK7 (\(n_d = 1{,}517\)), cela fait 38,7° ; la lumière bleue de la raie F (\(n_F = 1{,}522\)) est déviée d’environ 0,7° de plus que la rouge de la raie C, et à 2 m le faisceau s’étale donc en un spectre d’environ 2,5 cm de large.</p>`,
  es: r`\[D_\text{min} = 2\arcsin\!\left(n\sin\tfrac{A}{2}\right) - A\]
<p>Un prisma con ángulo de vértice \(A\) desvía menos la luz cuando el rayo lo atraviesa simétricamente. En un prisma de 60° de N-BK7 (\(n_d = 1{,}517\)) son 38,7°; la luz azul de la línea F (\(n_F = 1{,}522\)) se desvía unos 0,7° más que la roja de la línea C, así que a 2 m el haz se abre en un espectro de unos 2,5 cm de ancho.</p>` },
// rule, limits
{ of: '3a32bd6a',
  de: r`Strahlenoptik: gültig, solange das Glas viel größer ist als die Wellenlänge. Die Farben trennen sich, weil sich \(n\) mit \(\lambda\) ändert (die Sellmeier-Formel gilt zwischen den Absorptionsbanden des Glases, etwa von 0,3 bis 2 µm). Die Breite des Bündels verwischt das Spektrum, und ein echtes Prisma reflektiert an jeder Fläche zusätzlich 4–10 %.`,
  fr: r`Optique géométrique : valable tant que le verre est bien plus grand que la longueur d’onde. Les couleurs se séparent parce que \(n\) varie avec \(\lambda\) (la formule de Sellmeier vaut entre les bandes d’absorption du verre, soit à peu près de 0,3 à 2 µm) ; la largeur du faisceau brouille le spectre, et un vrai prisme réfléchit aussi 4 à 10 % sur chaque face.`,
  es: r`Óptica de rayos: válida mientras el vidrio sea mucho mayor que la longitud de onda. Los colores se separan porque \(n\) cambia con \(\lambda\) (la fórmula de Sellmeier vale entre las bandas de absorción del vidrio, más o menos de 0,3 a 2 µm); la anchura del haz emborrona el espectro, y un prisma real refleja además un 4–10 % en cada cara.` },
// theory, title
{ of: '2ba23183',
  de: 'Dispersion, Photon für Photon verfolgt',
  fr: 'La dispersion, tracée photon par photon',
  es: 'La dispersión, trazada fotón a fotón' },
// theory
{ of: 'd9a8018f',
  de: r`<div class="theory-cols"><div>
<h3>Glas und Farbe</h3>
<p>Die Brechzahl eines Glases folgt der Sellmeier-Formel \(n^2 = 1 + \sum_k B_k\lambda^2/(\lambda^2 - C_k)\) mit drei Resonanzen, die der Hersteller angepasst hat (die Koeffizienten hier stammen von SCHOTT und von Malitson). Violett wird am stärksten gebremst. Krongläser (N-BK7, \(V_d\) = 64) spreizen die Farben wenig, schwere Flintgläser (N-SF11, \(V_d\) = 25,7) viel stärker; darum verwendete man in Spektrographen Flintprismen.</p>
<h3>Photonen vorwärts verfolgt</h3>
<p>Jedes Photon erhält eine Wellenlänge, gleichverteilt zwischen 400 und 700 nm gezogen, und einen Startpunkt im Querschnitt eines runden weißen Bündels. Es wird exakt durch das Glas verfolgt: Die Körper sind konvexe Schnittmengen aus Halbräumen, Kugeln und einem Zylinder, sodass eine einzige Routine findet, wo ein Strahl ein- und austritt. An jeder Fläche bricht ihn das Snelliussche Gesetz mit der Brechzahl für seine Wellenlänge. Der Fresnel-Reflexionsgrad für unpolarisiertes Licht entscheidet per Zufall zwischen Reflexion und Transmission (russisches Roulette; im Mittel bleibt die Energie erhalten), und wo es sein muss, tritt Totalreflexion auf. Trifft das Photon auf den Schirm, so werden die Werte seiner Spektralwertfunktionen \(\bar x, \bar y, \bar z\) zu dieser Zelle addiert. Hunderttausende Photonen je Durchgang bauen die Kaustik auf, und der Schirm wird in sRGB gezeigt.</p>
</div><div>
<h3>Worauf man achten sollte</h3>
<p><b>Prisma.</b> Das Spektrum ist nahe der Minimalablenkung am schmalsten und hellsten; ein schweres Flintglas (N-SF11) fächert es mehr als fünfmal so weit auf wie ein Kronglas (N-BK7). <b>Objektiv.</b> Eine bikonvexe Linse aus N-BK7 fokussiert Blau vor Rot (chromatische Aberration in Längsrichtung). Achsferne Strahlen kreuzen sich früh (sphärische Aberration), der Fokus ist daher eine Kaustik und kein Punkt. <b>Glaskugel.</b> Eine Kugellinse hat starke sphärische Aberration: Ihre Randstrahlen werden weit vor dem paraxialen Fokus \(f = nR/(2(n-1))\) gebündelt, und der Schirm zeigt den hellen Ring der Kaustik.</p>
<h3>Prüfungen und Grenzen</h3>
<p>Die Tests verfolgen einzelne Strahlen und vergleichen die Ablenkung des Prismas mit \(D = i + \arcsin(n\sin(A - r_1)) - A\) (auf 10⁻⁴° genau) und den paraxialen Fokus der Kugel mit \(nR/(2(n-1))\). Nicht modelliert sind die Absorption des Glases, polarisationsabhängige Farben, die Beugung am Bündelrand und die Streuung des Schirms selbst; das Bündel ist perfekt kollimiert.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Verre et couleur</h3>
<p>L’indice de réfraction d’un verre suit la formule de Sellmeier \(n^2 = 1 + \sum_k B_k\lambda^2/(\lambda^2 - C_k)\), avec trois résonances ajustées par le fabricant (les coefficients utilisés ici sont ceux de SCHOTT et de Malitson). C’est le violet qui est le plus ralenti. Les verres crown (N-BK7, \(V_d\) = 64) dispersent peu, les flints denses (N-SF11, \(V_d\) = 25,7) bien davantage ; c’est pourquoi les spectrographes employaient des prismes en flint.</p>
<h3>Le lancer direct de photons</h3>
<p>Chaque photon reçoit une longueur d’onde, tirée uniformément entre 400 et 700 nm, et un point de départ dans la section d’un faisceau blanc circulaire. Il est tracé exactement à travers le verre : les formes sont des intersections convexes de demi-espaces, de sphères et d’un cylindre, si bien qu’une seule routine trouve où un rayon entre et sort. À chaque surface, la loi de Snell-Descartes le réfracte avec l’indice correspondant à sa longueur d’onde ; le facteur de réflexion de Fresnel en lumière non polarisée décide au hasard entre réflexion et transmission (roulette russe, pour que l’énergie soit conservée en moyenne), et la réflexion totale interne se produit là où elle doit avoir lieu. Là où le photon atteint l’écran, les valeurs de ses fonctions colorimétriques \(\bar x, \bar y, \bar z\) s’ajoutent à cette cellule. Des centaines de milliers de photons par passe construisent la caustique, et l’écran est affiché en sRGB.</p>
</div><div>
<h3>Ce qu’il faut observer</h3>
<p><b>Prisme.</b> Le spectre est le plus étroit et le plus lumineux près du minimum de déviation ; un flint dense (N-SF11) l’étale plus de cinq fois plus qu’un crown (N-BK7). <b>Objectif.</b> Une lentille biconvexe en N-BK7 focalise le bleu en avant du rouge (aberration chromatique longitudinale) ; les rayons éloignés de l’axe se croisent tôt (aberration sphérique), si bien que le foyer est une caustique et non un point. <b>Boule de verre.</b> Une lentille boule a une forte aberration sphérique : ses rayons marginaux convergent bien en avant du foyer paraxial \(f = nR/(2(n-1))\), et l’écran montre l’anneau brillant de la caustique.</p>
<h3>Vérifications et limites</h3>
<p>Les tests tracent des rayons isolés et comparent la déviation du prisme à \(D = i + \arcsin(n\sin(A - r_1)) - A\) (à 10⁻⁴° près) et le foyer paraxial de la boule à \(nR/(2(n-1))\). Ne sont pas modélisés : l’absorption du verre, les couleurs qui dépendent de la polarisation, la diffraction au bord du faisceau et la diffusion par l’écran lui-même ; le faisceau est parfaitement collimaté.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Vidrio y color</h3>
<p>El índice de refracción de un vidrio sigue la fórmula de Sellmeier \(n^2 = 1 + \sum_k B_k\lambda^2/(\lambda^2 - C_k)\), con tres resonancias ajustadas por el fabricante (los coeficientes de aquí son los de SCHOTT y los de Malitson). El violeta es el que más se frena. Los vidrios crown (N-BK7, \(V_d\) = 64) dispersan poco y los flint densos (N-SF11, \(V_d\) = 25,7), mucho más; por eso los espectrógrafos usaban prismas de flint.</p>
<h3>El trazador directo de fotones</h3>
<p>Cada fotón recibe una longitud de onda, elegida al azar de manera uniforme entre 400 y 700 nm, y un punto de partida en la sección de un haz blanco redondo. Se traza de forma exacta a través del vidrio: las formas son intersecciones convexas de semiespacios, esferas y un cilindro, así que una sola rutina halla dónde entra y dónde sale un rayo. En cada superficie, la ley de Snell lo refracta con el índice de su longitud de onda; la reflectancia de Fresnel para luz no polarizada decide al azar entre reflexión y transmisión (ruleta rusa, para que la energía se conserve en promedio), y la reflexión total interna se produce donde corresponde. Donde el fotón llega a la pantalla, los valores de sus funciones de igualación de color \(\bar x, \bar y, \bar z\) se suman a esa celda. Cientos de miles de fotones por pasada van formando la cáustica, y la pantalla se muestra en sRGB.</p>
</div><div>
<h3>En qué fijarse</h3>
<p><b>Prisma.</b> El espectro es más estrecho y brillante cerca de la desviación mínima; un flint lo abre el triple que un crown. <b>Objetivo.</b> Una lente biconvexa de N-BK7 enfoca el azul delante del rojo (aberración cromática longitudinal); los rayos alejados del eje se cruzan pronto (aberración esférica), así que el foco es una cáustica y no un punto. <b>Esfera de vidrio.</b> Una lente esférica completa tiene una fuerte aberración esférica: sus rayos marginales se enfocan muy por delante del foco paraxial \(f = nR/(2(n-1))\), y la pantalla muestra el anillo brillante de la cáustica.</p>
<h3>Comprobaciones y límites</h3>
<p>Las pruebas trazan rayos sueltos y comparan la desviación del prisma con \(D = i + \arcsin(n\sin(A - r_1)) - A\) (con un margen de 10⁻⁴°) y el foco paraxial de la esfera con \(nR/(2(n-1))\). No se modelan la absorción del vidrio, los colores que dependen de la polarización, la difracción en el borde del haz ni la dispersión de la propia pantalla; el haz está perfectamente colimado.</p>
</div></div>` },
];
