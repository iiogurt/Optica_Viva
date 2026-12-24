// Film under LED light: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: 'c1b53dc7',
  de: r`<p>Viele Leuchten flimmern viel zu schnell für das Auge: Lampen am Stromnetz pulsieren 100- oder 120-mal pro Sekunde, und LED-Panels schalten sich Tausende Male pro Sekunde ein und aus, um ihre Helligkeit einzustellen. Eine Videokamera liest ihr Bild Zeile für Zeile aus. Verschiedene Zeilen erwischen daher verschiedene Momente dieses Flimmerns, und dunkle Streifen laufen durchs Bild.</p>
<p>Abhilfe schafft eine Belichtung, die ganze Flimmerperioden umfasst; eingestellt wird sie über den Hellsektor. Vor einer LED-Wand kommt ein zweites Problem hinzu: Ihr Raster aus winzigen Lichtern kann sich mit dem Pixelraster der Kamera überlagern und welliges Moiré erzeugen, es sei denn, die Wand ist weit genug entfernt und leicht unscharf.</p>`,
  fr: r`<p>Beaucoup d’éclairages scintillent bien trop vite pour l’œil : les lampes sur secteur pulsent 100 ou 120 fois par seconde, et les panneaux LED s’allument et s’éteignent des milliers de fois par seconde pour régler leur luminosité. Une caméra vidéo, qui lit son image ligne par ligne, saisit des instants différents de ce scintillement sur des lignes différentes et enregistre des bandes sombres qui défilent dans l’image.</p>
<p>Le remède est une pose qui couvre des cycles entiers de scintillement, choisie par l’angle d’obturation. Devant un mur LED, un second problème apparaît : sa grille de minuscules lumières peut interférer avec la grille de pixels de la caméra et créer un moiré ondulé, sauf si le mur est assez loin et légèrement flou.</p>`,
  es: r`<p>Muchas luces parpadean demasiado deprisa para el ojo: las lámparas conectadas a la red pulsan 100 o 120 veces por segundo, y los paneles LED se encienden y apagan miles de veces por segundo para ajustar su brillo. Una cámara de vídeo, que lee su imagen línea a línea, capta momentos distintos de ese parpadeo en líneas distintas y registra bandas oscuras que recorren el encuadre.</p>
<p>El remedio es una exposición que abarque ciclos completos de parpadeo, elegida con el ángulo de obturación. Delante de una pared LED aparece un segundo problema: su rejilla de luces diminutas puede chocar con la rejilla de píxeles de la cámara y crear un muaré ondulado, salvo que la pared esté lo bastante lejos y ligeramente desenfocada.</p>` },
// try 1
{ of: 'f15de84c',
  de: r`Ändere bei 24 fps und 50-Hz-Netz den <strong>Hellsektor</strong> von 180° auf 172,8°: Die Streifen vom Stromnetz verschwinden.`,
  fr: r`À 24 i/s avec un secteur à 50 Hz, faites passer l’<strong>angle d’obturation</strong> de 180° à 172,8° : les bandes dues au secteur disparaissent.`,
  es: r`A 24 fps con red de 50 Hz, cambia el <strong>ángulo de obturación</strong> de 180° a 172,8°: las bandas de la red desaparecen.` },
// try 2
{ of: '33a8fe5e',
  de: r`Senke die <strong>PWM-Frequenz der LED-Leuchte</strong> auf 300 Hz: Ihre Streifen werden kräftig und zahlreich.`,
  fr: r`Baissez la <strong>fréquence PWM du projecteur LED</strong> à 300 Hz : ses bandes deviennent marquées et nombreuses.`,
  es: r`Baja la <strong>frecuencia PWM del foco LED</strong> a 300 Hz: sus bandas se vuelven intensas y numerosas.` },
// try 3
{ of: 'e40c7d18',
  de: r`Rücke die <strong>Wand</strong> näher heran und fokussiere auf sie: Der Moiré-Kontrast schnellt nach oben.`,
  fr: r`Rapprochez le <strong>mur</strong> et faites la mise au point dessus : le contraste du moiré bondit.`,
  es: r`Acerca la <strong>pared</strong> y enfócala: el contraste del muaré se dispara.` },
// text
{ of: '06b80348',
  de: 'Hellsektor für Netzlicht',
  fr: 'Angle d’obturation pour l’éclairage secteur',
  es: 'Ángulo de obturación para la luz de red' },
// text
{ of: '74c825e0',
  de: 'LED-Leuchten',
  fr: 'Projecteurs LED',
  es: 'Focos LED' },
// text
{ of: '842501d1',
  de: 'Abstand der LED-Wand',
  fr: 'Distance du mur LED',
  es: 'Distancia de la pared LED' },
// text
{ of: '298e292f',
  de: r`{a}° <small>(flimmerfrei)</small>`,
  fr: r`{a}° <small>(sans scintillement)</small>`,
  es: r`{a}° <small>(sin parpadeo)</small>` },
// text
{ of: '9a03cd38',
  de: r`{a}° <small>(jetzt {p} Streifen)</small>`,
  fr: r`{a}° <small>(bandes actuelles : {p})</small>`,
  es: r`{a}° <small>(ahora, bandas del {p})</small>` },
// text
{ of: 'df2b1246',
  de: 'Netzlicht flimmert mit {fl} Hz. Bei {fps} fps beträgt die Belichtung {ms} ms; ganze Flimmerperioden umfasst sie bei {angles}.',
  fr: 'Les éclairages secteur scintillent à {fl} Hz. À {fps} i/s, la pose est de {ms} ms ; elle couvre des cycles entiers de scintillement à {angles}.',
  es: 'Las luces de red parpadean a {fl} Hz. A {fps} fps la exposición es de {ms} ms; abarca ciclos enteros de parpadeo a {angles}.' },
// text
{ of: '38a2e803',
  de: 'Dieser Winkel ist einer davon.',
  fr: 'Cet angle est l’un d’eux.',
  es: 'Este ángulo es uno de ellos.' },
// text
{ of: '99a80c29',
  de: 'Etwa {n} dunkle Streifen würden durch das Bild laufen.',
  fr: 'Environ {n} bandes sombres défileraient dans l’image.',
  es: 'Unas {n} bandas oscuras recorrerían la imagen.' },
// text
{ of: 'f4c8c3c9',
  de: r`In Ordnung <small>({p})</small>`,
  fr: r`C’est bon <small>({p})</small>`,
  es: r`Bien <small>({p})</small>` },
// text
{ of: 'df9900a8',
  de: r`{p} <small>Streifen</small>`,
  fr: r`{p} <small>de bandes</small>`,
  es: r`{p} <small>de bandas</small>` },
// text
{ of: '828e8883',
  de: 'Eine mit {f} Hz PWM auf {duty} % gedimmte Leuchte flimmert {n}-mal pro Belichtung, genug, um sich herauszumitteln.',
  fr: 'Un projecteur réduit à {duty} % par une PWM de {f} Hz scintille {n} fois par pose, assez pour que l’effet se moyenne.',
  es: 'Un foco atenuado al {duty} % con PWM de {f} Hz parpadea {n} veces por exposición, suficiente para que se promedie.' },
// text
{ of: '6ee3d4ed',
  de: 'Eine mit {f} Hz PWM auf {duty} % gedimmte Leuchte flimmert {n}-mal pro Belichtung und hinterlässt {k} dünne Streifen; nimm Leuchten mit höherer PWM-Frequenz, betreibe sie nahe voller Leistung oder wähle einen Hellsektor, der ganze PWM-Perioden umfasst.',
  fr: 'Un projecteur réduit à {duty} % par une PWM de {f} Hz scintille {n} fois par pose et laisse {k} fines bandes ; prenez des projecteurs à fréquence PWM plus élevée, faites-les fonctionner près de la pleine puissance, ou choisissez un angle d’obturation qui couvre des cycles PWM entiers.',
  es: 'Un foco atenuado al {duty} % con PWM de {f} Hz parpadea {n} veces por exposición y deja {k} bandas finas; usa focos con una frecuencia PWM más alta, ponlos casi a plena potencia o elige un ángulo de obturación que abarque ciclos PWM enteros.' },
// text
{ of: '9b0f2925',
  de: 'Kein Moiré',
  fr: 'Pas de moiré',
  es: 'Sin moiré' },
// text
{ of: '883df3d9',
  de: 'Zu nah',
  fr: 'Trop près',
  es: 'Demasiado cerca' },
// text
{ of: '5294ee64',
  de: 'Das Raster der Wand trifft mit {nu} Linienpaaren/mm auf den Sensor, die Pixelgrenze liegt bei {ny}; durch Aliasing entsteht Moiré mit {p} Kontrast.',
  fr: 'La grille du mur arrive sur le capteur à {nu} cycles/mm, pour une limite des pixels de {ny} ; son repliement produit un moiré de contraste {p}.',
  es: 'La rejilla de la pared llega al sensor a {nu} ciclos/mm, con un límite de los píxeles de {ny}; se pliega en un moiré con un contraste del {p}.' },
// text
{ of: 'b7a0ff40',
  de: 'Das Raster der Wand trifft mit {nu} Linienpaaren/mm auf den Sensor, die Pixelgrenze liegt bei {ny}; es wird als Raster mit {p} Kontrast aufgelöst.',
  fr: 'La grille du mur arrive sur le capteur à {nu} cycles/mm, pour une limite des pixels de {ny} ; elle est résolue comme une grille, avec un contraste de {p}.',
  es: 'La rejilla de la pared llega al sensor a {nu} ciclos/mm, con un límite de los píxeles de {ny}; se resuelve como rejilla con un contraste del {p}.' },
// text
{ of: '271872d9',
  de: 'Das liegt unter dem 1 %, ab dem es sichtbar wird.',
  fr: 'C’est sous le seuil de 1 % à partir duquel il se voit.',
  es: 'Eso queda por debajo del 1 % a partir del cual se nota.' },
// text
{ of: '6eebeebb',
  de: 'Halte die Wand mindestens {d} m entfernt, mit dem Fokus auf der Person, oder öffne die Blende.',
  fr: 'Gardez le mur à au moins {d} m, la mise au point sur l’acteur, ou ouvrez le diaphragme.',
  es: 'Mantén la pared a {d} m como mínimo, con el enfoque en el actor, o abre el diafragma.' },
// text
{ of: 'cde1326e',
  de: 'Vergrößere den Abstand oder stelle die Wand unscharf.',
  fr: 'Augmentez la distance ou défocalisez le mur.',
  es: 'Aumenta la distancia o desenfoca la pared.' },
// rule
{ of: 'f0d63678',
  de: r`\[\theta = 360^\circ \cdot \frac{k\,f_\text{fps}}{f_\text{flicker}}\]
<p>Eine Belichtung, die eine ganze Zahl von Flimmerperioden dauert, mittelt das Flimmern heraus. Netzbetriebene Leuchten flimmern mit der doppelten Netzfrequenz: 100 Hz in 50-Hz-Ländern. Bei 25 fps umfasst ein Hellsektor von 180° (1/50 s) genau zwei Perioden. Bei 24 fps tut er das nicht; flimmerfrei ist dort 172,8° (1/50 s, zwei Flimmerperioden). An 60-Hz-Netzen (120 Hz Flimmern) sind 24 fps mit 144° oder 30 fps mit 180° sicher.</p>`,
  fr: r`\[\theta = 360^\circ \cdot \frac{k\,f_\text{fps}}{f_\text{flicker}}\]
<p>Une pose qui dure un nombre entier de périodes de scintillement fait la moyenne du scintillement et l’efface. Les éclairages sur secteur scintillent au double de la fréquence du réseau : 100 Hz dans les pays à 50 Hz. À 25 i/s, un angle de 180° (1/50 s) couvre exactement deux cycles ; à 24 i/s, non, et c’est 172,8° (1/50 s, deux périodes de scintillement) qui supprime les bandes. Avec un secteur à 60 Hz (scintillement à 120 Hz), 24 i/s à 144° ou 30 i/s à 180° sont sûrs.</p>`,
  es: r`\[\theta = 360^\circ \cdot \frac{k\,f_\text{fps}}{f_\text{flicker}}\]
<p>Una exposición que dura un número entero de períodos de parpadeo lo promedia y lo elimina. Las luces de red parpadean al doble de la frecuencia de la red: 100 Hz en los países de 50 Hz. A 25 fps, un obturador de 180° (1/50 s) abarca exactamente dos ciclos; a 24 fps no, y la opción sin parpadeo es 172,8° (1/50 s, dos períodos). Con red de 60 Hz (parpadeo de 120 Hz), son seguros 24 fps a 144° o 30 fps a 180°.</p>` },
// rule, limits
{ of: '897e71ae',
  de: 'Sie setzt eine konstante Flimmerfrequenz voraus. Die Netzfrequenz schwankt leicht; daher können Streifen selbst beim richtigen Hellsektor langsam wandern. Leuchten mit niederfrequenter PWM oder billigem Vorschaltgerät können mit Frequenzen flimmern, die nichts mit dem Netz zu tun haben. Bei einer LED-Wand beseitigt ein Genlock, das die Bildwiederholung der Wand mit der Kamera synchronisiert, die Streifen vollständig.',
  fr: 'Elle suppose une fréquence de scintillement stable. La fréquence du secteur dérive un peu, si bien que des bandes peuvent ramper lentement même au bon angle, et les projecteurs à PWM basse fréquence ou à alimentation bon marché peuvent scintiller à des fréquences sans rapport avec le secteur. Pour un mur LED, synchroniser par genlock le rafraîchissement du mur sur la caméra supprime entièrement les bandes.',
  es: 'Supone una frecuencia de parpadeo estable. La frecuencia de la red varía ligeramente, así que las bandas pueden desplazarse despacio incluso con el ángulo correcto, y los focos con PWM de baja frecuencia o una fuente de alimentación barata pueden parpadear a frecuencias ajenas a la red. En una pared LED, sincronizar por genlock el refresco de la pared con la cámara elimina las bandas por completo.' },
// theory, title
{ of: '332eb806',
  de: 'Wie der Plan berechnet wird',
  fr: 'Comment le plan est calculé',
  es: 'Cómo se calcula el plan' },
// theory
{ of: 'd4d42eaf',
  de: r`<div class="theory-cols"><div>
<h3>Flimmern und Rolling Shutter</h3>
<p>Ein Licht, das wie \(1 + m\cos(2\pi f t)\) moduliert ist und über eine Belichtungszeit \(t_e\) integriert wird, die in jeder Zeile zu einem anderen Zeitpunkt beginnt (das Auslesen dauert \(T_r\)), ergibt Zeilen der Helligkeit \(1 + m\,\mathrm{sinc}(ft_e)\cos\phi_\text{row}\): Streifen mit dem Spitze-Spitze-Kontrast \(2m|\mathrm{sinc}(ft_e)|\), der null ist, wenn \(ft_e\) ganzzahlig ist. Etwa \(T_r f\) Streifen füllen das Bild. LED-Leuchten, die durch Pulsweitenmodulation gedimmt werden, gelten als Rechteckschwingungen der Frequenz \(f_p\) mit dem Tastgrad \(d\), mit der exakten Streifenamplitude aus dem Labor zur virtuellen Produktion.</p>
</div><div>
<h3>Moiré der LED-Wand</h3>
<p>Das Pixelraster der Wand mit dem Abstand \(p\) wird mit dem Abbildungsmaßstab \(m\) abgebildet und landet auf dem Sensor bei \(\nu_w = 1/(mp)\). Sein Kontrast ist die Eigenmodulation des Rasters mal den MTFs von Defokus, Objektiv und Photodiode bei \(\nu_w\), wie im Labor zur virtuellen Produktion (6-µm-Photodioden, 30 % Füllgrad der Emitter). Oberhalb der Nyquist-Frequenz des Sensors entsteht daraus durch Aliasing Moiré; darunter ist das Raster selbst zu sehen. Der Plan sucht den kürzesten Wandabstand, ab dem der Kontrast unter 1 % bleibt.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Scintillement et obturateur roulant</h3>
<p>Une lumière modulée en \(1 + m\cos(2\pi f t)\), intégrée sur une pose \(t_e\) qui commence à un instant différent pour chaque ligne (la lecture dure \(T_r\)), donne des lignes de luminosité \(1 + m\,\mathrm{sinc}(ft_e)\cos\phi_\text{row}\) : des bandes de contraste crête à crête \(2m|\mathrm{sinc}(ft_e)|\), nul quand \(ft_e\) est un nombre entier. Environ \(T_r f\) bandes remplissent l’image. Les projecteurs LED gradués par modulation de largeur d’impulsion sont traités comme des signaux carrés de fréquence \(f_p\) et de rapport cyclique \(d\), avec l’amplitude de bande exacte du laboratoire de production virtuelle.</p>
</div><div>
<h3>Moiré du mur LED</h3>
<p>La grille de pixels du mur, de pas \(p\), est imagée avec le grandissement \(m\) et arrive sur le capteur à \(\nu_w = 1/(mp)\). Son contraste est la modulation propre de la grille multipliée par les FTM de défocalisation, de l’objectif et du photosite à \(\nu_w\), comme dans le laboratoire de production virtuelle (photosites de 6 µm, taux de remplissage des émetteurs de 30 %). Au-dessus de la fréquence de Nyquist du capteur, le repliement la transforme en moiré ; en dessous, c’est la grille elle-même qui est visible. Le plan cherche la plus petite distance au mur au-delà de laquelle le contraste reste sous 1 %.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Parpadeo y obturador rodante</h3>
<p>Una luz modulada como \(1 + m\cos(2\pi f t)\), integrada durante una exposición \(t_e\) que empieza en un momento distinto en cada fila (la lectura dura \(T_r\)), da filas de brillo \(1 + m\,\mathrm{sinc}(ft_e)\cos\phi_\text{row}\): bandas con un contraste de pico a pico \(2m|\mathrm{sinc}(ft_e)|\), nulo cuando \(ft_e\) es un número entero. Unas \(T_r f\) bandas llenan el encuadre. Los focos LED atenuados por modulación por ancho de pulsos se tratan como ondas cuadradas de frecuencia \(f_p\) y ciclo de trabajo \(d\), con la amplitud de banda exacta del laboratorio de producción virtual.</p>
</div><div>
<h3>Muaré de la pared LED</h3>
<p>La rejilla de píxeles de la pared, de paso \(p\), se proyecta con el aumento \(m\) y llega al sensor con frecuencia \(\nu_w = 1/(mp)\). Su contraste es la modulación propia de la rejilla multiplicada por las MTF del desenfoque, del objetivo y del fotositio en \(\nu_w\), como en el laboratorio de producción virtual (fotositios de 6 µm, 30 % de relleno de los emisores). Por encima de la frecuencia de Nyquist del sensor, el aliasing la convierte en muaré; por debajo, se ve la propia rejilla. El plan busca la menor distancia a la pared a partir de la cual el contraste se mantiene por debajo del 1 %.</p>
</div></div>` },
];
