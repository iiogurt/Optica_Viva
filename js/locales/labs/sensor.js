// Sensor size & equivalence: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: 'e109901f',
  de: r`<p>Ein kleinerer Sensor nimmt ein kleineres Stück des Bildes auf, das das Objektiv entwirft. Dasselbe Objektiv ergibt deshalb einen engeren Bildausschnitt. Das Größenverhältnis heißt <strong>Cropfaktor</strong>. Für denselben Ausschnitt braucht eine kleine Kamera ein kürzeres Objektiv.</p>
<p>Überraschend ist, was daraus folgt. Bei gleichem Ausschnitt und gleicher Blendenzahl hat das Objektiv der kleinen Kamera eine kleinere Öffnung und sammelt insgesamt weniger Licht: Ihre Fotos rauschen stärker, und der Hintergrund ist weniger unscharf. Gib beiden Kameras eine Objektivöffnung von gleicher Breite in Millimetern, und ihre Fotos werden praktisch gleich: gleiche Tiefe, gleiche Unschärfe und, bei gleich guten Sensoren, gleiches Rauschen.</p>`,
  fr: r`<p>Un capteur plus petit enregistre un plus petit morceau de l’image projetée par l’objectif : le même objectif donne donc une vue plus serrée. Le rapport des tailles est le <strong>facteur de recadrage</strong>. Pour cadrer la même image, un petit appareil a besoin d’un objectif plus court.</p>
<p>Le plus surprenant est ce qui s’ensuit. À cadrage égal et à nombre d’ouverture égal, l’objectif du petit appareil a une ouverture plus petite et recueille donc moins de lumière au total : ses photos ont plus de bruit et ses arrière-plans sont moins flous. Donnez aux deux appareils une ouverture de la même largeur physique, et leurs photos deviennent pratiquement identiques : même profondeur, même flou et, avec des capteurs de même qualité, même bruit.</p>`,
  es: r`<p>Un sensor más pequeño capta un trozo más pequeño de la imagen que proyecta el objetivo, así que el mismo objetivo da una vista más cerrada. La relación entre los tamaños es el <strong>factor de recorte</strong>. Para encuadrar la misma imagen, una cámara pequeña necesita un objetivo más corto.</p>
<p>Lo sorprendente es lo que viene después. Con el mismo encuadre y el mismo número f, el objetivo de la cámara pequeña tiene una abertura menor y recoge menos luz en total: sus fotos tienen más ruido y sus fondos están menos desenfocados. Da a las dos cámaras una abertura de la misma anchura física y sus fotografías serán prácticamente iguales: la misma profundidad, el mismo desenfoque y, con sensores igual de buenos, el mismo ruido.</p>` },
// try 1
{ of: '3e255cc6',
  de: r`Stelle die Überlagerung auf <strong>Gleiches Objektiv</strong> und vergleiche die Rahmen: Die kleineren Sensoren schneiden einfach die Mitte des Bildes aus.`,
  fr: r`Avec la superposition sur <strong>Même objectif</strong>, comparez les cadres : les capteurs plus petits découpent simplement le milieu de l’image.`,
  es: r`Con la superposición en <strong>Mismo objetivo</strong>, compara los marcos: los sensores más pequeños simplemente recortan el centro de la imagen.` },
// try 2
{ of: 'f1377d36',
  de: r`Wechsle zu <strong>Gleicher Bildausschnitt</strong> und lies in der Tabelle die Eintrittspupille D = f/N ab: Bei gleicher Blendenzahl haben kleinere Formate eine kleinere Öffnung.`,
  fr: r`Passez à <strong>Même cadrage</strong> et lisez dans le tableau la pupille d’entrée D = f/N : à nombre d’ouverture égal, les petits formats ont une ouverture plus petite.`,
  es: r`Cambia a <strong>Mismo encuadre</strong> y lee en la tabla la pupila de entrada D = f/N: con el mismo número f, los formatos más pequeños tienen una abertura menor.` },
// try 3
{ of: '7bcd08b5',
  de: 'Erhöhe die Blendenzahl, bis der Airy-Durchmesser etwa zwei Pixel überdeckt: Kleine Pixel erreichen diese Beugungsgrenze schon bei weiter geöffneter Blende.',
  fr: 'Augmentez le nombre d’ouverture jusqu’à ce que le diamètre d’Airy couvre environ deux pixels : les petits pixels atteignent cette limite de diffraction à des ouvertures plus grandes.',
  es: 'Sube el número f hasta que el diámetro de Airy cubra unos dos píxeles: los píxeles pequeños alcanzan este límite de difracción con aperturas más grandes.' },
// rule
{ of: 'b34e9567',
  de: r`\[f_\text{FF} = k f,\qquad N_\text{FF} = k N,\qquad \text{ISO}_\text{FF} = k^2\,\text{ISO}\]
<p>Der Cropfaktor \(k\) ist die Diagonale des Vollformats (43,3 mm) geteilt durch die Diagonale des Sensors. Multipliziere die Brennweite und die Blendenzahl mit \(k\) und den ISO-Wert mit \(k^2\), und du erhältst die Vollformat-Einstellungen, die dasselbe Foto ergeben. Eine Micro-Four-Thirds-Kamera (\(k = 2\)) bei 25 mm, f/1,4 und ISO 400 entspricht dem Vollformat bei 50 mm, f/2,8 und ISO 1600; die Objektivöffnung beträgt in beiden Fällen 17,9 mm.</p>`,
  fr: r`\[f_\text{FF} = k f,\qquad N_\text{FF} = k N,\qquad \text{ISO}_\text{FF} = k^2\,\text{ISO}\]
<p>Le facteur de recadrage \(k\) est la diagonale du plein format (43,3 mm) divisée par celle du capteur. Multipliez la focale et le nombre d’ouverture par \(k\), et la sensibilité ISO par \(k^2\) : vous obtenez les réglages plein format qui donnent la même photo. Un appareil Micro 4/3 (\(k = 2\)) à 25 mm, f/1,4 et ISO 400 équivaut à un plein format à 50 mm, f/2,8 et ISO 1600 ; l’ouverture de l’objectif est de 17,9 mm dans les deux cas.</p>`,
  es: r`\[f_\text{FF} = k f,\qquad N_\text{FF} = k N,\qquad \text{ISO}_\text{FF} = k^2\,\text{ISO}\]
<p>El factor de recorte \(k\) es la diagonal del formato completo (43,3 mm) dividida por la diagonal del sensor. Multiplica la distancia focal y el número f por \(k\), y el ISO por \(k^2\), y tendrás los ajustes de formato completo que dan la misma fotografía. Una cámara Micro Cuatro Tercios (\(k = 2\)) a 25 mm, f/1,4 e ISO 400 equivale al formato completo a 50 mm, f/2,8 e ISO 1600; la abertura del objetivo es de 17,9 mm en ambos casos.</p>` },
// rule, limits
{ of: '751fe949',
  de: 'Die Äquivalenz setzt Sensoren mit gleicher Effizienz und gleichem Ausleserauschen pro Fläche voraus, dazu gleiches Seitenverhältnis und Motive, die viel weiter entfernt sind als die Brennweite. Auch die Objektive unterscheiden sich: Ein f/1,4-Objektiv für einen kleinen Sensor ist nicht automatisch so scharf wie sein Gegenstück am Vollformat.',
  fr: 'L’équivalence suppose des capteurs de même efficacité et de même bruit de lecture par unité de surface, le même rapport d’aspect et des sujets bien plus éloignés que la focale. Les objectifs aussi diffèrent : un objectif f/1,4 pour petit capteur n’est pas forcément aussi net que son équivalent plein format.',
  es: 'La equivalencia supone sensores con la misma eficiencia y el mismo ruido de lectura por unidad de área, la misma relación de aspecto y motivos mucho más lejanos que la distancia focal. Los objetivos también difieren: un objetivo f/1,4 para un sensor pequeño no es automáticamente tan nítido como su equivalente de formato completo.' },
// theory, title
{ of: '2ba200e0',
  de: 'Herleitung der Äquivalenz',
  fr: 'Démonstration de l’équivalence',
  es: 'Deducción de la equivalencia' },
// theory
{ of: 'e2af9d35',
  de: r`<div class="theory-cols"><div>
<h3>Cropfaktor und Bildwinkel</h3>
<p>Ein rektilineares Objektiv bildet einen Winkel \(\theta\) auf die Bildhöhe \(y = f\tan\theta\) ab. Ein Sensor der Breite \(w\) sieht daher \(\mathrm{FOV} = 2\arctan(w/2f)\). Der Cropfaktor \(k = d_{36\times24}/d\), ein Verhältnis der Diagonalen, ist der Faktor, um den die Brennweite für denselben diagonalen Bildwinkel skalieren muss. Bei anderem Seitenverhältnis können der horizontale und der vertikale Bildwinkel nicht beide übereinstimmen.</p>
<h3>Warum die Eintrittspupille die Invariante ist</h3>
<p>Zwei Kameras haben denselben Bildwinkel und stehen gleich zum Motiv; ihre Perspektive ist also identisch. Drei Eigenschaften des Fotos hängen dann nur vom Durchmesser der Eintrittspupille \(D = f/N\) ab:</p>
<ul>
<li><strong>Schärfentiefe.</strong> Die Winkelunschärfe eines Punkts außerhalb des Fokus ist \(\beta = D\,|1/s - 1/d|\), unabhängig von \(f\).</li>
<li><strong>Beugung.</strong> Der Winkelradius des Airy-Scheibchens ist \(1{,}22\,\lambda/D\).</li>
<li><strong>Gesamtlicht.</strong> Der Lichtstrom aus der Szene in die Kamera ist \(L\cdot\pi D^2/4\cdot\Omega_\text{scene}\).</li>
</ul>
<p>Damit alle drei übereinstimmen, müssen \(f' = f/k\) und \(N' = N/k\) gelten. Die Bestrahlungsstärke in der Bildebene \(E\propto1/N^2\) steigt dann auf dem kleinen Sensor um \(k^2\). Gleiche Ausgabehelligkeit bei gleicher Belichtungszeit verlangt daher \(\text{ISO}' = \text{ISO}/k^2\). Das ist die vollständige Äquivalenzbeziehung:</p>
\[(f,\ N,\ \text{ISO})_{36\times24} \;\equiv\; (f/k,\ N/k,\ \text{ISO}/k^2)_{\text{crop }k}.\]
</div><div>
<h3>Warum große Sensoren weniger rauschen</h3>
<p>Die Ankunft der Photonen ist Poisson-verteilt. Ein Bereich, der \(\bar n\) Photoelektronen sammelt, hat also \(\mathrm{SNR} = \bar n/\sqrt{\bar n}=\sqrt{\bar n}\). Bei gleicher Blendenzahl und Belichtungszeit ist die Bestrahlungsstärke auf jedem Format gleich. Die Zahl der Photonen pro <em>Bruchteil des Bildes</em> wächst daher mit der Sensorfläche, und sobald das Bild in einheitlicher Größe betrachtet wird, gilt</p>
\[\mathrm{SNR}_\text{image}\propto\sqrt{A_\text{sensor}}\propto\frac{1}{k}.\]
<p>Bei gleicher Blendenzahl sammelt das Vollformat etwa 2,3-mal so viel Licht wie APS-C (1,2 EV) und etwa 12-mal so viel wie ein Handysensor mit 1/1,3″ (3,6 EV). Die Pixelzahl ist zweitrangig: Wenn das Schrotrauschen überwiegt, ergibt das Zusammenfassen vieler kleiner Pixel dasselbe SNR wie weniger große. Das Ausleserauschen pro Fläche ist der Term zweiter Ordnung. Handys gleichen das Defizit rechnerisch aus, indem sie eine Serie von Aufnahmen stapeln.</p>
<h3>Beugungsbegrenzte Blende</h3>
<p>Der Airy-Durchmesser \(2{,}44\lambda N\) wächst mit \(N\). Übersteigt er etwa zwei Pixelabstände, macht weiteres Abblenden das Bild sichtbar weicher. Die Tabelle nennt \(N_\text{DLA} = p/(1{,}22\lambda)\) für jeden Sensor. Ein Handysensor mit 1/1,3″ und 50 MP hat Pixel von 1,2 µm und ist ab etwa f/1,8 beugungsbegrenzt, also genau bei der Blende seines Objektivs. Es bleibt keine Reserve; auch deshalb fassen die „50-MP“-Modi von Handys normalerweise 2×2 Pixel zusammen.</p>
<h3>Kino und Astronomie</h3>
<p>Super 35 (etwa 1,45×) wurde zum Kinostandard, weil seine Schärfentiefe bei praktikablen T-Blenden zur erzählerischen Schärfeverlagerung passt. Das „Großformat“-Kino wie ALEXA 65 oder IMAX gibt das bewusst auf. In der Astronomie ist die entsprechende Größe der <strong>Abbildungsmaßstab am Himmel</strong> (plate scale), \(206\,265/f\) Bogensekunden pro mm. Lichtsammelvermögen und Auflösung werden allein durch die Öffnung \(D\) bestimmt: dieselbe Äquivalenz, für Punktquellen aufgeschrieben.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Facteur de recadrage et champ de vision</h3>
<p>Un objectif rectilinéaire envoie un angle \(\theta\) à la hauteur d’image \(y = f\tan\theta\). Un capteur de largeur \(w\) voit donc \(\mathrm{FOV} = 2\arctan(w/2f)\). Le facteur de recadrage \(k = d_{36\times24}/d\), un rapport de diagonales, est le facteur par lequel la focale doit varier pour garder le même champ diagonal. Si le rapport d’aspect diffère, les champs horizontal et vertical ne peuvent pas correspondre tous les deux.</p>
<h3>Pourquoi la pupille d’entrée est l’invariant</h3>
<p>On prend deux appareils de même angle de champ, à la même position par rapport au sujet : leur perspective est donc identique. Trois propriétés de la photo ne dépendent alors que du diamètre de la pupille d’entrée \(D = f/N\) :</p>
<ul>
<li><strong>Profondeur de champ.</strong> Le flou angulaire d’un point hors de la mise au point est \(\beta = D\,|1/s - 1/d|\), indépendant de \(f\).</li>
<li><strong>Diffraction.</strong> Le rayon angulaire d’Airy est \(1{,}22\,\lambda/D\).</li>
<li><strong>Lumière totale.</strong> Le flux de la scène qui entre dans l’appareil est \(L\cdot\pi D^2/4\cdot\Omega_\text{scene}\).</li>
</ul>
<p>Pour que les trois coïncident, il faut \(f' = f/k\) et \(N' = N/k\). L’éclairement énergétique dans le plan image \(E\propto1/N^2\) augmente alors d’un facteur \(k^2\) sur le petit capteur. Une luminosité de sortie égale à temps de pose égal demande donc \(\text{ISO}' = \text{ISO}/k^2\). C’est la relation d’équivalence complète :</p>
\[(f,\ N,\ \text{ISO})_{36\times24} \;\equiv\; (f/k,\ N/k,\ \text{ISO}/k^2)_{\text{crop }k}.\]
</div><div>
<h3>Pourquoi les grands capteurs ont moins de bruit</h3>
<p>L’arrivée des photons suit une loi de Poisson : une région qui recueille \(\bar n\) photoélectrons a donc \(\mathrm{SNR} = \bar n/\sqrt{\bar n}=\sqrt{\bar n}\). À nombre d’ouverture et temps de pose égaux, l’éclairement est le même sur tous les formats. Le nombre de photons par <em>fraction de l’image</em> croît donc comme la surface du capteur et, une fois l’image regardée à une taille commune,</p>
\[\mathrm{SNR}_\text{image}\propto\sqrt{A_\text{sensor}}\propto\frac{1}{k}.\]
<p>À nombre d’ouverture égal, le plein format recueille environ 2,3 fois plus de lumière que l’APS-C (1,2 EV) et environ 12 fois plus qu’un capteur de téléphone de 1/1,3″ (3,6 EV). Le nombre de pixels est secondaire : quand le bruit de photons domine, regrouper beaucoup de petits pixels donne le même RSB que des pixels moins nombreux mais plus grands. Le bruit de lecture par unité de surface est le terme de second ordre. Les téléphones comblent le déficit par le calcul, en empilant une rafale d’images.</p>
<h3>Ouverture limitée par la diffraction</h3>
<p>Le diamètre d’Airy \(2{,}44\lambda N\) croît avec \(N\). Quand il dépasse environ deux pas de pixel, fermer davantage adoucit visiblement l’image. Le tableau donne \(N_\text{DLA} = p/(1{,}22\lambda)\) pour chaque capteur. Un capteur de téléphone de 1/1,3″ et 50 MP a des pixels de 1,2 µm et il est limité par la diffraction à partir d’environ f/1,8, ce qui est exactement l’ouverture de son objectif. Il ne reste aucune marge ; c’est l’une des raisons pour lesquelles les modes « 50 MP » des téléphones regroupent normalement les pixels par 2×2.</p>
<h3>Cinéma et astronomie</h3>
<p>Le Super 35 (environ 1,45×) est devenu le standard du cinéma parce que sa profondeur de champ, aux ouvertures T utilisables, convient aux bascules de point narratives. Le cinéma « grand format », comme l’ALEXA 65 ou l’IMAX, y renonce délibérément. En astronomie, la grandeur correspondante est l’<strong>échelle de plaque</strong>, \(206\,265/f\) secondes d’arc par mm. Le pouvoir collecteur et la résolution sont fixés par la seule ouverture \(D\) : c’est la même équivalence, écrite pour des sources ponctuelles.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Factor de recorte y campo de visión</h3>
<p>Un objetivo rectilíneo lleva un ángulo \(\theta\) a la altura de imagen \(y = f\tan\theta\). Un sensor de anchura \(w\) ve por tanto \(\mathrm{FOV} = 2\arctan(w/2f)\). El factor de recorte \(k = d_{36\times24}/d\), una relación de diagonales, es el factor por el que debe escalarse la distancia focal para tener el mismo campo diagonal. Con otra relación de aspecto, los campos horizontal y vertical no pueden coincidir los dos.</p>
<h3>Por qué la pupila de entrada es el invariante</h3>
<p>Se toman dos cámaras con el mismo ángulo de visión y la misma posición respecto al sujeto, de modo que su perspectiva es idéntica. Tres propiedades de la fotografía dependen entonces solo del diámetro de la pupila de entrada \(D = f/N\):</p>
<ul>
<li><strong>Profundidad de campo.</strong> El desenfoque angular de un punto fuera de foco es \(\beta = D\,|1/s - 1/d|\), independiente de \(f\).</li>
<li><strong>Difracción.</strong> El radio angular de Airy es \(1{,}22\,\lambda/D\).</li>
<li><strong>Luz total.</strong> El flujo que entra en la cámara desde la escena es \(L\cdot\pi D^2/4\cdot\Omega_\text{scene}\).</li>
</ul>
<p>Para que coincidan los tres hacen falta \(f' = f/k\) y \(N' = N/k\). La irradiancia en el plano imagen \(E\propto1/N^2\) aumenta entonces en un factor \(k^2\) en el sensor pequeño. Por eso, un mismo brillo de salida con el mismo tiempo de exposición exige \(\text{ISO}' = \text{ISO}/k^2\). Esta es la relación de equivalencia completa:</p>
\[(f,\ N,\ \text{ISO})_{36\times24} \;\equiv\; (f/k,\ N/k,\ \text{ISO}/k^2)_{\text{crop }k}.\]
</div><div>
<h3>Por qué los sensores grandes tienen menos ruido</h3>
<p>La llegada de fotones sigue una distribución de Poisson, así que una región que recoge \(\bar n\) fotoelectrones tiene \(\mathrm{SNR} = \bar n/\sqrt{\bar n}=\sqrt{\bar n}\). Con el mismo número f y el mismo tiempo de exposición, la irradiancia es la misma en todos los formatos. El número de fotones por <em>fracción del encuadre</em> crece por tanto con el área del sensor y, cuando la imagen se mira a un tamaño común,</p>
\[\mathrm{SNR}_\text{image}\propto\sqrt{A_\text{sensor}}\propto\frac{1}{k}.\]
<p>Con el mismo número f, el formato completo recoge unas 2,3 veces más luz que el APS-C (1,2 EV) y unas 12 veces más que un sensor de móvil de 1/1,3″ (3,6 EV). El número de píxeles es secundario: cuando domina el ruido de disparo, agrupar muchos píxeles pequeños da la misma SNR que tener menos píxeles grandes. El ruido de lectura por unidad de área es el término de segundo orden. Los móviles compensan el déficit con cálculo, apilando una ráfaga de tomas.</p>
<h3>Apertura limitada por difracción</h3>
<p>El diámetro de Airy \(2{,}44\lambda N\) crece con \(N\). Cuando supera unos dos pasos de píxel, cerrar más ablanda visiblemente la imagen. La tabla indica \(N_\text{DLA} = p/(1{,}22\lambda)\) para cada sensor. Un sensor de móvil de 1/1,3″ y 50 MP tiene píxeles de 1,2 µm y está limitado por difracción desde f/1,8 aproximadamente, que es justo la apertura de su objetivo. No queda margen, y esa es una de las razones por las que los modos «50 MP» de los móviles suelen agrupar los píxeles de 2×2.</p>
<h3>Cine y astronomía</h3>
<p>El Super 35 (alrededor de 1,45×) se convirtió en el estándar del cine porque su profundidad de campo a números T prácticos se adapta a los cambios de foco narrativos. El cine de «gran formato», como ALEXA 65 o IMAX, renuncia a ello a propósito. En astronomía, la magnitud correspondiente es la <strong>escala de placa</strong>, \(206\,265/f\) segundos de arco por mm. La capacidad de captar luz y la resolución las fija solo la apertura \(D\): es la misma equivalencia, escrita para fuentes puntuales.</p>
</div></div>` },
// check, question
{ of: 'fd2c7e44',
  de: 'Zwei Kameras machen dasselbe Bild bei f/2 und gleicher Belichtungszeit: eine mit Vollformat, eine mit kleinem Sensor. Welche sammelt insgesamt mehr Licht?',
  fr: 'Deux appareils prennent la même photo à f/2 et au même temps de pose : l’un plein format, l’autre à petit capteur. Lequel recueille le plus de lumière au total ?',
  es: 'Dos cámaras hacen la misma foto a f/2 y con el mismo tiempo de exposición: una de formato completo y otra con un sensor pequeño. ¿Cuál recoge más luz en total?' },
// check, option 1
{ of: '6fddd083',
  de: 'Beide gleich viel, denn f/2 ist f/2',
  fr: 'Les deux autant, car f/2 reste f/2',
  es: 'Las dos lo mismo, porque f/2 es f/2' },
// check, option 2
{ of: '43720b0c',
  de: 'Die Vollformatkamera',
  fr: 'L’appareil plein format',
  es: 'La cámara de formato completo' },
// check, option 3
{ of: '82e32dbb',
  de: 'Die Kamera mit dem kleinen Sensor',
  fr: 'L’appareil à petit capteur',
  es: 'La cámara de sensor pequeño' },
// check, why
{ of: '42c17294',
  de: 'f/2 ergibt pro Quadratmillimeter gleich viel Licht. Der Vollformatsensor hat aber die vierfache Fläche eines Micro-Four-Thirds-Sensors, und beim gleichen Ausschnitt hat sein Objektiv eine größere Öffnung. Mehr Licht insgesamt bedeutet weniger Rauschen im ganzen Bild.',
  fr: 'f/2 donne la même lumière par millimètre carré, mais le capteur plein format a quatre fois la surface d’un capteur Micro 4/3 et, à cadrage égal, son objectif a une ouverture plus large. Plus de lumière au total, c’est moins de bruit dans l’ensemble de l’image.',
  es: 'f/2 da la misma luz por milímetro cuadrado, pero el sensor de formato completo tiene cuatro veces el área de uno Micro Cuatro Tercios y, con el mismo encuadre, su objetivo tiene una abertura más ancha. Más luz en total significa menos ruido en toda la imagen.' },
];
