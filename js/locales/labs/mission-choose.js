// Choose a camera or telescope: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: '49feb882',
  de: r`<p>Kaufberatungen sind voller Zahlen, die für sich allein nichts bedeuten: Megapixel, Blendenzahlen, Vergrößerung. Wie ein Foto aussieht, entscheidet sich daran, wie viel Licht das Objektiv für das gewünschte Bild sammelt, wie viel von der Szene scharf bleibt und wie viele Details erhalten bleiben. Beim Teleskop ist es vor allem eine Zahl: die Breite der Hauptlinse oder des Hauptspiegels.</p>
<p>Diese Mission vergleicht zwei Möglichkeiten für dieselbe Aufgabe und sagt für jede Eigenschaft, welche gewinnt und mit welchem Abstand.</p>`,
  fr: r`<p>Les conseils d’achat regorgent de nombres qui, seuls, ne veulent rien dire : mégapixels, nombres d’ouverture, grossissement. L’aspect d’une photo dépend de la quantité de lumière que l’objectif recueille pour l’image voulue, de la part de la scène qui reste nette et de la quantité de détails conservés. Pour un télescope, tout tient surtout à un nombre : la largeur de sa lentille principale ou de son miroir principal.</p>
<p>Cette mission compare deux options pour le même travail et dit, pour chaque qualité, laquelle l’emporte et de combien.</p>`,
  es: r`<p>Los consejos de compra están llenos de números que por sí solos no significan nada: megapíxeles, números f, aumentos. Lo que decide el aspecto de una fotografía es cuánta luz recoge el objetivo para la imagen que quieres, qué parte de la escena queda nítida y cuánto detalle se conserva. En un telescopio es sobre todo un número: la anchura de su lente o espejo principal.</p>
<p>Esta misión compara dos opciones para la misma tarea y dice, para cada cualidad, cuál gana y por cuánto.</p>` },
// try 1
{ of: '623a6ba2',
  de: 'Vergleiche eine Vollformatkamera mit f/1,8-Objektiv mit einem Smartphone bei f/1,8: Zähle die Blendenstufen Licht, die das Smartphone verliert.',
  fr: 'Comparez un appareil plein format équipé d’un objectif f/1,8 à un téléphone à f/1,8 : comptez les crans de lumière que perd le téléphone.',
  es: 'Compara una cámara de formato completo con un objetivo f/1,8 y un teléfono a f/1,8: cuenta los pasos de luz que pierde el teléfono.' },
// try 2
{ of: '4f2ba380',
  de: 'Gib der kleineren Kamera ein lichtstärkeres Objektiv, bis das Licht gleich ist: Dann ist auch die Schärfentiefe gleich.',
  fr: 'Donnez au plus petit appareil un objectif plus lumineux jusqu’à égaliser la lumière : la profondeur de champ devient égale elle aussi.',
  es: 'Pon a la cámara más pequeña un objetivo más luminoso hasta igualar la luz: la profundidad de campo se iguala también.' },
// try 3
{ of: '22fd6eca',
  de: r`Wechsle zu <strong>Teleskope</strong> und vergleiche 80 mm mit 200 mm; stelle danach das Seeing auf 3″.`,
  fr: r`Passez à <strong>Télescopes</strong> et comparez 80 mm et 200 mm ; réglez ensuite le seeing sur 3″.`,
  es: r`Cambia a <strong>Telescopios</strong> y compara 80 mm con 200 mm; después pon el seeing en 3″.` },
// text
{ of: '2f7508ef',
  de: 'gleich',
  fr: 'égalité',
  es: 'igual' },
// text
{ of: 'ab3b1403',
  de: 'Gesammeltes Licht',
  fr: 'Lumière recueillie',
  es: 'Luz recogida' },
// text
{ of: 'a7cf5cb4',
  de: 'Schärfentiefe (mehr = tiefer)',
  fr: 'Profondeur nette (plus = plus profond)',
  es: 'Profundidad nítida (más = más profunda)' },
// text
{ of: 'fce0ae06',
  de: 'Megapixel',
  fr: 'Mégapixels',
  es: 'Megapíxeles' },
// text
{ of: '7098354b',
  de: 'Eintrittspupille (Größe der Öffnung)',
  fr: 'Pupille d’entrée (taille de l’objectif)',
  es: 'Pupila de entrada (tamaño del objetivo)' },
// text
{ of: '34196ba4',
  de: 'Licht und Rauschen',
  fr: 'Lumière et bruit',
  es: 'Luz y ruido' },
// text
{ of: '5d57f2b2',
  de: 'Hintergrundunschärfe',
  fr: 'Flou d’arrière-plan',
  es: 'Desenfoque del fondo' },
// text
{ of: '344473b4',
  de: 'Details',
  fr: 'Détail',
  es: 'Detalle' },
// text
{ of: '954ebf62',
  de: 'Äquivalente Einstellungen',
  fr: 'Réglages équivalents',
  es: 'Ajustes equivalentes' },
// text
{ of: 'a2ee39e5',
  de: r`{who} <small>({s} Blendenstufen Unterschied)</small>`,
  fr: r`{who} <small>({s} crans d’écart)</small>`,
  es: r`{who} <small>({s} pasos de diferencia)</small>` },
// text
{ of: 'e95be560',
  de: 'Bei gleichem Bildausschnitt ist die Objektivöffnung von A {da} mm breit und die von B {db} mm. Die breitere sammelt in derselben Zeit mehr Licht, also rauscht das ganze Bild weniger, um {s} Blendenstufen ({x}× so viel Licht).',
  fr: 'À cadrage égal, l’ouverture de l’objectif de A mesure {da} mm et celle de B {db} mm. La plus large recueille plus de lumière dans le même temps : toute l’image est donc moins bruitée, de {s} crans ({x}× la lumière).',
  es: 'Con el mismo encuadre, la abertura del objetivo de A mide {da} mm y la de B {db} mm. La más ancha recoge más luz en el mismo tiempo, así que toda la imagen tiene menos ruido, en {s} pasos ({x}× la luz).' },
// text
{ of: '2dc16b37',
  de: r`{who} <small>mehr Unschärfe</small>`,
  fr: r`{who} <small>plus de flou</small>`,
  es: r`{who} <small>más desenfoque</small>` },
// text
{ of: '85e58262',
  de: 'Bei {d} m hält A {a} cm scharf und B {b} cm. Die geringere Schärfentiefe gibt den weicheren Hintergrund; sie gehört zur breiteren Objektivöffnung.',
  fr: 'À {d} m, A garde {a} cm nets et B {b} cm. La plus faible profondeur de champ donne l’arrière-plan le plus doux ; elle va avec l’ouverture la plus large.',
  es: 'A {d} m, A mantiene nítidos {a} cm y B {b} cm. La menor profundidad de campo da el fondo más suave; corresponde a la abertura más ancha.' },
// text
{ of: '6c06d416',
  de: r`{who} <small>({a} gegen {b} MP)</small>`,
  fr: r`{who} <small>({a} contre {b} Mpx)</small>`,
  es: r`{who} <small>({a} frente a {b} MP)</small>` },
// text
{ of: '95626fea',
  de: 'Pixel von {pa} und {pb} µm. Jenseits von f/{na} (A) und f/{nb} (B) verwischt die Beugung über zwei Pixel, weiteres Abblenden kostet also Details. Meist begrenzt das Objektiv die Details vor dem Sensor.',
  fr: 'Des pixels de {pa} et {pb} µm. Au-delà de f/{na} (A) et f/{nb} (B), la diffraction étale l’image sur deux pixels : fermer davantage coûte donc du détail. En général, l’objectif limite le détail avant le capteur.',
  es: 'Píxeles de {pa} y {pb} µm. Más allá de f/{na} (A) y f/{nb} (B) la difracción emborrona dos píxeles, así que cerrar más cuesta detalle. Normalmente el objetivo limita el detalle antes que el sensor.' },
// text
{ of: '194caa43',
  de: r`B bei f/{nb} <small>= A bei f/{na}</small>`,
  fr: r`B à f/{nb} <small>= A à f/{na}</small>`,
  es: r`B a f/{nb} <small>= A a f/{na}</small>` },
// text
{ of: 'd4c6b7e5',
  de: 'Multipliziere die Blendenzahl von A mit dem Verhältnis der Cropfaktoren k_A/k_B ({k}), um dieselbe Objektivöffnung zu erhalten: B bräuchte f/{N}, um A in Licht und Schärfentiefe zu entsprechen; das ist lichtstärker als bei Objektiven für dieses Format üblich.',
  fr: 'Multipliez le nombre d’ouverture de A par le rapport des facteurs de recadrage k_A/k_B ({k}) pour obtenir la même ouverture d’objectif : il faudrait f/{N} à B pour égaler A en lumière et en profondeur de champ, plus lumineux que les objectifs habituels de ce format.',
  es: 'Multiplica el número f de A por la relación de factores de recorte k_A/k_B ({k}) para obtener la misma abertura del objetivo: B necesitaría f/{N} para igualar a A en luz y profundidad de campo, más luminoso de lo que suelen ser los objetivos de ese formato.' },
// text
{ of: '9bfae20f',
  de: 'Multipliziere die Blendenzahl von A mit dem Verhältnis der Cropfaktoren k_A/k_B ({k}), um dieselbe Objektivöffnung zu erhalten: B bräuchte f/{N}, um A in Licht und Schärfentiefe zu entsprechen.',
  fr: 'Multipliez le nombre d’ouverture de A par le rapport des facteurs de recadrage k_A/k_B ({k}) pour obtenir la même ouverture d’objectif : il faudrait f/{N} à B pour égaler A en lumière et en profondeur de champ.',
  es: 'Multiplica el número f de A por la relación de factores de recorte k_A/k_B ({k}) para obtener la misma abertura del objetivo: B necesitaría f/{N} para igualar a A en luz y profundidad de campo.' },
// text
{ of: '0d6b13c1',
  de: 'Auflösung (feiner = besser)',
  fr: 'Résolution (plus fin = mieux)',
  es: 'Resolución (más fina = mejor)' },
// text
{ of: '48e7476c',
  de: 'Lichtsammelvermögen',
  fr: 'Pouvoir collecteur',
  es: 'Captación de luz' },
// text
{ of: '070defcc',
  de: 'Schwächster Stern (Magnitude)',
  fr: 'Étoile la plus faible (magnitude)',
  es: 'Estrella más débil (magnitud)' },
// text
{ of: '9f543b83',
  de: 'Größtes Feld (kürzere f)',
  fr: 'Champ le plus large (f plus courte)',
  es: 'Campo más amplio (f más corta)' },
// text
{ of: '7126cc16',
  de: 'Feine Details',
  fr: 'Détail fin',
  es: 'Detalle fino' },
// text
{ of: '4ec98d29',
  de: 'Schwache Objekte',
  fr: 'Objets faibles',
  es: 'Objetos débiles' },
// text
{ of: '9e376ad1',
  de: 'Unter deinem Himmel',
  fr: 'Sous votre ciel',
  es: 'Bajo tu cielo' },
// text
{ of: 'a70e3f7f',
  de: 'Vergrößerung und Feld',
  fr: 'Grossissement et champ',
  es: 'Aumentos y campo' },
// text
{ of: '07b6c3c7',
  de: r`{who} <small>({a}″ gegen {b}″)</small>`,
  fr: r`{who} <small>({a}″ contre {b}″)</small>`,
  es: r`{who} <small>({a}″ frente a {b}″)</small>` },
// text
{ of: '7373339d',
  de: 'Das feinste Detail, das ein Teleskop zeigen kann, hängt allein von seiner Öffnung ab: {da} mm lösen {ra}″ auf (Dawes {dawes}″), {db} mm {rb}″.',
  fr: 'Le plus fin détail qu’un télescope peut montrer ne dépend que de son ouverture : {da} mm résolvent {ra}″ (Dawes {dawes}″), {db} mm {rb}″.',
  es: 'El detalle más fino que puede mostrar un telescopio depende solo de su apertura: {da} mm resuelven {ra}″ (Dawes {dawes}″) y {db} mm, {rb}″.' },
// text
{ of: 'd8e5d9b4',
  de: 'Das Lichtsammelvermögen wächst mit der Fläche der Öffnung: das {ga}- und das {gb}-Fache eines dunkeladaptierten Auges. Schwächste Sterne mit dem Auge am Teleskop: etwa Magnitude {ma} und {mb}.',
  fr: 'Le pouvoir collecteur croît avec la surface de l’ouverture : {ga}× et {gb}× un œil adapté à l’obscurité. Étoiles les plus faibles à l’oculaire : magnitude {ma} et {mb} environ.',
  es: 'La captación de luz crece con el área de la apertura: {ga}× y {gb}× la de un ojo adaptado a la oscuridad. Estrellas más débiles a simple ojo por el ocular: magnitud {ma} y {mb}, aproximadamente.' },
// text
{ of: 'efbce121',
  de: 'das Seeing entscheidet',
  fr: 'le seeing décide',
  es: 'decide el seeing' },
// text
{ of: '5dc42557',
  de: r`{who} <small>bei {s}″ Seeing</small>`,
  fr: r`{who} <small>avec un seeing de {s}″</small>`,
  es: r`{who} <small>con un seeing de {s}″</small>` },
// text
{ of: '31f0ab9e',
  de: 'Bei {s}″ Seeing gehen in langen Belichtungen Details verloren, die feiner sind als das Seeing: A erreicht {a}″, B {b}″.',
  fr: 'Avec un seeing de {s}″, les détails plus fins que le seeing se perdent en longue pose : A atteint {a}″, B {b}″.',
  es: 'Con un seeing de {s}″, los detalles más finos que el seeing se pierden en las exposiciones largas: A alcanza {a}″ y B, {b}″.' },
// text
{ of: '9ec88bd1',
  de: 'Beide sind durch die Luft begrenzt; das größere sammelt trotzdem mehr Licht und profitiert in ruhigen Nächten oder mit Lucky Imaging stärker.',
  fr: 'Les deux sont limités par l’air ; le plus grand recueille tout de même plus de lumière et profite davantage des nuits calmes ou du lucky imaging.',
  es: 'A ambos los limita el aire; el mayor recoge aun así más luz y aprovecha mejor las noches estables o el lucky imaging.' },
// text
{ of: 'c5a27881',
  de: 'f/{a} gegen f/{b}',
  fr: 'f/{a} contre f/{b}',
  es: 'f/{a} frente a f/{b}' },
// text
{ of: 'dc37eaec',
  de: 'Die nutzbare Vergrößerung reicht von etwa {a0}–{a1}× (A) und {b0}–{b1}× (B). Die kürzere Brennweite zeigt ein größeres Feld: {who} eignet sich für große Nebel und die Milchstraße, die längere für Planeten und Doppelsterne.',
  fr: 'Le grossissement utile va d’environ {a0}–{a1}× (A) et {b0}–{b1}× (B). La focale la plus courte montre un champ plus large : {who} convient aux grandes nébuleuses et à la Voie lactée, la plus longue aux planètes et aux étoiles doubles.',
  es: 'Los aumentos útiles van de unos {a0}–{a1}× (A) y {b0}–{b1}× (B). La distancia focal más corta muestra un campo más amplio: {who} es adecuado para nebulosas grandes y la Vía Láctea; la más larga, para planetas y estrellas dobles.' },
// rule
{ of: '4b80e5b2',
  de: r`\[D = \frac{f}{N}\]
<p>Bei gleichem Bildausschnitt bestimmt die Breite der Objektivöffnung \(D\), der Eintrittspupille, das gesammelte Licht und die Schärfentiefe, egal wie groß der Sensor ist. Eine Vollformatkamera mit einem 50-mm-Objektiv bei f/1,8 hat eine Pupille von 28 mm. Eine Micro-Four-Thirds-Kamera mit demselben Bildausschnitt benutzt 25 mm, und bei f/1,8 misst ihre Pupille nur 14 mm: zwei Blendenstufen weniger Licht und die doppelte Schärfentiefe. Mit f/0,9 würde sie gleichziehen. Beim Teleskop ist dasselbe \(D\) alles: Auflösung \(1{,}22\lambda/D\) und Lichtsammelvermögen \(\propto D^2\).</p>`,
  fr: r`\[D = \frac{f}{N}\]
<p>À cadrage égal, la largeur de l’ouverture de l’objectif \(D\), celle de la pupille d’entrée, fixe la lumière recueillie et la profondeur de champ, quelle que soit la taille du capteur. Un plein format avec un 50 mm f/1,8 a une pupille de 28 mm ; un Micro 4/3 qui cadre la même scène utilise un 25 mm, et à f/1,8 sa pupille ne fait que 14 mm : deux crans de lumière en moins et une profondeur de champ doublée. À f/0,9, il ferait jeu égal. Pour un télescope, ce même \(D\) est tout : résolution \(1{,}22\lambda/D\) et pouvoir collecteur \(\propto D^2\).</p>`,
  es: r`\[D = \frac{f}{N}\]
<p>Con el mismo encuadre, la anchura de la abertura del objetivo \(D\), la pupila de entrada, fija la luz recogida y la profundidad de campo, sea cual sea el tamaño del sensor. Una cámara de formato completo con un 50 mm f/1,8 tiene una pupila de 28 mm; una Micro Cuatro Tercios que encuadra la misma escena usa 25 mm, y a f/1,8 su pupila es de solo 14 mm: dos pasos menos de luz y el doble de profundidad de campo. A f/0,9 la igualaría. En los telescopios, esa misma \(D\) lo es todo: resolución \(1{,}22\lambda/D\) y captación de luz \(\propto D^2\).</p>` },
// rule, limits
{ of: 'dfe12671',
  de: 'Die Äquivalenz setzt Sensoren mit ähnlicher Effizienz pro Fläche voraus und Motive, die viel weiter entfernt sind als die Brennweite; Objektivschärfe, Autofokus, Größe und Preis kommen in ihr nicht vor. Beim Teleskop begrenzt meist das Seeing die Auflösung auf 1–2″, und die Qualität von Montierung und Optik zählt so viel wie die Öffnung.',
  fr: 'L’équivalence suppose des capteurs d’efficacité semblable par unité de surface et des sujets bien plus éloignés que la focale ; la netteté de l’objectif, l’autofocus, l’encombrement et le prix n’y figurent pas. Pour les télescopes, le seeing limite en général la résolution à 1–2″ environ, et la qualité de la monture et de l’optique compte autant que l’ouverture.',
  es: 'La equivalencia supone sensores de eficiencia similar por unidad de área y sujetos mucho más lejanos que la distancia focal; en ella no aparecen la nitidez del objetivo, el autoenfoque, el tamaño ni el precio. En los telescopios, el seeing suele limitar la resolución a cerca de 1–2″, y la calidad de la montura y de la óptica importa tanto como la apertura.' },
// theory, title
{ of: '711be544',
  de: 'Wie der Vergleich berechnet wird',
  fr: 'Comment la comparaison est calculée',
  es: 'Cómo se calcula la comparación' },
// theory
{ of: 'd71e7eb5',
  de: r`<div class="theory-cols"><div>
<h3>Kameras</h3>
<p>Die Aufnahme legt die kleinbildäquivalente Brennweite und den Abstand fest. Die wirkliche Brennweite jeder Option ist dieser Wert geteilt durch ihren Cropfaktor \(k\), ihre Eintrittspupille ist \(D = f/N\) bei größter Blende, und das gesammelte Licht ist proportional zu \(D^2\) (gleiche Belichtungszeit, gleiches Bildfeld). Das bestimmt auch das Schrotrauschen der Photonen im ganzen Bild. Die Schärfentiefe ist \(2Nc s^2/f^2\) mit \(c\) = Diagonale/1500, bei gleichem \(D\) also gleich. Die Beugung erstreckt sich über zwei Pixel bei \(N = 2p/(2{,}44\lambda)\).</p>
</div><div>
<h3>Teleskope</h3>
<p>Die Auflösung ist die Rayleigh-Grenze \(1{,}22\lambda/D\) bei 550 nm (Dawes’ empirischer Wert \(116''/D_\text{mm}\) für gleich helle Doppelsterne wird ebenfalls gezeigt). Das Lichtsammelvermögen ist \((D/7\,\text{mm})^2\), bezogen auf eine dunkeladaptierte Pupille. Die visuelle Grenzgröße folgt der üblichen Schätzung \(7{,}5 + 5\log_{10}D_\text{cm}\) in Größenklassen, die von Himmel, Beobachter und Vergrößerung abhängt. Die nützliche Vergrößerung reicht von der Austrittspupille, die der des Auges gleicht (\(D/7\)), bis etwa \(2\times D_\text{mm}\).</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Appareils photo</h3>
<p>La prise de vue fixe la focale équivalente en plein format et la distance. La focale réelle de chaque option est cette valeur divisée par son facteur de recadrage \(k\), sa pupille d’entrée vaut \(D = f/N\) à la plus grande ouverture, et la lumière qu’elle recueille est proportionnelle à \(D^2\) (même temps de pose, même champ), ce qui fixe aussi le bruit de grenaille des photons sur l’image entière. La profondeur de champ vaut \(2Nc s^2/f^2\) avec \(c\) = diagonale/1500 ; elle est égale à \(D\) égal. La diffraction s’étend sur deux pixels à \(N = 2p/(2{,}44\lambda)\).</p>
</div><div>
<h3>Télescopes</h3>
<p>La résolution est la limite de Rayleigh \(1{,}22\lambda/D\) à 550 nm (la limite empirique de Dawes, \(116''/D_\text{mm}\) pour des étoiles doubles d’éclat égal, est aussi affichée). Le pouvoir collecteur vaut \((D/7\,\text{mm})^2\) par rapport à une pupille adaptée à l’obscurité, et la magnitude limite visuelle suit l’estimation courante \(7{,}5 + 5\log_{10}D_\text{cm}\), qui dépend du ciel, de l’observateur et du grossissement. Le grossissement utile va de celui où la pupille de sortie égale celle de l’œil (\(D/7\)) à environ \(2\times D_\text{mm}\).</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Cámaras</h3>
<p>La toma fija la distancia focal equivalente en formato completo y la distancia. La distancia focal real de cada opción es ese valor dividido por su factor de recorte \(k\), su pupila de entrada es \(D = f/N\) a la máxima apertura, y la luz que recoge es proporcional a \(D^2\) (mismo tiempo de obturación, mismo campo de visión), lo que fija también el ruido de disparo de los fotones en toda la imagen. La profundidad de campo es \(2Nc s^2/f^2\) con \(c\) = diagonal/1500, igual para igual \(D\). La difracción se extiende sobre dos píxeles a \(N = 2p/(2{,}44\lambda)\).</p>
</div><div>
<h3>Telescopios</h3>
<p>La resolución es el límite de Rayleigh \(1{,}22\lambda/D\) a 550 nm (se muestra también el límite empírico de Dawes, \(116''/D_\text{mm}\) para estrellas dobles de igual brillo). La captación de luz es \((D/7\,\text{mm})^2\) respecto a una pupila adaptada a la oscuridad, y la magnitud límite visual usa la estimación habitual \(7{,}5 + 5\log_{10}D_\text{cm}\), que depende del cielo, del observador y de los aumentos. Los aumentos útiles van desde los que igualan la pupila de salida con la del ojo (\(D/7\)) hasta unos \(2\times D_\text{mm}\).</p>
</div></div>` },
];
