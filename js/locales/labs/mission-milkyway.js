// Photograph the Milky Way: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: '0fb2a198',
  de: r`<p>Die Milchstraße ist lichtschwach. Du willst also so viel Licht wie möglich sammeln: mit weit offener Blende und langer Belichtung. Aber die Erde dreht sich, und bei einer langen Belichtung verwischen die Sterne zu kurzen Strichen. Deshalb bleiben der Kamera auf dem Stativ nur ein paar Sekunden pro Aufnahme.</p>
<p>Der Ausweg: viele kurze Aufnahmen machen und sie mitteln. Dann sinkt das Rauschen, und die Sterne bleiben scharf. Diese Mission berechnet für deine Kamera und deinen Himmel, wie lang jede Aufnahme sein darf, welche ISO du nimmst und wie viele Aufnahmen du brauchst.</p>`,
  fr: r`<p>La Voie lactée est peu lumineuse : il faut donc recueillir le plus de lumière possible, avec une grande ouverture et une longue pose. Mais la Terre tourne, et dans une longue pose les étoiles s’étirent en petits traits. L’appareil sur trépied ne dispose donc que de quelques secondes par photo.</p>
<p>La solution est de prendre beaucoup de poses courtes et d’en faire la moyenne : le bruit diminue et les étoiles restent nettes. Cette mission calcule, pour votre appareil et votre ciel, la durée possible de chaque pose, la valeur ISO à utiliser et le nombre de photos à prendre.</p>`,
  es: r`<p>La Vía Láctea es tenue, así que quieres recoger toda la luz posible: una apertura grande y una exposición larga. Pero la Tierra gira, y en una exposición larga las estrellas se alargan en pequeños trazos. Por eso la cámara en un trípode solo dispone de unos segundos por toma.</p>
<p>La salida es hacer muchas tomas cortas y promediarlas: el ruido baja y las estrellas siguen nítidas. Esta misión calcula, para tu cámara y tu cielo, cuánto puede durar cada toma, qué ISO usar y cuántas tomas hacer.</p>` },
// try 1
{ of: '7a99fe89',
  de: r`Ändere die <strong>Brennweite</strong> von 14 auf 50 mm: Die sichere Belichtungszeit schrumpft, denn ein längeres Objektiv vergrößert die Wanderung der Sterne.`,
  fr: r`Changez la <strong>focale</strong> de 14 à 50 mm : la durée de pose sûre diminue, car un objectif plus long agrandit le déplacement des étoiles.`,
  es: r`Cambia la <strong>distancia focal</strong> de 14 a 50 mm: la exposición segura se acorta, porque un objetivo más largo amplía el movimiento de las estrellas.` },
// try 2
{ of: '2e1f9846',
  de: r`Stelle den <strong>Himmel</strong> von Bortle 2 auf Bortle 7: Die Sterne bleiben gleich, aber du brauchst ein Mehrfaches an Bildern.`,
  fr: r`Faites passer le <strong>ciel</strong> de Bortle 2 à Bortle 7 : les étoiles ne changent pas, mais il vous faut plusieurs fois plus d’images.`,
  es: r`Lleva el <strong>cielo</strong> de Bortle 2 a Bortle 7: las estrellas no cambian, pero necesitas varias veces más fotogramas.` },
// try 3
{ of: 'd3c5d965',
  de: r`Vergleiche in der Pixelansicht den Stern bei <strong>deiner Belichtung</strong> mit dem Stern nach der <strong>500er-Regel</strong>: Die beliebte Regel ergibt auf modernen Sensoren sichtbare Striche.`,
  fr: r`Comparez, dans la vue des pixels, l’étoile avec <strong>votre pose</strong> et l’étoile avec la <strong>règle des 500</strong> : cette règle populaire laisse une traînée visible sur les capteurs modernes.`,
  es: r`Compara, en la vista de píxeles, la estrella con <strong>tu exposición</strong> y la estrella con la <strong>regla del 500</strong>: la popular regla deja un trazo visible en los sensores modernos.` },
// text
{ of: '1146bc35',
  de: 'Belichtung pro Aufnahme',
  fr: 'Pose par image',
  es: 'Exposición por toma' },
// text
{ of: '27774e69',
  de: 'Blende',
  fr: 'Ouverture',
  es: 'Apertura' },
// text
{ of: 'dfe3f42e',
  de: 'ISO',
  fr: 'ISO',
  es: 'ISO' },
// text
{ of: '510c036c',
  de: 'Zahl der Bilder im Stapel',
  fr: 'Images à empiler',
  es: 'Fotogramas para apilar' },
// text
{ of: '91911e8c',
  de: r`{t} <small>(Grenze {limit} s)</small>`,
  fr: r`{t} <small>(limite {limit} s)</small>`,
  es: r`{t} <small>(límite {limit} s)</small>` },
// text
{ of: 'a7ed0e0d',
  de: 'In {limit} s wandert ein Stern um den größeren der beiden Werte: zwei Pixel oder seine eigene Unschärfe. Die 500er-Regel würde {t500} s erlauben ({ratio}× zu lang für Pixel von {pitch} µm), die NPF-Regel {npf} s.',
  fr: 'En {limit} s, une étoile se déplace de la plus grande de ces deux valeurs : deux pixels ou son propre flou. La règle des 500 autoriserait {t500} s ({ratio}× trop long pour des pixels de {pitch} µm) ; la règle NPF, {npf} s.',
  es: 'En {limit} s una estrella se desplaza el mayor de estos dos valores: dos píxeles o su propio desenfoque. La regla de los 500 permitiría {t500} s ({ratio}× demasiado para píxeles de {pitch} µm); la regla NPF, {npf} s.' },
// text
{ of: '99def6fe',
  de: r`f/{N} <small>({ratio}× das Licht von f/4)</small>`,
  fr: r`f/{N} <small>({ratio}× la lumière de f/4)</small>`,
  es: r`f/{N} <small>({ratio}× la luz de f/4)</small>` },
// text
{ of: '327affe6',
  de: 'Das Licht pro Aufnahme wächst mit dem Quadrat der Öffnung, also nimm die größte. Wenn Sterne in den Ecken wie Möwen aussehen (Koma) oder die Ecken dunkel sind, blende um eine drittel bis zwei drittel Blendenstufe ab.',
  fr: 'La lumière par image croît avec le carré de l’ouverture : prenez donc la plus grande. Si les étoiles des coins ressemblent à des mouettes (coma) ou si les coins sont sombres, fermez d’un tiers à deux tiers de cran.',
  es: 'La luz por toma crece con el cuadrado de la apertura, así que usa la mayor. Si las estrellas de las esquinas parecen gaviotas (coma) o las esquinas salen oscuras, cierra entre un tercio y dos tercios de paso.' },
// text
{ of: '61a80add',
  de: 'Oberhalb von etwa ISO {iso} sinkt das Ausleserauschen der Kamera nicht weiter (hier {sigma} e⁻); ein höherer ISO-Wert lässt nur helle Sterne früher ausbrennen.',
  fr: 'Au-dessus d’environ {iso} ISO, le bruit de lecture de l’appareil ne baisse plus ({sigma} e⁻ ici) : une sensibilité plus élevée ne fait que saturer plus tôt les étoiles brillantes.',
  es: 'Por encima de ISO {iso}, más o menos, el ruido de lectura de la cámara deja de bajar ({sigma} e⁻ aquí), así que un ISO más alto solo satura antes las estrellas brillantes.' },
// text
{ of: 'a72f4f24',
  de: 'Jede Aufnahme sammelt {sky} Himmelselektronen pro Pixel; das Ausleserauschen macht {share} % des Rauschens aus, ein Zeichen dafür, dass kurze Aufnahmen dich etwas Signal kosten.',
  fr: 'Chaque image recueille {sky} électrons du ciel par pixel ; le bruit de lecture représente {share} % du bruit, signe que les poses courtes vous coûtent un peu de signal.',
  es: 'Cada toma recoge {sky} electrones del cielo por píxel; el ruido de lectura es el {share} % del ruido, señal de que las tomas cortas te cuestan algo de señal.' },
// text
{ of: 'ec9beb0c',
  de: 'Jede Aufnahme sammelt {sky} Himmelselektronen pro Pixel; das Ausleserauschen macht {share} % des Rauschens aus.',
  fr: 'Chaque image recueille {sky} électrons du ciel par pixel ; le bruit de lecture représente {share} % du bruit.',
  es: 'Cada toma recoge {sky} electrones del cielo por píxel; el ruido de lectura es el {share} % del ruido.' },
// text
{ of: '38ef1310',
  de: r`{n} Bilder <small>(insgesamt {t})</small>`,
  fr: r`{n} images <small>({t} au total)</small>`,
  es: r`{n} fotogramas <small>({t} en total)</small>` },
// text
{ of: '3280ee84',
  de: 'Details mit {mu} mag/″² erreichen nach {n} Aufnahmen zu je {t} ein Signal-Rausch-Verhältnis von 5, genug, um sichtbar zu sein. Unter einem makellosen Bortle-1-Himmel würden {n1} genügen.',
  fr: 'Un détail à {mu} mag/″² atteint un rapport signal sur bruit de 5, assez pour se voir, après {n} poses de {t}. Sous un ciel parfait de Bortle 1, {n1} suffiraient.',
  es: 'Un detalle de {mu} mag/″² alcanza una relación señal-ruido de 5, suficiente para verse, tras {n} tomas de {t}. Bajo un cielo impecable de Bortle 1 bastarían {n1}.' },
// text
{ of: '168798ce',
  de: 'So viele Bilder sprechen für eine Nachführung, die Minuten pro Aufnahme erlaubt.',
  fr: 'Autant d’images plaident pour une monture de suivi, qui permet des poses de plusieurs minutes.',
  es: 'Tantos fotogramas aconsejan una montura de seguimiento, que permite minutos por toma.' },
// rule
{ of: 'eba36488',
  de: r`\[t_\text{max} = \frac{b}{f\,\omega\cos\delta}\]
<p>Der Himmel dreht sich mit \(\omega = 7{,}29 \times 10^{-5}\) Radiant pro Sekunde; ein Stern der Deklination \(\delta\) wandert also mit \(f\omega\cos\delta\) über den Sensor. Bei 4,4-µm-Pixeln und einer erlaubten Strichlänge \(b\) von zwei Pixeln (8,8 µm) hat ein 20-mm-Objektiv, das auf das Zentrum der Milchstraße zielt (\(\delta = -29^\circ\)), \(0{,}0088/(20 \times 7{,}29 \times 10^{-5} \times 0{,}87) \approx 7\) s Zeit. Die beliebte 500er-Regel (\(500/f\) = 25 s) stammt aus der Filmzeit und ergibt auf einem solchen Sensor Striche von etwa sieben Pixeln.</p>`,
  fr: r`\[t_\text{max} = \frac{b}{f\,\omega\cos\delta}\]
<p>Le ciel tourne à \(\omega = 7{,}29 \times 10^{-5}\) radian par seconde ; une étoile de déclinaison \(\delta\) se déplace donc sur le capteur à \(f\omega\cos\delta\). Avec des pixels de 4,4 µm et une traînée admise \(b\) de deux pixels (8,8 µm), un objectif de 20 mm pointé sur le centre de la Voie lactée (\(\delta = -29^\circ\)) dispose de \(0{,}0088/(20 \times 7{,}29 \times 10^{-5} \times 0{,}87) \approx 7\) s. La populaire règle des 500 (\(500/f\) = 25 s) date de la pellicule et donne une traînée d’environ sept pixels sur un tel capteur.</p>`,
  es: r`\[t_\text{max} = \frac{b}{f\,\omega\cos\delta}\]
<p>El cielo gira a \(\omega = 7{,}29 \times 10^{-5}\) radianes por segundo, así que una estrella de declinación \(\delta\) se desplaza por el sensor a \(f\omega\cos\delta\). Con píxeles de 4,4 µm y un trazo admisible \(b\) de dos píxeles (8,8 µm), un objetivo de 20 mm apuntado al centro de la Vía Láctea (\(\delta = -29^\circ\)) dispone de \(0{,}0088/(20 \times 7{,}29 \times 10^{-5} \times 0{,}87) \approx 7\) s. La popular regla del 500 (\(500/f\) = 25 s) viene de la época de la película y deja un trazo de unos siete píxeles en un sensor así.</p>` },
// rule, limits
{ of: '4af08f16',
  de: 'Sie setzt ein festes Stativ und ein Ziel nahe der Bildmitte voraus; abseits der Mitte eines Weitwinkels wandern die Sterne etwas anders schnell. Koma und Astigmatismus lichtstarker Weitwinkelobjektive verschmieren die Sterne in den Ecken stärker als die Wanderung. Eine Nachführung gleicht die Drehung aus und erlaubt Minuten pro Aufnahme.',
  fr: 'Elle suppose un trépied fixe et une cible proche du centre de l’image ; loin du centre d’un grand-angle, les étoiles se déplacent à des vitesses légèrement différentes. La coma et l’astigmatisme des grands-angles lumineux étalent les étoiles des coins plus que ne le fait la traînée. Une monture de suivi annule ce déplacement et permet des poses de plusieurs minutes.',
  es: 'Supone un trípode fijo y un objeto celeste cerca del centro de la imagen; lejos del centro de un gran angular, las estrellas se mueven a velocidades algo distintas. El coma y el astigmatismo de los grandes angulares luminosos emborronan las estrellas de las esquinas más que el propio trazo. Una montura de seguimiento anula el movimiento y permite minutos por toma.' },
// theory, title
{ of: '332eb806',
  de: 'Wie der Plan berechnet wird',
  fr: 'Comment le plan est calculé',
  es: 'Cómo se calcula el plan' },
// theory
{ of: '3166d312',
  de: r`<div class="theory-cols"><div>
<h3>Strichspuren</h3>
<p>Ein Stern der Deklination \(\delta\) bewegt sich auf seinem täglichen Kreis mit der Winkelgeschwindigkeit \(\omega\cos\delta\), wobei \(\omega = 2\pi/86\,164\ \text{s}\) ist (der Sterntag). Sein Bild auf dem Sensor bewegt sich mit \(f\omega\cos\delta\). Die Spur bleibt unsichtbar, solange sie kleiner ist als die ohnehin vorhandene Unschärfe: zwei Pixel (die Abtastgrenze mit einem Bayer-Mosaik) oder der Airy-Durchmesser \(2{,}44\lambda N\), je nachdem, was größer ist. Gewählt wird die längste übliche Verschlusszeit unterhalb der Grenze. Die Seite zeigt auch die 500er-Regel, \(t = 500/(f k)\) mit dem Cropfaktor \(k\), und die vereinfachte NPF-Regel von F. Michaud, \(t = (35N + 30p)/f\) mit \(p\) in µm, beide für den Himmelsäquator.</p>
<h3>ISO</h3>
<p>Das Ausleserauschen wird wie im Rausch-Labor modelliert: ein Term vor dem Verstärker (1,6 e⁻) und ein ADC-Term (12 e⁻ bei ISO 100), geteilt durch die analoge Verstärkung \(g = \text{ISO}/100\). Der Punkt der ISO-Invarianz liegt dort, wo die Summe höchstens 10 % über dem Sockel vor dem Verstärker liegt. Darüber senkt eine höhere ISO das Rauschen nicht mehr und verringert nur die Reserve für helle Sterne.</p>
</div><div>
<h3>Himmel, Signal und Stacking</h3>
<p>Himmel und Detail sind Flächenhelligkeiten \(\mu\) in Größenklassen (V-Band) pro Quadratbogensekunde. Sie werden in Elektronen pro Sekunde und Pixel umgerechnet, mit dem Photonen-Nullpunkt des Stacking-Labors (\(10^6\) Photonen s⁻¹ cm⁻² für V = 0 in einem 100-nm-Band), der Fläche der Eintrittspupille \(\pi(f/2N)^2\), dem Raumwinkel des Pixels und einem Produkt aus Systemtransmission und Quanteneffizienz von 0,3 für ein Kameraobjektiv und ein Bayer-Pixel. Den Bortle-Klassen entsprechen Himmelshelligkeiten im Zenit von 22,0 (Klasse 1) bis 18,0 mag/″² (Klasse 9). Ein Einzelbild ergibt
\[\mathrm{SNR}_1 = \frac{F_d t}{\sqrt{(F_d + F_s)\,t + \sigma_r^2}},\]
und das Mittel aus \(N\) ausgerichteten Bildern das \(\sqrt N\)-Fache davon. Der Plan verlangt ein SNR von 5 für das gewählte Detail.</p>
<div class="callout">Nicht enthalten: Dunkelstrom und Sensorerwärmung in warmen Nächten, der Mond, die Extinktion und der hellere Himmel nahe dem Horizont, Transmissionsverluste und Vignettierung des Objektivs in den Ecken sowie die Ausrichtungsfehler der Stacking-Software. Jedes davon verlängert den wirklichen Bedarf etwas.</div>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Traînée des étoiles</h3>
<p>Une étoile de déclinaison \(\delta\) parcourt son cercle diurne à la vitesse angulaire \(\omega\cos\delta\), avec \(\omega = 2\pi/86\,164\ \text{s}\) (le jour sidéral). Son image sur le capteur se déplace à \(f\omega\cos\delta\). La traînée est invisible tant qu’elle reste inférieure au flou présent de toute façon : deux pixels (la limite d’échantillonnage avec une mosaïque de Bayer) ou le diamètre d’Airy \(2{,}44\lambda N\), selon le plus grand des deux. La pose retenue est la plus longue vitesse d’obturation normalisée sous cette limite. La page montre aussi la règle des 500, \(t = 500/(f k)\) avec le facteur de recadrage \(k\), et la règle NPF simplifiée de F. Michaud, \(t = (35N + 30p)/f\) avec \(p\) en µm, toutes deux pour l’équateur céleste.</p>
<h3>ISO</h3>
<p>Le bruit de lecture est modélisé comme dans le laboratoire du bruit : un terme avant l’amplificateur (1,6 e⁻) et un terme de convertisseur analogique-numérique (12 e⁻ à ISO 100) divisé par le gain analogique \(g = \text{ISO}/100\). Le point d’invariance ISO est celui où le total est à moins de 10 % du plancher fixé avant l’amplificateur ; au-delà, augmenter les ISO ne réduit plus le bruit et ne fait que diminuer la réserve pour les étoiles brillantes.</p>
</div><div>
<h3>Ciel, signal et empilement</h3>
<p>Le ciel et le détail sont des brillances de surface \(\mu\) en magnitudes V par seconde d’arc carrée. Elles sont converties en électrons par seconde et par pixel à l’aide du point zéro photonique du laboratoire d’empilement (\(10^6\) photons s⁻¹ cm⁻² pour V = 0 dans une bande de 100 nm), de l’aire de la pupille d’entrée \(\pi(f/2N)^2\), de l’angle solide du pixel et d’un produit transmission du système × efficacité quantique de 0,3 pour un objectif photo et un pixel de Bayer. Les classes de Bortle correspondent à une brillance du ciel au zénith allant de 22,0 (classe 1) à 18,0 mag/″² (classe 9). Une image donne
\[\mathrm{SNR}_1 = \frac{F_d t}{\sqrt{(F_d + F_s)\,t + \sigma_r^2}},\]
et la moyenne de \(N\) images alignées, \(\sqrt N\) fois plus. Le plan exige un RSB de 5 sur le détail choisi.</p>
<div class="callout">Non pris en compte : le courant d’obscurité et l’échauffement du capteur par nuit chaude, la Lune, l’extinction et le ciel plus clair près de l’horizon, les pertes de transmission de l’objectif et le vignettage dans les coins, ainsi que les erreurs d’alignement des logiciels d’empilement. Chacun allonge un peu le temps réellement nécessaire.</div>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Trazos de las estrellas</h3>
<p>Una estrella de declinación \(\delta\) recorre su círculo diurno con velocidad angular \(\omega\cos\delta\), con \(\omega = 2\pi/86\,164\ \text{s}\) (el día sidéreo). Su imagen en el sensor se mueve a \(f\omega\cos\delta\). El trazo no se ve mientras sea menor que el desenfoque que ya existe de todos modos: dos píxeles (el límite de muestreo con un mosaico de Bayer) o el diámetro de Airy \(2{,}44\lambda N\), el mayor de los dos. La exposición elegida es el tiempo de obturación normalizado más largo por debajo del límite. La página muestra también la regla del 500, \(t = 500/(f k)\) con el factor de recorte \(k\), y la regla NPF simplificada de F. Michaud, \(t = (35N + 30p)/f\) con \(p\) en µm, ambas para el ecuador celeste.</p>
<h3>ISO</h3>
<p>El ruido de lectura se modela como en el laboratorio del ruido: un término anterior al amplificador (1,6 e⁻) y un término del convertidor analógico-digital (12 e⁻ a ISO 100) dividido por la ganancia analógica \(g = \text{ISO}/100\). El punto de invarianza ISO es aquel en que el total queda a menos de un 10 % del suelo anterior al amplificador; por encima, subir la ISO ya no reduce el ruido y solo recorta el margen para las estrellas brillantes.</p>
</div><div>
<h3>Cielo, señal y apilado</h3>
<p>El cielo y el detalle son brillos superficiales \(\mu\) en magnitudes V por segundo de arco cuadrado. Se convierten en electrones por segundo y por píxel con el punto cero fotónico del laboratorio de apilado (\(10^6\) fotones s⁻¹ cm⁻² para V = 0 en una banda de 100 nm), el área de la pupila de entrada \(\pi(f/2N)^2\), el ángulo sólido del píxel y un producto de transmisión del sistema × eficiencia cuántica de 0,3 para un objetivo fotográfico y un píxel de Bayer. A las clases de Bortle les corresponde un brillo del cielo en el cenit de 22,0 (clase 1) a 18,0 mag/″² (clase 9). Un fotograma da
\[\mathrm{SNR}_1 = \frac{F_d t}{\sqrt{(F_d + F_s)\,t + \sigma_r^2}},\]
y el promedio de \(N\) fotogramas alineados, \(\sqrt N\) veces más. El plan pide una SNR de 5 en el detalle elegido.</p>
<div class="callout">No se incluyen: la corriente oscura y el calentamiento del sensor en noches cálidas, la Luna, la extinción y el cielo más brillante cerca del horizonte, las pérdidas de transmisión del objetivo y el viñeteo en las esquinas, ni los errores de alineación del programa de apilado. Cada uno alarga un poco lo que se necesita en realidad.</div>
</div></div>` },
];
