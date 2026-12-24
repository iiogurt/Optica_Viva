// Light-field camera: focus after the shot: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: 'b382351b',
  de: r`<p>Eine gewöhnliche Kamera addiert in jedem Pixel alles Licht, das dort ankommt, egal durch welchen Teil des Objektivs es kam. Deshalb liegt der Fokus in dem Moment fest, in dem du auf den Auslöser drückst. Eine Lichtfeldkamera setzt Tausende winziger Linsen direkt vor den Sensor. Unter jeder Linse hält eine kleine Gruppe von Pixeln getrennt fest, wie viel Licht durch welchen Teil des Hauptobjektivs kam.</p>
<p>Aus dieser einen Aufnahme kann ein Computer das Foto nachträglich berechnen: nah oder fern fokussiert, mit großer oder kleiner Blende, oder von etwas weiter links oder rechts gesehen. Der Preis ist die Auflösung: Aus jeder winzigen Linse wird nur ein einziges Pixel des fertigen Bildes.</p>`,
  fr: r`<p>Un appareil photo ordinaire additionne toute la lumière qui arrive sur chaque pixel, quelle que soit la partie de l’objectif qu’elle a traversée ; la mise au point est donc figée dès que vous appuyez sur le déclencheur. Un appareil à champ lumineux place des milliers de minuscules lentilles juste devant le capteur. Sous chacune, un petit groupe de pixels enregistre séparément la lumière venue de chaque partie de l’objectif principal.</p>
<p>À partir de cette seule prise de vue, un ordinateur peut ensuite produire la photo avec une mise au point proche ou lointaine, une grande ou une petite ouverture, ou vue d’un peu plus à gauche ou à droite. Le prix à payer est la résolution : chaque minuscule lentille ne donne qu’un seul pixel de l’image finale.</p>`,
  es: r`<p>Una cámara corriente suma toda la luz que llega a cada píxel, sin importar por qué parte del objetivo ha pasado, así que el enfoque queda fijado en el momento en que pulsas el disparador. Una cámara de campo de luz coloca miles de lentes diminutas justo delante del sensor. Bajo cada una, un pequeño grupo de píxeles registra por separado la luz que ha pasado por cada parte del objetivo principal.</p>
<p>A partir de esa única toma, un ordenador puede hacer después la fotografía enfocada cerca o lejos, con una apertura grande o pequeña, o vista desde un poco más a la izquierda o a la derecha. El precio es la resolución: cada lente diminuta se convierte en un solo píxel de la imagen final.</p>` },
// try 1
{ of: 'c724bb0b',
  de: r`Klicke auf die <strong>Blume</strong>, dann auf die <strong>Ziegelmauer</strong>: Das Foto wird nach der Aufnahme neu fokussiert. Welche Gegenstände werden nie ganz scharf?`,
  fr: r`Cliquez sur la <strong>fleur</strong>, puis sur le <strong>mur de briques</strong> : la mise au point de la photo change après la prise de vue. Quels objets ne peuvent jamais devenir tout à fait nets ?`,
  es: r`Haz clic en la <strong>flor</strong> y luego en el <strong>muro de ladrillo</strong>: la fotografía se reenfoca después de tomada. ¿Qué objetos no pueden quedar nunca del todo nítidos?` },
// try 2
{ of: '6a1e731f',
  de: r`Verkleinere die <strong>Synthetische Blende</strong> auf ihr Minimum: Sage voraus, was mit der Schärfentiefe geschieht, und verschiebe dann den <strong>Blickpunkt</strong>.`,
  fr: r`Réduisez l’<strong>Ouverture synthétique</strong> à son minimum : prédisez ce que devient la profondeur de champ, puis déplacez le <strong>Point de vue</strong>.`,
  es: r`Reduce la <strong>Apertura sintética</strong> al mínimo: predice qué le pasa a la profundidad de campo y luego mueve el <strong>Punto de vista</strong>.` },
// try 3
{ of: '2170ccc1',
  de: r`Erhöhe <strong>Pixel unter jeder Mikrolinse</strong> von 5 auf 15: Was gewinnst du, und was verlierst du?`,
  fr: r`Faites passer <strong>Pixels sous chaque microlentille</strong> de 5 à 15 : que gagnez-vous et que perdez-vous ?`,
  es: r`Sube <strong>Píxeles bajo cada microlente</strong> de 5 a 15: ¿qué ganas y qué pierdes?` },
// rule
{ of: 'f03dd5c8',
  de: r`\[\Delta x = u\Big(1-\frac{b}{b_r}\Big),\qquad \text{Nachfokussierbereich } |b-b_z| \lesssim N\cdot N_f\cdot p\]
<p>Um auf eine neue Entfernung zu fokussieren, verschiebt man jede Ansicht proportional zu der Stelle im Objektiv, von der aus sie aufgenommen wurde, und addiert alle Ansichten. Mit 9 × 9 Pixeln unter jeder Mikrolinse und einem f/2-Objektiv sieht jede Ansicht das Objektiv bei f/18. Der Bereich, der sich scharf nachfokussieren lässt, ist deshalb neunmal so groß wie die Schärfentiefe eines gewöhnlichen f/2-Fotos mit derselben (verringerten) Auflösung: hier von etwa 0,6 m bis unendlich statt von 1,2 bis 1,6 m.</p>`,
  fr: r`\[\Delta x = u\Big(1-\frac{b}{b_r}\Big),\qquad \text{plage de remise au point } |b-b_z| \lesssim N\cdot N_f\cdot p\]
<p>Pour faire la mise au point à une nouvelle distance, on décale chaque vue en proportion de l’endroit de l’objectif d’où elle regarde, puis on additionne les vues. Avec 9 × 9 pixels sous chaque microlentille et un objectif à f/2, chaque vue voit l’objectif à f/18 ; la plage où l’on peut refaire une mise au point nette vaut donc neuf fois la profondeur de champ d’une photo ordinaire à f/2 de même résolution (réduite) : ici, d’environ 0,6 m à l’infini au lieu de 1,2 à 1,6 m.</p>`,
  es: r`\[\Delta x = u\Big(1-\frac{b}{b_r}\Big),\qquad \text{rango de reenfoque } |b-b_z| \lesssim N\cdot N_f\cdot p\]
<p>Para enfocar a una distancia nueva, cada vista se desplaza en proporción al lugar del objetivo desde el que miraba, y se suman todas las vistas. Con 9 × 9 píxeles bajo cada microlente y un objetivo f/2, cada vista ve el objetivo a f/18, así que el rango que se puede reenfocar con nitidez es nueve veces la profundidad de campo de una fotografía corriente a f/2 con la misma resolución (reducida): aquí, de unos 0,6 m al infinito en vez de 1,2 a 1,6 m.</p>` },
// rule, limits
{ of: 'f18751e1',
  de: 'Ein dünnes Hauptobjektiv; ideale Mikrolinsen, deren Blendenzahl zu der des Hauptobjektivs passt, sodass sich ihre Bilder der Blende gerade berühren; ein Strahl pro Pixel durch die Mitte seines Objektivteils; eine Szene aus flachen Tafeln ohne Beleuchtung. Das Nachfokussieren verschiebt die Ansichten, vernachlässigt aber die leichte Änderung des Abbildungsmaßstabs zwischen den Fokusebenen; keine Beugung (in echten Lichtfeldkameras begrenzt die Beugung an den Mikrolinsen N).',
  fr: 'Objectif principal mince ; microlentilles idéales dont le nombre d’ouverture est égal à celui de l’objectif principal, de sorte que leurs images de l’ouverture se touchent tout juste ; un rayon par pixel, au centre de sa partie de l’objectif ; une scène faite de panneaux plats, sans éclairage. La remise au point décale les vues mais néglige le léger changement de grandissement entre plans de mise au point ; pas de diffraction (dans les vrais appareils à champ lumineux, la diffraction des microlentilles limite N).',
  es: 'Objetivo principal delgado; microlentes ideales cuyo número f coincide con el del objetivo principal, de modo que sus imágenes de la apertura apenas se tocan; un rayo por píxel, por el centro de su parte del objetivo; una escena de tarjetas planas sin iluminación. El reenfoque desplaza las vistas, pero ignora el ligero cambio de aumento entre planos de enfoque; sin difracción (en las cámaras de campo de luz reales, la difracción de las microlentes limita N).' },
// theory, title
{ of: '62e54cbf',
  de: 'Wie das Lichtfeld aufgezeichnet wird',
  fr: 'Enregistrer le champ lumineux',
  es: 'Registrar el campo de luz' },
// theory
{ of: '6ee24c77',
  de: r`<div class="theory-cols"><div>
<h3>Das 4-D-Lichtfeld</h3>
<p>Im freien Raum wird das Licht durch seine Strahldichte entlang jedes Strahls beschrieben, eine Funktion von vier Zahlen: wo ein Strahl zwei Ebenen durchstößt, zum Beispiel die des Hauptobjektivs \((u, v)\) und die des Sensors \((x, y)\). Eine Kamera integriert sie über das Objektiv, \(E(x, y) = \iint L(u, v, x, y)\,du\,dv\), und der Ort des Sensors legt den Fokus fest. Steht ein Mikrolinsenfeld in der Bildebene und der Sensor um die Brennweite einer Mikrolinse dahinter, so ist jede Mikrolinse eine winzige Kamera, die das Hauptobjektiv fotografiert: Das Pixel unter ihr an der Position \((k, l)\) zeichnet nur Licht aus einem Teil \((u_k, v_l)\) der Blendenöffnung auf (Adelson &amp; Wang 1992; Ng et al. 2005).</p>
<h3>Nachfokussieren</h3>
<p>Licht, das in einer Ebene \(b_r\) statt \(b\) zusammenliefe, durchstößt die Sensorebene bei \(x + u(1 - b/b_r)\). Verschiebt man jede Teilapertur-Ansicht um diesen Betrag und addiert alle, so entsteht das Foto, das ein Sensor bei \(b_r\) aufgenommen hätte; im Fourier-Raum ist das ein Schnitt durch das vierdimensionale Spektrum (Ng 2005).</p>
</div><div>
<h3>Der Kompromiss</h3>
<p>Ein Sensor mit \(P\) Pixeln liefert \(P/N^2\) Bildpixel und \(N^2\) Ansichten. Die Öffnung jeder Ansicht ist \(N\)-mal kleiner, also ist sie über einen \(N\)-mal größeren Tiefenbereich scharf, und über diesen Bereich bleibt auch das Nachfokussieren scharf. Lichtfeldkameras geben also Auflösung her und bekommen dafür den Fokus nach der Aufnahme, synthetische Blenden, kleine Änderungen des Blickpunkts und die Tiefe: Die Steigung jeder Linie im Epipolarebenenbild gibt die Tiefe des betreffenden Punktes an (Bolles, Baker &amp; Marimont 1987).</p>
<h3>In der Praxis</h3>
<p>Aus der ersten plenoptischen Handkamera (Ng et al. 2005) gingen Kameras für Verbraucher hervor. Industrielle Lichtfeldkameras messen die Tiefe bei der Prüfung von Werkstücken, und die „fokussierte plenoptische Kamera“ (Lumsdaine &amp; Georgiev 2009) ordnet die Mikrolinsen so an, dass sie Winkelabtastwerte gegen Ortsabtastwerte eintauscht. Smartphone-Kameras mit Dual-Pixel-Sensor zeichnen ein Lichtfeld mit 2 × 1 Ansichten auf: zwei Blicke durch die linke und die rechte Hälfte des Objektivs, die für den Autofokus und die Tiefe im Porträtmodus dienen.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Le champ lumineux à 4 dimensions</h3>
<p>Dans l’espace libre, la lumière est décrite par sa luminance le long de chaque rayon, une fonction de quatre nombres : les points où le rayon traverse deux plans, par exemple l’objectif principal \((u, v)\) et le capteur \((x, y)\). Un appareil l’intègre sur l’objectif, \(E(x, y) = \iint L(u, v, x, y)\,du\,dv\), et la position du capteur fixe la mise au point. Avec une matrice de microlentilles dans le plan image et le capteur placé derrière elle à une distance focale de microlentille, chaque microlentille est un minuscule appareil qui photographie l’objectif principal : le pixel situé sous elle à la position \((k, l)\) n’enregistre que la lumière venue d’une partie \((u_k, v_l)\) de l’ouverture (Adelson &amp; Wang 1992 ; Ng et al. 2005).</p>
<h3>La remise au point</h3>
<p>La lumière qui convergerait dans un plan \(b_r\) au lieu de \(b\) traverse le plan du capteur en \(x + u(1 - b/b_r)\). En décalant d’autant chaque vue de sous-ouverture et en les additionnant, on obtient la photo qu’aurait prise un capteur placé en \(b_r\) ; dans le domaine de Fourier, c’est une coupe du spectre à 4 dimensions (Ng 2005).</p>
</div><div>
<h3>Le compromis</h3>
<p>Un capteur de \(P\) pixels donne \(P/N^2\) pixels d’image et \(N^2\) vues. Chaque vue a une ouverture \(N\) fois plus petite ; elle est donc nette sur une profondeur \(N\) fois plus grande, et la remise au point reste nette sur toute cette plage. Les appareils à champ lumineux dépensent ainsi de la résolution pour obtenir la mise au point après la prise de vue, des ouvertures synthétiques, de petits changements de point de vue et la profondeur : la pente de chaque ligne de l’image du plan épipolaire donne la profondeur du point correspondant (Bolles, Baker &amp; Marimont 1987).</p>
<h3>En pratique</h3>
<p>Le premier appareil plénoptique portatif (Ng et al. 2005) a conduit à des appareils grand public ; les caméras industrielles à champ lumineux mesurent la profondeur pour le contrôle qualité, et la « caméra plénoptique focalisée » (Lumsdaine &amp; Georgiev 2009) place les microlentilles de façon à échanger des échantillons angulaires contre des échantillons spatiaux. Les téléphones dont le capteur a des pixels doubles enregistrent un champ lumineux de 2 × 1 : deux vues, par les moitiés gauche et droite de l’objectif, utilisées pour l’autofocus et la profondeur en mode portrait.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>El campo de luz en 4-D</h3>
<p>En el espacio libre, la luz se describe por su radiancia a lo largo de cada rayo, una función de cuatro números: dónde cruza el rayo dos planos, por ejemplo el objetivo principal \((u, v)\) y el sensor \((x, y)\). Una cámara la integra sobre el objetivo, \(E(x, y) = \iint L(u, v, x, y)\,du\,dv\), y la posición del sensor fija el enfoque. Con una matriz de microlentes en el plano imagen y el sensor detrás, a una distancia focal de microlente, cada microlente es una cámara diminuta que fotografía el objetivo principal: el píxel situado bajo ella en la posición \((k, l)\) registra solo la luz de una parte \((u_k, v_l)\) de la apertura (Adelson &amp; Wang 1992; Ng et al. 2005).</p>
<h3>Reenfocar</h3>
<p>La luz que convergería en un plano \(b_r\) en vez de \(b\) cruza el plano del sensor en \(x + u(1 - b/b_r)\). Al desplazar en esa cantidad cada vista de subapertura y sumarlas se obtiene la fotografía que habría tomado un sensor situado en \(b_r\); en el dominio de Fourier es un corte a través del espectro 4-D (Ng 2005).</p>
</div><div>
<h3>El compromiso</h3>
<p>Un sensor de \(P\) píxeles da \(P/N^2\) píxeles de imagen y \(N^2\) vistas. Cada vista tiene una apertura \(N\) veces menor, así que es nítida en una profundidad \(N\) veces mayor, y el reenfoque sigue siendo nítido en todo ese rango. Las cámaras de campo de luz gastan, pues, resolución para conseguir el enfoque después del disparo, aperturas sintéticas, pequeños cambios del punto de vista y la profundidad: la pendiente de cada línea en la imagen del plano epipolar es la profundidad de ese punto (Bolles, Baker &amp; Marimont 1987).</p>
<h3>En la práctica</h3>
<p>La primera cámara plenóptica de mano (Ng et al. 2005) dio lugar a cámaras de consumo; las cámaras industriales de campo de luz miden la profundidad en tareas de inspección, y la «cámara plenóptica enfocada» (Lumsdaine &amp; Georgiev 2009) coloca las microlentes de forma que se cambian muestras angulares por muestras espaciales. Las cámaras de móvil con sensores de doble píxel registran un campo de luz de 2 × 1: dos vistas a través de las mitades izquierda y derecha del objetivo, que se usan para el autoenfoque y la profundidad en los retratos.</p>
</div></div>` },
];
