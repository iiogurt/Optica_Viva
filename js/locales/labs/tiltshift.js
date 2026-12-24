// Tilt–shift & Scheimpflug: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: '379a786b',
  de: r`<p>Normalerweise stehen Sensor und Objektiv parallel. Die scharfe Zone ist dann eine flache Wand, die der Kamera gegenübersteht. Neige das Objektiv um ein paar Grad, und diese Wand kippt um: Sie kann am Boden entlang liegen, sodass Blumen zu deinen Füßen und ferne Berge zugleich scharf sind, sogar bei weit offener Blende.</p>
<p>Neigst du es in die andere Richtung, schneidet die scharfe Zone steil durch die Szene, und nur ein schmaler Streifen bleibt scharf. Eine echte Stadt sieht dann wie ein Modell aus, weil wir so wenig Schärfentiefe mit winzigen Dingen aus nächster Nähe verbinden. <strong>Verschiebst</strong> du das Objektiv dagegen nach oben, kann die Kamera waagerecht bleiben, und die Wände hoher Gebäude bleiben senkrecht.</p>`,
  fr: r`<p>D’habitude, le capteur et l’objectif sont parallèles, et la zone de netteté est un mur plat face à l’appareil. Inclinez l’objectif de quelques degrés et ce mur bascule : il peut se coucher le long du sol, et des fleurs à vos pieds sont alors nettes en même temps que des montagnes lointaines, même à grande ouverture.</p>
<p>Inclinez-le dans l’autre sens et la zone nette coupe la scène presque à la verticale, en ne laissant nette qu’une mince bande. Une vraie ville ressemble alors à une maquette, car nous associons une netteté aussi peu profonde à des choses minuscules vues de tout près. <strong>Décaler</strong> l’objectif vers le haut permet au contraire de garder l’appareil horizontal, et les murs des hauts bâtiments restent verticaux.</p>`,
  es: r`<p>Normalmente el sensor y el objetivo están paralelos, así que la zona nítida es una pared plana frente a la cámara. Inclina el objetivo unos grados y esa pared se vuelca: puede quedar tendida a lo largo del suelo, de modo que las flores a tus pies y las montañas lejanas salen nítidas a la vez, incluso con una apertura grande.</p>
<p>Inclínalo hacia el otro lado y la zona nítida corta la escena casi en vertical y deja nítida solo una banda fina. Una ciudad de verdad parece entonces una maqueta, porque asociamos una zona nítida tan estrecha con cosas diminutas vistas de cerca. En cambio, <strong>desplazar</strong> el objetivo hacia arriba permite que la cámara siga horizontal, y así las paredes de los edificios altos se mantienen verticales.</p>` },
// try 1
{ of: '5dd4ce20',
  de: r`Stelle die Objektivneigung auf <strong>0°</strong> und dann langsam auf <strong>−3°</strong>: Die Schärfeebene schwenkt hinunter auf den Boden.`,
  fr: r`Réglez la bascule sur <strong>0°</strong>, puis lentement sur <strong>−3°</strong> : le plan de netteté descend se coucher sur le sol.`,
  es: r`Pon el basculamiento en <strong>0°</strong> y luego llévalo despacio a <strong>−3°</strong>: el plano de enfoque baja hasta el suelo.` },
// try 2
{ of: 'f3399c87',
  de: r`Geh zurück auf <strong>+8°</strong> bei f/2,8 und sieh dir die Stadt an: Ein schmaler schräger Streifen ist scharf, und die Szene wirkt wie eine Miniatur.`,
  fr: r`Revenez à <strong>+8°</strong> à f/2,8 et regardez la ville : une mince bande oblique est nette et la scène ressemble à une miniature.`,
  es: r`Vuelve a <strong>+8°</strong> a f/2,8 y mira la ciudad: una banda diagonal fina queda nítida y la escena parece una miniatura.` },
// try 3
{ of: 'f15b767b',
  de: r`Wähle <strong>Shift</strong>, stelle die Objektivverschiebung auf 0 und neige die ganze Kamera nach oben: Das Gebäude kippt nach hinten. Richte die Kamera dann waagerecht aus und nimm stattdessen den Shift.`,
  fr: r`Choisissez <strong>Décentrement</strong>, mettez le décentrement de l’objectif à 0 et inclinez tout l’appareil vers le haut : le bâtiment penche en arrière. Remettez ensuite l’appareil à l’horizontale et utilisez plutôt le décentrement.`,
  es: r`Elige <strong>Descentramiento</strong>, pon el descentramiento del objetivo en 0 e inclina toda la cámara hacia arriba: el edificio se inclina hacia atrás. Después nivela la cámara y usa en su lugar el descentramiento.` },
// rule
{ of: '31d1183b',
  de: r`\[J = \frac{f}{\sin\alpha}\]
<p>Die <strong>Drehachsenregel</strong>: Neigt man ein Objektiv der Brennweite \(f\) um den Winkel \(\alpha\), so schwenkt die Schärfeebene um eine Linie im Abstand \(J\) vom Objektiv, wie um ein Scharnier. Fokussieren dreht die Ebene nur um diese Linie. Damit die Schärfe am Boden entlang liegt, braucht eine Kamera in 1,5 m Höhe mit einem 24-mm-Objektiv \(\sin\alpha = 24/1500\): eine Neigung von nur 0,9°. Kleine Neigungen bewirken viel.</p>`,
  fr: r`\[J = \frac{f}{\sin\alpha}\]
<p>La <strong>règle de la charnière</strong> : incliner d’un angle \(\alpha\) un objectif de focale \(f\) fait pivoter le plan de netteté autour d’une ligne située à la distance \(J\) de l’objectif. La mise au point ne fait que tourner le plan autour de cette ligne. Pour coucher la netteté le long du sol depuis un appareil à 1,5 m de hauteur avec un 24 mm, il faut \(\sin\alpha = 24/1500\) : une bascule de seulement 0,9°. De petites bascules font beaucoup.</p>`,
  es: r`\[J = \frac{f}{\sin\alpha}\]
<p>La <strong>regla de la bisagra</strong>: inclinar un ángulo \(\alpha\) un objetivo de distancia focal \(f\) hace que el plano de enfoque pivote alrededor de una línea situada a la distancia \(J\) del objetivo. Enfocar solo hace girar el plano alrededor de esa línea. Para tender el enfoque a lo largo del suelo con una cámara a 1,5 m de altura y un objetivo de 24 mm, hace falta \(\sin\alpha = 24/1500\): una inclinación de solo 0,9°. Las inclinaciones pequeñas hacen mucho.</p>` },
// rule, limits
{ of: 'bc1b5bb8',
  de: 'Für eine dünne Linse gilt sie exakt. Bei einem echten Objektiv werden die Abstände von seinen Hauptebenen aus gemessen, und ein Abbildungsmaßstab der Pupillen ungleich 1 verschiebt die Drehachse ein wenig. Die scharfe Zone ist ein Keil, der sich von der Drehachse weg öffnet, keine Platte gleicher Dicke. Nahe Objekte haben deshalb weniger Schärfentiefe als ferne.',
  fr: 'Elle est exacte pour une lentille mince. Dans un vrai objectif, les distances se mesurent à partir des plans principaux, et un grandissement pupillaire différent de 1 déplace légèrement la ligne charnière. La zone nette est un coin qui s’ouvre en s’éloignant de la charnière, et non une tranche d’épaisseur constante : les objets proches ont donc moins de profondeur que les lointains.',
  es: 'Es exacta para una lente delgada. En un objetivo real las distancias se miden desde sus planos principales, y un aumento pupilar distinto de 1 desplaza un poco la línea de la bisagra. La zona nítida es una cuña que se abre al alejarse de la bisagra, no una losa, así que los objetos cercanos tienen menos profundidad que los lejanos.' },
// theory, title
{ of: '8e63789b',
  de: 'Das Scheimpflug-Prinzip',
  fr: 'Le principe de Scheimpflug',
  es: 'El principio de Scheimpflug' },
// theory
{ of: '8073b66a',
  de: r`<div class="theory-cols"><div>
<h3>Drei Ebenen, eine Gerade</h3>
<p>Eine dünne Linse bildet jede Objektebene auf eine Bildebene ab. Ein projektives Argument (über Kollineationen) zeigt, dass sich Objektebene, Linsenebene und Bildebene immer in einer gemeinsamen Geraden schneiden. Das ist die Regel von Scheimpflug aus dem Jahr 1904; Carpentier und Desargues kannten sie allerdings schon früher. Neigt man das Objektiv um \(\alpha\) gegen den Sensor, so schwenkt die Schärfeebene um diese Gerade. Hier wird sie exakt berechnet: Sensorpunkte werden mit \(1/u + 1/u' = 1/f\) entlang der geneigten Achse durch die geneigte dünne Linse zurück abgebildet.</p>
<h3>Die Drehachsenregel</h3>
<p>Merklingers Drehachsenregel („hinge rule“) legt fest, worum die Schärfeebene schwenkt. Sie geht immer durch die Gerade, die parallel zum Sensor in der vorderen Brennebene liegt, im Abstand</p>
\[J = \frac{f}{\sin\alpha}\]
<p>vom Objektiv. Neu zu fokussieren dreht die Schärfeebene um diese Achse; die Neigung zu ändern verschiebt die Achse. Landschaftsfotografen neigen das Objektiv nach vorn, damit die Schärfeebene von den nahen Blumen bis zum Horizont am Boden entlang liegt, sogar bei f/8.</p>
</div><div>
<h3>Der Schärfentiefe-Keil</h3>
<p>Die Nah- und die Ferngrenze der Schärfentiefe sind die konjugierten Ebenen zu Ebenen parallel zum Sensor im Abstand \(\pm Nc\). Auch sie gehen durch die Drehachse. Die Schärfentiefe wird so zu einem Keil, der sich von der Kamera weg öffnet; in der Seitenansicht ist er grün schattiert. Eine Neigung in Gegenrichtung stellt die Schärfeebene nahezu senkrecht zum Boden. In einer Szene, die sich in die Tiefe erstreckt, bleibt dann nur ein schmaler Streifen scharf. Weil wir eine so geringe Schärfentiefe mit Nahaufnahmen kleiner Objekte verbinden, liest das Gehirn die Szene als <em>Miniatur</em>. Das Rendering berechnet für jedes Pixel den wahren Defokus durch das geneigte Objektiv. Dann überblendet es einen Stapel von Bildern, die mit exakten Kernen aus gleichmäßig hellen Scheiben (Pillbox) unscharf gemacht wurden, der geometrischen PSF des Defokus.</p>
<h3>Shift und stürzende Linien</h3>
<p>Richtet man eine Kamera nach oben, so ist der Sensor gegen die Gebäudefassade geneigt. Deren Senkrechte laufen dann auf einen Fluchtpunkt zu: die stürzenden Linien. Bleibt die Kamera waagerecht, bleibt der Sensor parallel zur Fassade, und die Senkrechten bleiben parallel. Ein <strong>Shift</strong>-Objektiv schiebt dann das Sensorfenster innerhalb eines größeren Bildkreises (etwa 60–80 mm bei Vollformat-Shift-Objektiven) nach oben, um die Spitze des Gebäudes einzuschließen. Schiebt man hier bei waagerechter Kamera den Shift-Regler hoch, kommt die Fassade ohne jedes Zusammenlaufen ins Bild. Die Architekturfotografie und jede Großformatkamera seit dem 19. Jahrhundert beruhen darauf.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Trois plans, une droite</h3>
<p>Une lentille mince associe à tout plan objet un plan image. Un argument projectif (par collinéation) montre que le plan objet, le plan de la lentille et le plan image se coupent toujours suivant une même droite. C’est la règle de Scheimpflug de 1904, même si Carpentier et Desargues la connaissaient auparavant. Incliner l’objectif de \(\alpha\) par rapport au capteur fait donc pivoter le plan de netteté autour de cette droite. Il est calculé ici exactement, en ramenant des points du capteur à travers la lentille mince inclinée avec \(1/u + 1/u' = 1/f\) le long de l’axe incliné.</p>
<h3>La règle de la charnière</h3>
<p>La règle de la charnière de Merklinger fixe l’endroit autour duquel pivote le plan de netteté. Celui-ci passe toujours par la droite parallèle au capteur contenue dans le plan focal objet, à la distance</p>
\[J = \frac{f}{\sin\alpha}\]
<p>de l’objectif. Refaire la mise au point fait tourner le plan de netteté autour de cette charnière, et changer la bascule déplace la charnière. Les photographes de paysage basculent l’objectif vers l’avant pour que le plan de netteté suive le sol, des fleurs proches jusqu’à l’horizon, même à f/8.</p>
</div><div>
<h3>Le coin de profondeur de champ</h3>
<p>Les limites proche et lointaine de la profondeur de champ sont les conjugués de plans parallèles au capteur situés à \(\pm Nc\). Elles passent elles aussi par la ligne charnière, si bien que la profondeur de champ devient un coin qui s’ouvre en s’éloignant de l’appareil, ombré en vert dans la vue de côté. Une bascule inverse place le plan de netteté presque perpendiculairement au sol. Seule une bande étroite d’une scène en profondeur reste nette. Comme nous associons une profondeur de champ aussi faible à des gros plans de petits objets, le cerveau lit la scène comme une <em>miniature</em>. Le rendu calcule pour chaque pixel la vraie défocalisation à travers l’objectif incliné, puis fond ensemble une pile d’images rendues floues par des noyaux exacts en disque uniforme (« pillbox »), la FEP géométrique de la défocalisation.</p>
<h3>Décentrement et fuyantes</h3>
<p>Pointer un appareil vers le haut incline le capteur par rapport à la façade d’un bâtiment. Ses verticales convergent alors vers un point de fuite : c’est l’effet trapèze. Garder l’appareil horizontal garde le capteur parallèle à la façade, et les verticales restent parallèles. Un objectif à <strong>décentrement</strong> fait alors glisser la fenêtre du capteur vers le haut dans un cercle image plus grand (environ 60–80 mm pour les objectifs à décentrement plein format), pour inclure le sommet du bâtiment. Ici, monter le curseur de décentrement avec une inclinaison nulle cadre la façade sans aucune convergence. La photographie d’architecture, et toutes les chambres photographiques depuis le XIXe siècle, reposent là-dessus.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Tres planos, una recta</h3>
<p>Una lente delgada lleva todo plano objeto a un plano imagen. Un argumento proyectivo (por colineación) muestra que el plano objeto, el plano de la lente y el plano imagen se cortan siempre en una misma recta. Es la regla de Scheimpflug de 1904, aunque Carpentier y Desargues ya la conocían. Inclinar el objetivo un ángulo \(\alpha\) respecto al sensor hace girar por tanto el plano de enfoque alrededor de esa recta. Aquí se calcula de forma exacta, llevando puntos del sensor hacia atrás a través de la lente delgada inclinada con \(1/u + 1/u' = 1/f\) a lo largo del eje inclinado.</p>
<h3>La regla de la bisagra</h3>
<p>La regla de la bisagra de Merklinger fija dónde pivota el plano de enfoque. Este pasa siempre por la recta paralela al sensor contenida en el plano focal anterior, a la distancia</p>
\[J = \frac{f}{\sin\alpha}\]
<p>del objetivo. Reenfocar hace girar el plano de enfoque alrededor de esta bisagra, y cambiar la inclinación mueve la bisagra. Los fotógrafos de paisaje inclinan el objetivo hacia delante para que el plano de enfoque se tienda por el suelo desde las flores cercanas hasta el horizonte, incluso a f/8.</p>
</div><div>
<h3>La cuña de profundidad de campo</h3>
<p>Los límites cercano y lejano de la profundidad de campo son los conjugados de planos paralelos al sensor situados a \(\pm Nc\). También pasan por la línea de la bisagra, así que la profundidad de campo se convierte en una cuña que se abre al alejarse de la cámara, sombreada en verde en la vista lateral. La inclinación inversa deja el plano de enfoque casi perpendicular al suelo. De una escena que se aleja solo queda nítida una banda estrecha. Como asociamos una profundidad de campo tan pequeña con fotografías de cerca de objetos pequeños, el cerebro interpreta la escena como una <em>miniatura</em>. El render calcula el desenfoque real de cada píxel a través del objetivo inclinado y después funde una pila de imágenes desenfocadas con núcleos exactos de disco uniforme («pillbox»), la PSF geométrica del desenfoque.</p>
<h3>Descentramiento y líneas convergentes</h3>
<p>Apuntar una cámara hacia arriba inclina el sensor respecto a la fachada de un edificio. Sus verticales convergen entonces hacia un punto de fuga: es el efecto trapecio. Mantener la cámara nivelada mantiene el sensor paralelo a la fachada, y las verticales siguen paralelas. Un objetivo <strong>descentrable</strong> desliza entonces la ventana del sensor hacia arriba dentro de un círculo de imagen mayor (unos 60–80 mm en los objetivos descentrables de formato completo) para incluir la parte alta del edificio. Aquí, subir el control de descentramiento con inclinación cero encuadra la fachada sin ninguna convergencia. La fotografía de arquitectura, y todas las cámaras de gran formato desde el siglo XIX, dependen de esto.</p>
</div></div>` },
];
