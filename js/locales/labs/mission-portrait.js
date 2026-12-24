// Portrait session: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: 'b2380dc6',
  de: r`<p>Ein schmeichelhaftes Porträt beginnt damit, wo du stehst, nicht mit dem Objektiv. Aus der Nähe ist die Nase der Kamera viel näher als die Ohren und wirkt zu groß; aus ein paar Metern Entfernung sieht das Gesicht aus, wie wir es kennen. Das Objektiv wählt man dann so, dass das Gesicht aus dieser Entfernung das Bild füllt.</p>
<p>Als Nächstes kommt die Blende: weit genug offen, dass der Hintergrund zu weichen Farben verschwimmt, aber nicht so weit, dass ein Auge scharf ist und das andere nicht. Zuletzt das Licht: Eine große Leuchte nah am Gesicht umhüllt es sanft, eine kleine wirft harte Schatten. Diese Mission berechnet alle vier Größen für deine Kamera und deinen Raum.</p>`,
  fr: r`<p>Un portrait flatteur commence par l’endroit où vous vous placez, pas par l’objectif. De tout près, le nez est bien plus proche de l’appareil que les oreilles et paraît trop gros ; à quelques mètres, le visage a l’aspect que nous lui connaissons. On choisit ensuite l’objectif qui remplit le cadre à cette distance.</p>
<p>Vient ensuite l’ouverture : assez grande pour fondre l’arrière-plan en couleurs douces, mais pas au point qu’un œil soit net et l’autre non. Enfin la lumière : une grande source près du visage l’enveloppe en douceur, une petite donne des ombres dures. Cette mission calcule ces quatre éléments pour votre appareil et votre pièce.</p>`,
  es: r`<p>Un retrato favorecedor empieza por el lugar donde te colocas, no por el objetivo. De cerca, la nariz está mucho más próxima a la cámara que las orejas y parece demasiado grande; a unos metros, la cara se ve como la conocemos. Después se elige el objetivo que llena el encuadre desde esa distancia.</p>
<p>Luego viene la apertura: lo bastante grande para fundir el fondo en colores suaves, pero no tanto que un ojo salga nítido y el otro no. Por último, la luz: una fuente grande cerca de la cara la envuelve con suavidad, y una pequeña da sombras duras. Esta misión calcula las cuatro cosas para tu cámara y tu habitación.</p>` },
// try 1
{ of: '73575f63',
  de: r`Verschiebe den <strong>Abstand der Kamera</strong> von 0,8 m auf 3 m und beobachte, wie die Vergrößerung der Nase abnimmt.`,
  fr: r`Faites passer la <strong>distance de l’appareil</strong> de 0,8 m à 3 m et regardez diminuer le grossissement du nez.`,
  es: r`Lleva la <strong>distancia de la cámara</strong> de 0,8 m a 3 m y observa cómo disminuye el agrandamiento de la nariz.` },
// try 2
{ of: '388e8440',
  de: 'Ändere den Abstand, aber behalte den Bildausschnitt bei: Die Schärfentiefe im Gesicht bleibt gleich. Warum?',
  fr: 'Changez la distance en gardant le cadrage : la profondeur de champ sur le visage reste la même. Pourquoi ?',
  es: 'Cambia la distancia pero mantén el encuadre: la profundidad de campo en la cara no cambia. ¿Por qué?' },
// try 3
{ of: 'e3b3def3',
  de: r`Verschiebe den <strong>Hintergrund</strong> von 1 m auf 6 m hinter das Motiv: Die Unschärfe wächst, und der Hintergrund wird dunkler.`,
  fr: r`Éloignez le <strong>fond</strong> de 1 m à 6 m derrière le sujet : le flou augmente et le fond s’assombrit.`,
  es: r`Lleva el <strong>fondo</strong> de 1 m a 6 m detrás del sujeto: el desenfoque crece y el fondo se oscurece.` },
// text
{ of: '157dea25',
  de: 'Abstand und Objektiv',
  fr: 'Distance et objectif',
  es: 'Distancia y objetivo' },
// text
{ of: '27774e69',
  de: 'Blende',
  fr: 'Ouverture',
  es: 'Apertura' },
// text
{ of: 'bafc0abd',
  de: 'Hintergrund',
  fr: 'Arrière-plan',
  es: 'Fondo' },
// text
{ of: '8ad2f8cf',
  de: 'Licht',
  fr: 'Lumière',
  es: 'Luz' },
// text
{ of: '50b3427a',
  de: r`{f} mm <small>aus {d} m</small>`,
  fr: r`{f} mm <small>à {d} m</small>`,
  es: r`{f} mm <small>a {d} m</small>` },
// text
{ of: '64d56b8a',
  de: r`Aus {d} m wird die Nase im Verhältnis zu den Ohren <strong>{p} %</strong> größer abgebildet als aus großer Entfernung; geh auf etwa {n} m zurück, um unter 5 % zu kommen.`,
  fr: r`À {d} m, le nez est dessiné <strong>{p} %</strong> plus grand, par rapport aux oreilles, que vu de loin ; reculez jusqu’à environ {n} m pour passer sous 5 %.`,
  es: r`Desde {d} m la nariz sale un <strong>{p} %</strong> más grande, en relación con las orejas, que desde lejos; retrocede hasta unos {n} m para bajar del 5 %.` },
// text
{ of: 'cc557c4e',
  de: r`Aus {d} m wird die Nase im Verhältnis zu den Ohren <strong>{p} %</strong> größer abgebildet als aus großer Entfernung, was natürlich wirkt.`,
  fr: r`À {d} m, le nez est dessiné <strong>{p} %</strong> plus grand, par rapport aux oreilles, que vu de loin, ce qui paraît naturel.`,
  es: r`Desde {d} m la nariz sale un <strong>{p} %</strong> más grande, en relación con las orejas, que desde lejos, y eso resulta natural.` },
// text
{ of: '78392ff9',
  de: 'Ein {f}-mm-Objektiv füllt dann das Bild.',
  fr: 'Un objectif de {f} mm remplit alors le cadre.',
  es: 'Un objetivo de {f} mm llena entonces el encuadre.' },
// text
{ of: 'dbcc6ba5',
  de: r`f/{rec} <small>(scharfer Bereich {dof} bei f/{N})</small>`,
  fr: r`f/{rec} <small>(zone nette de {dof} à f/{N})</small>`,
  es: r`f/{rec} <small>(zona nítida de {dof} a f/{N})</small>` },
// text
{ of: 'ec11dc95',
  de: 'Bei f/{N} sind etwa {dof} um die Augen scharf, genug für beide Augen in der Dreiviertelansicht.',
  fr: 'À f/{N}, environ {dof} autour des yeux sont nets, assez pour les deux yeux en vue de trois quarts.',
  es: 'A f/{N} quedan nítidos unos {dof} alrededor de los ojos, suficiente para ambos ojos en una vista de tres cuartos.' },
// text
{ of: 'a5abe371',
  de: 'Bei f/{N} sind nur {dof} scharf; blende auf etwa f/{rec} ab, damit bei gedrehtem Gesicht beide Augen scharf bleiben, oder halte das Gesicht gerade zur Kamera.',
  fr: 'À f/{N}, seuls {dof} sont nets ; fermez jusqu’à environ f/{rec} pour garder les deux yeux nets quand le visage est tourné, ou gardez le visage bien face à l’appareil.',
  es: 'A f/{N} solo quedan nítidos {dof}; cierra hasta f/{rec}, más o menos, para que ambos ojos sigan nítidos con la cara girada, o mantén la cara de frente a la cámara.' },
// text
{ of: 'f831379d',
  de: r`{p} % <small>des Bildes pro Unschärfescheibchen</small>`,
  fr: r`{p} % <small>du cadre par disque de flou</small>`,
  es: r`{p} % <small>del encuadre por disco de desenfoque</small>` },
// text
{ of: 'db9d1b43',
  de: 'Ein Lichtpunkt {b} m hinter dem Motiv wird auf dem Sensor zu einem {disc} mm breiten Scheibchen.',
  fr: 'Un point lumineux situé {b} m derrière le sujet devient sur le capteur un disque large de {disc} mm.',
  es: 'Un punto de luz a {b} m por detrás del sujeto se convierte en el sensor en un disco de {disc} mm de ancho.' },
// text
{ of: '8cd0241e',
  de: 'Das lässt den Hintergrund zu weichen Formen verschmelzen.',
  fr: 'L’arrière-plan se fond ainsi en formes douces.',
  es: 'Eso funde el fondo en formas suaves.' },
// text
{ of: '71de82f1',
  de: 'Der Hintergrund ist weich, aber noch erkennbar.',
  fr: 'L’arrière-plan est flou mais encore reconnaissable.',
  es: 'El fondo queda suave, pero aún se reconoce.' },
// text
{ of: '6a8ff7b0',
  de: 'Der Hintergrund bleibt ziemlich scharf: Öffne die Blende, geh näher heran oder rück das Motiv von der Wand weg.',
  fr: 'L’arrière-plan reste assez net : ouvrez le diaphragme, rapprochez-vous ou éloignez le sujet du mur.',
  es: 'El fondo sigue bastante nítido: abre el diafragma, acércate o aparta al sujeto de la pared.' },
// text
{ of: 'a45cf08b',
  de: r`{a}° breit <small>(weiches Licht)</small>`,
  fr: r`{a}° de large <small>(lumière douce)</small>`,
  es: r`{a}° de ancho <small>(luz suave)</small>` },
// text
{ of: '6a70c61a',
  de: r`{a}° breit <small>(mittelhartes Licht)</small>`,
  fr: r`{a}° de large <small>(lumière moyenne)</small>`,
  es: r`{a}° de ancho <small>(luz media)</small>` },
// text
{ of: '53bd8d50',
  de: r`{a}° breit <small>(hartes Licht)</small>`,
  fr: r`{a}° de large <small>(lumière dure)</small>`,
  es: r`{a}° de ancho <small>(luz dura)</small>` },
// text
{ of: '6a10335b',
  de: 'Eine Lichtquelle von {size} in {d} m Abstand erscheint vom Gesicht aus {a}° breit; rück sie für weiches Licht näher heran, bis auf etwa ihren eigenen Durchmesser.',
  fr: 'Une source de {size} placée à {d} m paraît large de {a}° depuis le visage ; rapprochez-la, à environ son propre diamètre, pour une lumière douce.',
  es: 'Una luz de {size} a {d} m se ve de {a}° de ancho desde la cara; acércala, más o menos hasta su propio diámetro, para una luz suave.' },
// text
{ of: '3678c1cb',
  de: 'Eine Lichtquelle von {size} in {d} m Abstand erscheint vom Gesicht aus {a}° breit.',
  fr: 'Une source de {size} placée à {d} m paraît large de {a}° depuis le visage.',
  es: 'Una luz de {size} a {d} m se ve de {a}° de ancho desde la cara.' },
// text
{ of: 'd0016060',
  de: 'Der Hintergrund {b} m dahinter bekommt {s} Blendenstufen weniger Licht als das Gesicht.',
  fr: 'L’arrière-plan, {b} m derrière, reçoit {s} crans de lumière de moins que le visage.',
  es: 'El fondo, {b} m por detrás, recibe {s} pasos menos de luz que la cara.' },
// rule
{ of: 'bca95a69',
  de: r`\[\text{DoF} \approx \frac{2Nc\,(1+m)}{m^2}\]
<p>Bei gleichem Bildausschnitt (gleichem Abbildungsmaßstab \(m\)) hängt die Schärfentiefe (DoF) nur von der Blendenzahl ab, nicht von der Brennweite oder dem Abstand. Ein Porträt mit Kopf und Schultern auf Vollformat (\(m \approx 1/15\)) hält bei f/2 etwa 3 cm scharf, ob mit 50 mm aus 0,8 m oder mit 135 mm aus 2,2 m. Der Abstand ändert dagegen die Perspektive (die Nase) und wie viel Hintergrund hinter den Kopf passt; darum lassen längere Objektive ihn zu einem kleineren, weicheren Ausschnitt verschwimmen.</p>`,
  fr: r`\[\text{DoF} \approx \frac{2Nc\,(1+m)}{m^2}\]
<p>À cadrage égal (même grandissement \(m\)), la profondeur de champ (DoF) ne dépend que du nombre d’ouverture, et non de la focale ni de la distance. Un portrait tête et épaules en plein format (\(m \approx 1/15\)) à f/2 garde environ 3 cm nets, que ce soit au 50 mm à 0,8 m ou au 135 mm à 2,2 m. Ce que la distance change, c’est la perspective (le nez) et la portion d’arrière-plan qui tient derrière la tête ; voilà pourquoi les focales longues le fondent en une zone plus petite et plus douce.</p>`,
  es: r`\[\text{DoF} \approx \frac{2Nc\,(1+m)}{m^2}\]
<p>Con el mismo encuadre (el mismo aumento \(m\)), la profundidad de campo (DoF) depende solo del número f, no de la distancia focal ni de la distancia. Un retrato de cabeza y hombros en formato completo (\(m \approx 1/15\)) a f/2 mantiene nítidos unos 3 cm, tanto con un 50 mm a 0,8 m como con un 135 mm a 2,2 m. Lo que sí cambia la distancia es la perspectiva (la nariz) y cuánto fondo cabe detrás de la cabeza; por eso los objetivos más largos lo desenfocan en una porción más pequeña y suave.</p>` },
// rule, limits
{ of: '60262f0b',
  de: r`Der Zerstreuungskreis \(c\) setzt einen normalen Abzug bei normalem Betrachtungsabstand voraus. In der 100-%-Ansicht am Bildschirm sind eher zwei Pixel nötig, das halbiert die Schärfentiefe. Die Formel gilt für Motive, die viel weiter entfernt sind als die Brennweite (bei Porträts erfüllt), und reale Objektive unterscheiden sich darin, wie angenehm ihre Unschärfe wirkt.`,
  fr: r`Le cercle de confusion \(c\) suppose un tirage normal vu à une distance normale ; un affichage à 100 % à l’écran demande plutôt deux pixels, ce qui réduit de moitié la profondeur de champ. La formule vaut pour des sujets bien plus éloignés que la focale (c’est le cas en portrait), et les objectifs réels diffèrent par l’agrément de leur flou.`,
  es: r`El círculo de confusión \(c\) supone una copia normal vista a una distancia normal; al ver la imagen al 100 % en pantalla hacen falta más bien dos píxeles, lo que reduce a la mitad la profundidad de campo. La fórmula es para sujetos mucho más lejanos que la distancia focal (se cumple en los retratos), y los objetivos reales difieren en lo agradable que es su desenfoque.` },
// theory, title
{ of: '332eb806',
  de: 'Wie der Plan berechnet wird',
  fr: 'Comment le plan est calculé',
  es: 'Cómo se calcula el plan' },
// theory
{ of: 'fd72bc99',
  de: r`<div class="theory-cols"><div>
<h3>Abstand, Perspektive und Brennweite</h3>
<p>Die Nasenspitze wird 11,8 cm vor der Ebene der Ohren angenommen, wie im Perspektive-Labor; ihre Größe im Verhältnis zu den Ohren ist daher \((d + 0{,}01)/(d - 0{,}108)\). Die Brennweite, bei der die Motivhöhe \(H\) die lange Sensorseite \(h\) füllt, folgt aus dem Abbildungsmaßstab der dünnen Linse \(m = h/H = f/(d-f)\): \(f = hd/(H + h)\).</p>
<h3>Schärfentiefe</h3>
<p>Nah- und Ferngrenze folgen aus den Formeln der dünnen Linse im Schärfentiefe-Labor mit \(c = \text{Diagonale}/1500\) (29 µm bei Vollformat). In der Dreiviertelansicht liegen die beiden Augen etwa 6 cm hintereinander; vorgeschlagen wird die größte Blende, die diesen Bereich scharf hält, aus \(\text{DoF} \approx 2Ncd^2/f^2\).</p>
</div><div>
<h3>Hintergrundunschärfe</h3>
<p>Ein Punkt in der Entfernung \(d + B\) wird auf dem Sensor zu einer Scheibe \(c_\text{bg} = \frac{f}{N}\cdot\frac{f\,B}{(d+B)(d-f)}\); die Seite gibt sie als Anteil der langen Bildseite an, also als sichtbare Größe unscharfer Lichter.</p>
<h3>Licht</h3>
<p>Die scheinbare Größe der Leuchte, \(2\arctan(S/2d)\), bestimmt, wie allmählich das Gesicht von Licht in Schatten übergeht und wie weich die Schatten sind. Der Helligkeitsabfall des Hintergrunds in Blendenstufen folgt dem Abstandsgesetz ab der Leuchte, wie im Licht-Labor (Leuchte 40° seitlich, 25° hoch).</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Distance, perspective et focale</h3>
<p>On place le bout du nez 11,8 cm en avant du plan des oreilles, comme dans le laboratoire de la perspective ; sa taille par rapport aux oreilles est donc \((d + 0{,}01)/(d - 0{,}108)\). La focale pour laquelle la hauteur de scène \(H\) remplit le grand côté \(h\) du capteur se déduit du grandissement d’une lentille mince \(m = h/H = f/(d-f)\) : \(f = hd/(H + h)\).</p>
<h3>Profondeur de champ</h3>
<p>Les limites proche et lointaine suivent les formules de la lentille mince du laboratoire de la profondeur de champ, avec \(c = \text{diagonale}/1500\) (29 µm en plein format). De trois quarts, les deux yeux sont séparés d’environ 6 cm en profondeur ; l’ouverture proposée est la plus grande qui garde cette zone nette, d’après \(\text{DoF} \approx 2Ncd^2/f^2\).</p>
</div><div>
<h3>Flou d’arrière-plan</h3>
<p>Un point à la distance \(d + B\) donne sur le capteur un disque \(c_\text{bg} = \frac{f}{N}\cdot\frac{f\,B}{(d+B)(d-f)}\) ; la page l’exprime en fraction du grand côté de l’image, c’est-à-dire la taille visible des lumières floues.</p>
<h3>Lumière</h3>
<p>La taille apparente de la source, \(2\arctan(S/2d)\), détermine à quel point le visage passe progressivement de la lumière à l’ombre et la douceur des ombres. L’assombrissement du fond, en crans, suit la loi en carré inverse depuis la source, comme dans le laboratoire de l’éclairage (source à 40° sur le côté et à 25° de hauteur).</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Distancia, perspectiva y distancia focal</h3>
<p>La punta de la nariz se sitúa 11,8 cm por delante del plano de las orejas, como en el laboratorio de la perspectiva, así que su tamaño respecto a las orejas es \((d + 0{,}01)/(d - 0{,}108)\). La distancia focal con la que la altura de la escena \(H\) llena el lado largo \(h\) del sensor sale del aumento de la lente delgada \(m = h/H = f/(d-f)\): \(f = hd/(H + h)\).</p>
<h3>Profundidad de campo</h3>
<p>Los límites cercano y lejano usan las fórmulas de la lente delgada del laboratorio de la profundidad de campo con \(c = \text{diagonal}/1500\) (29 µm en formato completo). En una vista de tres cuartos, los dos ojos están separados unos 6 cm en profundidad; la apertura propuesta es la mayor que mantiene nítida esa zona, a partir de \(\text{DoF} \approx 2Ncd^2/f^2\).</p>
</div><div>
<h3>Desenfoque del fondo</h3>
<p>Un punto a la distancia \(d + B\) da en el sensor un disco \(c_\text{bg} = \frac{f}{N}\cdot\frac{f\,B}{(d+B)(d-f)}\); la página lo expresa como fracción del lado largo del encuadre, es decir, el tamaño visible de las luces desenfocadas.</p>
<h3>Luz</h3>
<p>El tamaño aparente de la fuente, \(2\arctan(S/2d)\), fija lo gradual que es el paso de la luz a la sombra en la cara y lo suaves que son las sombras. La caída de luz del fondo, en pasos, sigue la ley del inverso del cuadrado desde la fuente, como en el laboratorio de la iluminación (luz a 40° de lado y 25° de altura).</p>
</div></div>` },
];
