// Vignetting & relative illumination: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: 'ac923beb',
  de: r`<p>Fotos sind in den Ecken oft dunkler als in der Mitte, und das hat drei verschiedene Gründe. Licht, das die Ecken erreicht, trifft schräg auf, und schräges Licht verteilt sich auf eine größere Fläche, so wie die Wintersonne auf dem Boden. Außerdem hält die Objektivfassung einen Teil des schräg einfallenden Lichts zurück; darum sehen unscharfe Lichter nahe den Ecken aus wie Katzenaugen und nicht wie Kreise. Und schließlich sitzt jedes Pixel am Boden eines winzigen Schachts und nimmt nur Licht aus einem begrenzten Bereich von Richtungen an.</p>
<p>Abblenden behebt die zweite Ursache, nicht die erste; über die dritte entscheidet die Bauart von Objektiv und Sensor.</p>`,
  fr: r`<p>Les photos sont souvent plus sombres dans les coins qu’au centre, pour trois raisons distinctes. La lumière qui atteint les coins arrive en biais, et une lumière en biais s’étale davantage, comme le soleil d’hiver sur le sol. La lumière oblique est aussi en partie arrêtée par la monture de l’objectif ; c’est pourquoi les lumières floues près des coins ressemblent à des yeux de chat et non à des cercles. Enfin, chaque pixel se trouve au fond d’un minuscule puits et n’accepte la lumière que d’un éventail limité de directions.</p>
<p>Fermer le diaphragme remédie à la deuxième cause, pas à la première ; la conception de l’objectif et du capteur décide de la troisième.</p>`,
  es: r`<p>Las fotos suelen ser más oscuras en las esquinas que en el centro, por tres razones distintas. La luz que llega a las esquinas entra inclinada, y la luz inclinada se reparte por más superficie, como el sol de invierno sobre el suelo. Además, el barril del objetivo bloquea parte de la luz que entra en ángulo; por eso las luces desenfocadas cerca de las esquinas parecen ojos de gato y no círculos. Por último, cada píxel está en el fondo de un pozo diminuto y solo acepta luz de un abanico limitado de direcciones.</p>
<p>Cerrar el diafragma remedia la segunda causa, no la primera; la tercera depende del diseño del objetivo y del sensor.</p>` },
// try 1
{ of: 'aa2579b8',
  de: r`Ändere die Blendenzahl von f/1,4 auf <strong>f/4</strong>: Die mechanische Vignettierung verschwindet, der natürliche Abfall bleibt.`,
  fr: r`Passez le nombre d’ouverture de f/1,4 à <strong>f/4</strong> : le vignettage mécanique disparaît, la décroissance naturelle reste.`,
  es: r`Cambia el número f de f/1,4 a <strong>f/4</strong>: el viñeteo mecánico desaparece y la caída natural se mantiene.` },
// try 2
{ of: '1c7c3256',
  de: r`Verkürze den <strong>Abstand der Austrittspupille</strong>: Das Licht trifft die Eckpixel schräger, und die Pixelvignettierung nimmt zu.`,
  fr: r`Réduisez la <strong>distance de la pupille de sortie</strong> : la lumière frappe les pixels des coins plus en biais, et le vignettage des pixels augmente.`,
  es: r`Acorta la <strong>distancia de la pupila de salida</strong>: la luz llega más inclinada a los píxeles de las esquinas y el viñeteo de píxel aumenta.` },
// try 3
{ of: '8c3d4593',
  de: r`Ändere die Brennweite von 24 mm auf <strong>10 mm</strong>: Die Ecken werden schnell dunkler, wie es die Faustregel weiter unten vorhersagt.`,
  fr: r`Passez la focale de 24 mm à <strong>10 mm</strong> : les coins s’assombrissent vite, comme le prévoit la règle empirique ci-dessous.`,
  es: r`Cambia la distancia focal de 24 mm a <strong>10 mm</strong>: las esquinas se oscurecen deprisa, como predice la regla práctica de más abajo.` },
// rule
{ of: '508f5f1b',
  de: r`\[\text{Helligkeit} \propto \cos^4\theta\]
<p>Licht, das unter einem Winkel \(\theta\) zur Achse ankommt, wird um den Faktor \(\cos^4\theta\) schwächer, selbst bei einem perfekten Objektiv. Ein 24-mm-Objektiv am Vollformat sieht seine Ecken unter 42°, und dort ist \(\cos^4 42^\circ = 0{,}30\): Die Ecken sind also 1,7 Blendenstufen dunkler als die Mitte, noch bevor Fassung und Pixel ihren Teil wegnehmen. Jede Blendenstufe halbiert das Licht.</p>`,
  fr: r`\[\text{luminosité} \propto \cos^4\theta\]
<p>La lumière qui arrive sous un angle \(\theta\) par rapport à l’axe est affaiblie d’un facteur \(\cos^4\theta\), même avec un objectif parfait. Un 24 mm en plein format voit ses coins à 42°, où \(\cos^4 42^\circ = 0{,}30\) : ils sont 1,7 cran plus sombres que le centre, avant même que la monture ou les pixels ne prélèvent leur part. Chaque cran divise la lumière par deux.</p>`,
  es: r`\[\text{brillo} \propto \cos^4\theta\]
<p>La luz que llega con un ángulo \(\theta\) respecto al eje se atenúa en un factor \(\cos^4\theta\), incluso con un objetivo perfecto. Un 24 mm en formato completo ve sus esquinas a 42°, donde \(\cos^4 42^\circ = 0{,}30\): 1,7 pasos más oscuras que el centro, antes de que el barril o los píxeles se queden con su parte. Cada paso reduce la luz a la mitad.</p>` },
// rule, limits
{ of: '189c7202',
  de: r`\(\cos^4\) gilt für eine dünne Linse, deren Pupille in der Linse liegt. Bei Retrofokus-Weitwinkeln, deren Pupille von der Seite größer aussieht, ist der Abfall schwächer (näher an \(\cos^3\)). Mechanische und Pixelvignettierung kommen hinzu, in einem Maß, das von der Bauart abhängt.`,
  fr: r`\(\cos^4\) vaut pour une lentille mince dont la pupille est dans le plan de la lentille. Les grands-angles rétrofocus, dont la pupille paraît plus grande vue de côté, s’assombrissent moins vite (plutôt en \(\cos^3\)), et les vignettages mécanique et des pixels s’y ajoutent d’une façon qui dépend de la conception.`,
  es: r`\(\cos^4\) vale para una lente delgada con la pupila en la propia lente. Los grandes angulares retrofoco, cuya pupila parece mayor vista de lado, caen más despacio (más bien como \(\cos^3\)), y el viñeteo mecánico y el de píxel se suman de un modo que depende del diseño.` },
// theory, title
{ of: '2925076a',
  de: 'Drei Arten der Vignettierung',
  fr: 'Trois sortes de vignettage',
  es: 'Tres tipos de viñeteo' },
// theory
{ of: 'c16f2243',
  de: r`<div class="theory-cols"><div>
<h3>Natürliche Vignettierung: das cos⁴-Gesetz</h3>
<p>Für einen Objektpunkt unter dem Feldwinkel \(\theta\), abgebildet von einer dünnen Linse mit der Pupillenfläche \(A_p\), treten vier Faktoren \(\cos\theta\) auf. Einer entsteht, weil die Pupille schräg gesehen wird (projizierte Fläche \(A_p\cos\theta\)). Zwei stammen vom größeren Abstand zum Bildpunkt (\(1/r^2 \to \cos^2\theta/f^2\)). Einer kommt vom schrägen Einfall auf den Sensor. Also gilt</p>
\[E(\theta) = E_0\cos^4\theta.\]
<p>Bei 37,7° (der Ecke eines 28-mm-Objektivs am Vollformat) sind das bereits −1,35 EV. Echte Weitwinkelobjektive unterbieten diesen Verlust durch <em>Pupillenaberration</em>. Bei Retrofokus-Konstruktionen wächst die Eintrittspupille und neigt sich dem schrägen Bündel zu; der wirksame Exponent liegt dann eher bei 2–3. Russar und Biogon nutzen das gezielt aus.</p>
<h3>Mechanische (optische) Vignettierung</h3>
<p>Ein schräges Bündel passt durch die Blende, wird aber von den Fassungen der vorderen und hinteren Linsen beschnitten. Auf die Pupillenebene projiziert, sind diese Fassungen Kreise, die um \(d\tan\theta\) in entgegengesetzte Richtungen verschoben sind. Das durchgelassene Bündel ist die Schnittfläche dreier Kreise; diese Seite zählt sie auf einem Raster von 90×90 Pupillenpunkten aus. So entsteht die Katzenaugenform, die man vom Bokeh kennt. Beim Abblenden geht der Effekt schnell zurück, weil die kleine Blende dann ganz in die freie Öffnung der Fassungen passt.</p>
</div><div>
<h3>Pixelvignettierung</h3>
<p>Mikrolinsen leiten Licht nur innerhalb eines Akzeptanzkegels in die Photodiode. Der <em>Hauptstrahlwinkel</em> (CRA, <em>chief-ray angle</em>) in der Bildhöhe \(h\) ist \(\theta_\text{CRA} = \arctan(h/z_{XP})\), bestimmt vom Abstand \(z_{XP}\) der Austrittspupille. Spiegellose Bajonette mit kurzem Auflagemaß und Smartphone-Objektive haben ein kleines \(z_{XP}\) und große Hauptstrahlwinkel. Die Sensorhersteller gleichen das aus, indem sie die Mikrolinsen nach außen hin immer stärker zur Mitte verschieben; Farbübersprechen und Randabfall bleiben aber. Deshalb erzeugen alte Weitwinkel für Messsucherkameras an Digitalkameras magentafarbene Ecken. Bildseitig telezentrische Konstruktionen (\(z_{XP}\to\infty\)) beseitigen die Pixelvignettierung ganz, brauchen dafür aber eine Hinterlinse, die so groß ist wie der Sensor.</p>
<h3>Gesamte relative Beleuchtungsstärke</h3>
\[\mathrm{RI}(\theta) = \cos^n\theta\;V_\text{mech}(\theta)\;T_\text{px}(\theta_\text{CRA}).\]
<p>Abblenden beseitigt \(V_\text{mech}\), nicht aber \(\cos^n\) oder \(T_\text{px}\). Den Rest korrigieren Kameras mit Objektivprofilen (einer radialen Verstärkungskarte). Das kostet Rauschen in den Ecken: Jede Verstärkung um +1 EV verdoppelt mit dem Signal auch das Rauschen.</p>
<h3>Teleskope</h3>
<p>In der Astronomie korrigiert man Vignettierung, Staubschatten und ungleiche Pixelempfindlichkeit gemeinsam: Jede Aufnahme wird durch ein <em>Flatfield</em> geteilt, ein Bild des gleichmäßig hellen Dämmerungshimmels oder eines beleuchteten Schirms in der Kuppel. Für Photometrie auf 0,1 % genau sind präzise Flatfields unverzichtbar.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Vignettage naturel : la loi en cos⁴</h3>
<p>Pour un point objet à l’angle de champ \(\theta\), vu à travers une lentille mince dont la pupille a pour aire \(A_p\), quatre facteurs \(\cos\theta\) apparaissent. L’un vient de ce que la pupille est vue de biais (aire projetée \(A_p\cos\theta\)). Deux viennent de la distance plus longue jusqu’au point image (\(1/r^2 \to \cos^2\theta/f^2\)). Un vient de l’incidence oblique sur le capteur. D’où</p>
\[E(\theta) = E_0\cos^4\theta.\]
<p>À 37,7° (le coin d’un 28 mm en plein format), cela fait déjà −1,35 EV. Les vrais grands-angles font mieux grâce à l’<em>aberration pupillaire</em>. Dans les formules rétrofocus, la pupille d’entrée grandit et s’incline vers le faisceau oblique, ce qui donne un exposant effectif plus proche de 2 à 3. Les formules Russar et Biogon ont exploité cet effet délibérément.</p>
<h3>Vignettage mécanique (optique)</h3>
<p>Un faisceau oblique traverse le diaphragme mais il est rogné par les montures des lentilles avant et arrière. Projetées sur le plan de la pupille, ces montures sont des cercles décalés de \(d\tan\theta\) en sens opposés. Le faisceau transmis est l’intersection de trois cercles ; la page compte donc les points d’une grille de 90×90 sur la pupille. C’est la forme en œil de chat du bokeh. Elle s’efface vite quand on ferme, parce que le petit diaphragme tient alors dans l’ouverture libre des montures.</p>
</div><div>
<h3>Vignettage des pixels</h3>
<p>Les microlentilles ne dirigent la lumière vers chaque photodiode qu’à l’intérieur d’un cône d’acceptance. L’<em>angle du rayon principal</em> (CRA, <em>chief-ray angle</em>) à la hauteur d’image \(h\) est \(\theta_\text{CRA} = \arctan(h/z_{XP})\), fixé par la distance de la pupille de sortie \(z_{XP}\). Les montures sans miroir à faible tirage et les objectifs de téléphone ont un petit \(z_{XP}\) et de grands CRA. Les fabricants de capteurs compensent en décalant les microlentilles de plus en plus vers le centre, mais il reste de la diaphonie des couleurs et de l’assombrissement. C’est pourquoi les anciens grands-angles pour appareils télémétriques donnent des coins magenta sur les boîtiers numériques. Les formules télécentriques côté image (\(z_{XP}\to\infty\)) suppriment entièrement le vignettage des pixels, au prix d’une lentille arrière aussi grande que le capteur.</p>
<h3>Éclairement relatif total</h3>
\[\mathrm{RI}(\theta) = \cos^n\theta\;V_\text{mech}(\theta)\;T_\text{px}(\theta_\text{CRA}).\]
<p>Fermer le diaphragme supprime \(V_\text{mech}\), mais ni \(\cos^n\) ni \(T_\text{px}\). Les appareils corrigent le reste avec des profils d’objectif (une carte de gain radiale), ce qui coûte du bruit dans les coins : chaque gain de +1 EV double le bruit en même temps que le signal.</p>
<h3>Télescopes</h3>
<p>Les astronomes corrigent d’un coup le vignettage, les ombres de poussière et les différences de réponse entre pixels, en divisant chaque image par un <em>champ plat</em> (« flat »), une image du ciel crépusculaire ou d’un écran de coupole uniformément éclairé. Des champs plats précis sont indispensables à la photométrie au niveau de 0,1 %.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Viñeteo natural: la ley de cos⁴</h3>
<p>Para un punto objeto con ángulo de campo \(\theta\), visto a través de una lente delgada cuya pupila tiene el área \(A_p\), aparecen cuatro factores \(\cos\theta\). Uno se debe a que la pupila se ve de lado (área proyectada \(A_p\cos\theta\)). Dos vienen de la mayor distancia hasta el punto imagen (\(1/r^2 \to \cos^2\theta/f^2\)). Uno procede de la incidencia oblicua sobre el sensor. Por tanto,</p>
\[E(\theta) = E_0\cos^4\theta.\]
<p>A 37,7° (la esquina de un objetivo de 28 mm en formato completo) esto ya supone −1,35 EV. Los grandes angulares reales lo mejoran gracias a la <em>aberración pupilar</em>. En los diseños retrofoco, la pupila de entrada crece y se inclina hacia el haz oblicuo, lo que da un exponente efectivo más cercano a 2–3. Los diseños Russar y Biogon lo aprovecharon a propósito.</p>
<h3>Viñeteo mecánico (óptico)</h3>
<p>Un haz oblicuo atraviesa el diafragma, pero lo recortan los aros de las lentes delantera y trasera. Proyectados sobre el plano de la pupila, estos aros son círculos desplazados \(d\tan\theta\) en sentidos opuestos. El haz transmitido es la intersección de tres círculos, así que esta página cuenta los puntos de una cuadrícula de 90×90 en la pupila. Es la forma de ojo de gato del bokeh, y se reduce deprisa al cerrar, porque el diafragma pequeño cabe entonces en la abertura libre de los aros.</p>
</div><div>
<h3>Viñeteo de píxel</h3>
<p>Las microlentes solo conducen la luz a cada fotodiodo dentro de un cono de aceptación. El <em>ángulo del rayo principal</em> (CRA, <em>chief-ray angle</em>) a la altura de imagen \(h\) es \(\theta_\text{CRA} = \arctan(h/z_{XP})\), y lo fija la distancia de la pupila de salida \(z_{XP}\). Las monturas sin espejo de registro corto y los objetivos de móvil tienen \(z_{XP}\) pequeña y CRA grandes. Los fabricantes de sensores lo compensan desplazando las microlentes cada vez más hacia el centro, pero persisten la diafonía de color y la caída de luz. Por eso los antiguos grandes angulares de cámaras telemétricas dan esquinas magenta en los cuerpos digitales. Los diseños telecéntricos en el espacio imagen (\(z_{XP}\to\infty\)) eliminan por completo el viñeteo de píxel, a costa de una lente trasera tan grande como el sensor.</p>
<h3>Iluminación relativa total</h3>
\[\mathrm{RI}(\theta) = \cos^n\theta\;V_\text{mech}(\theta)\;T_\text{px}(\theta_\text{CRA}).\]
<p>Cerrar el diafragma elimina \(V_\text{mech}\), pero no \(\cos^n\) ni \(T_\text{px}\). Las cámaras corrigen el resto con perfiles de objetivo (un mapa de ganancia radial), lo que cuesta ruido en las esquinas: cada +1 EV de ganancia duplica el ruido junto con la señal.</p>
<h3>Telescopios</h3>
<p>En astronomía se corrigen a la vez el viñeteo, las sombras de polvo y la respuesta desigual de los píxeles dividiendo cada imagen por un <em>campo plano</em>, una imagen del cielo crepuscular o de una pantalla de la cúpula iluminados de manera uniforme. Unos campos planos precisos son esenciales para la fotometría al nivel del 0,1 %.</p>
</div></div>` },
// theory, title
{ of: 'dd48bd75',
  de: 'Relative Beleuchtungsstärke, durch ein echtes Objektiv gerechnet',
  fr: 'L’éclairement relatif tracé à travers un vrai objectif',
  es: 'La iluminación relativa trazada a través de un objetivo real' },
// theory
{ of: 'abe1c5e5',
  de: r`<div class="theory-cols"><div>
<h3>Aus der Energieerhaltung</h3>
<p>Gegeben sei eine ferne Szene mit gleichmäßiger Strahldichte \(L\). Der Lichtstrom aus einem kleinen Kegel von Richtungen um den Feldwinkel \(\theta\) ist \(L\,A_\perp(\theta)\,\mathrm{d}\Omega\). Dabei ist \(A_\perp\) die quer zum Strahl gemessene Fläche des parallelen Bündels, das durch alle Öffnungen kommt, und \(\mathrm{d}\Omega = \sin\theta\,\mathrm{d}\theta\,\mathrm{d}\varphi\). Das Objektiv ist rotationssymmetrisch, also fällt dieser Strom auf den Streifen zwischen den Bildhöhen \(h(\theta)\) und \(h(\theta + \mathrm{d}\theta)\) mit der Fläche \(h\,\mathrm{d}h\,\mathrm{d}\varphi\). Die Beleuchtungsstärke dort, bezogen auf die Mitte, wo \(h \approx f\theta\) gilt, beträgt</p>
\[\mathrm{RI}(\theta) = \frac{A_\perp(\theta)}{A_\perp(0)}\cdot\frac{f^2\sin\theta}{h\,\mathrm{d}h/\mathrm{d}\theta}.\]
<p>Für eine dünne Linse mit fester runder Pupille ist \(A_\perp = A\cos\theta\) und \(h = f\tan\theta\), und die Formel ergibt genau \(\cos^4\theta\). Ein echtes Objektiv verändert beide Faktoren. Durch <em>Pupillenaberration</em> ist die Eintrittspupille, von der Seite gesehen, größer (oder kleiner) als \(A\cos\theta\); die <em>mechanische Vignettierung</em> beschneidet das Bündel an den Fassungen; und die <em>Verzeichnung</em> verändert \(h\,\mathrm{d}h\): Eine tonnenförmige Verzeichnung staucht den Bildrand und konzentriert dort das Licht.</p>
</div><div>
<h3>Wie die Seite rechnet</h3>
<p>Für jeden Feldwinkel wird das Bündel mit realen Strahlen bei 587,6 nm durch die Objektivrezeptur gerechnet. Sein Umriss wird vom Hauptstrahl aus in 64 Richtungen gesucht, durch Intervallhalbierung an der Grenze zwischen Strahlen, die alle Flächen passieren, und solchen, die es nicht tun; daraus folgt die Fläche. Die Bildhöhe ist die des Hauptstrahls in der paraxialen Bildebene, numerisch abgeleitet. Die Blende behält ihren Auslegungsradius; die freien Radien der übrigen Linsen liegen zwischen dem, was das axiale Bündel braucht (0 %), und dem, was das Bündel am Feldrand braucht (100 %). Abblenden verkleinert nur die Blende, wie bei einem echten Objektiv. Fresnel-Verluste an den Flächen und die Verbreiterung jedes Bündels durch Aberrationen bleiben unberücksichtigt.</p>
<p>Eine unabhängige Methode, die Fläche, die die ankommenden Strahlen in den bildseitigen Richtungskosinus aufspannen, stimmt hier für jedes Objektiv und jede Fassungseinstellung auf 1,2 % überein, und eine dichte Monte-Carlo-Rechnung des ganzen Feldes konvergiert gegen dieselben Kurven. Das Biogon, für gleichmäßige Ausleuchtung entworfen, liefert bei 45° noch 39 %, wo \(\cos^4\) 25 % ergibt. Der Gewinn steckt ganz in der Pupille: Ihr Bündel ist, quer zum Strahl gemessen, bei 45° um 12 % <em>größer</em> als auf der Achse, während eine feste Pupille auf \(\cos 45^\circ = 71\) % schrumpfen würde; der Verzeichnungsfaktor (0,345) liegt nahe an dem der dünnen Linse, \(\cos^3 45^\circ = 0{,}354\).</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>À partir de la conservation de l’énergie</h3>
<p>Prenons une scène lointaine de luminance uniforme \(L\). Le flux qui arrive d’un petit cône de directions autour de l’angle de champ \(\theta\) est \(L\,A_\perp(\theta)\,\mathrm{d}\Omega\), où \(A_\perp\) est l’aire du faisceau parallèle qui franchit toutes les ouvertures, mesurée perpendiculairement au faisceau, et \(\mathrm{d}\Omega = \sin\theta\,\mathrm{d}\theta\,\mathrm{d}\varphi\). L’objectif est de révolution : ce flux tombe donc sur la bande comprise entre les hauteurs d’image \(h(\theta)\) et \(h(\theta + \mathrm{d}\theta)\), d’aire \(h\,\mathrm{d}h\,\mathrm{d}\varphi\). L’éclairement y vaut, par rapport au centre où \(h \approx f\theta\),</p>
\[\mathrm{RI}(\theta) = \frac{A_\perp(\theta)}{A_\perp(0)}\cdot\frac{f^2\sin\theta}{h\,\mathrm{d}h/\mathrm{d}\theta}.\]
<p>Pour une lentille mince à pupille ronde fixe, \(A_\perp = A\cos\theta\) et \(h = f\tan\theta\), et la formule donne exactement \(\cos^4\theta\). Un vrai objectif modifie les deux facteurs. L’<em>aberration pupillaire</em> rend la pupille d’entrée vue de côté plus grande (ou plus petite) que \(A\cos\theta\) ; le <em>vignettage mécanique</em> rogne le faisceau au bord des montures ; et la <em>distorsion</em> modifie \(h\,\mathrm{d}h\) : une distorsion en barillet resserre le bord de l’image et y concentre la lumière.</p>
</div><div>
<h3>Comment la page fait le tracé</h3>
<p>Pour chaque angle de champ, le faisceau est tracé à travers la formule de l’objectif avec des rayons réels à 587,6 nm. Son contour est cherché dans 64 directions à partir du rayon principal, par dichotomie sur la frontière entre les rayons qui passent toutes les surfaces et ceux qui ne passent pas ; son aire en découle. La hauteur d’image est celle du rayon principal dans le plan image paraxial, dérivée numériquement. Le diaphragme garde son rayon de conception ; les rayons utiles des autres éléments se situent entre ce que demande le faisceau axial (0 %) et ce que demande le faisceau de plein champ (100 %). Fermer ne réduit que le diaphragme, comme dans un vrai objectif. Les pertes de Fresnel aux surfaces et l’étalement de chaque faisceau par les aberrations sont négligés.</p>
<p>Une méthode indépendante, fondée sur l’aire que les rayons à l’arrivée couvrent dans l’espace des cosinus directeurs côté image, concorde à 1,2 % près pour chaque objectif et chaque réglage des montures proposés ici, et un tracé Monte-Carlo dense de tout le champ converge vers les mêmes courbes. Le Biogon, conçu pour un éclairement homogène, donne 39 % à 45°, là où \(\cos^4\) donne 25 %. Tout le gain vient de la pupille : son faisceau, mesuré perpendiculairement, est 12 % <em>plus grand</em> à 45° que sur l’axe, alors qu’une pupille fixe se réduirait à \(\cos 45^\circ = 71\) % ; son facteur de distorsion (0,345) est proche de celui de la lentille mince, \(\cos^3 45^\circ = 0{,}354\).</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>A partir de la conservación de la energía</h3>
<p>Se considera una escena lejana de luminancia uniforme \(L\). El flujo que llega de un pequeño cono de direcciones en torno al ángulo de campo \(\theta\) es \(L\,A_\perp(\theta)\,\mathrm{d}\Omega\), donde \(A_\perp\) es el área del haz paralelo que atraviesa todas las aperturas, medida perpendicularmente al haz, y \(\mathrm{d}\Omega = \sin\theta\,\mathrm{d}\theta\,\mathrm{d}\varphi\). El objetivo tiene simetría de revolución, así que ese flujo cae en la franja entre las alturas de imagen \(h(\theta)\) y \(h(\theta + \mathrm{d}\theta)\), de área \(h\,\mathrm{d}h\,\mathrm{d}\varphi\). La iluminancia allí, relativa al centro, donde \(h \approx f\theta\), es</p>
\[\mathrm{RI}(\theta) = \frac{A_\perp(\theta)}{A_\perp(0)}\cdot\frac{f^2\sin\theta}{h\,\mathrm{d}h/\mathrm{d}\theta}.\]
<p>Para una lente delgada con una pupila redonda fija, \(A_\perp = A\cos\theta\) y \(h = f\tan\theta\), y la fórmula da exactamente \(\cos^4\theta\). Un objetivo real cambia los dos factores. La <em>aberración pupilar</em> hace que la pupila de entrada vista de lado sea mayor (o menor) que \(A\cos\theta\); el <em>viñeteo mecánico</em> recorta el haz en los aros; y la <em>distorsión</em> cambia \(h\,\mathrm{d}h\): la distorsión de barril comprime el borde de la imagen y concentra allí la luz.</p>
</div><div>
<h3>Cómo hace el trazado la página</h3>
<p>Para cada ángulo de campo, el haz se traza a través de la prescripción con rayos reales a 587,6 nm. Su contorno se busca en 64 direcciones a partir del rayo principal, por bisección en la frontera entre los rayos que pasan todas las superficies y los que no, y de él se obtiene el área. La altura de imagen es la del rayo principal en el plano imagen paraxial, derivada numéricamente. El diafragma conserva su radio de diseño; los radios útiles de los demás elementos están entre lo que necesita el haz axial (0 %) y lo que necesita el haz de campo completo (100 %). Al cerrar solo se reduce el diafragma, como en un objetivo real. No se incluyen las pérdidas de Fresnel en las superficies ni el ensanchamiento de cada haz por las aberraciones.</p>
<p>Un método independiente, el área que los rayos que llegan abarcan en los cosenos directores del espacio imagen, coincide con un margen del 1,2 % en todos los objetivos y ajustes de los aros de esta página, y un trazado Monte Carlo denso de todo el campo converge a las mismas curvas. El Biogon, diseñado para una iluminación uniforme, da un 39 % a 45°, donde \(\cos^4\) da un 25 %. Toda la ganancia está en la pupila: su haz, medido perpendicularmente, es un 12 % <em>mayor</em> a 45° que en el eje, mientras que una pupila fija se reduciría a \(\cos 45^\circ = 71\) %; su factor de distorsión (0,345) está cerca del de la lente delgada, \(\cos^3 45^\circ = 0{,}354\).</p>
</div></div>` },
];
