// Virtual production: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: 'aecfe4b1',
  de: r`<p>Bei der virtuellen Produktion ist der Hintergrund eine riesige LED-Wand, die direkt mitgefilmt wird, wie ein gewaltiger Fernseher, der die Kulisse zeigt. Die Wand besteht aus einem Raster winziger Lichter, und auch der Sensor der Kamera ist ein Raster aus Pixeln. Wenn die beiden Raster fast zusammenpassen, überlagern sie sich und erzeugen wellige Scheinmuster auf der Wand: <strong>Moiré</strong>.</p>
<p>Das übliche Gegenmittel ist, die Wand leicht unscharf zu halten, damit ihr Raster verschwimmt, bevor es den Sensor erreicht. Außerdem flimmern die Lichter der Wand sehr schnell, um ihre Helligkeit einzustellen. Eine Kamera, die ihr Bild Zeile für Zeile ausliest, kann daraus waagerechte Streifen machen.</p>`,
  fr: r`<p>En production virtuelle, l’arrière-plan est un écran LED géant filmé directement par la caméra, comme un immense téléviseur qui montrerait le décor. L’écran est fait d’une grille de minuscules lumières, et le capteur de la caméra est lui aussi une grille de pixels. Quand les deux grilles coïncident presque, elles interfèrent et créent de faux motifs ondulés sur le mur : le <strong>moiré</strong>.</p>
<p>Le remède habituel est de garder le mur légèrement flou, pour que sa grille s’estompe avant d’atteindre le capteur. Les lumières du mur scintillent aussi très vite pour régler leur luminosité, et une caméra qui lit son image ligne par ligne peut transformer ce scintillement en bandes horizontales.</p>`,
  es: r`<p>En la producción virtual el fondo es una pantalla LED gigante que la cámara filma directamente, como un enorme televisor que muestra el decorado. La pantalla está hecha de una rejilla de luces diminutas, y el sensor de la cámara también es una rejilla de píxeles. Cuando las dos rejillas casi coinciden, interfieren y crean falsos dibujos ondulados en la pared: el <strong>muaré</strong>.</p>
<p>El remedio habitual es mantener la pared ligeramente desenfocada, para que su rejilla se difumine antes de llegar al sensor. Además, las luces de la pared parpadean muy deprisa para ajustar su brillo, y una cámara que lee la imagen línea a línea puede convertir ese parpadeo en bandas horizontales.</p>` },
// try 1
{ of: '9943579c',
  de: 'Stelle die Fokusdistanz gleich dem Abstand der Wand ein: Das Raster ist scharf und das Muster am stärksten. Fokussiere dann wieder auf die Person bei 3 m.',
  fr: 'Réglez la distance de mise au point sur la distance du mur : la grille est nette et le motif le plus fort. Revenez ensuite sur l’acteur, à 3 m.',
  es: 'Pon la distancia de enfoque igual a la distancia de la pared: la rejilla queda nítida y el dibujo alcanza su máxima intensidad. Luego vuelve a enfocar al actor, a 3 m.' },
// try 2
{ of: 'cdaf1916',
  de: r`Öffne die Blende von T2,8 auf <strong>T1,4</strong>: mehr Defokus-Unschärfe, weniger Moiré.`,
  fr: r`Ouvrez de T2,8 à <strong>T1,4</strong> : plus de flou de défocalisation, moins de moiré.`,
  es: r`Abre la apertura de T2,8 a <strong>T1,4</strong>: más desenfoque, menos muaré.` },
// try 3
{ of: '8e08436c',
  de: r`Senke weiter unten im Abschnitt zu den Streifen die <strong>PWM-Bildwiederholrate der LEDs</strong>: Streifen erscheinen.`,
  fr: r`Dans la section sur les bandes, plus bas, baissez la <strong>Fréquence de rafraîchissement PWM des LED</strong> : des bandes apparaissent.`,
  es: r`En la sección sobre las bandas, más abajo, baja la <strong>Frecuencia de refresco PWM de los LED</strong>: aparecen bandas.` },
// rule
{ of: '926761e9',
  de: r`\[\nu_w = \frac{1}{m\,p} \approx \frac{Z}{f\,p}\]
<p>Eine LED-Wand mit dem Pixelabstand \(p\) in der Entfernung \(Z\) wird mit dem Abbildungsmaßstab \(m \approx f/Z\) abgebildet; ihr Raster trifft also mit der Frequenz \(\nu_w\) auf den Sensor. Eine 2,6-mm-Wand in 6 m Entfernung ergibt durch ein 50-mm-Objektiv \(6000/(50 \times 2{,}6) = 46\) Perioden/mm. Das liegt unter der Nyquist-Grenze von 83 Perioden/mm bei 6-µm-Fotodioden: Das Raster wird aufgelöst und ist zu sehen, wenn die Wand im Fokus liegt. Aus 12 m verdoppelt sich die Frequenz auf 92 Perioden/mm, über Nyquist, und durch Aliasing entsteht Moiré. Defokussiert man die Wand, verschwindet beides.</p>`,
  fr: r`\[\nu_w = \frac{1}{m\,p} \approx \frac{Z}{f\,p}\]
<p>Un mur LED de pas des pixels \(p\) à la distance \(Z\) est imagé avec un grandissement \(m \approx f/Z\) ; sa grille arrive donc sur le capteur à la fréquence \(\nu_w\). Un mur au pas de 2,6 mm situé à 6 m, vu par un 50 mm, donne \(6000/(50 \times 2{,}6) = 46\) cycles/mm, en dessous de la limite de Nyquist de 83 cycles/mm des photosites de 6 µm : la grille est résolue et se voit si le mur est net. Depuis 12 m, la fréquence double à 92 cycles/mm, au-dessus de Nyquist, et le repliement donne du moiré. Défocaliser le mur efface les deux.</p>`,
  es: r`\[\nu_w = \frac{1}{m\,p} \approx \frac{Z}{f\,p}\]
<p>Una pared LED de paso de píxel \(p\) a la distancia \(Z\) se proyecta con un aumento \(m \approx f/Z\), así que su rejilla llega al sensor con la frecuencia \(\nu_w\). Una pared de 2,6 mm a 6 m, vista con un objetivo de 50 mm, da \(6000/(50 \times 2{,}6) = 46\) ciclos/mm, por debajo del límite de Nyquist de 83 ciclos/mm de unos fotositos de 6 µm: la rejilla se resuelve y se ve si la pared está enfocada. Desde 12 m la frecuencia se duplica hasta 92 ciclos/mm, por encima de Nyquist, y el aliasing la convierte en muaré. Desenfocar la pared borra ambas cosas.</p>` },
// rule, limits
{ of: '276c03c1',
  de: 'Die Formel für den Abbildungsmaßstab gilt für eine Wand, die viel weiter entfernt ist als die Brennweite. Ob das Muster sichtbar ist, hängt vom Kontrast ab, der den Defokus, die MTF des Objektivs und die Mittelung über jede Fotodiode übersteht (diese Seite berechnet ihn), und von der Form der Emitter der Wand.',
  fr: 'La formule du grandissement vaut pour un mur bien plus éloigné que la focale. La visibilité du motif dépend du contraste qui survit à la défocalisation, à la FTM de l’objectif et au moyennage par les photosites eux-mêmes, que cette page calcule, ainsi que de la forme des émetteurs du mur.',
  es: 'La fórmula del aumento vale para una pared mucho más lejana que la distancia focal. Que el dibujo se vea depende del contraste que sobrevive al desenfoque, a la MTF del objetivo y al promedio de los propios fotositos, que esta página calcula, y de la forma de los emisores de la pared.' },
// theory, title
{ of: '17311bba',
  de: 'Einen Bildschirm filmen',
  fr: 'Filmer un écran',
  es: 'Filmar una pantalla' },
// theory
{ of: '7b4d3809',
  de: r`<div class="theory-cols"><div>
<h3>Moiré der LED-Wand</h3>
<p>Eine Wand mit dem Pixelabstand \(p\) in der Entfernung \(Z\) wird mit dem Abbildungsmaßstab \(m = v/Z\) abgebildet, ihr Raster erreicht den Sensor also mit</p>
\[\nu_w = \frac{1}{m\,p}\quad\text{Perioden/mm}.\]
<p>Oberhalb der Nyquist-Frequenz \(1/2q\) von Fotodioden im Abstand \(q\) lässt sich das Raster nicht darstellen und faltet sich auf \(|\nu_w - k/q|\) zurück: große, langsam veränderliche Moiré-Streifen. Ihr Kontrast ist die Modulation des Rasters selbst (höher bei kleinen Emittern) mal der System-MTF bei \(\nu_w\): dem Defokus-Scheibchen \(2J_1(\pi b\nu)/(\pi b\nu)\) (die Wand liegt meist hinter der fokussierten Person), der durch Beugung begrenzten MTF des Objektivs, der Apertur der Fotodiode und, falls vorhanden, dem OLPF.</p>
<p>Am schlimmsten ist das Moiré also mit der Wand im Fokus, abgeblendet, in der Entfernung, in der \(\nu_w\) knapp über Nyquist liegt, und bei Sensoren ohne OLPF. Produktionen halten die Wand unscharf, wählen einen feinen Pixelabstand und lassen die Kamera weiter weg als die Entfernung, ab der der Kontrast vernachlässigbar ist. Die Kurve markiert sie.</p>
</div><div>
<h3>Bildwiederholung und Rolling Shutter</h3>
<p>Die Helligkeit der LEDs wird durch Pulsweitenmodulation (PWM) mit einigen Kilohertz eingestellt. Jede Sensorzeile eines Rolling Shutter integriert das Licht über ihr eigenes Belichtungsfenster, das um eine Zeilenzeit später beginnt als das der vorigen Zeile. Umfasst die Belichtung eine ganze Zahl von PWM-Perioden, so sammelt jede Zeile gleich viel Licht. Sonst hängt das gesammelte Licht von der Phase ab, und das Bild zeigt waagerechte Streifen, die sich mit jeder PWM-Periode der Auslesezeit wiederholen. Bei \(n + \phi\) Perioden in der Belichtung und dem Tastgrad \(d\) schwankt das gesammelte Licht zwischen \(nd + \max(0, \phi-(1-d))\) und \(nd + \min(\phi, d)\); die Spitze-Spitze-Amplitude der Streifen beträgt also, bezogen auf den Mittelwert,</p>
\[\frac{\min(\phi, d) - \max(0, \phi + d - 1)}{(n+\phi)\,d}.\]
<p>Die zeilenweise Simulation reproduziert das. Abhilfe schaffen höhere Bildwiederholraten, ein auf die PWM-Periode abgestimmter Hellsektor und ein Genlock von Wand und Kamera. Wände mit Zeilenmultiplex, die immer nur einen Teil ihrer Zeilen gleichzeitig leuchten lassen, fügen weitere Strukturen hinzu, die hier nicht modelliert sind.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Le moiré du mur LED</h3>
<p>Un mur de pas des pixels \(p\) à la distance \(Z\) est imagé avec un grandissement \(m = v/Z\) ; sa grille atteint donc le capteur à</p>
\[\nu_w = \frac{1}{m\,p}\quad\text{cycles/mm}.\]
<p>Au-dessus de la fréquence de Nyquist \(1/2q\) de photosites de pas \(q\), la grille ne peut pas être représentée et se replie à \(|\nu_w - k/q|\), sous forme de larges bandes de moiré à variation lente. Leur contraste est la modulation propre de la grille (plus élevée pour de petits émetteurs) multipliée par la FTM du système à \(\nu_w\) : le disque de défocalisation \(2J_1(\pi b\nu)/(\pi b\nu)\) (le mur est d’ordinaire derrière l’acteur au point), la FTM de diffraction de l’objectif, l’ouverture du photosite et, s’il y en a un, l’OLPF.</p>
<p>Le moiré est donc le plus fort avec le mur au point, l’objectif fermé, à la distance où \(\nu_w\) dépasse tout juste Nyquist, et sur les capteurs sans OLPF. Les productions gardent le mur flou, choisissent un pas fin et maintiennent la caméra au-delà de la distance où le contraste devient négligeable. La courbe l’indique.</p>
</div><div>
<h3>Rafraîchissement et obturateur roulant</h3>
<p>La luminosité des LED est réglée par modulation de largeur d’impulsion (PWM, ou MLI) à quelques kilohertz. Avec un obturateur roulant, chaque ligne du capteur intègre la lumière sur sa propre fenêtre d’exposition, qui commence un temps de ligne après celle de la ligne précédente. Si l’exposition compte un nombre entier de périodes PWM, toutes les lignes recueillent la même lumière. Sinon, la lumière recueillie dépend de la phase, et l’image montre des bandes horizontales qui se répètent à chaque période PWM du temps de lecture. Avec \(n + \phi\) périodes dans l’exposition et un rapport cyclique \(d\), la lumière recueillie varie entre \(nd + \max(0, \phi-(1-d))\) et \(nd + \min(\phi, d)\) ; l’amplitude crête à crête des bandes, rapportée à la moyenne, est donc</p>
\[\frac{\min(\phi, d) - \max(0, \phi + d - 1)}{(n+\phi)\,d}.\]
<p>La simulation ligne par ligne la reproduit. Les remèdes sont des fréquences de rafraîchissement plus élevées, un angle d’obturation accordé à la période PWM et un genlock entre le mur et la caméra. Les murs multiplexés, qui n’allument qu’une fraction de leurs lignes à la fois, ajoutent d’autres structures qui ne sont pas modélisées ici.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>El muaré de la pared LED</h3>
<p>Una pared de paso de píxel \(p\) a la distancia \(Z\) se proyecta con un aumento \(m = v/Z\), así que su rejilla llega al sensor a</p>
\[\nu_w = \frac{1}{m\,p}\quad\text{ciclos/mm}.\]
<p>Por encima de la frecuencia de Nyquist \(1/2q\) de unos fotositos de paso \(q\), la rejilla no se puede representar y se pliega a \(|\nu_w - k/q|\), en forma de grandes bandas de muaré que varían despacio. Su contraste es la modulación propia de la rejilla (mayor con emisores pequeños) multiplicada por la MTF del sistema en \(\nu_w\): el disco de desenfoque \(2J_1(\pi b\nu)/(\pi b\nu)\) (la pared suele estar detrás del actor enfocado), la MTF de difracción del objetivo, la apertura del fotosito y, si lo hay, el OLPF.</p>
<p>Por tanto, el muaré es peor con la pared enfocada, el objetivo cerrado, a la distancia en la que \(\nu_w\) supera por poco a Nyquist, y en sensores sin OLPF. Las producciones mantienen la pared desenfocada, eligen un paso fino y dejan la cámara más allá de la distancia a la que el contraste es despreciable. La curva la marca.</p>
</div><div>
<h3>El refresco y los obturadores rodantes</h3>
<p>El brillo de los LED se ajusta por modulación por ancho de pulsos (PWM) a unos pocos kilohercios. Cada fila del sensor de un obturador rodante integra la luz en su propia ventana de exposición, que empieza un tiempo de línea después que la de la fila anterior. Si la exposición abarca un número entero de periodos PWM, todas las filas recogen la misma luz. De lo contrario, la luz recogida depende de la fase, y el fotograma muestra bandas horizontales que se repiten en cada periodo PWM del tiempo de lectura. Con \(n + \phi\) periodos en la exposición y un ciclo de trabajo \(d\), la luz recogida varía entre \(nd + \max(0, \phi-(1-d))\) y \(nd + \min(\phi, d)\), así que la amplitud pico a pico de las bandas respecto a la media es</p>
\[\frac{\min(\phi, d) - \max(0, \phi + d - 1)}{(n+\phi)\,d}.\]
<p>La simulación fila a fila la reproduce. Los remedios son frecuencias de refresco más altas, ángulos de obturación ajustados al periodo PWM y el genlock de la pared y la cámara. Las paredes multiplexadas, que solo encienden una fracción de sus filas a la vez, añaden más estructura que aquí no se modela.</p>
</div></div>` },
];
