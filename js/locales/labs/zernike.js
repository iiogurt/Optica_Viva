// Wavefront aberrations: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: 'd23b3ec5',
  de: r`<p>Ein perfektes Objektiv formt das Licht eines Sterns zu einer perfekt gekrümmten Welle, die sich zu einem scharfen Punkt zusammenzieht. Ein echtes Objektiv verbeult diese Welle um winzige Beträge, oft weniger als ein Tausendstel Millimeter, und die Beulen entscheiden, wie scharf das Bild ist.</p>
<p>Optiker beschreiben die Beulen als Mischung aus Grundformen, ähnlich wie man einen Klang als Mischung reiner Töne beschreiben kann. Jede Form hat einen Namen und ein typisches Aussehen: <strong>Defokus</strong> verwischt gleichmäßig, <strong>Astigmatismus</strong> zieht Sterne zu Strichen auseinander, <strong>Koma</strong> gibt ihnen Kometenschweife. Zählst du die Formen zusammen, kannst du das ganze Bild vorhersagen.</p>`,
  fr: r`<p>Un objectif parfait transforme la lumière d’une étoile en une onde parfaitement courbée qui se referme en un point net. Un objectif réel cabosse cette onde de quantités infimes, souvent moins d’un millième de millimètre, et ces bosses décident de la netteté de l’image.</p>
<p>Les opticiens décrivent les bosses comme un mélange de formes types, un peu comme on peut décrire un son comme un mélange de notes pures. Chaque forme a un nom et un aspect typique : la <strong>défocalisation</strong> donne un flou uniforme, l’<strong>astigmatisme</strong> étire les étoiles en traits, la <strong>coma</strong> leur donne une queue de comète. Additionnez les formes, et vous pouvez prédire toute l’image.</p>`,
  es: r`<p>Un objetivo perfecto convierte la luz de una estrella en una onda perfectamente curvada que se cierra en un punto nítido. Un objetivo real abolla esa onda en cantidades minúsculas, a menudo menos de una milésima de milímetro, y esas abolladuras deciden lo nítida que es la imagen.</p>
<p>Los ópticos describen las abolladuras como una mezcla de formas básicas, igual que un sonido puede describirse como una mezcla de tonos puros. Cada forma tiene un nombre y un aspecto típico: el <strong>desenfoque</strong> emborrona por igual, el <strong>astigmatismo</strong> estira las estrellas en líneas, el <strong>coma</strong> les pone cola de cometa. Suma las formas y podrás predecir la imagen entera.</p>` },
// try 1
{ of: '0c2e2a47',
  de: r`Wähle die Voreinstellung <strong>Eigene Werte</strong> mit allen Koeffizienten auf 0 und erhöhe dann nur <strong>Z4 Defokus</strong> auf 0,1: Der Stern bleibt rund, wird aber dunkler. Gib nun stattdessen einem Koma-Term denselben Wert.`,
  fr: r`Choisissez le préréglage <strong>Personnalisé</strong> avec tous les coefficients à 0, puis montez seulement <strong>Z4 Défocalisation</strong> à 0,1 : l’étoile reste ronde mais pâlit. Donnez maintenant la même valeur à un terme de coma à la place.`,
  es: r`Elige el preajuste <strong>Personalizado</strong> con todos los coeficientes a 0 y sube solo <strong>Z4 Desenfoque</strong> a 0,1: la estrella sigue redonda, pero se atenúa. Ahora da ese mismo valor a un término de coma en su lugar.` },
// try 2
{ of: '57c6046b',
  de: 'Erhöhe einen Koeffizienten, bis das Strehl-Verhältnis unter 0,8 fällt. Probiere einen anderen Term: Die Grenze liegt bei etwa demselben RMS-Wert, rund 0,075 Wellen, ganz gleich, welche Form es ist.',
  fr: 'Augmentez un coefficient jusqu’à ce que le rapport de Strehl passe sous 0,8. Essayez un autre terme : la limite est à peu près la même valeur RMS, environ 0,075 onde, quelle que soit la forme.',
  es: 'Sube un coeficiente hasta que la razón de Strehl baje de 0,8. Prueba otro término: el límite es más o menos el mismo RMS, unas 0,075 ondas, sea cual sea la forma.' },
// try 3
{ of: '53708112',
  de: r`Gehe im JWST-Abschnitt weiter unten die <strong>Inbetriebnahmeschritte</strong> durch: Aus 18 einzelnen Spiegelsegmenten wird ein einziges Teleskop.`,
  fr: r`Dans la partie JWST ci-dessous, parcourez les <strong>étapes de mise en service</strong> : 18 segments de miroir séparés deviennent un seul télescope.`,
  es: r`En la sección del JWST de más abajo, recorre los <strong>pasos de puesta en servicio</strong>: 18 segmentos de espejo separados se convierten en un solo telescopio.` },
// rule
{ of: '8ba08cd4',
  de: r`\[S \approx e^{-(2\pi\sigma)^2}\]
<p>Das Strehl-Verhältnis \(S\), die Spitzenhelligkeit im Bild eines Sterns verglichen mit einem perfekten Objektiv, hängt vor allem vom RMS-Wellenfrontfehler \(\sigma\) in Wellen ab und kaum von dessen Form. Ein System gilt als beugungsbegrenzt, wenn \(S \ge 0{,}8\) ist. Dafür muss \(\sigma \le \lambda/14 \approx 0{,}07\) Wellen sein (Maréchal): nur 39 nm bei 550 nm. Ein Spiegel verdoppelt seine Oberflächenfehler in der reflektierten Welle, seine Oberfläche muss also auf etwa 20 nm genau sein.</p>`,
  fr: r`\[S \approx e^{-(2\pi\sigma)^2}\]
<p>Le rapport de Strehl \(S\), la luminosité maximale de l’image d’une étoile par rapport à un objectif parfait, dépend surtout de l’erreur de front d’onde RMS \(\sigma\), en ondes, et presque pas de sa forme. Un système est dit limité par la diffraction quand \(S \ge 0{,}8\), ce qui exige \(\sigma \le \lambda/14 \approx 0{,}07\) onde (Maréchal) : seulement 39 nm à 550 nm. Un miroir double ses erreurs de surface dans l’onde réfléchie ; sa surface doit donc être exacte à environ 20 nm près.</p>`,
  es: r`\[S \approx e^{-(2\pi\sigma)^2}\]
<p>La razón de Strehl \(S\), el brillo máximo de la imagen de una estrella respecto a un objetivo perfecto, depende sobre todo del error RMS del frente de onda \(\sigma\), en ondas, y apenas de su forma. Un sistema se considera limitado por difracción cuando \(S \ge 0{,}8\), lo que exige \(\sigma \le \lambda/14 \approx 0{,}07\) ondas (Maréchal): solo 39 nm a 550 nm. Un espejo duplica sus errores de superficie en la onda reflejada, así que su superficie debe ser precisa hasta unos 20 nm.</p>` },
// rule, limits
{ of: '893575b9',
  de: 'Die Formel stimmt gut bis etwa 0,1–0,15 Wellen RMS. Bei größeren Fehlern kann sie weit danebenliegen, und die Form der Aberration spielt eine Rolle. Dann muss man das Bild aus der vollständigen Wellenfront berechnen, wie es die FFT auf dieser Seite tut.',
  fr: 'La formule est bonne jusqu’à environ 0,1–0,15 onde RMS. Pour des erreurs plus grandes, elle peut être très loin du compte et la forme de l’aberration compte ; il faut alors calculer l’image à partir du front d’onde complet, comme le fait la FFT de cette page.',
  es: 'La fórmula funciona bien hasta unas 0,1–0,15 ondas RMS. Con errores mayores puede equivocarse mucho y la forma de la aberración importa, así que hay que calcular la imagen a partir del frente de onda completo, como hace la FFT de esta página.' },
// theory, title
{ of: '8dbfdcd7',
  de: 'Theorie der Wellenfrontaberrationen',
  fr: 'Théorie des aberrations du front d’onde',
  es: 'Teoría de las aberraciones del frente de onda' },
// theory
{ of: 'a8137d47',
  de: r`<div class="theory-cols"><div>
<h3>Zernike-Polynome</h3>
<p>Auf der Einheitskreisscheibe bilden die Zernike-Polynome \(Z_j(\rho,\theta) = N_n^m R_n^{|m|}(\rho)\{\cos,\sin\}(m\theta)\) ein vollständiges Orthonormalsystem (Normierung nach Noll 1976):</p>
\[\frac1\pi\int_0^{2\pi}\!\!\int_0^1 Z_jZ_{j'}\,\rho\,d\rho\,d\theta = \delta_{jj'},\qquad R_n^m(\rho) = \sum_{k=0}^{(n-m)/2}\frac{(-1)^k(n-k)!\,\rho^{n-2k}}{k!\left(\frac{n+m}2-k\right)!\left(\frac{n-m}2-k\right)!}.\]
<p>Weil sie orthonormal sind, ist jeder Koeffizient \(a_j\) der RMS-Beitrag seiner Mode, und die gesamte Varianz ist \(\sigma_W^2 = \sum_{j\ge2}a_j^2\), sobald der Kolbenterm (Piston) entfernt ist. Die niedrigen Ordnungen entsprechen den Seidel-Termen. Defokus \(Z_4 = \sqrt3(2\rho^2-1)\), Astigmatismus \(Z_{5,6}\), Koma \(Z_{7,8} = \sqrt8(3\rho^3-2\rho)\{\sin,\cos\}\theta\) und sphärische Aberration \(Z_{11} = \sqrt5(6\rho^4-6\rho^2+1)\) enthalten jeweils die „ausgleichenden“ Terme niedrigerer Ordnung, die ihre eigene Varianz am kleinsten machen. Dieser Ausgleich macht sie zur natürlichen Beschreibung im besten Fokus.</p>
<h3>Strehl-Verhältnis</h3>
<p>Das Strehl-Verhältnis ist das Maximum der PSF im Vergleich zu einem perfekten System. Im Ursprung der Bildebene ergibt das Fraunhofer-Integral</p>
\[S = \left|\big\langle e^{i2\pi W/\lambda}\big\rangle_\text{pupil}\right|^2 \approx 1 - (2\pi\sigma_W)^2 \approx e^{-(2\pi\sigma_W)^2}.\]
<p>Die letzte Form ist Mahajans erweiterte Maréchal-Näherung, für \(S\gtrsim0{,}3\) auf einige Prozent genau. Das Diagramm vergleicht sie für jede gewählte Mischung von Moden mit dem exakten FFT-Ergebnis. Bei großen Aberrationen versagt die Näherung, und zwar je nach Mode unterschiedlich, weil nur die Varianz in sie eingeht.</p>
</div><div>
<h3>Die Karten lesen</h3>
<p>Ein Fizeau-Interferometer prüft einen Spiegel im doppelten Durchgang. Jeder Streifen ist daher eine Höhenlinie der Oberfläche im Abstand \(\lambda/2\) oder, in Transmission, eine Höhenlinie der Wellenfront im Abstand \(\lambda\). Eine zusätzliche Referenzkippung erzeugt gerade Streifen, und Aberrationen verbiegen sie. Koma ergibt die klassischen „C“-Formen, Astigmatismus sattelförmige Hyperbeln und sphärische Aberration S-Kurven.</p>
<p>Die <strong>Reihe durch den Fokus</strong> hat diagnostischen Wert. Beim Astigmatismus dreht sich der Linienfokus beim Durchgang durch den Fokus um 90°. Sphärische Aberration macht die Muster beiderseits des Fokus ungleich: eines mit hellem Ring, eines weich. Dieser Test deckte 1990 den Fehler von Hubble auf. Sein Hauptspiegel war mit der konischen Konstante −1,0139 statt −1,0023 geschliffen worden, ein Fehler von 2,2 µm am Rand, und Sterne zeigten einen scharfen Kern in einem großen Lichthof. COSTAR und WFPC2 korrigierten das mit Optiken, die ein gleich großes, entgegengesetztes \(Z_{11}\) trugen.</p>
<h3>Phasierung der Segmente</h3>
<p>Jedes der 18 Segmente des JWST hat sechs Aktuatoren für Kippung in zwei Achsen, Kolbenbewegung (Piston) und Verschiebung, dazu einen Aktuator für den Krümmungsradius. Nach dem Entfalten erzeugte jedes Segment sein eigenes Bild des Referenzsterns HD 84406; diese Bilder waren über Bogenminuten verstreut. Die Segmente wurden zugeordnet, durch Kippen übereinandergelegt und dann phasiert. Die grobe Phasierung erreichte mit dispergierten Interferenzstreifen etwa 100 nm. Die feine Phasierung erreichte mit Phasenrekonstruktion aus defokussierten Bildern etwa 10 nm. Der resultierende Wellenfrontfehler des Teleskops beträgt etwa 60–70 nm RMS, weit besser als die geforderten 150 nm. Damit ist das JWST bei 1,1 µm beugungsbegrenzt; verlangt waren 2 µm.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Polynômes de Zernike</h3>
<p>Sur le disque unité, les polynômes de Zernike \(Z_j(\rho,\theta) = N_n^m R_n^{|m|}(\rho)\{\cos,\sin\}(m\theta)\) forment un système orthonormé complet (normalisation de Noll 1976) :</p>
\[\frac1\pi\int_0^{2\pi}\!\!\int_0^1 Z_jZ_{j'}\,\rho\,d\rho\,d\theta = \delta_{jj'},\qquad R_n^m(\rho) = \sum_{k=0}^{(n-m)/2}\frac{(-1)^k(n-k)!\,\rho^{n-2k}}{k!\left(\frac{n+m}2-k\right)!\left(\frac{n-m}2-k\right)!}.\]
<p>Comme ils sont orthonormés, chaque coefficient \(a_j\) est la contribution RMS de son mode, et la variance totale est \(\sigma_W^2 = \sum_{j\ge2}a_j^2\) une fois le piston retiré. Les ordres inférieurs correspondent aux termes de Seidel. La défocalisation \(Z_4 = \sqrt3(2\rho^2-1)\), l’astigmatisme \(Z_{5,6}\), la coma \(Z_{7,8} = \sqrt8(3\rho^3-2\rho)\{\sin,\cos\}\theta\) et l’aberration sphérique \(Z_{11} = \sqrt5(6\rho^4-6\rho^2+1)\) contiennent chacun les termes « d’équilibrage » d’ordre inférieur qui minimisent leur propre variance. C’est cet équilibrage qui en fait la description naturelle au meilleur foyer.</p>
<h3>Rapport de Strehl</h3>
<p>Le rapport de Strehl est le maximum de la FEP rapporté à celui d’un système parfait. À l’origine du plan image, l’intégrale de Fraunhofer donne</p>
\[S = \left|\big\langle e^{i2\pi W/\lambda}\big\rangle_\text{pupil}\right|^2 \approx 1 - (2\pi\sigma_W)^2 \approx e^{-(2\pi\sigma_W)^2}.\]
<p>La dernière forme est l’approximation de Maréchal étendue par Mahajan, exacte à quelques pour cent près pour \(S\gtrsim0{,}3\). Le graphique la compare au résultat exact de la FFT pour le mélange de modes de votre choix. L’approximation échoue pour les grandes aberrations, et elle échoue différemment selon les modes, car seule la variance y entre.</p>
</div><div>
<h3>Lire les cartes</h3>
<p>Un interféromètre de Fizeau teste un miroir en double passage : chaque frange est donc une ligne de niveau de la hauteur de la surface, espacée de \(\lambda/2\), ou, en transmission, une ligne de niveau du front d’onde, espacée de \(\lambda\). Ajouter un basculement de référence donne des franges droites, que les aberrations courbent. La coma donne les formes classiques en « C », l’astigmatisme des hyperboles en selle de cheval et l’aberration sphérique des courbes en S.</p>
<p>La <strong>série à travers la mise au point</strong> sert au diagnostic. Avec l’astigmatisme, la focale en ligne tourne de 90° en traversant le foyer. L’aberration sphérique rend dissymétriques les figures de part et d’autre du foyer : l’une a un anneau brillant, l’autre est douce. C’est le test qui a révélé en 1990 le défaut de Hubble. Son miroir primaire avait été taillé avec une constante conique de −1,0139 au lieu de −1,0023, soit une erreur de 2,2 µm au bord, et les étoiles montraient un cœur net dans un grand halo. COSTAR et WFPC2 l’ont corrigé avec des optiques portant un \(Z_{11}\) égal et opposé.</p>
<h3>Mise en phase des segments</h3>
<p>Les 18 segments du JWST ont chacun six actionneurs pour le basculement sur deux axes, le piston et la translation, plus un actionneur de rayon de courbure. Après le déploiement, chaque segment formait sa propre image de l’étoile de référence HD 84406, et ces images étaient dispersées sur plusieurs minutes d’arc. Les segments ont été identifiés, leurs images superposées par basculement, puis ils ont été mis en phase. Le phasage grossier, par franges dispersées, a atteint environ 100 nm. Le phasage fin, par reconstruction de phase à partir d’images défocalisées, a atteint environ 10 nm. L’erreur de front d’onde du télescope qui en résulte est d’environ 60–70 nm RMS, bien mieux que les 150 nm exigés. Le JWST est ainsi limité par la diffraction à 1,1 µm, alors que la spécification était de 2 µm.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Polinomios de Zernike</h3>
<p>En el disco unidad, los polinomios de Zernike \(Z_j(\rho,\theta) = N_n^m R_n^{|m|}(\rho)\{\cos,\sin\}(m\theta)\) forman un conjunto ortonormal completo (normalización de Noll 1976):</p>
\[\frac1\pi\int_0^{2\pi}\!\!\int_0^1 Z_jZ_{j'}\,\rho\,d\rho\,d\theta = \delta_{jj'},\qquad R_n^m(\rho) = \sum_{k=0}^{(n-m)/2}\frac{(-1)^k(n-k)!\,\rho^{n-2k}}{k!\left(\frac{n+m}2-k\right)!\left(\frac{n-m}2-k\right)!}.\]
<p>Como son ortonormales, cada coeficiente \(a_j\) es la contribución RMS de su modo, y la varianza total es \(\sigma_W^2 = \sum_{j\ge2}a_j^2\) una vez eliminado el pistón. Los órdenes bajos corresponden a los términos de Seidel. El desenfoque \(Z_4 = \sqrt3(2\rho^2-1)\), el astigmatismo \(Z_{5,6}\), el coma \(Z_{7,8} = \sqrt8(3\rho^3-2\rho)\{\sin,\cos\}\theta\) y la aberración esférica \(Z_{11} = \sqrt5(6\rho^4-6\rho^2+1)\) contienen cada uno los términos «compensadores» de orden inferior que minimizan su propia varianza. Esa compensación es lo que los convierte en la descripción natural en el mejor foco.</p>
<h3>Razón de Strehl</h3>
<p>La razón de Strehl es el pico de la PSF respecto a un sistema perfecto. En el origen del plano imagen, la integral de Fraunhofer da</p>
\[S = \left|\big\langle e^{i2\pi W/\lambda}\big\rangle_\text{pupil}\right|^2 \approx 1 - (2\pi\sigma_W)^2 \approx e^{-(2\pi\sigma_W)^2}.\]
<p>La última forma es la aproximación de Maréchal ampliada por Mahajan, con una precisión de unos pocos tantos por ciento para \(S\gtrsim0{,}3\). El gráfico la compara con el resultado exacto de la FFT para la mezcla de modos que elijas. La aproximación falla con aberraciones grandes, y falla de manera distinta según el modo, porque en ella solo entra la varianza.</p>
</div><div>
<h3>Leer los mapas</h3>
<p>Un interferómetro de Fizeau prueba un espejo en doble paso, de modo que cada franja es una curva de nivel de la altura de la superficie, con separación \(\lambda/2\), o, en transmisión, una curva de nivel del frente de onda, con separación \(\lambda\). Añadir una inclinación de referencia produce franjas rectas, y las aberraciones las doblan. El coma da las clásicas formas de «C», el astigmatismo da hipérbolas en forma de silla de montar y la aberración esférica da curvas en S.</p>
<p>La <strong>serie a través del foco</strong> sirve para el diagnóstico. Con astigmatismo, el foco lineal gira 90° al atravesar el foco. La aberración esférica hace asimétricos los patrones a ambos lados del foco: uno con un anillo brillante, el otro suave. Es la prueba que reveló en 1990 el defecto del Hubble. Su espejo primario se había tallado con una constante cónica de −1,0139 en lugar de −1,0023, un error de 2,2 µm en el borde, y las estrellas mostraban un núcleo nítido dentro de un gran halo. COSTAR y la WFPC2 lo corrigieron con ópticas que llevaban un \(Z_{11}\) igual y opuesto.</p>
<h3>Puesta en fase de los segmentos</h3>
<p>Cada uno de los 18 segmentos del JWST tiene seis actuadores para la inclinación en dos ejes, el pistón y la traslación, más un actuador del radio de curvatura. Tras el despliegue, cada segmento formaba su propia imagen de la estrella de referencia HD 84406, y esas imágenes estaban repartidas a lo largo de minutos de arco. Los segmentos se identificaron, sus imágenes se apilaron mediante inclinación y después se pusieron en fase. El faseado grueso, con franjas dispersadas, llegó a unos 100 nm. El faseado fino, con recuperación de fase a partir de imágenes desenfocadas, llegó a unos 10 nm. El error de frente de onda resultante del telescopio es de unos 60–70 nm RMS, mucho mejor que el requisito de 150 nm. Así, el JWST está limitado por difracción a 1,1 µm, frente a una especificación de 2 µm.</p>
</div></div>` },
];
