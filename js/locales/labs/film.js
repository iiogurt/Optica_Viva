// Film & grain: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: 'dda08cee',
  de: r`<p>Fotografischer Film ist mit Milliarden winziger Silberhalogenidkristalle beschichtet. Ein Kristall, der ein paar Photonen (Lichtteilchen) einfängt, wird „entwickelbar“, und der Entwickler macht daraus ein Körnchen aus schwarzem Silber. Jeder Kristall ist entweder an oder aus, das Bild besteht also aus unzähligen Pünktchen: dem <strong>Filmkorn</strong>.</p>
<p>Größere Kristalle fangen leichter Licht ein, deshalb haben hochempfindliche Filme ein gröberes Korn. An beiden Enden seines Bereichs reagiert Film außerdem sanft: Eine S-förmige Kurve lässt die hellen Stellen weich auslaufen. Und bei sehr langen Belichtungen wird er unempfindlicher, sodass man nachts länger belichten muss als gemessen.</p>`,
  fr: r`<p>La pellicule photographique est couverte de milliards de minuscules cristaux d’halogénure d’argent. Un cristal qui capte quelques photons devient « développable », et le révélateur le transforme en un grain d’argent noir. Chaque cristal est soit allumé, soit éteint ; l’image est donc faite d’innombrables petits points : le <strong>grain</strong> du film.</p>
<p>Les cristaux plus gros captent plus facilement la lumière ; les films rapides, très sensibles, ont donc un grain plus grossier. Le film réagit aussi en douceur aux deux bouts de sa plage : une courbe en S adoucit la transition dans les hautes lumières. Et aux très longues poses il devient moins sensible, si bien que les photographes de nuit doivent ajouter du temps.</p>`,
  es: r`<p>La película fotográfica está recubierta de miles de millones de diminutos cristales de haluro de plata. Un cristal que atrapa unos pocos fotones se vuelve «revelable», y el revelador lo convierte en una mota de plata negra. Cada cristal está encendido o apagado, así que la imagen se compone de innumerables motas: el <strong>grano</strong> de la película.</p>
<p>Los cristales más grandes atrapan luz con más facilidad, por eso las películas rápidas, muy sensibles, tienen el grano más grueso. La película también responde con suavidad en los dos extremos de su rango: una curva en forma de S da a las altas luces una transición suave. Y en exposiciones muy largas pierde sensibilidad, así que quien fotografía de noche tiene que añadir tiempo.</p>` },
// try 1
{ of: 'fc38f6be',
  de: r`Erhöhe die <strong>Filmempfindlichkeit</strong> von ISO 100 auf 3200: Das Korn wächst.`,
  fr: r`Augmentez la <strong>Sensibilité du film</strong> d’ISO 100 à 3200 : le grain grossit.`,
  es: r`Sube la <strong>Sensibilidad de la película</strong> de ISO 100 a 3200: el grano crece.` },
// try 2
{ of: 'b4dd452a',
  de: r`Stelle die <strong>Belichtung</strong> auf +4 und −4 EV und verfolge den Punkt auf der S-förmigen Kurve: Die Lichter werden gestaucht, die Schatten laufen zu.`,
  fr: r`Réglez l’<strong>Exposition</strong> sur +4 et −4 EV et suivez le point le long de la courbe en S : les hautes lumières se tassent, les ombres se bouchent.`,
  es: r`Lleva la <strong>Exposición</strong> a +4 y −4 EV y sigue el punto por la curva en forma de S: las altas luces se comprimen y las sombras se empastan.` },
// try 3
{ of: 'd7d22ab2',
  de: 'Stelle weiter unten beim Schwarzschild-Effekt eine gemessene Belichtungszeit von 60 s ein und lies ab, wie viel länger der Film wirklich braucht.',
  fr: 'Dans la section sur le défaut de réciprocité, plus bas, réglez un temps de pose mesuré de 60 s et lisez combien de temps il faut réellement en plus au film.',
  es: 'En la sección sobre el fallo de reciprocidad, más abajo, pon un tiempo de exposición medido de 60 s y lee cuánto más necesita en realidad la película.' },
// rule
{ of: 'd61856d3',
  de: r`\[\sigma_D \sqrt{A} = G\]
<p>Das Selwyn-Gesetz: Die gemessene Körnigkeit \(\sigma_D\), also die Streuung der Dichte, sinkt mit der Quadratwurzel der Fläche \(A\), über die man misst; die Konstante \(G\) ist durch den Film gegeben. Vergrößert man ein Negativ doppelt so stark, so entspricht jeder Fleck, den der Betrachter auflöst, nur noch einem Viertel der Filmfläche, und die Körnigkeit verdoppelt sich. Deshalb fällt das Korn auf einem Abzug von 30 × 45 cm viel stärker auf als auf einer Postkarte vom selben Negativ.</p>`,
  fr: r`\[\sigma_D \sqrt{A} = G\]
<p>Loi de Selwyn : la granularité mesurée \(\sigma_D\), c’est-à-dire la dispersion de la densité, diminue comme la racine carrée de la surface \(A\) sur laquelle on la mesure, avec une constante \(G\) propre au film. Agrandissez une vue deux fois plus : chaque tache que l’observateur distingue couvre quatre fois moins de surface de film, et la granularité double. C’est pourquoi le grain se voit bien plus sur un tirage de 30 × 45 cm que sur une carte postale tirée du même négatif.</p>`,
  es: r`\[\sigma_D \sqrt{A} = G\]
<p>Ley de Selwyn: la granularidad medida \(\sigma_D\), es decir, la dispersión de la densidad, disminuye con la raíz cuadrada del área \(A\) en la que se mide, con una constante \(G\) propia de la película. Si se amplía un negativo el doble, cada mancha que distingue el observador cubre una cuarta parte del área de película, así que la granularidad se duplica. Por eso el grano se nota mucho más en una copia de 30 × 45 cm que en una postal del mismo negativo.</p>` },
// rule, limits
{ of: 'a0618c11',
  de: 'Das Selwyn-Gesetz gilt für Messflächen, die viel größer sind als die Körner; nahe der Korngröße zeigt sich die Struktur einzelner Klumpen. Wie stark man das Korn wahrnimmt, hängt außerdem von der Entwicklung, vom Scanner und vom Bildinhalt ab.',
  fr: 'La loi de Selwyn vaut pour des surfaces de mesure bien plus grandes que les grains ; près de la taille du grain, la structure de chaque amas apparaît. Le grain perçu dépend aussi du développement, du scanner et du contenu de l’image.',
  es: 'La ley de Selwyn vale para áreas de medida mucho mayores que los granos; cerca del tamaño del grano aparece la estructura de cada cúmulo. El grano percibido depende también del revelado, del escáner y del contenido de la imagen.' },
// theory, title
{ of: '7f3ffdc9',
  de: 'Wie Film Licht nachweist',
  fr: 'Comment le film détecte la lumière',
  es: 'Cómo detecta la luz la película' },
// theory
{ of: '19cb5857',
  de: r`<div class="theory-cols"><div>
<h3>Körner als Photonenzähler mit Schwelle</h3>
<p>Ein Silberhalogenidkristall braucht einige absorbierte Photonen, etwa zwei bis vier, um einen stabilen Latentbildkeim zu bilden. Darunter bleibt der Kristall unbelichtet; darüber reduziert der Entwickler den ganzen Kristall zu metallischem Silber. Erwartet man \(\bar q = H\,\pi r^2 q\) absorbierte Photonen, so ist die Wahrscheinlichkeit der Entwicklung der Ausläufer einer Poisson-Verteilung, \(p = 1 - \sum_{k<k_0} e^{-\bar q}\bar q^k/k!\). Größere Körner fangen mehr Photonen und sind empfindlicher. Deshalb wachsen Empfindlichkeit und Korn gemeinsam: Doppelte Empfindlichkeit bedeutet doppelte Kornfläche.</p>
<h3>Die Schwärzungskurve</h3>
<p>Zufällig verteilte undurchsichtige Körner lassen je Schicht einen unbedeckten Anteil \(e^{-n\langle p\,\pi r^2\rangle}\) (Boolesches Modell), die optische Dichte ist also</p>
\[D = 0{,}434\,L\,n\,\langle p(H)\,\pi r^2\rangle + D_\text{fog}\]
<p>(Nutting-Gesetz). Weil die Kristalle verschieden groß sind, verteilt sich der Beginn der Entwicklung über einen Belichtungsbereich. Diese Streuung erzeugt den Durchhang, den geraden Teil mit der Steigung γ und die Schulter der H&amp;D-Kurve: Eine schmale Verteilung ergibt kontrastreichen Diafilm, eine breite den großen Belichtungsspielraum von Negativfilm.</p>
</div><div>
<h3>Körnigkeit und DQE</h3>
<p>Misst man durch eine Blende der Fläche \(A\), so schwankt die Dichte um \(\sigma_D\), und \(\sigma_D\sqrt A\) ist konstant (Selwyn-Gesetz), wie bei jeder Zufallstextur, die viel feiner ist als die Messblende. Die Seite berechnet das für das Boolesche Modell exakt aus dem Überlappungsintegral \(\int(e^{K(h)}-1)\,d^2h\). Die detektive Quanteneffizienz (DQE) vergleicht das Signal-Rausch-Verhältnis am Ausgang mit dem der einfallenden Photonen,</p>
\[\mathrm{DQE} = \frac{(\gamma\log_{10}e)^2}{H A \sigma_D^2},\]
<p>bei Film bestenfalls einige Prozent, gegenüber 50–90 % bei einem modernen Sensor. Weil ein Kristall nur alles oder nichts kennt, geht der größte Teil der Information in den absorbierten Photonen verloren.</p>
<h3>Schwarzschild-Effekt</h3>
<p>Bei schwachem Licht kann ein Latentbildkeim zerfallen, bevor das nächste Photon eintrifft; lange Belichtungen brauchen deshalb mehr als die gemessene Belichtung \(H = It\). Das empirische Schwarzschild-Gesetz \(H_\text{eff} = I t^p\) mit \(p < 1\) ist die übliche Korrektur. Digitale Sensoren zählen Photonen linear und kennen diesen Effekt nicht.</p>
<p>Die Emulsionsparameter sind hier repräsentativ für Schwarz-Weiß-Filme, nicht für ein bestimmtes Produkt; echte Körnigkeitswerte (um 10 bei einem Film mit ISO 100) hängen auch von der Entwicklung ab.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Des grains qui comptent les photons avec un seuil</h3>
<p>Un cristal d’halogénure d’argent doit absorber quelques photons, environ deux à quatre, pour former un germe d’image latente stable. En dessous, le cristal reste non exposé ; au-dessus, le révélateur réduit le cristal entier en argent métallique. Si l’on attend \(\bar q = H\,\pi r^2 q\) photons absorbés, la probabilité de développement est une queue de loi de Poisson, \(p = 1 - \sum_{k<k_0} e^{-\bar q}\bar q^k/k!\). Les gros grains captent plus de photons et sont plus rapides. C’est pourquoi la sensibilité et le grain augmentent ensemble : doubler la sensibilité, c’est doubler la surface des grains.</p>
<h3>La courbe caractéristique</h3>
<p>Des grains opaques placés au hasard laissent dans chaque couche une fraction non couverte \(e^{-n\langle p\,\pi r^2\rangle}\) (modèle booléen) ; la densité optique vaut donc</p>
\[D = 0{,}434\,L\,n\,\langle p(H)\,\pi r^2\rangle + D_\text{fog}\]
<p>(loi de Nutting). Comme les cristaux ont des tailles diverses, le début du développement s’étale sur une plage d’expositions. Cet étalement produit le pied, la partie droite de pente γ et l’épaule de la courbe H&amp;D : une distribution étroite donne un film inversible contrasté, une distribution large la grande latitude du film négatif.</p>
</div><div>
<h3>Granularité et DQE</h3>
<p>Mesurée à travers une ouverture de surface \(A\), la densité fluctue de \(\sigma_D\), avec \(\sigma_D\sqrt A\) constant (loi de Selwyn), comme pour toute texture aléatoire bien plus fine que l’ouverture. La page la calcule exactement pour le modèle booléen à partir de l’intégrale de recouvrement \(\int(e^{K(h)}-1)\,d^2h\). L’efficacité quantique de détection (DQE) compare le rapport signal sur bruit en sortie à celui des photons incidents,</p>
\[\mathrm{DQE} = \frac{(\gamma\log_{10}e)^2}{H A \sigma_D^2},\]
<p>quelques pour cent au mieux pour le film, contre 50–90 % pour un capteur moderne. Le tout ou rien d’un cristal perd l’essentiel de l’information contenue dans les photons qu’il absorbe.</p>
<h3>Défaut de réciprocité</h3>
<p>À faible éclairement, un germe d’image latente peut se désintégrer avant l’arrivée du photon suivant ; les longues poses demandent donc plus que la lumination mesurée \(H = It\). La loi empirique de Schwarzschild \(H_\text{eff} = I t^p\) avec \(p < 1\) est la correction habituelle. Les capteurs numériques comptent les photons de façon linéaire et n’en souffrent pas.</p>
<p>Les paramètres d’émulsion sont ici représentatifs des films noir et blanc, et non d’un produit particulier ; les vrais indices de granularité (autour de 10 pour un film ISO 100) dépendent aussi du développement.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Granos que cuentan fotones con un umbral</h3>
<p>Un cristal de haluro de plata necesita unos pocos fotones absorbidos, entre dos y cuatro, para formar un germen estable de imagen latente. Por debajo, el cristal queda sin exponer; por encima, el revelador reduce el cristal entero a plata metálica. Con \(\bar q = H\,\pi r^2 q\) fotones absorbidos esperados, la probabilidad de revelado es una cola de Poisson, \(p = 1 - \sum_{k<k_0} e^{-\bar q}\bar q^k/k!\). Los granos más grandes atrapan más fotones y son más rápidos. Por eso la sensibilidad y el grano crecen juntos: duplicar la sensibilidad significa duplicar el área del grano.</p>
<h3>La curva característica</h3>
<p>Unos granos opacos colocados al azar dejan en cada capa una fracción sin cubrir \(e^{-n\langle p\,\pi r^2\rangle}\) (modelo booleano), así que la densidad óptica es</p>
\[D = 0{,}434\,L\,n\,\langle p(H)\,\pi r^2\rangle + D_\text{fog}\]
<p>(ley de Nutting). Como los cristales tienen tamaños distintos, el comienzo del revelado se reparte en un intervalo de exposiciones. Esa dispersión produce el pie, el tramo recto de pendiente γ y el hombro de la curva H&amp;D: una distribución estrecha da una película de diapositivas contrastada, y una ancha, la gran latitud de la película negativa.</p>
</div><div>
<h3>Granularidad y DQE</h3>
<p>Medida a través de una apertura de área \(A\), la densidad fluctúa en \(\sigma_D\), con \(\sigma_D\sqrt A\) constante (ley de Selwyn), como en cualquier textura aleatoria mucho más fina que la apertura. La página la calcula de forma exacta para el modelo booleano a partir de la integral de solapamiento \(\int(e^{K(h)}-1)\,d^2h\). La eficiencia cuántica detectiva (DQE) compara la relación señal-ruido de salida con la de los fotones incidentes,</p>
\[\mathrm{DQE} = \frac{(\gamma\log_{10}e)^2}{H A \sigma_D^2},\]
<p>un pequeño porcentaje, en el mejor de los casos, para la película, frente al 50–90 % de un sensor moderno. El todo o nada de un cristal desecha la mayor parte de la información de los fotones que absorbe.</p>
<h3>Fallo de reciprocidad</h3>
<p>Con luz débil, un germen de imagen latente puede desintegrarse antes de que llegue el siguiente fotón, así que las exposiciones largas necesitan más que la \(H = It\) medida. La ley empírica de Schwarzschild \(H_\text{eff} = I t^p\) con \(p < 1\) es la corrección habitual. Los sensores digitales cuentan fotones de forma lineal y no sufren este fallo.</p>
<p>Los parámetros de emulsión son aquí representativos de las películas en blanco y negro, no de un producto concreto; los índices de granularidad reales (en torno a 10 para una película ISO 100) dependen también del revelado.</p>
</div></div>` },
];
