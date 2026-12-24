// Macro & magnification: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: 'cd0458f8',
  de: r`<p>Um etwas Winziges in Lebensgröße zu fotografieren, muss das Objektiv weit vom Sensor entfernt stehen, etwa doppelt so weit wie bei einem fernen Motiv. Das Licht, das durch die Blende kommt, verteilt sich dann auf eine größere Fläche. Das Bild wird also dunkler, als wäre die Blendenöffnung kleiner als eingestellt.</p>
<p>Zugleich schrumpft der scharfe Bereich auf den Bruchteil eines Millimeters, sodass von einem Insekt nur eine hauchdünne Schicht scharf ist. Abblenden vertieft den Bereich, aber nur bis zu einem gewissen Punkt: Bald macht die Beugung das ganze Bild unscharf. In der Makrofotografie nimmt man deshalb viele Bilder auf, deren Fokus jeweils in einer etwas anderen Tiefe liegt, und fügt sie zusammen. Das nennt man <strong>Focus-Stacking</strong>.</p>`,
  fr: r`<p>Pour photographier un sujet minuscule en grandeur nature, il faut placer l’objectif loin du capteur, environ deux fois plus loin que pour une scène lointaine. La lumière qui traverse l’ouverture s’étale alors sur une plus grande surface : l’image s’assombrit, comme si l’ouverture était plus petite que la valeur indiquée.</p>
<p>En même temps, la zone nette se réduit à une fraction de millimètre, et seule une mince tranche d’un insecte est nette. Fermer le diaphragme l’agrandit, mais jusqu’à un certain point seulement : bientôt, la diffraction rend toute l’image floue. En macrophotographie, on prend donc de nombreuses vues mises au point à des profondeurs légèrement différentes, puis on les fusionne. C’est l’<strong>empilement de mise au point</strong>.</p>`,
  es: r`<p>Para fotografiar algo diminuto a tamaño natural, el objetivo tiene que estar lejos del sensor, más o menos al doble de distancia que para una escena lejana. La luz que pasa por la apertura se reparte entonces por una superficie mayor, así que la imagen se oscurece, como si la apertura fuera más pequeña de lo que indica el objetivo.</p>
<p>Al mismo tiempo, la zona nítida se reduce a una fracción de milímetro, de modo que solo queda nítida una capa finísima de un insecto. Cerrar el diafragma la amplía, pero solo hasta cierto punto: pronto la difracción emborrona toda la imagen. Por eso en macrofotografía se hacen muchas tomas enfocadas a profundidades ligeramente distintas y luego se combinan. Es el llamado <strong>apilado de enfoque</strong>.</p>` },
// try 1
{ of: '50135a0e',
  de: r`Stelle bei <strong>1 : 1</strong> das 100-mm-Makro auf f/8 ein und lies die effektive Blendenzahl ab: Das Objektiv verhält sich etwa wie bei f/18.`,
  fr: r`À <strong>1 : 1</strong>, avec le macro de 100 mm réglé à f/8, lisez le nombre d’ouverture effectif : l’objectif se comporte à peu près comme à f/18.`,
  es: r`A <strong>1 : 1</strong>, con el macro de 100 mm ajustado a f/8, lee el número f efectivo: el objetivo se comporta más o menos como a f/18.` },
// try 2
{ of: '035fddc8',
  de: r`Blende von f/8 auf <strong>f/32</strong> ab und beobachte das Lineal: Der scharfe Bereich wächst, aber alles wird weicher.`,
  fr: r`Fermez de f/8 à <strong>f/32</strong> et observez la règle : la zone nette s’agrandit, mais tout devient plus mou.`,
  es: r`Cierra de f/8 a <strong>f/32</strong> y observa la regla: la zona nítida crece, pero todo se ve más blando.` },
// try 3
{ of: 'ce9d73c3',
  de: r`Lass die Motivtiefe bei 5 mm und füge <strong>Bilder für das Fokus-Stacking</strong> hinzu, bis die ganze Tiefe abgedeckt ist.`,
  fr: r`Laissez la profondeur du sujet à 5 mm et ajoutez des <strong>images pour l’empilement de mise au point</strong> jusqu’à couvrir toute la profondeur.`,
  es: r`Deja la profundidad del sujeto en 5 mm y añade <strong>tomas del apilado de enfoque</strong> hasta cubrir toda la profundidad.` },
// rule
{ of: 'b267362e',
  de: r`\[N_w \approx N\,(1+m),\qquad \text{DoF} \approx \frac{2N_w c}{m^2}\]
<p>Beim Abbildungsmaßstab \(m\) wächst die effektive Blendenzahl (Arbeitsblendenzahl) um den Faktor \(1+m\). Die Schärfentiefe (DoF, <em>depth of field</em>) hängt fast nur von der effektiven Blendenzahl und vom Abbildungsmaßstab ab, nicht von der Brennweite. In Lebensgröße (\(m = 1\)) arbeitet ein symmetrisches Objektiv, das auf f/8 eingestellt ist, bei f/16. Es verliert zwei Blendenstufen Licht und bildet etwa \(2 \times 16 \times 0{,}03 / 1 \approx 1\) mm scharf ab.</p>`,
  fr: r`\[N_w \approx N\,(1+m),\qquad \text{DoF} \approx \frac{2N_w c}{m^2}\]
<p>Au grandissement \(m\), le nombre d’ouverture effectif (ou de travail) est multiplié par \(1+m\), et la profondeur de champ (DoF, <em>depth of field</em>) ne dépend presque que de ce nombre et du grandissement, et non de la focale. En grandeur nature (\(m = 1\)), un objectif symétrique réglé à f/8 travaille à f/16, perd deux crans de lumière et garde environ \(2 \times 16 \times 0{,}03 / 1 \approx 1\) mm de netteté.</p>`,
  es: r`\[N_w \approx N\,(1+m),\qquad \text{DoF} \approx \frac{2N_w c}{m^2}\]
<p>Con el aumento \(m\), el número f efectivo (o de trabajo) crece en el factor \(1+m\), y la profundidad de campo (DoF, <em>depth of field</em>) depende casi solo de ese número f efectivo y del aumento, no de la distancia focal. A tamaño natural (\(m = 1\)), un objetivo simétrico ajustado a f/8 trabaja a f/16, pierde dos pasos de luz y mantiene nítidos unos \(2 \times 16 \times 0{,}03 / 1 \approx 1\) mm.</p>` },
// rule, limits
{ of: '6e9dbec8',
  de: r`Der Faktor \(1+m\) gilt für ein symmetrisches Objektiv. Tele- und Retrofokus-Konstruktionen haben einen Pupillenmaßstab \(m_p \neq 1\), und der richtige Faktor ist \(1 + m/m_p\). Mit ihm rechnet diese Seite (beim 100-mm-Makro ist \(m_p = 0{,}8\), aus f/8 wird also f/18). Bei starker Vergrößerung bestimmt die Beugung die beste Blende, nicht die Schärfentiefe.`,
  fr: r`Le facteur \(1+m\) vaut pour un objectif symétrique. Les téléobjectifs et les rétrofocus ont un grandissement pupillaire \(m_p \neq 1\), et le bon facteur est \(1 + m/m_p\), celui qu’utilise cette page (le macro de 100 mm a \(m_p = 0{,}8\), donc f/8 devient f/18). À fort grandissement, c’est la diffraction, et non la profondeur de champ, qui décide de la meilleure ouverture.`,
  es: r`El factor \(1+m\) vale para un objetivo simétrico. Los diseños teleobjetivo y retrofoco tienen un aumento pupilar \(m_p \neq 1\), y el factor correcto es \(1 + m/m_p\), que es el que usa esta página (el macro de 100 mm tiene \(m_p = 0{,}8\), así que f/8 se convierte en f/18). Con aumentos grandes es la difracción, y no la profundidad de campo, la que decide la mejor apertura.` },
// theory, title
{ of: '35845c39',
  de: 'Optik im Nahbereich',
  fr: 'L’optique à courte distance',
  es: 'Óptica a corta distancia' },
// theory
{ of: 'f64fe45c',
  de: r`<div class="theory-cols"><div>
<h3>Abbildungsmaßstab und Auszugsfaktor</h3>
<p>Ein Objektiv der Brennweite \(f\) bildet ein Motiv mit dem Abbildungsmaßstab \(m\) ab, wenn das Motiv \(u = f(1+1/m)\) vor der vorderen Hauptebene und das Bild \(v = f(1+m)\) hinter der hinteren liegt. Fokussiert man durch Auszug, so rückt das Objektiv also um \(\Delta = fm\) nach vorn, bei 1 : 1 um eine ganze Brennweite.</p>
<p>Die auf dem Objektiv eingravierte Blendenzahl ist für ein Objekt im Unendlichen definiert. Für Belichtung und Beugung zählt der Öffnungswinkel des Lichtkegels am Bild. Ihn bestimmen die Austrittspupille (Durchmesser \(m_pf/N\)) und ihr Abstand vom Bild, \(f(m+m_p)\):</p>
\[N_w = N\left(1+\frac{m}{m_p}\right),\qquad \Delta EV = 2\log_2\!\left(1+\frac{m}{m_p}\right),\qquad m_p = \frac{D_{XP}}{D_{EP}}.\]
<p>Ein symmetrisches Objektiv (\(m_p = 1\)) verliert bei 1 : 1 genau zwei Blendenstufen: f/8 verhält sich wie f/16. Eine Telekonstruktion (\(m_p < 1\)) verliert mehr, ein Retrofokus-Weitwinkel (\(m_p > 1\)) weniger. Setzt man das Retrofokusobjektiv <em>umgekehrt</em> an, kehrt sich sein Pupillenmaßstab in den Kehrwert um; der große Arbeitsabstand seiner Hinterlinse wird also mit einem hohen Belichtungsverlust erkauft. Das Motiv liegt \(f(1/m + 1/m_p)\) vor der Eintrittspupille, dem eigentlichen Zentrum der Perspektive.</p>
<h3>Die Schärfentiefe schrumpft mit 1/m²</h3>
<p>In der Nähe des Motivs beträgt der Tiefenmaßstab \(m^2\). Eine Tiefe \(\delta\) im Motiv wird am Sensor also zu \(m^2\delta\) und ergibt eine Unschärfe von \(m^2\delta/N_w\). Setzt man diese dem Zerstreuungskreis \(c\) gleich, so erhält man die gesamte Schärfentiefe</p>
\[t = \frac{2N_wc}{m^2} = \frac{2Nc\,(1+m/m_p)}{m^2},\]
<p>Sie ist bei gegebenem Abbildungsmaßstab unabhängig von der Brennweite. Bei 1 : 1 und f/8 mit \(c = 0{,}03\) mm sind es 0,96 mm. Darum werden für Insektenaufnahmen Dutzende von Bildern gestapelt.</p>
</div><div>
<h3>Die Beugung setzt die Untergrenze</h3>
<p>Das Airy-Scheibchen auf dem Sensor hat den Durchmesser \(2{,}44\lambda N_w\): 21 µm bei effektiv f/16, schon 3,6 Pixel eines Vollformatsensors mit 24 MP. Abblenden tauscht geometrische Unschärfe (∝ 1/N_w) gegen Beugungsunschärfe (∝ N_w). Ihre quadratische Summe ist am kleinsten, wenn beide gleich sind:</p>
\[\frac{m^2\delta}{2N_w} = 2{,}44\lambda N_w\ \Rightarrow\ N_{w,\text{opt}} = \sqrt{\frac{m^2\delta}{2\cdot2{,}44\,\lambda}}.\]
<p>Jenseits davon macht weiteres Abblenden jeden Teil des Bildes weicher. Die Strichziele im Ausschnitt zeigen es direkt: Beim Abblenden verlieren die feinsten zuvor aufgelösten Gruppen erst an Kontrast und verschwinden dann, sobald ihre Frequenz die Beugungsgrenze \(1/(\lambda N_w)\) überschreitet.</p>
<h3>Focus-Stacking</h3>
<p>Beim Stacking nimmt man das Motiv bei mehreren Fokusdistanzen auf, mit der optimalen oder einer größeren Blendenöffnung, und behält für jedes Pixel das Bild, in dem es am schärfsten ist. Die nötige Zahl der Bilder ist die Motivtiefe geteilt durch die Schärfentiefe, bei etwa 20 % Überlappung. Die Darstellung hier macht dasselbe mit Bildern, die gleichmäßig über die sichtbare Tiefe des Lineals verteilt sind. Sie nimmt an, dass deren leicht verschiedene Abbildungsmaßstäbe perfekt angeglichen werden.</p>
<h3>Was die Darstellung berechnet</h3>
<p>Jedes Sensorpixel (mit 2 × 2 Teilpunkten) schickt seinen Hauptstrahl durch die Eintrittspupille zurück zum geneigten Lineal; die Perspektive im Nahbereich ist daher exakt. Aus der Entfernung des Punktes folgen sein eigener Abbildungsmaßstab und die exakte geometrische Unschärfe aus dem Kegel der Austrittspupille. Das Bild wird aus einem Stapel von Unschärfen mit gleichmäßig hellen Scheiben überblendet und dann mit einer Gauß-Funktion von der Breite des Airy-Kerns gefaltet (σ = 0,42 λN_w), monochromatisch bei 550 nm. Echte Makroobjektive arbeiten mit Floating Elements und Innenfokussierung, die \(f\) und \(m_p\) mit der Entfernung verändern. Diese Seite nimmt reinen Auszug an.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Grandissement et facteur de tirage</h3>
<p>Un objectif de focale \(f\) forme l’image d’un sujet au grandissement \(m\) lorsque le sujet est à \(u = f(1+1/m)\) en avant du plan principal objet et l’image à \(v = f(1+m)\) en arrière du plan principal image. La mise au point par tirage avance donc l’objectif de \(\Delta = fm\), soit une focale entière à 1 : 1.</p>
<p>Le nombre d’ouverture gravé sur l’objectif est défini pour un objet à l’infini. Ce qui compte pour l’exposition et la diffraction, c’est l’angle du cône de lumière à l’image, fixé par la pupille de sortie (de diamètre \(m_pf/N\)) et par sa distance à l’image, \(f(m+m_p)\) :</p>
\[N_w = N\left(1+\frac{m}{m_p}\right),\qquad \Delta EV = 2\log_2\!\left(1+\frac{m}{m_p}\right),\qquad m_p = \frac{D_{XP}}{D_{EP}}.\]
<p>Un objectif symétrique (\(m_p = 1\)) perd exactement deux crans à 1 : 1 : f/8 se comporte comme f/16. Un téléobjectif (\(m_p < 1\)) perd davantage, et un grand-angle rétrofocus (\(m_p > 1\)) perd moins. <em>Retourner</em> le rétrofocus inverse son grandissement pupillaire : la grande distance de travail de sa lentille arrière se paie donc d’une forte perte d’exposition. Le sujet se trouve à \(f(1/m + 1/m_p)\) en avant de la pupille d’entrée, véritable centre de perspective.</p>
<h3>La profondeur de champ diminue comme 1/m²</h3>
<p>Au voisinage du sujet, le grandissement longitudinal vaut \(m^2\). Une profondeur \(\delta\) dans le sujet devient donc \(m^2\delta\) au capteur et donne un flou de \(m^2\delta/N_w\). En égalant ce flou au cercle de confusion \(c\), on obtient la profondeur de champ totale</p>
\[t = \frac{2N_wc}{m^2} = \frac{2Nc\,(1+m/m_p)}{m^2},\]
<p>indépendante de la focale à grandissement donné. À 1 : 1 et f/8, avec \(c = 0{,}03\) mm, elle vaut 0,96 mm. C’est pourquoi les photographes d’insectes empilent des dizaines de vues.</p>
</div><div>
<h3>La diffraction fixe le plancher</h3>
<p>Le disque d’Airy sur le capteur a pour diamètre \(2{,}44\lambda N_w\) : 21 µm à f/16 effectif, soit déjà 3,6 pixels d’un capteur plein format de 24 MP. Fermer le diaphragme échange du flou géométrique (∝ 1/N_w) contre du flou de diffraction (∝ N_w). Leur somme quadratique est minimale lorsqu’ils sont égaux :</p>
\[\frac{m^2\delta}{2N_w} = 2{,}44\lambda N_w\ \Rightarrow\ N_{w,\text{opt}} = \sqrt{\frac{m^2\delta}{2\cdot2{,}44\,\lambda}}.\]
<p>Au-delà, fermer davantage ramollit toutes les parties de l’image. Les mires du recadrage le montrent directement : quand on ferme, les groupes les plus fins encore résolus perdent d’abord du contraste, puis disparaissent lorsque leur fréquence dépasse la coupure de diffraction \(1/(\lambda N_w)\).</p>
<h3>Empilement de mise au point</h3>
<p>L’empilement consiste à photographier le sujet à plusieurs distances de mise au point, à l’ouverture optimale ou plus grande, et à garder pour chaque pixel la vue où il est le plus net. Le nombre de vues nécessaire est la profondeur du sujet divisée par la profondeur de champ, avec un recouvrement d’environ 20 %. Le rendu fait de même, avec des vues régulièrement réparties sur la profondeur visible de la règle, et suppose un alignement parfait de leurs grandissements légèrement différents.</p>
<h3>Ce que calcule le rendu</h3>
<p>Chaque pixel du capteur (suréchantillonné 2 × 2) renvoie son rayon principal à travers la pupille d’entrée jusqu’à la règle inclinée ; la perspective à courte distance est donc exacte. La distance du point donne son propre grandissement et le flou géométrique exact, issu du cône de la pupille de sortie. L’image est composée à partir d’une pile de flous à disque uniforme, puis convoluée avec une gaussienne de la largeur du cœur d’Airy (σ = 0,42 λN_w), en lumière monochromatique à 550 nm. Les vrais objectifs macro utilisent des éléments flottants et une mise au point interne, qui font varier \(f\) et \(m_p\) avec la distance. Cette page suppose un tirage pur.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>El aumento y el factor de fuelle</h3>
<p>Un objetivo de distancia focal \(f\) forma la imagen de un sujeto con el aumento \(m\) cuando el sujeto está \(u = f(1+1/m)\) por delante del plano principal anterior y la imagen, \(v = f(1+m)\) por detrás del posterior. Enfocar por extensión adelanta por tanto el objetivo \(\Delta = fm\): una distancia focal entera a 1 : 1.</p>
<p>El número f grabado en el objetivo está definido para un objeto en el infinito. Lo que cuenta para la exposición y la difracción es el ángulo del cono de luz en la imagen, que fijan la pupila de salida (de diámetro \(m_pf/N\)) y su distancia a la imagen, \(f(m+m_p)\):</p>
\[N_w = N\left(1+\frac{m}{m_p}\right),\qquad \Delta EV = 2\log_2\!\left(1+\frac{m}{m_p}\right),\qquad m_p = \frac{D_{XP}}{D_{EP}}.\]
<p>Un objetivo simétrico (\(m_p = 1\)) pierde a 1 : 1 exactamente dos pasos: f/8 se comporta como f/16. Un diseño teleobjetivo (\(m_p < 1\)) pierde más, y un gran angular retrofoco (\(m_p > 1\)), menos. <em>Invertir</em> el retrofoco invierte su aumento pupilar, así que la gran distancia de trabajo de su lente trasera se paga con una fuerte pérdida de exposición. El sujeto está \(f(1/m + 1/m_p)\) por delante de la pupila de entrada, el verdadero centro de la perspectiva.</p>
<h3>La profundidad de campo disminuye como 1/m²</h3>
<p>Cerca del sujeto el aumento longitudinal es \(m^2\), de modo que una profundidad \(\delta\) en el sujeto se convierte en \(m^2\delta\) en el sensor y da un desenfoque de \(m^2\delta/N_w\). Si se iguala al círculo de confusión \(c\), se obtiene la profundidad de campo total</p>
\[t = \frac{2N_wc}{m^2} = \frac{2Nc\,(1+m/m_p)}{m^2},\]
<p>que, para un aumento dado, no depende de la distancia focal. A 1 : 1 y f/8, con \(c = 0{,}03\) mm, son 0,96 mm. Por eso quienes fotografían insectos apilan docenas de tomas.</p>
</div><div>
<h3>La difracción pone el mínimo</h3>
<p>El disco de Airy en el sensor tiene el diámetro \(2{,}44\lambda N_w\): 21 µm a f/16 efectivo, que ya son 3,6 píxeles de un sensor de formato completo de 24 MP. Cerrar el diafragma cambia desenfoque geométrico (∝ 1/N_w) por desenfoque de difracción (∝ N_w). Su suma cuadrática es mínima cuando ambos son iguales:</p>
\[\frac{m^2\delta}{2N_w} = 2{,}44\lambda N_w\ \Rightarrow\ N_{w,\text{opt}} = \sqrt{\frac{m^2\delta}{2\cdot2{,}44\,\lambda}}.\]
<p>A partir de ahí, cerrar más ablanda todas las partes de la imagen. Las dianas de barras del recorte lo muestran directamente: al cerrar, los grupos más finos que antes se resolvían pierden primero contraste y luego desaparecen, cuando su frecuencia supera el corte de difracción \(1/(\lambda N_w)\).</p>
<h3>Apilado de enfoque</h3>
<p>El apilado consiste en fotografiar el sujeto a varias distancias de enfoque, con la apertura óptima o una mayor, y conservar para cada píxel la toma en la que está más nítido. El número de tomas necesario es la profundidad del sujeto dividida por la profundidad de campo, con un solapamiento de alrededor del 20 %. El render hace lo mismo, con tomas repartidas de manera uniforme por la profundidad visible de la regla, y supone una alineación perfecta de sus aumentos, ligeramente distintos.</p>
<h3>Qué calcula el render</h3>
<p>Cada píxel del sensor (con sobremuestreo de 2 × 2) envía su rayo principal de vuelta a través de la pupila de entrada hasta la regla inclinada, así que la perspectiva a corta distancia es exacta. La distancia del punto da su propio aumento y el desenfoque geométrico exacto a partir del cono de la pupila de salida. La imagen se compone a partir de una pila de desenfoques de disco uniforme y después se convoluciona con una gaussiana de la anchura del núcleo de Airy (σ = 0,42 λN_w), en luz monocromática de 550 nm. Los objetivos macro reales usan elementos flotantes y enfoque interno, que cambian \(f\) y \(m_p\) con la distancia. Esta página supone extensión pura.</p>
</div></div>` },
];
