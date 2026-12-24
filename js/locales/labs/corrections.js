// In-camera lens corrections: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: '0b0abb64',
  de: r`<p>Kleine, billige oder sehr weitwinklige Objektive sind oft mit Absicht unvollkommen konstruiert: Gerade Linien wölben sich nach außen, die Ecken geraten dunkler, und Kanten bekommen dünne farbige Säume. Die Kamera behebt dann alle drei Fehler mit Software, noch bevor du das Bild siehst.</p>
<p>Umsonst ist das nicht. Um gewölbte Linien zu begradigen, dehnt die Kamera die Ecken. Sie entstehen also aus weniger echten Pixeln und wirken weicher, und die Ränder müssen beschnitten werden. Um dunkle Ecken aufzuhellen, dreht sie deren Helligkeit hoch und damit auch deren Rauschen.</p>`,
  fr: r`<p>Les objectifs petits, bon marché ou très grand-angle sont souvent volontairement imparfaits : les lignes droites se bombent vers l’extérieur, les coins sont plus sombres et les bords des objets prennent de fins liserés colorés. L’appareil corrige alors les trois défauts par logiciel, avant même que vous ne voyiez l’image.</p>
<p>Ces corrections ont un prix. Pour redresser les lignes bombées, l’appareil étire les coins : ils sont donc faits de moins de vrais pixels et paraissent plus mous, et il doit rogner les bords. Pour éclaircir les coins sombres, il augmente leur luminosité, et leur bruit avec elle.</p>`,
  es: r`<p>Los objetivos pequeños, baratos o de ángulo muy amplio suelen diseñarse imperfectos a propósito: las líneas rectas se curvan hacia fuera, las esquinas salen más oscuras y los bordes de los objetos muestran finas franjas de color. Después, la cámara arregla los tres defectos por software, antes de que llegues a ver la imagen.</p>
<p>Los arreglos no salen gratis. Para enderezar las líneas curvadas, la cámara estira las esquinas, que quedan hechas con menos píxeles reales y se ven más blandas, y además tiene que recortar los bordes. Para aclarar las esquinas oscuras les sube el brillo y, con él, el ruido.</p>` },
// try 1
{ of: '6a0d8606',
  de: r`Stelle eine starke <strong>tonnenförmige Verzeichnung</strong> ein und vergleiche die Sterne aus der Ecke in den vergrößerten Ansichten: Welcher hat feinere Strahlen?`,
  fr: r`Réglez une forte <strong>distorsion en barillet</strong> et comparez les étoiles du coin dans les vues agrandies : laquelle a les branches les plus fines ?`,
  es: r`Pon una fuerte <strong>distorsión de barril</strong> y compara las estrellas de la esquina en las vistas ampliadas: ¿cuál tiene los radios más finos?` },
// try 2
{ of: '04202c64',
  de: r`Mach die Ecken <strong>2 Blendenstufen dunkler</strong> und das Licht schwach: Welcher Teil des Bildes rauscht nach der Korrektur am stärksten?`,
  fr: r`Assombrissez les coins de <strong>2 crans</strong> et baissez la lumière : après correction, quelle partie de l’image est la plus bruitée ?`,
  es: r`Oscurece las esquinas <strong>2 pasos</strong> y pon poca luz: tras la corrección, ¿qué parte de la imagen tiene más ruido?` },
// try 3
{ of: '0fa2f9ef',
  de: r`Schalte jede <strong>Korrektur</strong> einzeln aus und sieh dir an, was sie verborgen hat.`,
  fr: r`Désactivez chaque <strong>correction</strong> à tour de rôle et regardez ce qu’elle cachait.`,
  es: r`Desactiva cada <strong>corrección</strong> por turno y observa qué estaba ocultando.` },
// rule
{ of: '4198404a',
  de: r`\[\frac{dr_d}{dr_u} = 1 + 3k_1r^2,\qquad \frac{\text{SNR}_\text{corner}}{\text{SNR}_\text{centre}} = \sqrt{V}\]
<p>Ein Objektiv mit der tonnenförmigen Verzeichnung \(k_1 = -0{,}1\) staucht die Ecken radial auf \(1 - 0{,}3 = 70\,\%\). Das Begradigen dehnt sie wieder, sodass jedes Eckpixel des Ergebnisses entlang des Radius nur etwa 0,7 der Details eines aufgenommenen Pixels enthält; etwa ein Zehntel des Bildfelds wird abgeschnitten. Eine Ecke, die zwei Blendenstufen dunkler ist (\(V = 1/4\)), behält die Hälfte des Signal-Rausch-Verhältnisses der Mitte, egal wie stark man sie aufhellt.</p>`,
  fr: r`\[\frac{dr_d}{dr_u} = 1 + 3k_1r^2,\qquad \frac{\text{SNR}_\text{corner}}{\text{SNR}_\text{centre}} = \sqrt{V}\]
<p>Un objectif dont la distorsion en barillet vaut \(k_1 = -0{,}1\) comprime les coins dans le sens radial à \(1 - 0{,}3 = 70\,\%\) : le redressement les étire à nouveau, si bien que chaque pixel de coin du résultat ne contient, le long du rayon, qu’environ 0,7 du détail d’un pixel enregistré, et qu’environ un dixième du champ est rogné. Un coin plus sombre de deux crans (\(V = 1/4\)) garde la moitié du rapport signal sur bruit du centre, quel que soit l’éclaircissement appliqué.</p>`,
  es: r`\[\frac{dr_d}{dr_u} = 1 + 3k_1r^2,\qquad \frac{\text{SNR}_\text{corner}}{\text{SNR}_\text{centre}} = \sqrt{V}\]
<p>Un objetivo con distorsión de barril \(k_1 = -0{,}1\) comprime las esquinas en sentido radial al \(1 - 0{,}3 = 70\,\%\): al enderezarlas se vuelven a estirar, así que cada píxel de esquina del resultado contiene, a lo largo del radio, solo unas 0,7 veces el detalle de un píxel registrado, y se recorta alrededor de una décima parte del campo. Una esquina dos pasos más oscura (\(V = 1/4\)) conserva la mitad de la relación señal-ruido del centro, por mucho que se aclare.</p>` },
// rule, limits
{ of: 'b1c3636c',
  de: 'Sie gilt für Verzeichnung und Vignettierung, die sich gleichmäßig mit dem Radius ändern, und für Belichtungen, bei denen das Schrotrauschen überwiegt (bei sehr wenig Licht macht das Ausleserauschen aufgehellte Ecken noch schlechter). Echte Kameras korrigieren mit eigenen Objektivprofilen und schärfen die Ecken danach oft, was einen Teil der Weichheit verdeckt und eigene Artefakte hinzufügt.',
  fr: 'Pour une distorsion et un vignettage qui varient régulièrement avec le rayon, et des poses limitées par le bruit de photons (en très faible lumière, le bruit de lecture dégrade encore plus les coins éclaircis). Les vrais appareils corrigent avec leurs propres profils d’objectif et accentuent souvent les coins ensuite, ce qui masque une partie de la mollesse et ajoute ses propres artefacts.',
  es: 'Vale para una distorsión y un viñeteo que cambian suavemente con el radio y para exposiciones limitadas por el ruido de disparo (con muy poca luz, el ruido de lectura empeora aún más las esquinas aclaradas). Las cámaras reales corrigen con sus propios perfiles de objetivo y a menudo enfocan después las esquinas por software, lo que oculta parte de la blandura y añade sus propios artefactos.' },
// theory, title
{ of: '5a4a7524',
  de: 'Ein Bild neu abtasten',
  fr: 'Rééchantillonner une image',
  es: 'Remuestrear una imagen' },
// theory
{ of: '9a97d9e2',
  de: r`<div class="theory-cols"><div>
<h3>Verzeichnung</h3>
<p>Browns Modell bildet einen idealen Punkt beim Radius \(r_u\) auf \(r_d = r_u(1 + k_1r_u^2 + k_2r_u^4)\) ab. Zum Korrigieren berechnet die Kamera für jedes Pixel der Ausgabe, wohin das Objektiv diesen Punkt gelegt hat, und interpoliert dort das aufgenommene Bild. Der örtliche Maßstab dieser Abbildung ist \(dr_d/dr_u\) entlang des Radius und \(r_d/r_u\) quer dazu. Wo er unter 1 fällt, verwendet die Ausgabe mehr als ein Pixel auf jedes aufgenommene, und keine Interpolation kann Details zurückholen, die der Sensor nicht aufgezeichnet hat. Die Korrektur einer tonnenförmigen Verzeichnung braucht einen Beschnitt: Das Rechteck des Sensors wird auf ein kissenförmiges Feld abgebildet, und behalten wird das größte Rechteck darin.</p>
<h3>Farbquerfehler</h3>
<p>Rot und Blau werden in leicht verschiedenen Maßstäben abgebildet, hier mit einem Unterschied von einem Bruchteil eines Prozents; das gibt Kanten weit von der Mitte farbige Säume. Liest man jeden Farbkanal in seinem eigenen Maßstab aus, verschwinden sie. Der Preis bei der Abtastung ist derselbe wie bei der Verzeichnung.</p>
</div><div>
<h3>Vignettierung</h3>
<p>Ein Weitwinkelobjektiv verliert zu den Ecken hin Licht: durch den natürlichen Abfall mit \(\cos^4\theta\) des Feldwinkels (die schräg gesehene Pupille, der längere Weg, der schräge Einfall auf den Sensor) und durch mechanische Vignettierung an der Fassung. Multipliziert man die Ecke mit \(1/V\), hat sie wieder ihre volle Helligkeit. Mit \(N\) Fotoelektronen in der Mitte hat die Ecke \(VN\) erhalten, und ihr Schrotrauschen ist \(\sqrt{VN}\). Nach dem Aufhellen beträgt das Signal-Rausch-Verhältnis also \(\sqrt{VN}\), das \(\sqrt V\)-Fache des Werts in der Mitte; das Ausleserauschen \(\sigma_r\) wird mit \(1/V\) multipliziert und fällt bei schwachem Licht ins Gewicht.</p>
<h3>Was das Labor tut</h3>
<p>Es rendert eine Testtafel durch das Objektiv (2 × 2 Abtastwerte pro Pixel auf einem Sensor mit 240 × 160 Pixeln, mit dem Rauschen der Photonen und des Auslesens) und wendet dann die drei Korrekturen der Kamera durch bilineares Neuabtasten an, wobei das beschnittene Feld die Ausgabe füllt.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Distorsion</h3>
<p>Le modèle de Brown envoie un point idéal de rayon \(r_u\) en \(r_d = r_u(1 + k_1r_u^2 + k_2r_u^4)\). Pour corriger, l’appareil calcule, pour chaque pixel de sortie, l’endroit où l’objectif a placé ce point, et y interpole l’image enregistrée. L’échelle locale de cette transformation est \(dr_d/dr_u\) le long du rayon et \(r_d/r_u\) perpendiculairement ; là où elle descend au-dessous de 1, la sortie consacre plus d’un pixel à chaque pixel enregistré, et aucune interpolation ne peut rétablir le détail que le capteur n’a pas enregistré. La correction du barillet impose un recadrage : le rectangle du capteur devient un champ en forme de coussinet, et l’on garde le plus grand rectangle qu’il contient.</p>
<h3>Chromatisme latéral</h3>
<p>Le rouge et le bleu sont imagés à des échelles légèrement différentes, d’une fraction de pour cent ici, ce qui borde de franges colorées les contours éloignés du centre. Lire chaque canal à sa propre échelle les supprime ; le coût d’échantillonnage est le même que pour la distorsion.</p>
</div><div>
<h3>Vignettage</h3>
<p>Un objectif grand-angle perd de la lumière vers les coins : par la loi naturelle en \(\cos^4\theta\) de l’angle de champ (la pupille vue en oblique, le trajet plus long, l’incidence oblique sur le capteur) et par le vignettage mécanique du fût. Multiplier le coin par \(1/V\) lui rend sa luminosité. Avec \(N\) photoélectrons au centre, le coin en a reçu \(VN\) : son bruit de photons est \(\sqrt{VN}\), et après éclaircissement le rapport signal sur bruit vaut donc \(\sqrt{VN}\), une fraction \(\sqrt V\) de celui du centre ; le bruit de lecture \(\sigma_r\) est multiplié par \(1/V\) et compte en faible lumière.</p>
<h3>Ce que fait le laboratoire</h3>
<p>Il calcule le rendu d’une mire à travers l’objectif (2 × 2 échantillons par pixel sur un capteur de 240 × 160, avec le bruit dû aux photons et le bruit de lecture), puis applique les trois corrections de l’appareil par rééchantillonnage bilinéaire, le champ recadré remplissant la sortie.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Distorsión</h3>
<p>El modelo de Brown lleva un punto ideal de radio \(r_u\) a \(r_d = r_u(1 + k_1r_u^2 + k_2r_u^4)\). Para corregir, la cámara calcula, para cada píxel de la salida, dónde colocó el objetivo ese punto, e interpola ahí la imagen registrada. La escala local de esa transformación es \(dr_d/dr_u\) a lo largo del radio y \(r_d/r_u\) en sentido perpendicular; donde baja de 1, la salida gasta más de un píxel en cada píxel registrado, y ninguna interpolación puede recuperar el detalle que el sensor no registró. La corrección del barril necesita un recorte: el rectángulo del sensor se transforma en un campo con forma de cojín, y se conserva el mayor rectángulo que cabe dentro.</p>
<h3>Color lateral</h3>
<p>El rojo y el azul se forman a escalas ligeramente distintas, aquí en una fracción de un uno por ciento, lo que pone franjas de color en los bordes alejados del centro. Leer cada canal a su propia escala las elimina; el coste de muestreo es el mismo que con la distorsión.</p>
</div><div>
<h3>Viñeteo</h3>
<p>Un objetivo gran angular pierde luz hacia las esquinas: por la ley natural \(\cos^4\theta\) del ángulo de campo (la pupila vista de forma oblicua, el camino más largo, la incidencia oblicua en el sensor) y por el viñeteo mecánico del barril. Multiplicar la esquina por \(1/V\) le devuelve su brillo. Con \(N\) fotoelectrones en el centro, la esquina recibió \(VN\): su ruido de disparo es \(\sqrt{VN}\), así que después de aclararla la relación señal-ruido es \(\sqrt{VN}\), una fracción \(\sqrt V\) de la del centro; el ruido de lectura \(\sigma_r\) se multiplica por \(1/V\) e importa cuando hay poca luz.</p>
<h3>Qué hace el laboratorio</h3>
<p>Representa una carta de prueba a través del objetivo (2 × 2 muestras por píxel en un sensor de 240 × 160, con el ruido de los fotones y el de lectura) y luego aplica las tres correcciones de la cámara mediante remuestreo bilineal, de modo que el campo recortado llena la salida.</p>
</div></div>` },
];
