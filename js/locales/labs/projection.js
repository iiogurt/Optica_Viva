// Fisheye vs rectilinear: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: 'ae7ffb36',
  de: r`<p>Ein Weitwinkelobjektiv muss einen riesigen Bereich von Richtungen auf ein flaches Rechteck bringen. Wie bei einer flachen Karte der runden Erde kann dabei nicht alles zugleich stimmen. Ein normales (<strong>rektilineares</strong>) Objektiv lässt gerade Linien gerade. Dafür zieht es alles in der Nähe des Randes in die Länge, und es kann nie die volle Hälfte der Welt sehen.</p>
<p>Ein <strong>Fisheye</strong> verzichtet auf gerade Linien und erfasst so 180 Grad oder mehr. Linien biegen sich zu Kurven, aber die Formen am Rand bleiben natürlicher. Jede Art von Fisheye wählt aus, was stimmen soll: Winkel, Flächen oder Abstände von der Mitte.</p>`,
  fr: r`<p>Un objectif grand-angle doit faire tenir un immense éventail de directions sur un rectangle plat. Comme une carte plate de la Terre ronde, il ne peut pas tout respecter à la fois. Un objectif normal (<strong>rectilinéaire</strong>) garde droites les lignes droites, mais il étire pour cela ce qui se trouve près des bords, et il ne peut jamais voir une moitié entière du monde.</p>
<p>Un <strong>fisheye</strong> renonce aux lignes droites pour embrasser 180 degrés ou plus. Les lignes se courbent, mais les formes près du bord restent plus naturelles. Chaque type de fisheye choisit ce qu’il respecte : les angles, les aires ou les distances au centre.</p>`,
  es: r`<p>Un objetivo gran angular tiene que meter un abanico enorme de direcciones en un rectángulo plano y, como un mapa plano de la Tierra redonda, no puede acertar en todo a la vez. Un objetivo normal (<strong>rectilíneo</strong>) mantiene rectas las líneas rectas, pero para ello estira lo que está cerca de los bordes, y nunca puede ver una mitad entera del mundo.</p>
<p>Un <strong>ojo de pez</strong> renuncia a las líneas rectas para abarcar 180 grados o más. Las líneas se curvan, pero las formas cercanas al borde quedan más naturales. Cada tipo de ojo de pez elige qué respeta: los ángulos, las áreas o las distancias al centro.</p>` },
// try 1
{ of: 'b9edbb39',
  de: r`Schalte die <strong>Tissot-Indikatrizen</strong> ein und stelle das rektilineare Objektiv auf 10 mm: Die Kreise nahe den Ecken ziehen sich zu langen Ellipsen.`,
  fr: r`Activez les <strong>indicatrices de Tissot</strong> et réglez l’objectif rectilinéaire sur 10 mm : les cercles proches des coins s’étirent en longues ellipses.`,
  es: r`Activa las <strong>indicatrices de Tissot</strong> y pon el objetivo rectilíneo en 10 mm: los círculos cercanos a las esquinas se estiran hasta formar elipses largas.` },
// try 2
{ of: '9acbb413',
  de: r`Wechsle zu <strong>Stereografisch</strong>: Die Kreise bleiben überall rund, sie werden zum Rand hin nur größer.`,
  fr: r`Passez à <strong>Stéréographique</strong> : les cercles restent ronds partout, ils grandissent seulement vers le bord.`,
  es: r`Cambia a <strong>Estereográfica</strong>: los círculos siguen siendo redondos en todas partes, solo crecen hacia el borde.` },
// try 3
{ of: '062d2845',
  de: r`Wähle <strong>Raumwinkeltreu</strong> bei 8 mm und ändere das <strong>Gieren</strong>: Gerade Säulen werden krumm, aber die Ansicht erfasst eine ganze Halbkugel.`,
  fr: r`Choisissez <strong>Équisolide</strong> à 8 mm et faites varier le <strong>Lacet</strong> : les colonnes droites se courbent, mais la vue couvre un hémisphère entier.`,
  es: r`Elige <strong>Equisólida</strong> a 8 mm y cambia la <strong>Guiñada</strong>: las columnas rectas se curvan, pero la vista abarca un hemisferio entero.` },
// rule
{ of: '20393970',
  de: r`\[r = f\tan\theta\ \ \text{(rektilinear)}\qquad r = 2f\sin\tfrac{\theta}{2}\ \ \text{(raumwinkeltreues Fisheye)}\]
<p>Ein Strahl, der unter dem Winkel \(\theta\) zur Objektivachse einfällt, trifft im Abstand \(r\) von der Bildmitte auf. Weil \(\tan\theta\) bei 90° ins Unendliche wächst, kann ein rektilineares Objektiv nie 180° erfassen. Nahe den Rändern streckt es Objekte nach außen um den Faktor \(1/\cos^2\theta\): 50° neben der Achse sind das 2,4. Ein rektilineares 14-mm-Objektiv erfasst am Vollformat 114° über die Diagonale. Ein raumwinkeltreues 8-mm-Fisheye bildet die ganze Halbkugel in einen Kreis von 22,6 mm Breite ab, der in die 24 mm Höhe des Sensors passt.</p>`,
  fr: r`\[r = f\tan\theta\ \ \text{(rectilinéaire)}\qquad r = 2f\sin\tfrac{\theta}{2}\ \ \text{(fisheye équisolide)}\]
<p>Un rayon qui arrive sous l’angle \(\theta\) par rapport à l’axe de l’objectif tombe à la distance \(r\) du centre de l’image. Comme \(\tan\theta\) tend vers l’infini à 90°, un objectif rectilinéaire ne peut jamais couvrir 180°, et près des bords il étire les objets vers l’extérieur d’un facteur \(1/\cos^2\theta\) : 2,4 fois à 50° de l’axe. En plein format, un 14 mm rectilinéaire couvre 114° en diagonale. Un fisheye équisolide de 8 mm projette tout l’hémisphère dans un cercle de 22,6 mm de large, qui tient dans les 24 mm de hauteur du capteur.</p>`,
  es: r`\[r = f\tan\theta\ \ \text{(rectilíneo)}\qquad r = 2f\sin\tfrac{\theta}{2}\ \ \text{(ojo de pez equisólido)}\]
<p>Un rayo que llega con un ángulo \(\theta\) respecto al eje del objetivo cae a una distancia \(r\) del centro de la imagen. Como \(\tan\theta\) se va al infinito a 90°, un objetivo rectilíneo nunca puede abarcar 180°, y cerca de los bordes estira los objetos hacia fuera en un factor \(1/\cos^2\theta\): 2,4 veces a 50° del eje. Un 14 mm rectilíneo en formato completo abarca 114° en diagonal. Un ojo de pez equisólido de 8 mm lleva todo el hemisferio a un círculo de 22,6 mm de ancho, que cabe en los 24 mm de altura del sensor.</p>` },
// rule, limits
{ of: '7b629483',
  de: 'Echte Objektive folgen diesen Formeln nur näherungsweise. Die meisten Fisheyes liegen zwischen zwei der idealen Projektionen und werden mit einem Polynom kalibriert. Die Streckfaktoren gelten für kleine Formen; große Objekte nahe dem Rand werden zusätzlich gekrümmt.',
  fr: 'Les vrais objectifs ne suivent ces formules qu’approximativement ; la plupart des fisheyes se situent entre deux des projections idéales et sont étalonnés avec un polynôme. Les facteurs d’étirement valent pour de petites formes ; près du bord, les grands objets se courbent en plus.',
  es: 'Los objetivos reales solo siguen estas fórmulas de forma aproximada; la mayoría de los ojos de pez están entre dos de las proyecciones ideales y se calibran con un polinomio. Los factores de estiramiento describen formas pequeñas; los objetos grandes cercanos al borde, además, se curvan.' },
// theory, title
{ of: 'd8cf3afe',
  de: 'Die Geometrie der Abbildung einer Kugel auf eine Ebene',
  fr: 'La géométrie de la projection d’une sphère sur un plan',
  es: 'La geometría de proyectar una esfera sobre un plano' },
// theory
{ of: 'c383ec25',
  de: r`<div class="theory-cols"><div>
<h3>Abbildungsfunktionen</h3>
<p>Ein rotationssymmetrisches Objektiv bildet einen Strahl mit dem Feldwinkel \(\theta\) zur Achse auf die Bildhöhe \(r = R(\theta)\) ab; sein Azimut bleibt erhalten. Die Wahl von \(R\) ist eine Entwurfsentscheidung. Sie wird dadurch getroffen, wie stark die vorderen Elemente die Hauptstrahlen brechen:</p>
<table>
<tr><th>Projektion</th><th>\(R(\theta)\)</th><th>Erhalten bleibt</th></tr>
<tr><td>Rektilinear (gnomonisch)</td><td>\(f\tan\theta\)</td><td>gerade Linien</td></tr>
<tr><td>Stereografisch</td><td>\(2f\tan(\theta/2)\)</td><td>lokale Form (winkeltreu)</td></tr>
<tr><td>Äquidistant</td><td>\(f\theta\)</td><td>radialer Winkelabstand</td></tr>
<tr><td>Raumwinkeltreu</td><td>\(2f\sin(\theta/2)\)</td><td>Fläche (Raumwinkel)</td></tr>
<tr><td>Orthografisch</td><td>\(f\sin\theta\)</td><td>Beleuchtungsstärke auf einer Ebene (Kosinusgesetz)</td></tr>
</table>
<p>Nur bei der gnomonischen Projektion wird jeder Großkreis und damit jede Gerade im Raum auf eine Gerade abgebildet. Sie ist die Zentralprojektion durch ein Loch. Bei \(\theta = 90^\circ\) divergiert sie; daher kann kein rektilineares Objektiv eine Halbkugel erfassen.</p>
<h3>Die Tissotsche Indikatrix</h3>
<p>Ein infinitesimaler Kreis auf der Kugel mit dem Winkelradius \(\delta\) wird zu einer Ellipse mit den Halbachsen \(h\delta\) (radial) und \(k\delta\) (tangential), wobei</p>
\[h = \frac{dR}{d\theta},\qquad k = \frac{R(\theta)}{\sin\theta}.\]
<p>Winkeltreue bedeutet \(h = k\) (stereografisch), Flächentreue \(hk = f^2\) (raumwinkeltreu). Für ein rektilineares Objektiv gilt \(h = f\sec^2\theta\) und \(k = f\sec\theta\). Die Fläche wächst also mit \(\sec^3\theta\), und Objekte werden radial um einen weiteren Faktor \(\sec\theta\) gestreckt. Das ist die „Volumenanamorphose“, die Gesichter am Rand eines weitwinkligen Gruppenfotos zu Ovalen macht. Die Überlagerung zeichnet die exakten Bilder von 10°-Kreisen, indem sie 24 Randrichtungen durch die Projektion abbildet. Die Farbe zeigt jeweils die Fläche im Verhältnis zum Bild desselben 24-Ecks unter der flächentreuen Abbildung; so hebt sich auf, dass das Vieleck selbst etwas kleiner ist als der Kreis.</p>
<h3>Die Kugel der Richtungen</h3>
<p>Jede Projektion geht vom selben Objekt aus: der Kugel aller Richtungen um das Projektionszentrum. Die 3-D-Ansicht zeichnet sie mit dem Radius \(f\), sodass die Bildebene ihre Tangentialebene an der optischen Achse ist. Die gnomonische Projektion ist dann wörtlich zu sehen: Das Bild jeder Richtung liegt dort, wo die Gerade vom Zentrum durch die Kugel auf die Ebene trifft, und nichts jenseits von 90° erreicht sie je. Jede andere Abbildung setzt das Bild an die Stelle \(R(\theta)\) statt \(f\tan\theta\); die Gerade von einem Kreis zu seinem Bild geht dann nicht mehr durch das Zentrum. Die Fisheyes falten die ganze vordere Halbkugel in den goldenen Kreis \(r = R(90^\circ)\). Der Umriss auf der Kugel ist der Sensorrand, durch die Projektion zurückgerechnet: der Teil der Welt, den das Bild enthält. Nahe dem hinteren Pol wird das Bild eines 5°-Kreises zu einer dünnen Sichel, die der Umriss aus 24 Punkten nur annähert.</p>
</div><div>
<h3>Warum Kugeln zu Ellipsen werden</h3>
<p>Eine Kugel wird unter einem kreisrunden Kegel gesehen. Eine gnomonische Projektion bildet diesen Kegel als Kegelschnitt ab (als Ellipse, deren Exzentrizität mit \(\theta\) wächst), obwohl die Projektion im Sinne der Objektiventwicklung „verzeichnungsfrei“ ist. Panoramaprojektionen wie die zylindrische und Panini geben die Geradheit waagerechter Linien auf, damit Senkrechte gerade und Objekte rund bleiben. Panini (\(d = 1\)) ist eine stereografische Projektion eines Zylinders. Vedutenmaler benutzten sie intuitiv.</p>
<h3>Was Objektiventwickler Verzeichnung nennen</h3>
<p>Die prozentuale Verzeichnung eines Objektivs wird immer <em>relativ zur beabsichtigten Abbildung</em> gemessen: \(D = (r_\text{real} - R(\theta))/R(\theta)\). Ein Fisheye verzeichnet nicht, wenn es \(f\theta\) folgt. Echte Objektive weichen von ihrem Ziel ab, und die Abweichung wird per Software korrigiert (siehe <a href="#/perspective">Perspektive &amp; Verzeichnung</a>).</p>
<h3>Anwendungsgebiete</h3>
<p><strong>Foto und Video:</strong> Actionkameras verwenden nahezu raumwinkeltreue Fisheyes. VR-Kino nimmt zwei äquidistante oder raumwinkeltreue Halbkugeln auf und rechnet sie in die äquirektanguläre Projektion um. <strong>Astronomie:</strong> All-Sky-Kameras für Meteore und Polarlichter verwenden äquidistante oder raumwinkeltreue Fisheyes, weil diese den Winkel gleichmäßig abtasten oder eine gleichmäßige Photometrie erlauben. In Planetariumskuppeln wird mit äquidistanten (f-θ-)Objektiven projiziert. Weitwinklige Durchmusterungsteleskope werden nahezu gnomonisch ausgelegt, damit sich Himmelskoordinaten mit der Tangentialebenen-Projektion (TAN) des FITS-WCS-Standards abbilden lassen.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Fonctions de projection</h3>
<p>Un objectif à symétrie de révolution envoie un rayon d’angle de champ \(\theta\) par rapport à l’axe à la hauteur d’image \(r = R(\theta)\), en conservant son azimut. Le choix de \(R\) est une décision de conception ; il dépend de la force avec laquelle les éléments avant dévient les rayons principaux :</p>
<table>
<tr><th>Projection</th><th>\(R(\theta)\)</th><th>Conserve</th></tr>
<tr><td>Rectilinéaire (gnomonique)</td><td>\(f\tan\theta\)</td><td>les lignes droites</td></tr>
<tr><td>Stéréographique</td><td>\(2f\tan(\theta/2)\)</td><td>la forme locale (conforme)</td></tr>
<tr><td>Équidistante</td><td>\(f\theta\)</td><td>la distance angulaire radiale</td></tr>
<tr><td>Équisolide</td><td>\(2f\sin(\theta/2)\)</td><td>l’aire (angle solide)</td></tr>
<tr><td>Orthographique</td><td>\(f\sin\theta\)</td><td>l’éclairement sur un plan (loi du cosinus)</td></tr>
</table>
<p>La projection gnomonique est la seule où tout grand cercle, et donc toute droite de l’espace, a pour image une droite. C’est la projection centrale à travers un sténopé. Elle diverge à \(\theta = 90^\circ\) : aucun objectif rectilinéaire ne peut donc couvrir un hémisphère.</p>
<h3>L’indicatrice de Tissot</h3>
<p>Un cercle infinitésimal de rayon angulaire \(\delta\) sur la sphère a pour image une ellipse de demi-axes \(h\delta\) (radial) et \(k\delta\) (tangentiel), où</p>
\[h = \frac{dR}{d\theta},\qquad k = \frac{R(\theta)}{\sin\theta}.\]
<p>La conformité signifie \(h = k\) (stéréographique), l’équivalence des aires \(hk = f^2\) (équisolide). Pour un objectif rectilinéaire, \(h = f\sec^2\theta\) et \(k = f\sec\theta\). L’aire croît donc comme \(\sec^3\theta\), et les objets sont étirés radialement d’un facteur supplémentaire \(\sec\theta\). C’est l’« anamorphose de volume » qui rend ovales les visages au bord d’une photo de groupe prise au grand-angle. La superposition trace les images exactes de cercles de 10° en projetant 24 directions de leur contour. La couleur de chacune indique son aire rapportée à l’image du même polygone à 24 côtés dans la projection équivalente, de sorte que le déficit d’aire du polygone lui-même s’annule.</p>
<h3>La sphère des directions</h3>
<p>Toute projection part du même objet : la sphère de toutes les directions autour du centre de projection. La vue 3D la dessine avec le rayon \(f\), si bien que le plan image est le plan tangent à cette sphère sur l’axe optique. La projection gnomonique se lit alors littéralement : l’image de chaque direction est le point où la droite issue du centre et passant par la sphère rencontre le plan, et rien de ce qui est au-delà de 90° ne l’atteint jamais. Toutes les autres projections placent l’image en \(R(\theta)\) au lieu de \(f\tan\theta\), et la droite reliant un cercle à son image ne passe donc plus par le centre. Les fisheyes replient tout l’hémisphère avant à l’intérieur du cercle doré \(r = R(90^\circ)\). Le contour tracé sur la sphère est le bord du capteur, ramené en arrière par la projection : la partie du monde que contient l’image. Près du pôle arrière, l’image d’un cercle de 5° devient un mince croissant, que le contour à 24 points ne fait qu’approcher.</p>
</div><div>
<h3>Pourquoi les sphères deviennent des ellipses</h3>
<p>Une sphère est vue sous un cône circulaire. Une projection gnomonique donne de ce cône une conique (une ellipse dont l’excentricité croît avec \(\theta\)), alors même que la projection est « sans distorsion » au sens des concepteurs d’objectifs. Les projections panoramiques, comme la cylindrique et celle de Panini, sacrifient la rectitude des lignes horizontales pour garder droites les verticales et ronds les objets. Panini (\(d = 1\)) est une projection stéréographique d’un cylindre. Les peintres de vedute l’employaient intuitivement.</p>
<h3>La distorsion au sens des concepteurs d’objectifs</h3>
<p>Le pourcentage de distorsion d’un objectif se mesure toujours <em>par rapport à la projection visée</em> : \(D = (r_\text{real} - R(\theta))/R(\theta)\). Un fisheye n’a pas de distorsion quand il suit \(f\theta\). Les vrais objectifs s’écartent de leur cible, et l’écart est corrigé par logiciel (voir <a href="#/perspective">Perspective &amp; distorsion</a>).</p>
<h3>Selon les domaines</h3>
<p><strong>Photo et vidéo :</strong> les caméras d’action utilisent des fisheyes presque équisolides, et le cinéma en réalité virtuelle enregistre deux hémisphères équidistants ou équisolides, puis les convertit en projection équirectangulaire. <strong>Astronomie :</strong> les caméras plein ciel pour les météores et les aurores utilisent des fisheyes équidistants ou équisolides, car ils donnent un échantillonnage angulaire uniforme ou une photométrie uniforme. Les dômes de planétarium sont projetés avec des objectifs équidistants (f-θ). Les télescopes de relevé à grand champ sont conçus pour être presque gnomoniques, afin que les coordonnées célestes suivent la projection sur le plan tangent (TAN) de la norme FITS WCS.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Funciones de proyección</h3>
<p>Un objetivo con simetría de revolución lleva un rayo de ángulo de campo \(\theta\) respecto al eje a la altura de imagen \(r = R(\theta)\) y conserva su acimut. La elección de \(R\) es una decisión de diseño, y se toma según la fuerza con que los elementos delanteros desvían los rayos principales:</p>
<table>
<tr><th>Proyección</th><th>\(R(\theta)\)</th><th>Conserva</th></tr>
<tr><td>Rectilínea (gnomónica)</td><td>\(f\tan\theta\)</td><td>las líneas rectas</td></tr>
<tr><td>Estereográfica</td><td>\(2f\tan(\theta/2)\)</td><td>la forma local (conforme)</td></tr>
<tr><td>Equidistante</td><td>\(f\theta\)</td><td>la distancia angular radial</td></tr>
<tr><td>Equisólida</td><td>\(2f\sin(\theta/2)\)</td><td>el área (ángulo sólido)</td></tr>
<tr><td>Ortográfica</td><td>\(f\sin\theta\)</td><td>la iluminancia sobre un plano (ley del coseno)</td></tr>
</table>
<p>La proyección gnomónica es la única en la que todo círculo máximo, y por tanto toda recta del espacio, tiene como imagen una recta. Es la proyección central a través de un estenopo. Diverge en \(\theta = 90^\circ\), así que ningún objetivo rectilíneo puede abarcar un hemisferio.</p>
<h3>La indicatriz de Tissot</h3>
<p>Un círculo infinitesimal de radio angular \(\delta\) sobre la esfera se convierte en una elipse de semiejes \(h\delta\) (radial) y \(k\delta\) (tangencial), donde</p>
\[h = \frac{dR}{d\theta},\qquad k = \frac{R(\theta)}{\sin\theta}.\]
<p>Que sea conforme significa \(h = k\) (estereográfica); que conserve las áreas, \(hk = f^2\) (equisólida). Para un objetivo rectilíneo, \(h = f\sec^2\theta\) y \(k = f\sec\theta\). El área crece por tanto como \(\sec^3\theta\), y los objetos se estiran radialmente en un factor adicional \(\sec\theta\). Es la «anamorfosis de volumen» que vuelve ovaladas las caras en el borde de una foto de grupo hecha con gran angular. La superposición dibuja las imágenes exactas de círculos de 10° proyectando 24 direcciones de su contorno. El color de cada una indica su área respecto a la imagen del mismo polígono de 24 lados en la proyección que conserva las áreas, de modo que se cancela el déficit de área del propio polígono.</p>
<h3>La esfera de direcciones</h3>
<p>Toda proyección parte del mismo objeto: la esfera de todas las direcciones alrededor del centro de proyección. La vista 3D la dibuja con radio \(f\), de modo que el plano imagen es el plano tangente a ella en el eje óptico. La proyección gnomónica se ve entonces de forma literal: la imagen de cada dirección está donde la recta que sale del centro y atraviesa la esfera corta el plano, y nada de lo que hay más allá de 90° llega nunca a él. Las demás proyecciones colocan la imagen en \(R(\theta)\) en lugar de \(f\tan\theta\), así que la recta que une un círculo con su imagen ya no pasa por el centro. Los ojos de pez pliegan todo el hemisferio delantero dentro del círculo dorado \(r = R(90^\circ)\). El contorno sobre la esfera es el borde del sensor llevado hacia atrás por la proyección: la parte del mundo que contiene la imagen. Cerca del polo trasero, la imagen de un círculo de 5° se convierte en una medialuna fina, que el contorno de 24 puntos solo aproxima.</p>
</div><div>
<h3>Por qué las esferas se convierten en elipses</h3>
<p>Una esfera se ve bajo un cono circular. Una proyección gnomónica da de ese cono una sección cónica (una elipse cuya excentricidad crece con \(\theta\)), aunque la proyección esté «libre de distorsión» en el sentido de quien diseña objetivos. Las proyecciones panorámicas, como la cilíndrica y la de Panini, renuncian a que las líneas horizontales sean rectas para mantener rectas las verticales y redondos los objetos. Panini (\(d = 1\)) es una proyección estereográfica de un cilindro. Los pintores de vedute la usaban por intuición.</p>
<h3>La distorsión tal como la definen los diseñadores de objetivos</h3>
<p>El porcentaje de distorsión de un objetivo se mide siempre <em>respecto a la proyección prevista</em>: \(D = (r_\text{real} - R(\theta))/R(\theta)\). Un ojo de pez no tiene distorsión cuando sigue \(f\theta\). Los objetivos reales se apartan de su meta, y la desviación se corrige por software (véase <a href="#/perspective">Perspectiva y distorsión</a>).</p>
<h3>En distintos campos</h3>
<p><strong>Fotografía y vídeo:</strong> las cámaras de acción usan ojos de pez casi equisólidos, y el cine de realidad virtual graba dos hemisferios equidistantes o equisólidos y los convierte a la proyección equirrectangular. <strong>Astronomía:</strong> las cámaras de cielo completo para meteoros y auroras usan ojos de pez equidistantes o equisólidos, porque dan un muestreo angular uniforme o una fotometría uniforme. Las cúpulas de los planetarios se proyectan con objetivos equidistantes (f-θ). Los telescopios de sondeo de gran campo se diseñan casi gnomónicos, para que las coordenadas celestes sigan la proyección en el plano tangente (TAN) del estándar FITS WCS.</p>
</div></div>` },
];
