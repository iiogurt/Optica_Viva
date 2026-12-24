// Stereoscopic 3-D: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: 'ef9ac078',
  de: r`<p>Unsere beiden Augen sehen die Welt von zwei Punkten aus, die 6,5 cm auseinanderliegen, und das Gehirn macht aus den kleinen Unterschieden zwischen den beiden Bildern räumliche Tiefe. Ein 3-D-Film macht dasselbe mit zwei Kameras: Jedes Auge bekommt nur das Bild seiner eigenen Kamera zu sehen, und das Gehirn baut die Tiefe wieder auf.</p>
<p>Aber der Kinosaal ist nicht der Raum, in dem gedreht wurde. Wie weit die Kameras auseinanderstanden, worauf sie gerichtet waren und wie groß die Leinwand ist, entscheidet darüber, wie die Dinge aussehen: natürlich, flach wie Pappe, geschrumpft wie Puppen oder so weit hinter der Leinwand, dass deine Augen nach außen schielen müssten, um sie zu sehen.</p>`,
  fr: r`<p>Nos deux yeux voient le monde depuis deux points distants de 6,5 cm, et le cerveau transforme les petites différences entre les deux images en profondeur. Un film en 3D fait de même avec deux caméras : chaque œil ne reçoit que l’image de sa propre caméra, et le cerveau reconstruit la profondeur.</p>
<p>Mais la salle de cinéma n’est pas le lieu du tournage. L’écart entre les caméras, l’endroit qu’elles visaient et la taille de l’écran décident si les choses paraissent naturelles, plates comme du carton, réduites comme des marionnettes, ou si loin derrière l’écran que vos yeux devraient s’écarter vers l’extérieur pour les voir.</p>`,
  es: r`<p>Nuestros dos ojos ven el mundo desde puntos separados 6,5 cm, y el cerebro convierte las pequeñas diferencias entre las dos imágenes en profundidad. Una película en 3D hace lo mismo con dos cámaras: a cada ojo se le muestra solo la imagen de su propia cámara, y el cerebro reconstruye la profundidad.</p>
<p>Pero la sala de cine no es el lugar donde se rodó la película. Lo separadas que estaban las cámaras, hacia dónde apuntaban y el tamaño de la pantalla deciden si las cosas se ven naturales, planas como el cartón, encogidas como marionetas o tan lejos detrás de la pantalla que tus ojos tendrían que apuntar hacia fuera para verlas.</p>` },
// try 1
{ of: '7a7234c7',
  de: 'Mit einer Rot-Cyan-Brille, oder indem du auf die Farbsäume achtest: Welche Kugel liegt genau auf der Leinwand?',
  fr: 'Avec des lunettes rouge-cyan, ou en regardant les franges de couleur : quelle sphère se trouve sur l’écran ?',
  es: 'Con gafas rojo-cian, o fijándote en los bordes de color: ¿qué esfera está en la pantalla?' },
// try 2
{ of: 'bed193cb',
  de: r`Stelle die <strong>Kameras weiter auseinander</strong>: Ab wann müssten deine Augen für die fernen Kugeln nach außen schielen?`,
  fr: r`<strong>Écartez davantage les caméras</strong> : à partir de quand les sphères lointaines obligent-elles vos yeux à s’écarter vers l’extérieur ?`,
  es: r`<strong>Separa más las cámaras</strong>: ¿a partir de cuándo las esferas lejanas obligan a tus ojos a apuntar hacia fuera?` },
// try 3
{ of: 'ce6c0d19',
  de: r`Behalte dieselbe Aufnahme, aber wechsle den <strong>Bildschirm</strong> vom Telefon zum Kino: Warum ist ein fürs Kino gedrehter Film auf dem Telefon angenehm anzusehen, umgekehrt aber nicht?`,
  fr: r`Gardez le même plan, mais changez d’<strong>écran</strong>, du téléphone au cinéma : pourquoi un film tourné pour le cinéma est-il confortable sur un téléphone, alors que l’inverse n’est pas vrai ?`,
  es: r`Mantén la misma toma, pero cambia la <strong>pantalla</strong> del teléfono al cine: ¿por qué una película rodada para el cine es cómoda en un teléfono, pero no al revés?` },
// rule
{ of: '124c52f3',
  de: r`\[P = \frac{S}{s}\,f\,b\left(\frac1C - \frac1Z\right),\qquad P_\infty < e = 65\ \text{mm}\]
<p>Die Parallaxe des Hintergrunds wächst mit dem Bildschirm: Liegen die beiden Bilder des Hintergrunds auf einer 10 m breiten Kinoleinwand 50 mm auseinander, so sind es auf einem Telefon 0,7 mm. Dort ist das in Ordnung. Dieselbe Aufnahme, fürs Telefon gemacht, bräuchte im Kino dagegen 3,6 m Parallaxe. Daher die Regel: Drehe für die größte Leinwand. Dort muss die Parallaxe des Hintergrunds unter 65 mm bleiben, und die von Gegenständen vor der Leinwand innerhalb von etwa 2 % ihrer Breite.</p>`,
  fr: r`\[P = \frac{S}{s}\,f\,b\left(\frac1C - \frac1Z\right),\qquad P_\infty < e = 65\ \text{mm}\]
<p>La parallaxe de l’arrière-plan croît avec l’écran : un plan dont les deux images de l’arrière-plan sont écartées de 50 mm sur un écran de cinéma de 10 m n’a plus que 0,7 mm d’écart sur un téléphone, ce qui y convient bien ; mais le même plan conçu pour un téléphone demanderait 3,6 m de parallaxe au cinéma. D’où la règle : tournez pour le plus grand écran ; la parallaxe de l’arrière-plan doit y rester sous 65 mm, et celle des objets devant l’écran dans la limite d’environ 2 % de sa largeur.</p>`,
  es: r`\[P = \frac{S}{s}\,f\,b\left(\frac1C - \frac1Z\right),\qquad P_\infty < e = 65\ \text{mm}\]
<p>El paralaje del fondo crece con la pantalla: si las dos imágenes del fondo están separadas 50 mm en una pantalla de cine de 10 m, en un teléfono lo están 0,7 mm. Allí va bien, pero la misma toma hecha para un teléfono necesitaría 3,6 m de paralaje en el cine. De ahí la regla: rueda para la pantalla más grande; en ella el paralaje del fondo debe quedar por debajo de 65 mm, y el de los objetos situados delante de la pantalla, dentro de un 2 % de su anchura, aproximadamente.</p>` },
// rule, limits
{ of: '383c3180',
  de: 'Für ein Publikum in der Mitte, einen Augenabstand von 65 mm und parallele Kameras, deren Bilder zur Konvergenz verschoben werden. Von seitlichen Plätzen aus ist die Szene geschert; bei kleinerem Augenabstand (Kinder) sieht man mehr Tiefe. Die Komfortgrenzen sind Faustregeln, keine Physiologie.',
  fr: 'Pour un public assis au centre, des yeux écartés de 65 mm et des caméras parallèles dont on règle la convergence en décalant les images. Vue des places de côté, la scène est cisaillée ; des yeux plus rapprochés (les enfants) voient plus de profondeur ; les limites de confort sont des règles empiriques, pas de la physiologie.',
  es: 'Para un público sentado en el centro, ojos separados 65 mm y cámaras paralelas cuya convergencia se ajusta desplazando la imagen. Desde los asientos laterales la escena se ve sesgada; con los ojos más juntos (niños) se ve más profundidad; los límites de comodidad son reglas prácticas, no fisiología.' },
// theory, title
{ of: 'c587dbcd',
  de: 'Die Geometrie der Stereoskopie',
  fr: 'La géométrie de la stéréoscopie',
  es: 'La geometría de la estereoscopia' },
// theory
{ of: '99e3dcee',
  de: r`<div class="theory-cols"><div>
<h3>Kameras</h3>
<p>Zwei Kameras mit parallelen Achsen im Abstand \(b\) sehen einen Punkt in der Entfernung \(Z\) mit einem horizontalen Versatz von \(f b/Z\) zwischen ihren Bildern. Verschiebt man die Bilder um \(f b/C\) (horizontale Bildverschiebung), so hat die Ebene bei \(C\) den Versatz null. Auf einer Leinwand, die \(M = S/s\)-mal so breit ist wie der Sensor, beträgt die Parallaxe \(P = M f b(1/C - 1/Z)\): null für die Konvergenzebene, höchstens \(M f b/C\) für unendlich, und davor ohne Grenze.</p>
<h3>Betrachter</h3>
<p>Augen im Abstand \(e\), die aus der Entfernung \(V\) von der Leinwand auf zwei Punkte im Abstand \(P\) blicken, haben Sehlinien, die sich bei \(Z_p = Ve/(e - P)\) schneiden: auf der Leinwand für \(P = 0\), im Unendlichen für \(P = e\) und darüber hinaus nirgends (die Augen müssen divergieren). Negative Parallaxe holt die Dinge vor die Leinwand.</p>
</div><div>
<h3>Form</h3>
<p>Ein kleiner Gegenstand bei \(Z\) erscheint in der Breite mit dem Faktor \(k_w = M f Z_p/(Z V)\) und in der Tiefe mit \(k_d = dZ_p/dZ\) skaliert. Das Verhältnis der beiden, die Rundheit \(\rho = k_d/k_w\), ist 1, wenn Tiefe und Breite zusammenpassen; darunter sehen Gegenstände flach aus (Pappkulisseneffekt), und wenn die Tiefe stimmt, aber \(k_w\) klein ist (große Stereobasis, bei Gegenständen vor der Konvergenzentfernung), wirkt die Szene wie ein Modell (Puppentheatereffekt, im umgekehrten Fall Gigantismus).</p>
<h3>Orthostereoskopie</h3>
<p>Mit \(b = e\), einer Leinwand, die vom Sitzplatz unter demselben Winkel erscheint wie die Szene von der Kamera aus (\(f/s = V/S\)), und Konvergenz bei \(C = V\) ergeben die Formeln \(Z_p = Z\), \(k_w = 1\) und \(\rho = 1\) in jeder Entfernung: Das Publikum sieht die Szene in ihrer wahren Größe und am wahren Ort. Die Schaltfläche stellt dieses Rig ein. In der Praxis wird es selten benutzt, weil es keine Freiheit bei der Wahl des Bildausschnitts lässt.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Les caméras</h3>
<p>Deux caméras d’axes parallèles écartés de \(b\) voient un point à la distance \(Z\) avec un décalage horizontal \(f b/Z\) entre leurs images ; décaler les images de \(f b/C\) (translation horizontale d’image) amène à un décalage nul le plan situé à \(C\). Sur un écran \(M = S/s\) fois plus large que le capteur, la parallaxe vaut \(P = M f b(1/C - 1/Z)\) : nulle pour le plan de convergence, au plus \(M f b/C\) pour l’infini, et sans limite devant.</p>
<h3>Le spectateur</h3>
<p>Des yeux écartés de \(e\), à la distance \(V\) de l’écran, regardent deux points écartés de \(P\) ; leurs lignes de visée se croisent à \(Z_p = Ve/(e - P)\) : sur l’écran pour \(P = 0\), à l’infini pour \(P = e\), et nulle part au-delà (les yeux doivent diverger). Une parallaxe négative fait sortir les choses devant l’écran.</p>
</div><div>
<h3>La forme</h3>
<p>Un petit objet situé à \(Z\) apparaît avec une largeur multipliée par \(k_w = M f Z_p/(Z V)\) et une profondeur multipliée par \(k_d = dZ_p/dZ\). Leur rapport, la rondeur \(\rho = k_d/k_w\), vaut 1 quand la profondeur s’accorde à la largeur ; en dessous de 1, les objets paraissent plats (effet carton), et quand la profondeur est juste mais \(k_w\) petit (une grande base stéréo, pour les objets en deçà de la distance de convergence), la scène ressemble à une maquette (effet de théâtre de marionnettes ; gigantisme dans le cas inverse).</p>
<h3>L’orthostéréoscopie</h3>
<p>Avec \(b = e\), l’écran vu du siège sous le même angle que la scène par la caméra (\(f/s = V/S\)) et la convergence à \(C = V\), les formules donnent \(Z_p = Z\), \(k_w = 1\) et \(\rho = 1\) à toute distance : le public voit la scène à sa taille et à sa place réelles. Le bouton règle ce dispositif ; on l’utilise rarement en pratique, car il ne laisse aucune liberté de cadrage.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Las cámaras</h3>
<p>Dos cámaras de ejes paralelos separados \(b\) ven un punto a la distancia \(Z\) con un desfase horizontal \(f b/Z\) entre sus imágenes; al desplazar las imágenes \(f b/C\) (traslación horizontal de la imagen), el plano situado en \(C\) queda con desfase cero. En una pantalla \(M = S/s\) veces más ancha que el sensor, el paralaje es \(P = M f b(1/C - 1/Z)\): cero para el plano de convergencia, como máximo \(M f b/C\) para el infinito y sin límite por delante.</p>
<h3>El espectador</h3>
<p>Unos ojos separados \(e\), a la distancia \(V\) de la pantalla, miran dos puntos separados \(P\); sus líneas de visión se cruzan en \(Z_p = Ve/(e - P)\): en la pantalla para \(P = 0\), en el infinito para \(P = e\) y en ninguna parte más allá (los ojos tienen que divergir). Un paralaje negativo hace salir las cosas por delante de la pantalla.</p>
</div><div>
<h3>La forma</h3>
<p>Un objeto pequeño situado en \(Z\) aparece con la anchura multiplicada por \(k_w = M f Z_p/(Z V)\) y la profundidad por \(k_d = dZ_p/dZ\). Su cociente, la redondez \(\rho = k_d/k_w\), es 1 cuando la profundidad concuerda con la anchura; por debajo de 1 los objetos se ven planos (efecto cartón), y cuando la profundidad es correcta pero \(k_w\) es pequeño (una distancia interaxial grande, para los objetos más cercanos que la distancia de convergencia) la escena parece una maqueta (efecto de teatro de marionetas; gigantismo en el caso contrario).</p>
<h3>La ortoestereoscopia</h3>
<p>Con \(b = e\), la pantalla vista desde la butaca bajo el mismo ángulo que la escena desde la cámara (\(f/s = V/S\)) y la convergencia en \(C = V\), las fórmulas dan \(Z_p = Z\), \(k_w = 1\) y \(\rho = 1\) a cualquier distancia: el público ve la escena con su tamaño y en su lugar reales. El botón ajusta este sistema; en la práctica se usa poco, porque no deja libertad para encuadrar.</p>
</div></div>` },
];
