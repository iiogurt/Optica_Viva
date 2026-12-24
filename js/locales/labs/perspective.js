// Perspective & distortion: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: '1966831b',
  de: r`<p>Je weiter etwas entfernt ist, desto kleiner sieht es aus. Diese einfache Tatsache ist die ganze Perspektive: Wie groß eine Nase neben den Ohren wirkt oder ein Berg neben einem Menschen, hängt nur davon ab, <strong>wo die Kamera steht</strong>.</p>
<p>Ein Selfie aus Armlänge lässt die Nase groß wirken, weil sie deutlich näher am Objektiv ist als die Ohren. Geh zurück und fülle das Bild mit einem längeren Objektiv wieder aus, und das Gesicht sieht natürlich aus. Das längere Objektiv hat nichts flach gemacht; das war der Abstand. <strong>Verzeichnung</strong> ist etwas anderes: Ein Objektiv biegt gerade Linien, weil es von seiner idealen Abbildung abweicht.</p>`,
  fr: r`<p>Plus les choses sont loin, plus elles paraissent petites. Toute la perspective tient dans ce simple fait : la taille d’un nez à côté des oreilles, ou d’une montagne à côté d’une personne, ne dépend que de <strong>l’endroit où se trouve l’appareil</strong>.</p>
<p>Un selfie à bout de bras fait paraître le nez gros parce qu’il est nettement plus près de l’objectif que les oreilles. Reculez et prenez un objectif plus long pour remplir de nouveau l’image : le visage paraît naturel. L’objectif plus long n’a rien aplati ; c’est la distance qui l’a fait. La <strong>distorsion</strong> est autre chose : un objectif qui courbe les lignes droites parce qu’il s’écarte de sa projection idéale.</p>`,
  es: r`<p>Cuanto más lejos están las cosas, más pequeñas se ven. Ese hecho tan simple es toda la perspectiva: lo grande que parece una nariz junto a las orejas, o una montaña junto a una persona, depende solo de <strong>dónde está la cámara</strong>.</p>
<p>Un selfi con el brazo extendido hace que la nariz parezca grande porque está bastante más cerca del objetivo que las orejas. Da unos pasos atrás, usa un objetivo más largo para volver a llenar el encuadre, y la cara se ve natural. El objetivo más largo no ha aplanado nada; lo ha hecho la distancia. La <strong>distorsión</strong> es otra cosa: un objetivo que curva las líneas rectas porque no sigue su proyección ideal.</p>` },
// try 1
{ of: 'f456ada7',
  de: r`Halte das Gesicht gleich groß und bewege die Kamera von <strong>0,3 m</strong> auf <strong>3 m</strong>: Der Hintergrund wächst, und die Nase schrumpft wieder auf ihre normale Größe.`,
  fr: r`Gardez le visage à la même taille et déplacez l’appareil de <strong>0,3 m</strong> à <strong>3 m</strong> : l’arrière-plan grandit et le nez retrouve sa taille normale.`,
  es: r`Con el tamaño de la cara bloqueado, lleva la cámara de <strong>0,3 m</strong> a <strong>3 m</strong>: el fondo crece y la nariz vuelve a su tamaño normal.` },
// try 2
{ of: '931d3317',
  de: r`Schalte <strong>Das Gesicht gleich groß halten</strong> aus und ändere nur die Brennweite: Alles wird gemeinsam größer oder kleiner, nichts ändert seine Form.`,
  fr: r`Désactivez <strong>Garder le visage à la même taille</strong> et ne changez que la focale : tout change d’échelle ensemble, rien ne change de forme.`,
  es: r`Desactiva <strong>Mantener la cara del mismo tamaño</strong> y cambia solo la distancia focal: todo cambia de escala a la vez, nada cambia de forma.` },
// try 3
{ of: '0f53c629',
  de: r`Wähle die Voreinstellung <strong>Tonnenförmig</strong> und dann <strong>Kissenförmig</strong>: Gerade Linien nahe dem Rand wölben sich erst nach außen, dann nach innen.`,
  fr: r`Choisissez le préréglage <strong>En barillet</strong>, puis <strong>En coussinet</strong> : les lignes droites près des bords se courbent vers l’extérieur, puis vers l’intérieur.`,
  es: r`Elige el preajuste <strong>De barril</strong> y luego <strong>De cojín</strong>: las líneas rectas cercanas a los bordes se curvan hacia fuera y después hacia dentro.` },
// rule
{ of: '38d3cfec',
  de: r`\[\frac{\text{Größe}_1}{\text{Größe}_2} = \frac{\text{Abstand}_2}{\text{Abstand}_1}\]
<p>Die scheinbare Größe ist umgekehrt proportional zum Abstand. Aus 50 cm sind die Ohren eines Gesichts etwa 0,51 m vom Objektiv entfernt und die Nasenspitze 0,39 m. Die Nase wird also im Verhältnis zu den Ohren 30 % größer abgebildet als aus weiter Ferne. Aus 3 m sinkt der Unterschied auf 4 %. Darum gehen Porträtfotografen weiter zurück und verwenden Objektive von 85 bis 135 mm.</p>`,
  fr: r`\[\frac{\text{taille}_1}{\text{taille}_2} = \frac{\text{distance}_2}{\text{distance}_1}\]
<p>La taille apparente est inversement proportionnelle à la distance. À 50 cm, les oreilles d’un visage sont à environ 0,51 m de l’objectif et le bout du nez à 0,39 m : le nez est donc rendu 30 % plus grand par rapport aux oreilles que dans une vue lointaine. À 3 m, l’écart tombe à 4 %. C’est pourquoi les portraitistes reculent et utilisent des objectifs de 85 à 135 mm.</p>`,
  es: r`\[\frac{\text{tamaño}_1}{\text{tamaño}_2} = \frac{\text{distancia}_2}{\text{distancia}_1}\]
<p>El tamaño aparente es inversamente proporcional a la distancia. Desde 50 cm, las orejas de una cara están a unos 0,51 m del objetivo y la punta de la nariz a 0,39 m, así que la nariz sale un 30 % más grande respecto a las orejas que en una vista lejana. Desde 3 m la diferencia baja al 4 %. Por eso los retratistas se alejan y usan objetivos de 85 a 135 mm.</p>` },
// rule, limits
{ of: '1bb507b6',
  de: 'Für eine Lochkamera (Zentralprojektion) gilt das exakt. Es sagt nichts über die Verzeichnung, die Punkte von dort wegschiebt, wo das Lochkameramodell sie hinsetzt. Es berücksichtigt auch nicht, wie das Bild betrachtet wird: Ein Foto sieht natürlich aus, wenn der Betrachtungsabstand gleich der Brennweite mal dem Vergrößerungsfaktor ist.',
  fr: 'C’est exact pour un sténopé (projection centrale). Cela ne dit rien de la distorsion, qui écarte les points de l’endroit où le modèle du sténopé les place. Cela ne tient pas compte non plus de la façon dont on regarde l’image : une photo paraît naturelle vue à une distance égale à la focale multipliée par l’agrandissement.',
  es: 'Es exacto para una cámara estenopeica (proyección central). No dice nada sobre la distorsión del objetivo, que aparta los puntos del lugar donde los coloca el modelo estenopeico. Tampoco tiene en cuenta cómo se mira la imagen: una fotografía se ve natural desde una distancia igual a la distancia focal multiplicada por la ampliación.' },
// theory, title
{ of: 'e89b0bc4',
  de: 'Projektionsgeometrie und Verzeichnung',
  fr: 'Géométrie de la projection et distorsion',
  es: 'Geometría de la proyección y distorsión' },
// theory
{ of: 'e3171331',
  de: r`<div class="theory-cols"><div>
<h3>Perspektive ist Standort</h3>
<p>Eine rektilineare Kamera bildet einen Punkt in der Tiefe \(z\) auf die Bildhöhe \(y' = f\,y/z\) ab. Das <em>Verhältnis</em> der Größen zweier Objekte in den Tiefen \(z_1, z_2\) ist daher \(z_2/z_1\), unabhängig von \(f\). Die Brennweite skaliert das ganze Bild gleichmäßig und ändert nur, wie viel davon auf den Sensor fällt. Schneidet man ein Weitwinkelbild zu, erhält man genau das Telebild vom selben Standort.</p>
<p>Bei einem Gesicht liegt die Nasenspitze etwa 12 cm näher als die Ohren. Aus 0,5 m wird die Nase deshalb im Verhältnis zu den Ohren etwa 30 % zu groß abgebildet; aus 3 m beträgt der Unterschied etwa 4 %. Darum fotografiert man Porträts aus 1,5 bis 3 m: Am besten kennen wir Gesichter aus Gesprächsabstand. Der <strong>Dolly-Zoom</strong> (der <i>Vertigo</i>-Effekt von Hitchcock) bewegt die Kamera und zoomt dabei so, dass das Motiv gleich groß bleibt. So ändert sich nur die Perspektive, und der Hintergrund scheint zu atmen.</p>
<h3>Verdichtung</h3>
<p>Die „Tele-Verdichtung“ ist dasselbe Gesetz. Aus großer Entfernung beträgt das Tiefenverhältnis von Objekten bei 4 und 16 m nur \((d+16)/(d+4)\). Dieses Verhältnis geht mit wachsendem \(d\) gegen 1; der Hintergrund ragt groß auf, und die Säulen rücken zusammen.</p>
</div><div>
<h3>Verzeichnung: das Brown-Conrady-Modell</h3>
<p>Verzeichnung ist eine Abweichung von der beabsichtigten Abbildung (hier der gnomonischen, \(r = f\tan\theta\)). Sie ist der Seidel-Term \(W_{311}\) mit seinen höheren Ordnungen. Browns Modell (1966) schreibt sie in normierten Bildkoordinaten als radiale Reihe plus Dezentrierungsterme:</p>
\[x_d = x(1 + k_1r^2 + k_2r^4 + k_3r^6) + 2p_1xy + p_2(r^2 + 2x^2).\]
<p>\(k_1<0\) ergibt <strong>tonnenförmige</strong> Verzeichnung, typisch für Weitwinkelzooms, bei denen die Blende hinter der negativen Frontgruppe liegt. \(k_1>0\) ergibt <strong>kissenförmige</strong> Verzeichnung, typisch für Telezooms. Haben \(k_1, k_2\) entgegengesetzte Vorzeichen, entsteht <strong>wellenförmige</strong> Verzeichnung: in der Mitte tonnen- und am Rand kissenförmig. Sie kommt bei asphärischen Retrofokus-Konstruktionen vor. Die \(p\)-Terme stammen von verkippten oder dezentrierten Elementen, die bei den Fertigungstoleranzen immer übrig bleiben.</p>
<h3>TV-Verzeichnung und Korrektur</h3>
<p>Die Industrie gibt die „TV-Verzeichnung“ (SMIA) an: die Durchbiegung der oberen Bildkante, \((h_\text{corner} - h_\text{mid})/(2h)\). Die Softwarekorrektur kehrt das Modell durch Fixpunktiteration um, \(\mathbf x_{n+1} = \mathbf x_d - \Delta(\mathbf x_n)\). Das Neuabtasten streckt die Ecken und kostet dort Auflösung; Objektivprofile in Kameras sind deshalb ein Kompromiss des Entwurfs. Photogrammetrie und Computer Vision schätzen \(k_i, p_i\) mit der Schachbrettkalibrierung nach Zhang. Durchmusterungsteleskope passen dieselben Polynome an Sternpositionen an, um in der Astrometrie Millibogensekunden zu erreichen.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>La perspective, c’est la position</h3>
<p>Un appareil rectilinéaire envoie un point situé à la profondeur \(z\) à la hauteur d’image \(y' = f\,y/z\). La taille <em>relative</em> de deux objets aux profondeurs \(z_1, z_2\) est donc \(z_2/z_1\), indépendamment de \(f\). La focale change uniformément l’échelle de toute l’image et ne modifie que la part qui tombe sur le capteur. Recadrer une image au grand-angle donne exactement la photo au téléobjectif prise du même endroit.</p>
<p>Sur un visage, le bout du nez est environ 12 cm plus près que les oreilles. À 0,5 m, le nez est donc grossi d’environ 30 % de trop par rapport aux oreilles, alors qu’à 3 m l’écart est d’environ 4 %. C’est pourquoi on fait les portraits entre 1,5 et 3 m : c’est à distance de conversation que nous connaissons le mieux les visages. Le <strong>travelling compensé</strong> (l’effet <i>Vertigo</i> de Hitchcock) déplace la caméra tout en zoomant pour garder le sujet constant : seule la perspective change, et l’arrière-plan semble respirer.</p>
<h3>Compression</h3>
<p>La « compression du téléobjectif » relève de la même loi. De très loin, le rapport des profondeurs d’objets situés à 4 et 16 m n’est que de \((d+16)/(d+4)\). Ce rapport tend vers 1 quand \(d\) augmente : l’arrière-plan paraît immense et les piliers se tassent.</p>
</div><div>
<h3>Distorsion de l’objectif : le modèle de Brown-Conrady</h3>
<p>La distorsion est un écart par rapport à la projection visée (ici gnomonique, \(r = f\tan\theta\)). C’est le terme de Seidel \(W_{311}\) et ses ordres supérieurs. Le modèle de Brown (1966) l’écrit, en coordonnées d’image normalisées, comme une série radiale plus des termes de décentrement :</p>
\[x_d = x(1 + k_1r^2 + k_2r^4 + k_3r^6) + 2p_1xy + p_2(r^2 + 2x^2).\]
<p>\(k_1<0\) donne une distorsion <strong>en barillet</strong>, typique des zooms grand-angle, où le diaphragme se trouve derrière le groupe avant négatif. \(k_1>0\) donne une distorsion <strong>en coussinet</strong>, typique des zooms télé. Des \(k_1, k_2\) de signes opposés donnent une distorsion <strong>en moustache</strong>, en barillet au centre et en coussinet sur les bords, qui apparaît dans les formules rétrofocus asphériques. Les termes en \(p\) viennent d’éléments inclinés ou décentrés, que les tolérances de fabrication laissent toujours subsister.</p>
<h3>Distorsion TV et correction</h3>
<p>L’industrie indique la « distorsion TV » (SMIA) : la courbure du bord supérieur de l’image, \((h_\text{corner} - h_\text{mid})/(2h)\). La correction logicielle inverse le modèle par itération de point fixe, \(\mathbf x_{n+1} = \mathbf x_d - \Delta(\mathbf x_n)\). Le rééchantillonnage étire les coins et y coûte de la résolution ; c’est pourquoi les profils d’objectif des appareils sont un compromis de conception. La photogrammétrie et la vision par ordinateur estiment \(k_i, p_i\) par l’étalonnage au damier de Zhang. Les télescopes de relevé ajustent les mêmes polynômes aux positions des étoiles pour atteindre une astrométrie à la milliseconde d’arc.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>La perspectiva es la posición</h3>
<p>Una cámara rectilínea lleva un punto situado a la profundidad \(z\) a la altura de imagen \(y' = f\,y/z\). El tamaño <em>relativo</em> de dos objetos a las profundidades \(z_1, z_2\) es por tanto \(z_2/z_1\), independiente de \(f\). La distancia focal cambia la escala de toda la imagen por igual y solo modifica qué parte de ella cae en el sensor. Recortar una imagen de gran angular da exactamente la foto de teleobjetivo hecha desde el mismo lugar.</p>
<p>En una cara, la punta de la nariz está unos 12 cm más cerca que las orejas. A 0,5 m, la nariz sale por tanto alrededor de un 30 % demasiado grande respecto a las orejas, mientras que a 3 m la diferencia es de un 4 %. Por eso los retratos se hacen desde 1,5 a 3 m: las caras las conocemos sobre todo a distancia de conversación. El <strong>efecto vértigo</strong> (el de <i>Vertigo</i>, de Hitchcock) mueve la cámara mientras hace zoom para mantener constante el sujeto, de modo que solo cambia la perspectiva y el fondo parece respirar.</p>
<h3>Compresión</h3>
<p>La «compresión del teleobjetivo» es la misma ley. Desde muy lejos, la relación de profundidades entre objetos a 4 y 16 m es solo \((d+16)/(d+4)\). Esa relación tiende a 1 cuando \(d\) crece, así que el fondo se ve enorme y los pilares se amontonan.</p>
</div><div>
<h3>Distorsión del objetivo: el modelo de Brown-Conrady</h3>
<p>La distorsión es una desviación de la proyección prevista (aquí la gnomónica, \(r = f\tan\theta\)). Es el término de Seidel \(W_{311}\) y sus órdenes superiores. El modelo de Brown (1966) la escribe en coordenadas de imagen normalizadas como una serie radial más unos términos de descentramiento:</p>
\[x_d = x(1 + k_1r^2 + k_2r^4 + k_3r^6) + 2p_1xy + p_2(r^2 + 2x^2).\]
<p>\(k_1<0\) da distorsión <strong>de barril</strong>, típica de los zooms angulares, en los que el diafragma está detrás del grupo frontal negativo. \(k_1>0\) da distorsión <strong>de cojín</strong>, típica de los zooms tele. Si \(k_1, k_2\) tienen signos opuestos, aparece la distorsión <strong>de bigote</strong>, de barril en el centro y de cojín en los bordes, propia de los diseños retrofoco asféricos. Los términos en \(p\) proceden de elementos inclinados o descentrados, que las tolerancias de fabricación siempre dejan.</p>
<h3>Distorsión TV y corrección</h3>
<p>La industria indica la «distorsión TV» (SMIA): la curvatura del borde superior del encuadre, \((h_\text{corner} - h_\text{mid})/(2h)\). La corrección por software invierte el modelo con una iteración de punto fijo, \(\mathbf x_{n+1} = \mathbf x_d - \Delta(\mathbf x_n)\). El remuestreo estira las esquinas y allí cuesta resolución; por eso los perfiles de objetivo de las cámaras son un compromiso de diseño. La fotogrametría y la visión por computador estiman \(k_i, p_i\) con la calibración de tablero de ajedrez de Zhang. Los telescopios de sondeo ajustan los mismos polinomios a las posiciones de las estrellas para alcanzar una astrometría de milisegundos de arco.</p>
</div></div>` },
// check, question
{ of: '7a46ad1f',
  de: 'Mit einem Teleobjektiv sehen die Berge hinter einer Person näher und größer aus. Warum?',
  fr: 'Avec un téléobjectif, les montagnes derrière une personne paraissent plus proches et plus grandes. Pourquoi ?',
  es: 'Con un teleobjetivo, las montañas que hay detrás de una persona parecen más cercanas y más grandes. ¿Por qué?' },
// check, option 1
{ of: 'a3d1fc4b',
  de: 'Das lange Objektiv staucht den Raum dazwischen',
  fr: 'Le long objectif comprime l’espace qui les sépare',
  es: 'El objetivo largo comprime el espacio que hay entre ellas' },
// check, option 2
{ of: '2fa936cc',
  de: 'Die Kamera stand weit weg; das Objektiv wählt nur den Ausschnitt',
  fr: 'Le photographe était loin ; l’objectif ne fait que recadrer',
  es: 'El fotógrafo estaba lejos; el objetivo solo recorta' },
// check, option 3
{ of: '2977e6a0',
  de: 'Teleobjektive vergrößern ferne Dinge stärker als nahe',
  fr: 'Les téléobjectifs grossissent plus les objets lointains que les proches',
  es: 'Los teleobjetivos amplían más los objetos lejanos que los cercanos' },
// check, why
{ of: 'ea10dc6b',
  de: 'Das Größenverhältnis hängt nur davon ab, wo die Kamera steht. Aus großer Entfernung unterscheiden sich die Abstände zur Person und zu den Bergen im Verhältnis weniger, also sehen die Berge neben der Person groß aus. Jedes Objektiv zeigt von dieser Stelle aus, auf denselben Ausschnitt zugeschnitten, genau dasselbe Bild.',
  fr: 'Les tailles relatives ne dépendent que de l’endroit où se trouve l’appareil. De loin, le rapport entre la distance des montagnes et celle de la personne est moins grand, et les montagnes paraissent donc grandes à côté d’elle. N’importe quel objectif, du même endroit et recadré de la même façon, montre exactement la même image.',
  es: 'Los tamaños relativos dependen solo de dónde está la cámara. Desde lejos, las distancias a la persona y a las montañas se diferencian menos en proporción, así que las montañas se ven grandes junto a la persona. Cualquier objetivo, desde ese lugar y recortado al mismo encuadre, muestra exactamente la misma imagen.' },
];
