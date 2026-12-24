// Rolling shutter & time: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: '1a8d5b45',
  de: r`<p>Eine Kamera tastet nicht nur den Raum ab, sondern auch die Zeit. Die meisten Smartphones und viele Videokameras lesen das Bild Zeile für Zeile aus, von oben nach unten, in einigen Hundertstelsekunden. Was sich währenddessen schnell bewegt, wird in jeder Zeile zu einem anderen Zeitpunkt erfasst. Deshalb verbiegen sich Propeller, und Gebäude neigen sich, wenn du schwenkst: der Effekt des <strong>Rolling Shutter</strong>.</p>
<p>Auch Bewegung nimmt ein Video nur etwa 24-mal pro Sekunde auf. Ein Rad, das sich pro Bild fast genau um eine Speiche weiterdreht, scheint stillzustehen oder sogar rückwärts zu laufen: der Speichenradeffekt. Und Lampen, die mit dem Stromnetz flimmern, können dunkle Streifen im Bild hinterlassen.</p>`,
  fr: r`<p>Une caméra échantillonne le temps autant que l’espace. La plupart des téléphones et beaucoup de caméras vidéo lisent l’image ligne par ligne, de haut en bas, en quelques centièmes de seconde. Tout ce qui bouge vite pendant ce temps est saisi à des instants différents selon la ligne ; les hélices se courbent donc et les immeubles penchent quand vous faites un panoramique : c’est l’effet d’<strong>obturateur roulant</strong>.</p>
<p>La vidéo n’échantillonne aussi le mouvement qu’environ 24 fois par seconde. Une roue qui tourne presque exactement d’un rayon par image paraît immobile, ou semble même tourner à l’envers : c’est l’effet stroboscopique des roues de chariot. Et les lampes qui scintillent avec le secteur peuvent laisser des bandes sombres en travers de l’image.</p>`,
  es: r`<p>Una cámara toma muestras del tiempo además del espacio. La mayoría de los móviles y muchas cámaras de vídeo leen la imagen línea a línea, de arriba abajo, en unas centésimas de segundo. Todo lo que se mueve deprisa mientras tanto queda captado en momentos distintos en cada línea, así que las hélices se doblan y los edificios se inclinan cuando haces un paneo: es el efecto del <strong>obturador rodante</strong>.</p>
<p>El vídeo también toma muestras del movimiento solo unas 24 veces por segundo. Una rueda que gira casi exactamente un radio por fotograma parece quieta, o incluso parece girar hacia atrás: el efecto de rueda de carreta. Y las luces que parpadean con la red eléctrica pueden dejar bandas oscuras a lo ancho de la imagen.</p>` },
// try 1
{ of: '8525f525',
  de: r`Senke die <strong>Auslesezeit des Sensors</strong> auf 0, das entspricht einem Global Shutter: Die Propellerblätter werden wieder gerade.`,
  fr: r`Ramenez le <strong>Temps de lecture du capteur</strong> à 0, soit un obturateur global : les pales de l’hélice se redressent.`,
  es: r`Baja el <strong>Tiempo de lectura del sensor</strong> a 0, un obturador global: las palas de la hélice se enderezan.` },
// try 2
{ of: 'ae5e7db9',
  de: r`Verändere langsam die <strong>Raddrehzahl</strong> und finde heraus, wann das Rad anzuhalten und wann es rückwärts zu laufen scheint.`,
  fr: r`Changez lentement la <strong>Vitesse de la roue</strong> et trouvez quand la roue semble s’arrêter, puis tourner à l’envers.`,
  es: r`Cambia despacio la <strong>Velocidad de la rueda</strong> y busca cuándo la rueda parece detenerse y luego girar hacia atrás.` },
// try 3
{ of: 'cb9c68e3',
  de: 'Stelle bei 100 Hz Flimmern die Belichtung des Flimmertests auf genau 10 ms: Die Streifen verschwinden.',
  fr: 'Avec un scintillement à 100 Hz, réglez l’exposition du test de scintillement sur exactement 10 ms : les bandes disparaissent.',
  es: 'Con un parpadeo de 100 Hz, pon la exposición de la prueba de parpadeo exactamente en 10 ms: las bandas desaparecen.' },
// rule
{ of: '6e6f6c11',
  de: r`\[f_\text{apparent} = f - f_s\,\mathrm{round}(f/f_s)\]
<p>Eine Bewegung, die sich \(f\)-mal pro Sekunde wiederholt und mit \(f_s\) Bildern pro Sekunde gefilmt wird, scheint sich mit der Differenz zwischen \(f\) und dem nächstgelegenen Vielfachen von \(f_s\) zu wiederholen. Bei einem Rad mit 8 Speichen und 180 U/min laufen \(8 \times 3 = 24\) Speichen pro Sekunde vorbei: Bei 24 Bildern pro Sekunde sieht es eingefroren aus, und wenn es sich etwas langsamer dreht, scheint es rückwärts zu laufen. Beim Flimmern mittelt eine Belichtung über ganze Lichtperioden den Effekt weg, zum Beispiel 1/100 s bei 100 Hz Flimmern aus dem 50-Hz-Netz.</p>`,
  fr: r`\[f_\text{apparent} = f - f_s\,\mathrm{round}(f/f_s)\]
<p>Un mouvement qui se répète \(f\) fois par seconde, filmé à \(f_s\) images par seconde, semble se répéter à la différence entre \(f\) et le multiple de \(f_s\) le plus proche. Une roue à 8 rayons tournant à 180 tr/min fait passer \(8 \times 3 = 24\) rayons par seconde : à 24 i/s, elle paraît figée, et un peu plus lente, elle semble tourner à l’envers. Quant au scintillement, une exposition qui couvre des cycles entiers de la lumière, comme 1/100 s pour un scintillement à 100 Hz sur un secteur à 50 Hz, l’efface en le moyennant.</p>`,
  es: r`\[f_\text{apparent} = f - f_s\,\mathrm{round}(f/f_s)\]
<p>Un movimiento que se repite \(f\) veces por segundo, filmado a \(f_s\) fotogramas por segundo, parece repetirse a la diferencia entre \(f\) y el múltiplo de \(f_s\) más cercano. En una rueda de 8 radios a 180 rpm pasan \(8 \times 3 = 24\) radios por segundo: a 24 fps parece congelada, y si gira un poco más despacio parece ir hacia atrás. En cuanto al parpadeo, una exposición que abarca ciclos enteros de la luz, como 1/100 s con un parpadeo de 100 Hz de una red de 50 Hz, lo elimina al promediarlo.</p>` },
// rule, limits
{ of: '0455de20',
  de: 'Sie beschreibt die Abtastung mit sehr kurzen Belichtungen. Längere Belichtungen (ein großer Hellsektor) bringen Bewegungsunschärfe hinzu, die die Täuschung abmildert, und bei niedrigen Bildraten steuert unsere eigene Bewegungswahrnehmung Judder bei. Die Verzerrung durch den Rolling Shutter hängt außerdem davon ab, wie die Bewegung zur Ausleserichtung liegt.',
  fr: 'Elle décrit un échantillonnage avec des poses très courtes. Des poses plus longues (un grand angle d’obturation) ajoutent un flou de mouvement qui atténue l’illusion, et notre propre perception du mouvement ajoute des saccades aux faibles cadences. Le cisaillement dû à l’obturateur roulant dépend aussi de l’orientation du mouvement par rapport à la lecture.',
  es: 'Describe un muestreo con exposiciones muy cortas. Las exposiciones más largas (un ángulo de obturación grande) añaden un desenfoque de movimiento que suaviza la ilusión, y nuestra propia percepción del movimiento añade tirones a velocidades de fotogramas bajas. La inclinación por el obturador rodante depende también de cómo se orienta el movimiento respecto a la lectura.' },
// theory, title
{ of: 'f67a9bfc',
  de: 'Abtastung in der Zeit',
  fr: 'Échantillonner le temps',
  es: 'Muestrear el tiempo' },
// theory
{ of: 'f67d7965',
  de: r`<div class="theory-cols"><div>
<h3>Rolling Shutter</h3>
<p>Die meisten CMOS-Sensoren setzen ihre Zeilen nacheinander zurück und lesen sie nacheinander aus. Zeile \(y\) eines Bildes mit \(H\) Zeilen beginnt bei \(t(y) = t_0 + (y/H)\,T_\text{read}\) zu integrieren. Ein Gegenstand, der sich im Bild mit der Geschwindigkeit \(\mathbf v\) bewegt, wird daher geschert: Senkrechte Linien neigen sich um \(\arctan(v_x T_\text{read}/H)\). Rotierende Gegenstände verbiegen sich zu den typischen gekrümmten, abgelösten Propellerblättern. Die Seite berechnet das exakt: Sie wertet die Szene für jede Zeile zu deren eigenem Zeitpunkt aus und integriert für die Bewegungsunschärfe mit 10 Teilschritten über die Belichtung. Typische Auslesezeiten sind 20–30 ms bei Smartphones und älteren großen Sensoren, 4–8 ms bei gestapelten Sensoren mit Speicher auf dem Chip und 0 beim Global Shutter, der in jedem Pixel einen Speicherknoten braucht.</p>
<h3>Hellsektor und Bewegungsunschärfe</h3>
<p>Beim Film gibt man die Belichtung als den Anteil der Bilddauer an, in dem der Verschluss offen ist, ein Erbe der rotierenden Umlaufblenden: \(t_e = (\theta/360^\circ)/f_\text{fps}\). Die 180°-Regel (1/48 s bei 24 Bildern pro Sekunde) ergibt Wischspuren, die halb so lang sind wie die Bewegung pro Bild. Diesen Look empfindet das Publikum als natürliche Bewegung. Kleine Winkel ergeben den abgehackten, stroboskopischen Look von Schlachtszenen. 360° ergibt verwischte, traumartige Bewegung.</p>
</div><div>
<h3>Zeitliches Aliasing: der Speichenradeffekt</h3>
<p>Ein Rad mit \(k\) gleichen Speichen, das sich mit \(\nu\) Umdrehungen pro Sekunde dreht, liefert ein periodisches Signal der Frequenz \(f = k\nu\). Mit \(f_s\) Bildern pro Sekunde abgetastet, erscheint es bei</p>
\[f_\text{app} = f - f_s\,\mathrm{round}\!\left(\frac{f}{f_s}\right),\qquad \nu_\text{app} = f_\text{app}/k.\]
<p>Ist \(f\) ein Vielfaches von \(f_s\), so steht das Rad still, und knapp darunter dreht es sich langsam rückwärts. Die Bewegungsunschärfe eines großen Hellsektors ist der zeitliche Anti-Aliasing-Filter. Sie mittelt die Speichen vor der Abtastung zu einer grauen Scheibe, genau wie es ein optischer Tiefpassfilter (OLPF) räumlich tut (siehe <a href="#/sampling">Aliasing</a>).</p>
<h3>Flimmerstreifen</h3>
<p>Netzbetriebene Lampen flimmern mit der doppelten Netzfrequenz (100 oder 120 Hz), PWM-gedimmte LEDs mit Hunderten von Hz bis zu einigen kHz. Jede Zeile integriert das Licht über ihr eigenes Zeitfenster:</p>
\[I(y) = \frac{1}{t_e}\int_{t(y)}^{t(y)+t_e}L(t)\,dt.\]
<p>Ist \(t_e\) eine ganze Zahl von Flimmerperioden (1/100, 1/50 s …), so ist das Integral für jede Zeile gleich, und die Streifen verschwinden. Sonst bleibt die Modulation erhalten, mit etwa \(T_\text{read}\cdot f\) Streifen im Bild. „Flimmerfreie“ Verschlussmodi runden \(t_e\) einfach auf diese Werte.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Obturateur roulant</h3>
<p>La plupart des capteurs CMOS réinitialisent et lisent leurs lignes l’une après l’autre. La ligne \(y\) d’une image de \(H\) lignes commence à intégrer à \(t(y) = t_0 + (y/H)\,T_\text{read}\). Un objet qui se déplace dans l’image à la vitesse \(\mathbf v\) est donc cisaillé : les lignes verticales s’inclinent de \(\arctan(v_x T_\text{read}/H)\). Les objets en rotation se courbent pour donner les pales d’hélice arquées et détachées bien connues. La page calcule cela exactement, en évaluant la scène à l’instant propre à chaque ligne et en intégrant sur la pose avec 10 sous-échantillons pour le flou de mouvement. Les temps de lecture typiques sont de 20–30 ms pour les téléphones et les grands capteurs anciens, de 4–8 ms pour les capteurs empilés avec mémoire sur puce, et de 0 pour les obturateurs globaux, qui exigent un nœud de stockage dans chaque pixel.</p>
<h3>Angle d’obturation et flou de mouvement</h3>
<p>Le cinéma décrit l’exposition par la fraction de la durée d’une image pendant laquelle l’obturateur est ouvert, un héritage des obturateurs à disque rotatif : \(t_e = (\theta/360^\circ)/f_\text{fps}\). La règle des 180° (1/48 s à 24 i/s) donne des traînées de flou longues comme la moitié du mouvement de chaque image. C’est ce rendu que le public perçoit comme un mouvement naturel. Les petits angles donnent l’aspect haché, stroboscopique, des scènes de bataille. 360° donne un mouvement étalé, onirique.</p>
</div><div>
<h3>Repliement temporel : l’effet des roues de chariot</h3>
<p>Une roue à \(k\) rayons identiques tournant à \(\nu\) tours par seconde présente un signal périodique à \(f = k\nu\). Échantillonné à \(f_s\) images par seconde, il apparaît à</p>
\[f_\text{app} = f - f_s\,\mathrm{round}\!\left(\frac{f}{f_s}\right),\qquad \nu_\text{app} = f_\text{app}/k.\]
<p>Quand \(f\) est un multiple de \(f_s\), la roue se fige, et juste en dessous elle tourne lentement à l’envers. Le flou de mouvement d’un grand angle d’obturation est le filtre antirepliement temporel. Il moyenne les rayons en un disque gris avant l’échantillonnage, comme un filtre passe-bas optique (OLPF) le fait dans l’espace (voir <a href="#/sampling">Repliement</a>).</p>
<h3>Bandes de scintillement</h3>
<p>Les lampes alimentées par le secteur scintillent à deux fois la fréquence du réseau (100 ou 120 Hz), et les LED à gradation PWM de quelques centaines de Hz à quelques kHz. Chaque ligne intègre la lumière sur sa propre fenêtre :</p>
\[I(y) = \frac{1}{t_e}\int_{t(y)}^{t(y)+t_e}L(t)\,dt.\]
<p>Quand \(t_e\) est un nombre entier de périodes de scintillement (1/100, 1/50 s…), l’intégrale est la même pour toutes les lignes et les bandes disparaissent. Sinon, la modulation subsiste, avec environ \(T_\text{read}\cdot f\) bandes dans l’image. Les modes d’obturation « sans scintillement » se contentent de ramener \(t_e\) à ces valeurs.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Obturador rodante</h3>
<p>La mayoría de los sensores CMOS reinician y leen sus filas una tras otra. La fila \(y\) de un fotograma de \(H\) filas empieza a integrar en \(t(y) = t_0 + (y/H)\,T_\text{read}\). Por eso, un objeto que se mueve en la imagen con velocidad \(\mathbf v\) queda sesgado: las líneas verticales se inclinan \(\arctan(v_x T_\text{read}/H)\). Los objetos en rotación se curvan y dan las características palas de hélice arqueadas y sueltas. La página lo calcula de forma exacta, evaluando la escena en el instante propio de cada fila e integrando durante la exposición con 10 submuestras para el desenfoque de movimiento. Los tiempos de lectura típicos son de 20–30 ms en los móviles y en sensores grandes antiguos, de 4–8 ms en sensores apilados con memoria en el chip y de 0 en los obturadores globales, que necesitan un nodo de almacenamiento en cada píxel.</p>
<h3>Ángulo de obturación y desenfoque de movimiento</h3>
<p>El cine describe la exposición como la fracción del periodo de fotograma en la que el obturador está abierto, una herencia de los obturadores de disco giratorio: \(t_e = (\theta/360^\circ)/f_\text{fps}\). La regla de los 180° (1/48 s a 24 fps) da estelas de desenfoque la mitad de largas que el movimiento de cada fotograma. Ese es el aspecto que el público percibe como movimiento natural. Los ángulos pequeños dan el aspecto entrecortado y estroboscópico de las escenas de batalla. 360° da un movimiento corrido, de ensueño.</p>
</div><div>
<h3>Aliasing temporal: el efecto de rueda de carreta</h3>
<p>Una rueda con \(k\) radios idénticos que gira a \(\nu\) vueltas por segundo presenta una señal periódica a \(f = k\nu\). Muestreada a \(f_s\) fotogramas por segundo, aparece a</p>
\[f_\text{app} = f - f_s\,\mathrm{round}\!\left(\frac{f}{f_s}\right),\qquad \nu_\text{app} = f_\text{app}/k.\]
<p>Cuando \(f\) es múltiplo de \(f_s\) la rueda se congela, y justo por debajo gira lentamente hacia atrás. El desenfoque de movimiento de un ángulo de obturación grande es el filtro antialiasing temporal. Promedia los radios en un disco gris antes del muestreo, igual que un filtro óptico paso bajo (OLPF) lo hace en el espacio (véase <a href="#/sampling">Aliasing</a>).</p>
<h3>Bandas de parpadeo</h3>
<p>Las luces conectadas a la red parpadean al doble de la frecuencia de la red (100 o 120 Hz), y los LED atenuados por PWM, desde cientos de Hz hasta kHz. Cada fila integra la luz en su propia ventana:</p>
\[I(y) = \frac{1}{t_e}\int_{t(y)}^{t(y)+t_e}L(t)\,dt.\]
<p>Cuando \(t_e\) es un número entero de periodos de parpadeo (1/100, 1/50 s…), la integral es la misma en todas las filas y las bandas desaparecen. De lo contrario, la modulación permanece, con unas \(T_\text{read}\cdot f\) bandas en la imagen. Los modos de obturación «sin parpadeo» simplemente ajustan \(t_e\) a esos valores.</p>
</div></div>` },
];
