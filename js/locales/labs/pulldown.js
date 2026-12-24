// Frame-rate conversion & 3:2 pulldown: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: '298569e9',
  de: r`<p>Kinofilme zeigen 24 Bilder pro Sekunde, viele Bildschirme erneuern ihr Bild aber 60-mal pro Sekunde. 60 ist kein ganzes Vielfaches von 24, also werden die Bilder ungleichmäßig wiederholt: eines dreimal, das nächste zweimal, dann wieder drei- und zweimal. Wenn die Kamera schwenkt und deine Augen der Bewegung folgen, gleitet jedes stehende Bild über deine Netzhaut, und die ungleich langen Standzeiten lassen die Bewegung stottern: Das nennt man Judder. Bildschirme mit 120 Bildern pro Sekunde können jedes Bild fünfmal zeigen, und das ist gleichmäßig. Im Kino blitzt jedes Bild zweimal auf; das sieht ruhiger aus, verdoppelt aber scharfe Kanten.</p>`,
  fr: r`<p>Le cinéma filme 24 images par seconde, mais beaucoup d’écrans se rafraîchissent 60 fois par seconde. 60 n’est pas un multiple entier de 24 : les images sont donc répétées de façon irrégulière, l’une trois fois, la suivante deux fois, puis trois, puis deux. Quand la caméra fait un panoramique et que vos yeux suivent le mouvement, chaque image maintenue glisse sur votre rétine, et ces durées inégales font avancer le mouvement par à-coups : les saccades. Les écrans rafraîchis 120 fois par seconde peuvent montrer chaque image cinq fois, ce qui est régulier. Les cinémas projettent chaque image en deux éclairs, ce qui paraît plus fluide mais dédouble les contours nets.</p>`,
  es: r`<p>El cine filma 24 imágenes por segundo, pero muchas pantallas se refrescan 60 veces por segundo. 60 no es un múltiplo entero de 24, así que las imágenes se repiten de forma desigual: una se muestra tres veces, la siguiente dos, luego tres, luego dos. Cuando la cámara hace un paneo y tus ojos siguen el movimiento, cada imagen retenida se desliza por tu retina, y esas duraciones desiguales hacen que el movimiento avance a trompicones: son los tirones. Las pantallas que se refrescan 120 veces por segundo pueden mostrar cada imagen cinco veces, lo que es uniforme. En los cines cada imagen destella dos veces, lo que se ve más fluido pero duplica los bordes nítidos.</p>` },
// try 1
{ of: '4251cf3a',
  de: r`Erhöhe mit <strong>3:2</strong> die Schwenkgeschwindigkeit: Ab wann sehen die Zaunpfosten doppelt oder verschmiert aus?`,
  fr: r`Avec <strong>3:2</strong>, augmentez la vitesse du panoramique : à partir de quand les poteaux de la clôture paraissent-ils doubles ou étalés ?`,
  es: r`Con <strong>3:2</strong>, aumenta la velocidad del paneo: ¿a partir de cuándo los postes de la valla se ven dobles o corridos?` },
// try 2
{ of: 'd4b8bde5',
  de: r`Wechsle zu <strong>5:5 auf 120 Hz</strong>: Springt der Lagefehler noch ungleichmäßig?`,
  fr: r`Passez à <strong>5:5 sur 120 Hz</strong> : l’erreur de position saute-t-elle encore de façon irrégulière ?`,
  es: r`Cambia a <strong>5:5 en 120 Hz</strong>: ¿el error de posición sigue saltando de forma desigual?` },
// try 3
{ of: '5389a1b3',
  de: r`Stelle den Hellsektor auf <strong>360°</strong>: Verdeckt die Bewegungsunschärfe den Judder?`,
  fr: r`Réglez l’angle d’obturation sur <strong>360°</strong> : le flou de mouvement cache-t-il les saccades ?`,
  es: r`Pon el ángulo de obturación en <strong>360°</strong>: ¿oculta el desenfoque de movimiento los tirones?` },
// rule
{ of: '5db6653a',
  de: r`\[\frac{60}{24} = \frac{3 + 2}{2}\]
<p>Sechzig Auffrischungen für 24 Bilder sind 2,5 pro Bild, also wechseln sich Bilder mit drei und mit zwei Auffrischungen ab. Bei einem Schwenk von 960 Pixeln pro Sekunde (pro Sekunde ein halber Bildschirm mit 1920 Pixeln) sieht das Auge, das der Bewegung folgt, ein drei Auffrischungen lang stehendes Bild 48 px über die Netzhaut gleiten und das nächste 32 px. Von Bild zu Bild rückt das Bild um 40 px weiter, während das Auge in den Standzeiten 48 oder 32 px zurücklegt; die Bilder beginnen also abwechselnd auf dem verfolgten Punkt und 8 px dahinter. Bei 120 Hz steht jedes Bild fünf Auffrischungen lang, jedes Mal 40 px, genau die 40 px, um die das Bild weiterrückt: gleichmäßig.</p>`,
  fr: r`\[\frac{60}{24} = \frac{3 + 2}{2}\]
<p>Soixante rafraîchissements pour 24 images, cela fait 2,5 par image : les images durent donc tour à tour trois et deux rafraîchissements. Dans un panoramique à 960 pixels par seconde (la moitié d’un écran de 1920 pixels par seconde), l’œil qui suit le mouvement voit une image maintenue trois rafraîchissements glisser de 48 px sur la rétine et la suivante de 32 px. D’une image à l’autre, le contenu avance de 40 px, alors que l’œil parcourt 48 ou 32 px pendant les maintiens ; les images commencent donc tour à tour sur le point suivi et 8 px derrière lui. À 120 Hz, chaque image est maintenue cinq rafraîchissements, 40 px à chaque fois, exactement les 40 px dont le contenu avance par image : c’est régulier.</p>`,
  es: r`\[\frac{60}{24} = \frac{3 + 2}{2}\]
<p>Sesenta refrescos para 24 imágenes son 2,5 por imagen, así que las imágenes duran alternadamente tres y dos refrescos. En un paneo de 960 píxeles por segundo (media pantalla de 1920 píxeles por segundo), el ojo que sigue el movimiento ve deslizarse por la retina 48 px una imagen retenida durante tres refrescos y 32 px la siguiente. De una imagen a otra el contenido avanza 40 px, mientras que el ojo recorre 48 o 32 px durante las retenciones, así que las imágenes empiezan alternadamente en el punto seguido y 8 px por detrás de él. A 120 Hz cada imagen se retiene cinco refrescos, 40 px cada vez, exactamente los 40 px que avanza el contenido por imagen: de manera uniforme.</p>` },
// rule, limits
{ of: '34a0b899',
  de: 'Nur für ein Auge, das der Bewegung gleichmäßig folgt; ein ruhendes Auge sieht den Gegenstand unabhängig vom Wiederholmuster in Schritten von 40 px pro Bild springen. Die Seite vernachlässigt die zeitliche Integration des Auges und die Reaktionszeit der Anzeige: Schnelle LCDs und OLEDs halten jede Auffrischung scharf, Röhrenbildschirme und Projektoren lassen sie aufblitzen.',
  fr: 'Seulement pour un œil qui suit le mouvement sans à-coups ; un œil immobile voit l’objet avancer par pas de 40 px par image, quelle que soit la cadence. La page néglige l’intégration temporelle propre à l’œil et le temps de réponse de l’écran : les LCD rapides et les OLED maintiennent nettement chaque rafraîchissement, les tubes cathodiques et les projecteurs le montrent en un éclair.',
  es: 'Solo para un ojo que sigue el movimiento con suavidad; un ojo quieto ve el objeto avanzar a saltos de 40 px por imagen, sea cual sea la cadencia. La página no tiene en cuenta la integración temporal del propio ojo ni el tiempo de respuesta de la pantalla: los LCD rápidos y los OLED retienen con nitidez cada refresco, los tubos catódicos y los proyectores lo muestran como un destello.' },
// theory, title
{ of: '59bb22ec',
  de: 'Vierundzwanzig in sechzig',
  fr: 'Vingt-quatre dans soixante',
  es: 'Veinticuatro en sesenta' },
// theory
{ of: '3557b061',
  de: r`<div class="theory-cols"><div>
<h3>Filmabtastung</h3>
<p>Das Fernsehen in Nordamerika läuft mit 60 Halbbildern pro Sekunde im Zeilensprungverfahren (seit dem Farbfernsehen 59,94: 60 000/1001). Auf Video übertragener Film wird deshalb um 0,1 % auf 23,976 Bilder pro Sekunde verlangsamt, und jedes Filmbild wird abwechselnd auf drei und zwei Halbbilder verteilt. Weil ein Videobild aus zwei Halbbildern besteht, enthalten zwei von je fünf Videobildern Halbbilder aus verschiedenen Filmbildern:</p>
\[\text{A A | A B | B C | C C | D D}\]
<p>Bewegungen zeigen darin kammartige Kanten, wenn man die Videobilder als Ganzes betrachtet. Die „inverse Telecine“ erkennt das Muster und setzt die ursprünglichen 24 Bilder wieder zusammen; genau das sollte eine progressive Anzeige oder ein Encoder als Erstes tun. In Ländern mit 50 Hz wurde der Film stattdessen um 25/24, also 4,2 %, beschleunigt und 2:2 gezeigt: kein Judder, aber ein Film dauert 4 % kürzer, und sein Ton liegt 0,71 Halbtöne höher, wenn die Tonhöhe nicht korrigiert wird.</p>
<h3>Was das Auge sieht</h3>
<p>Wenn die Kamera schwenkt und der Zuschauer der Bewegung mit einer gleitenden Augenfolgebewegung folgt, bewegt sich das Auge stetig mit der Bildgeschwindigkeit \(v\), während jedes angezeigte Bild stillsteht. Während einer Standzeit \(T\) gleitet das Bild um \(vT\) über die Netzhaut. Diese „Halteunschärfe“ kommt zur Bewegungsunschärfe der Kamera \(v\,\theta/(360^\circ F)\) bei einem Hellsektor \(\theta\) hinzu. Bei 3:2 wechseln sich Standzeiten von \(3/60\) und \(2/60\) s ab, der Lagefehler zwischen Bild und Auge folgt also einem ungleichmäßigen Sägezahn: dem rhythmischen Stottern, das man Judder nennt. Ein Filmprojektor zeigt jedes Bild zweimal (Zweiflügelblende, 48 Lichtblitze pro Sekunde), um sichtbares Flimmern zu vermeiden; ein folgendes Auge sieht dann jedes Bild an zwei Stellen im Abstand \(v/48\), also ein Doppelbild an scharfen bewegten Kanten.</p>
</div><div>
<h3>Abhilfen</h3>
<p>Eine Anzeige, deren Bildwiederholrate ein Vielfaches von 24 ist (120 Hz oder Betriebsarten mit 48, 72 und 96 Hz), zeigt jedes Bild gleich lang. Das beseitigt die Ungleichmäßigkeit, nicht aber die Halteunschärfe und das Stottern, das die niedrige Bildrate selbst mit sich bringt. Eine Bewegungsinterpolation berechnet aus geschätzten Bewegungen neue Zwischenbilder. Sie beseitigt den Judder, verändert aber den Look des Films und kann bei komplizierten Bewegungen versagen. Nur eine höhere Bildrate bei der Aufnahme verringert die Halteunschärfe und die stroboskopischen Sprünge zugleich.</p>
<h3>Näherungen</h3>
<p>Perfekte Augenfolgebewegung mit der Schwenkgeschwindigkeit; Bilder, die zu den Zeiten \(k/F\) aufgenommen werden, mit einer rechteckigen Belichtung von \(\theta/360^\circ\) der Bilddauer; eine Anzeige, die jede Auffrischung perfekt hält oder sie, beim Projektor, für die halbe Auffrischung zeigt; das Netzhautbild, integriert über einen Zyklus des Musters, ohne den Zeitgang des Auges. Die NTSC-Verlangsamung um 0,1 % ist in den Bildern nicht enthalten.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Télécinéma</h3>
<p>La télévision nord-américaine fonctionne à 60 trames entrelacées par seconde (59,94 depuis la couleur : 60 000/1001) ; un film transféré en vidéo est donc ralenti de 0,1 % à 23,976 images par seconde, et chaque image est répartie tour à tour sur trois et deux trames. Comme une image vidéo est faite de deux trames, deux images vidéo sur cinq combinent des trames venant d’images de film différentes :</p>
\[\text{A A | A B | B C | C C | D D}\]
<p>si bien que le mouvement y montre des bords en dents de peigne quand on regarde les images entières. Le « télécinéma inverse » reconnaît la cadence et reconstitue les 24 images d’origine ; c’est ce qu’un écran progressif ou un encodeur devrait faire avant toute autre chose. Dans les pays à 50 Hz, on a plutôt accéléré le film de 25/24, soit 4,2 %, et on l’a montré en 2:2 : pas de saccades, mais un film dure 4 % de moins et sa bande sonore est plus aiguë de 0,71 demi-ton si la hauteur n’est pas corrigée.</p>
<h3>Ce que voit l’œil</h3>
<p>Quand la caméra fait un panoramique et que le spectateur suit le mouvement par poursuite oculaire, l’œil se déplace continûment à la vitesse \(v\) de l’image, tandis que chaque image affichée reste immobile. Pendant un maintien de durée \(T\), l’image glisse de \(vT\) sur la rétine : ce « flou de maintien » s’ajoute au flou de mouvement de la caméra, \(v\,\theta/(360^\circ F)\) pour un angle d’obturation \(\theta\). En 3:2, des maintiens de \(3/60\) et de \(2/60\) s alternent ; l’erreur de position entre l’image et l’œil suit donc une dent de scie irrégulière, l’à-coup rythmique qu’on appelle saccades. Un projecteur de cinéma montre chaque image deux fois (un obturateur à deux pales, 48 éclairs par seconde) pour éviter un scintillement visible ; un œil qui suit voit alors chaque image à deux endroits distants de \(v/48\), une image double sur les contours nets en mouvement.</p>
</div><div>
<h3>Remèdes</h3>
<p>Un écran rafraîchi à un multiple de 24 (120 Hz, ou des modes à 48, 72 et 96 Hz) montre chaque image pendant la même durée. L’irrégularité disparaît, mais pas le flou de maintien ni l’à-coup propre à une cadence d’images aussi basse. L’interpolation de mouvement calcule de nouvelles images intermédiaires à partir du mouvement estimé ; elle supprime les saccades mais change le rendu du film et peut échouer sur des mouvements complexes. Tourner à une cadence plus élevée est le seul moyen de réduire à la fois le flou de maintien et la progression stroboscopique par pas.</p>
<h3>Approximations</h3>
<p>Une poursuite oculaire parfaite à la vitesse du panoramique ; des images prises aux instants \(k/F\) avec une exposition rectangulaire de \(\theta/360^\circ\) de la durée d’une image ; un écran qui maintient parfaitement chaque rafraîchissement ou, pour le projecteur, le montre pendant la moitié du rafraîchissement ; l’image rétinienne intégrée sur un cycle de la cadence, sans la réponse temporelle de l’œil. Le ralentissement NTSC de 0,1 % n’est pas inclus dans les images.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Telecine</h3>
<p>La televisión de Norteamérica funciona a 60 campos entrelazados por segundo (59,94 desde la llegada del color: 60 000/1001), así que el cine pasado a vídeo se ralentiza un 0,1 % hasta 23,976 imágenes por segundo y cada imagen se reparte alternadamente entre tres y dos campos. Como un cuadro de vídeo se compone de dos campos, dos de cada cinco cuadros de vídeo combinan campos de imágenes de película distintas:</p>
\[\text{A A | A B | B C | C C | D D}\]
<p>de modo que en ellos el movimiento muestra bordes en forma de peine cuando se ven los cuadros enteros. El «telecine inverso» reconoce la cadencia y recompone las 24 imágenes originales, que es lo que una pantalla progresiva o un codificador debería hacer antes que nada. En los países de 50 Hz, en cambio, se aceleraba la película en 25/24, un 4,2 %, y se mostraba en 2:2: sin tirones, pero la película dura un 4 % menos y su sonido es 0,71 semitonos más agudo si no se corrige el tono.</p>
<h3>Lo que ve el ojo</h3>
<p>Cuando la cámara hace un paneo y el espectador sigue el movimiento con un seguimiento ocular suave, el ojo se mueve de forma continua a la velocidad \(v\) de la imagen, mientras cada imagen mostrada permanece quieta. Durante una retención de duración \(T\), la imagen se desliza \(vT\) sobre la retina: este «desenfoque de retención» se suma al desenfoque de movimiento de la propia cámara, \(v\,\theta/(360^\circ F)\) para un ángulo de obturación \(\theta\). Con 3:2 se alternan retenciones de \(3/60\) y \(2/60\) s, así que el error de posición entre imagen y ojo sigue un diente de sierra desigual, el tartamudeo rítmico que llamamos tirones. Un proyector de cine muestra cada imagen dos veces (un obturador de dos palas, 48 destellos por segundo) para evitar un parpadeo visible; un ojo en seguimiento ve entonces cada imagen en dos lugares, separados \(v/48\): una imagen doble en los bordes nítidos en movimiento.</p>
</div><div>
<h3>Remedios</h3>
<p>Una pantalla que se refresca a un múltiplo de 24 (120 Hz, o modos de 48, 72 y 96 Hz) muestra todas las imágenes durante el mismo tiempo. Eso elimina la desigualdad, pero no el desenfoque de retención ni el tartamudeo propio de una frecuencia de imagen baja. La interpolación de movimiento calcula imágenes intermedias nuevas a partir del movimiento estimado; elimina los tirones, pero cambia el aspecto del cine y puede fallar con movimientos complejos. Rodar a frecuencias de imagen más altas es la única manera de reducir a la vez el desenfoque de retención y el avance estroboscópico a saltos.</p>
<h3>Aproximaciones</h3>
<p>Un seguimiento ocular suave perfecto a la velocidad del paneo; imágenes captadas en los instantes \(k/F\) con una exposición rectangular de \(\theta/360^\circ\) de la duración de la imagen; una pantalla que retiene perfectamente cada refresco o, en el proyector, lo muestra durante la mitad del refresco; la imagen retiniana integrada sobre un ciclo de la cadencia, sin la respuesta temporal del ojo. La ralentización NTSC del 0,1 % no está incluida en las imágenes.</p>
</div></div>` },
];
