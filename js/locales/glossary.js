// Glossary terms in the languages of the translated explanations, keyed by the English term
// (js/lib/glossary.js). `match` works as there: whole words, case-sensitive with a capital letter
// only where the English one is an abbreviation. A translated page marks the terms listed here.
export const TERMS = {
  'Depth of field': {
    de: { term: 'Schärfentiefe', match: ['schärfentiefen?'], def: 'Der Entfernungsbereich vor und hinter dem Fokus, der im Bild noch scharf aussieht.' },
    fr: { term: 'Profondeur de champ', match: ['profondeurs? de champ'], def: 'L’intervalle de distances, devant et derrière la mise au point, qui paraît encore net sur l’image.' },
    es: { term: 'Profundidad de campo', match: ['profundidad(?:es)? de campo'], def: 'El intervalo de distancias, por delante y por detrás del enfoque, que todavía se ve nítido en la imagen.' },
  },
  Aperture: {
    de: { term: 'Blende', match: ['blendenöffnung(?:en)?', 'blenden?', 'teleskopöffnung(?:en)?', 'plattenöffnung(?:en)?', 'apertur(?:en)?', 'aperturblenden?'], def: 'Die Öffnung, durch die Licht in ein Objektiv oder Teleskop fällt. Eine größere Öffnung sammelt mehr Licht und kann feinere Details zeigen.' },
    fr: { term: 'Ouverture', match: ['ouvertures?'], def: 'L’orifice par lequel la lumière entre dans un objectif ou un télescope. Une plus grande ouverture recueille plus de lumière et peut montrer des détails plus fins.' },
    es: { term: 'Apertura', match: ['aperturas?'], def: 'El orificio por el que entra la luz en un objetivo o un telescopio. Una apertura mayor recoge más luz y puede mostrar detalles más finos.' },
  },
  'f-number': {
    de: { term: 'Blendenzahl', match: ['blendenzahl(?:en)?', 'arbeitsblendenzahl(?:en)?'], def: 'Die Brennweite geteilt durch die Breite der Objektivöffnung, geschrieben f/2,8 oder f/8. Eine größere Blendenzahl bedeutet eine kleinere Öffnung und weniger Licht.' },
    fr: { term: 'Nombre d’ouverture', match: ['nombres? d’ouverture'], def: 'La focale divisée par la largeur de l’ouverture de l’objectif, notée f/2,8 ou f/8. Un nombre plus grand signifie une ouverture plus petite et moins de lumière.' },
    es: { term: 'Número f', match: ['números? f'], def: 'La distancia focal dividida por la anchura de la apertura del objetivo, escrita f/2,8 o f/8. Un número f mayor significa una apertura más pequeña y menos luz.' },
  },
  Diffraction: {
    de: { term: 'Beugung', match: ['beugung'], def: 'Das Auseinanderlaufen von Lichtwellen an einer Kante oder Öffnung; sie bestimmt das feinste Detail, das ein Objektiv überhaupt zeigen kann.' },
    fr: { term: 'Diffraction', match: ['diffraction'], def: 'L’étalement des ondes lumineuses au passage d’un bord ou d’une ouverture ; elle fixe le détail le plus fin qu’un objectif puisse montrer.' },
    es: { term: 'Difracción', match: ['difracción'], def: 'El ensanchamiento de las ondas de luz al pasar por un borde o una abertura; fija el detalle más fino que un objetivo puede mostrar.' },
  },
  'Focal length': {
    de: { term: 'Brennweite', match: ['brennweiten?'], def: 'Der Abstand hinter einer Linse, in dem sie Licht aus sehr großer Ferne bündelt. Längere Brennweiten vergrößern stärker und zeigen einen engeren Ausschnitt.' },
    fr: { term: 'Focale', match: ['distances? focales?', 'focales?'], def: 'La distance derrière une lentille à laquelle elle fait converger la lumière venue de très loin. Une focale plus longue agrandit davantage et montre un champ plus étroit.' },
    es: { term: 'Distancia focal', match: ['distancias? focal(?:es)?', 'focal(?:es)?'], def: 'La distancia detrás de una lente a la que concentra la luz que llega de muy lejos. Una focal más larga aumenta más y muestra un campo más estrecho.' },
  },
  'Hyperfocal distance': {
    de: { term: 'Hyperfokale Distanz', match: ['hyperfokalen? distanz'], def: 'Die Fokusdistanz, bei der alles von der Hälfte dieser Entfernung bis unendlich scharf aussieht.' },
    fr: { term: 'Distance hyperfocale', match: ['distances? hyperfocales?'], def: 'La distance de mise au point pour laquelle tout paraît net, de la moitié de cette distance à l’infini.' },
    es: { term: 'Distancia hiperfocal', match: ['distancias? hiperfocal(?:es)?'], def: 'La distancia de enfoque con la que todo parece nítido desde la mitad de esa distancia hasta el infinito.' },
  },
  'Circle of confusion': {
    de: { term: 'Zerstreuungskreis', match: ['zerstreuungskreise?s?'], def: 'Der größte Unschärfefleck, der für einen Betrachter noch wie ein scharfer Punkt aussieht; beim Vollformatsensor etwa 0,03 mm.' },
    fr: { term: 'Cercle de confusion', match: ['cercles? de confusion'], def: 'La plus grande tache floue qui ressemble encore à un point net pour l’observateur ; environ 0,03 mm sur un capteur plein format.' },
    es: { term: 'Círculo de confusión', match: ['círculos? de confusión'], def: 'La mayor mancha borrosa que un observador todavía ve como un punto nítido; unos 0,03 mm en un sensor de formato completo.' },
  },
  'Entrance pupil': {
    de: { term: 'Eintrittspupille', match: ['eintrittspupillen?'], def: 'Das Bild der Objektivöffnung, von vorn durch das Objektiv gesehen. Ihre Breite und Lage bestimmen, wie viel Licht einfällt und wo der Punkt der Perspektive liegt.' },
    fr: { term: 'Pupille d’entrée', match: ['pupilles? d’entrée'], def: 'L’image de l’ouverture vue depuis l’avant de l’objectif. Sa largeur et sa position fixent la quantité de lumière qui entre et le point de perspective.' },
    es: { term: 'Pupila de entrada', match: ['pupilas? de entrada'], def: 'La imagen de la apertura vista desde la parte delantera del objetivo. Su anchura y su posición fijan cuánta luz entra y el punto de perspectiva.' },
  },
  Magnification: {
    de: { term: 'Abbildungsmaßstab', match: ['abbildungsma(?:ß|ss)st[aä]be?s?'], def: 'Wie groß das Bild auf dem Sensor im Vergleich zum wirklichen Gegenstand ist; 1 : 1 bedeutet Lebensgröße.' },
    fr: { term: 'Grandissement', match: ['grandissements?'], def: 'La taille de l’image sur le capteur comparée à celle de l’objet réel ; 1 : 1 signifie grandeur nature.' },
    es: { term: 'Aumento', match: ['aumentos?'], def: 'El tamaño de la imagen en el sensor comparado con el del objeto real; 1 : 1 significa tamaño natural.' },
  },
  MTF: {
    de: { term: 'MTF', match: ['MTFs?', 'modulationsübertragungsfunktion(?:en)?'], def: 'Eine Kurve, die zeigt, wie viel Kontrast ein Objektiv oder eine Kamera bei immer feineren Mustern erhält.' },
    fr: { term: 'FTM', match: ['FTM', 'fonctions? de transfert de modulation'], def: 'Une courbe qui montre combien de contraste un objectif ou un appareil conserve pour des motifs de plus en plus fins.' },
    es: { term: 'MTF', match: ['MTF', 'funci(?:ón|ones) de transferencia de modulación'], def: 'Una curva que muestra cuánto contraste conserva un objetivo o una cámara con patrones cada vez más finos.' },
  },
  'Contrast reversal': {
    de: { term: 'Kontrastumkehr', match: ['kontrastumkehr'], def: 'Wenn ein unscharfes Bild feine Streifen mit vertauschtem Schwarz und Weiß zeigt, weil der Unschärfefleck gerade anderthalb Streifen überdeckt.' },
    fr: { term: 'Inversion du contraste', match: ['inversions? du contraste'], def: 'Quand une image floue montre de fines rayures dont le noir et le blanc sont échangés, parce que la tache de flou couvre justement une rayure et demie.' },
    es: { term: 'Inversión del contraste', match: ['inversi(?:ón|ones) del contraste'], def: 'Cuando una imagen borrosa muestra franjas finas con el blanco y el negro intercambiados, porque la mancha de desenfoque cubre justo una franja y media.' },
  },
  Bokeh: {
    de: { term: 'Bokeh', match: ['bokeh', 'bokeh-scheiben?'], def: 'Das Aussehen der unscharfen Bildteile, vor allem der Scheiben, die aus Lichtpunkten entstehen.' },
    fr: { term: 'Bokeh', match: ['bokeh'], def: 'L’aspect des parties floues d’une image, surtout des disques que forment les points lumineux.' },
    es: { term: 'Bokeh', match: ['bokeh'], def: 'El aspecto de las partes desenfocadas de una imagen, sobre todo de los discos que forman los puntos de luz.' },
  },
  'Airy disk': {
    de: { term: 'Airy-Scheibchen', match: ['airy-scheibchen', 'airy-muster'], def: 'Der helle mittlere Fleck mit schwachen Ringen, zu dem ein perfektes rundes Objektiv einen Lichtpunkt macht.' },
    fr: { term: 'Disque d’Airy', match: ['disques? d’airy', 'figures? d’airy'], def: 'La tache centrale brillante, entourée d’anneaux faibles, en laquelle un objectif rond parfait transforme un point lumineux.' },
    es: { term: 'Disco de Airy', match: ['discos? de airy', 'patr(?:ón|ones) de airy'], def: 'La mancha central brillante, con anillos débiles, en la que un objetivo redondo perfecto convierte un punto de luz.' },
  },
  'Crop factor': {
    de: { term: 'Cropfaktor', match: ['cropfaktor(?:en|s)?'], def: 'Wie viel kleiner ein Sensor ist als ein Vollformatsensor (36 × 24 mm), gemessen an der Diagonale.' },
    fr: { term: 'Facteur de recadrage', match: ['facteurs? de recadrage'], def: 'De combien un capteur est plus petit qu’un capteur plein format (36 × 24 mm), mesuré sur la diagonale.' },
    es: { term: 'Factor de recorte', match: ['factor(?:es)? de recorte'], def: 'Cuánto más pequeño es un sensor que uno de formato completo (36 × 24 mm), medido en la diagonal.' },
  },
  'Exit pupil': {
    de: { term: 'Austrittspupille', match: ['austrittspupillen?'], def: 'Das Bild der Objektivöffnung, vom Sensor aus gesehen; das Licht scheint von dort zu kommen.' },
    fr: { term: 'Pupille de sortie', match: ['pupilles? de sortie'], def: 'L’image de l’ouverture de l’objectif vue depuis le capteur ; la lumière semble en provenir.' },
    es: { term: 'Pupila de salida', match: ['pupilas? de salida'], def: 'La imagen de la apertura del objetivo vista desde el sensor; la luz parece llegar desde ella.' },
  },
  'Refractive index': {
    de: { term: 'Brechzahl', match: ['brechzahl(?:en)?', 'brechungsind(?:ex|exes|izes)'], def: 'Wie viel langsamer Licht in einem Stoff läuft als im Vakuum. Davon hängt ab, wie stark der Stoff Licht bricht: etwa 1,5 bei Glas und 1,33 bei Wasser.' },
    fr: { term: 'Indice de réfraction', match: ['indices? de réfraction'], def: 'Dit combien de fois la lumière va moins vite dans un matériau que dans le vide, ce qui fixe la force avec laquelle il la dévie : environ 1,5 pour le verre et 1,33 pour l’eau.' },
    es: { term: 'Índice de refracción', match: ['índices? de refracción'], def: 'Cuánto más despacio viaja la luz en un material que en el vacío, lo que determina cuánto la desvía ese material: aproximadamente 1,5 para el vidrio y 1,33 para el agua.' },
  },
  Paraxial: {
    de: { term: 'Paraxial', match: ['paraxial(?:e[nrsm]?)?'], def: 'Beschreibt Strahlen, die nahe an der Achse bleiben und nur kleine Winkel mit ihr bilden; dort sind die einfachen Linsenformeln genau.' },
    fr: { term: 'Paraxial', match: ['paraxia(?:le?s?|ux)'], def: 'Se dit des rayons qui restent près de l’axe et font avec lui de petits angles ; les formules simples des lentilles y sont exactes ou presque.' },
    es: { term: 'Paraxial', match: ['paraxial(?:es)?'], def: 'Describe los rayos que van cerca del eje y forman ángulos pequeños con él, donde las fórmulas sencillas de las lentes son precisas.' },
  },
  Vignetting: {
    de: { term: 'Vignettierung', match: ['vignettierung(?:en)?', 'randabschattung(?:en)?'], def: 'Der Helligkeitsabfall eines Bildes zu den Ecken hin.' },
    fr: { term: 'Vignettage', match: ['vignettages?'], def: 'L’assombrissement d’une image vers ses coins.' },
    es: { term: 'Viñeteo', match: ['viñeteos?', 'viñeteado'], def: 'El oscurecimiento de una imagen hacia las esquinas.' },
  },
  Perspective: {
    de: { term: 'Perspektive', match: ['perspektiven?'], def: 'Das Größenverhältnis naher und ferner Dinge im Bild; es hängt nur davon ab, wo die Kamera steht.' },
    fr: { term: 'Perspective', match: ['perspectives?'], def: 'Le rapport entre les tailles des objets proches et lointains sur une image ; il dépend uniquement de l’endroit où se trouve l’appareil.' },
    es: { term: 'Perspectiva', match: ['perspectivas?'], def: 'La relación entre los tamaños de lo cercano y lo lejano en una imagen; depende solo de dónde está la cámara.' },
  },
  Distortion: {
    de: { term: 'Verzeichnung', match: ['verzeichnung(?:en)?'], def: 'Ein Abbildungsfehler, der gerade Linien im Bild nach außen (tonnenförmig) oder nach innen (kissenförmig) biegt, ohne sie unscharf zu machen.' },
    fr: { term: 'Distorsion', match: ['distorsions?'], def: 'Un défaut d’objectif qui courbe les lignes droites de l’image, vers l’extérieur (en barillet) ou vers l’intérieur (en coussinet), sans les rendre floues.' },
    es: { term: 'Distorsión', match: ['distorsi(?:ón|ones)'], def: 'Un defecto del objetivo que curva las líneas rectas de la imagen hacia fuera (barril) o hacia dentro (cojín), sin emborronarlas.' },
  },
  Parallax: {
    de: { term: 'Parallaxe', match: ['parallaxen?'], def: 'Die scheinbare Verschiebung eines nahen Gegenstands vor einem fernen Hintergrund, wenn sich der Standpunkt ändert.' },
    fr: { term: 'Parallaxe', match: ['parallaxes?'], def: 'Le déplacement apparent d’un objet proche devant un fond lointain quand le point de vue change.' },
    es: { term: 'Paralaje', match: ['paralajes?'], def: 'El desplazamiento aparente de un objeto cercano sobre un fondo lejano cuando cambia el punto de vista.' },
  },
  Aberration: {
    de: { term: 'Aberration', match: ['aberration(?:en)?', 'abbildungsfehlern?', 'abbildungsfehlers'], def: 'Jede Art, auf die eine wirkliche Linse oder ein Spiegel es verfehlt, das Licht eines Punktes wieder in einem Punkt zu vereinen.' },
    fr: { term: 'Aberration', match: ['aberrations?'], def: 'Tout défaut par lequel un objectif ou un miroir réel ne ramène pas en un seul point la lumière venue d’un point.' },
    es: { term: 'Aberración', match: ['aberraci(?:ón|ones)'], def: 'Cualquier forma en que una lente o un espejo reales no logran llevar la luz de un punto a un solo punto.' },
  },
  'Spherical aberration': {
    de: { term: 'Sphärische Aberration', match: ['sphärischen? aberration(?:en)?', 'sphärischer aberration(?:en)?'], def: 'Ein Fehler kugelförmiger Linsenflächen: Strahlen durch den Rand werden in einer anderen Entfernung gebündelt als Strahlen durch die Mitte.' },
    fr: { term: 'Aberration sphérique', match: ['aberrations? sphériques?'], def: 'Un défaut des surfaces en portion de sphère : les rayons passant par le bord convergent à une autre distance que ceux passant par le centre.' },
    es: { term: 'Aberración esférica', match: ['aberraci(?:ón|ones) esféricas?'], def: 'Un error de las superficies esféricas de las lentes: los rayos que pasan por el borde se enfocan a distinta distancia que los que pasan por el centro.' },
  },
  Coma: {
    de: { term: 'Koma', match: ['koma'], def: 'Ein Abbildungsfehler abseits der Achse, der Sterne am Bildrand zu kleinen Kometen verformt.' },
    fr: { term: 'Coma', match: ['comas?'], def: 'Un défaut d’objectif, hors de l’axe, qui donne aux étoiles proches du bord de l’image la forme de petites comètes.' },
    es: { term: 'Coma', match: ['comas?'], def: 'Un defecto del objetivo fuera del eje que convierte las estrellas cercanas al borde de la imagen en pequeñas formas de cometa.' },
  },
  Astigmatism: {
    de: { term: 'Astigmatismus', match: ['astigmatismus'], def: 'Ein Abbildungsfehler, bei dem Linien zweier Richtungen in verschiedenen Entfernungen scharf werden, sodass Punkte zu kurzen Strichen oder Kreuzen werden.' },
    fr: { term: 'Astigmatisme', match: ['astigmatismes?'], def: 'Un défaut d’objectif qui met au point les lignes de deux directions à des distances différentes et étire les points en petits traits ou en croix.' },
    es: { term: 'Astigmatismo', match: ['astigmatismos?'], def: 'Un defecto del objetivo que enfoca las líneas de dos direcciones a distancias distintas y estira los puntos en rayitas o cruces.' },
  },
  'Field curvature': {
    de: { term: 'Bildfeldwölbung', match: ['bildfeldwölbung(?:en)?'], def: 'Ein Abbildungsfehler, bei dem das scharfe Bild auf einer gewölbten Fläche liegt; ein ebener Sensor kann dann nicht überall scharf sein.' },
    fr: { term: 'Courbure de champ', match: ['courbures? de champ'], def: 'Un défaut d’objectif où l’image nette se forme sur une surface courbe : un capteur plan ne peut donc pas être net partout.' },
    es: { term: 'Curvatura de campo', match: ['curvaturas? del? campo'], def: 'Un defecto del objetivo por el que la imagen nítida queda sobre una superficie curva, así que un sensor plano no puede estar enfocado en todas partes.' },
  },
  'Chromatic aberration': {
    de: { term: 'Chromatische Aberration', match: ['chromatische[nr]? aberration(?:en)?', 'farbfehlern?', 'farbfehlers'], def: 'Ein Abbildungsfehler, der entsteht, weil Glas jede Farbe anders bricht; er erzeugt farbige Säume.' },
    fr: { term: 'Aberration chromatique', match: ['aberrations? chromatiques?'], def: 'Un défaut d’objectif dû au verre, qui dévie différemment chaque couleur ; il produit des franges colorées.' },
    es: { term: 'Aberración cromática', match: ['aberraci(?:ón|ones) cromáticas?'], def: 'Un defecto del objetivo que aparece porque el vidrio desvía cada color de forma distinta, lo que produce bordes de colores.' },
  },
  Dispersion: {
    de: { term: 'Dispersion', match: ['dispersion(?:en)?'], def: 'Die Eigenschaft eines Stoffes, verschiedene Farben verschieden stark zu brechen; dadurch wird weißes Licht zu einem Spektrum aufgefächert.' },
    fr: { term: 'Dispersion', match: ['dispersions?'], def: 'Le fait qu’un matériau dévie plus ou moins la lumière selon sa couleur, ce qui étale la lumière blanche en un spectre.' },
    es: { term: 'Dispersión', match: ['dispersión cromática', '(?<!funci(?:ón|ones) de )dispersión(?! de (?:punto|rayleigh|mie|la luz)| múltiple| simple| total)'], def: 'La propiedad de un material de desviar cada color en distinta medida, lo que abre la luz blanca en un espectro.' },
  },
  'Abbe number': {
    de: { term: 'Abbe-Zahl', match: ['abbe-zahl(?:en)?', 'abbezahl(?:en)?'], def: 'Ein Maß dafür, wie wenig ein Glas die Farben auffächert; hohe Werte (ab 60) bedeuten geringe Dispersion.' },
    fr: { term: 'Nombre d’Abbe', match: ['nombres? d’abbe'], def: 'Une mesure de la faiblesse avec laquelle un verre étale les couleurs ; une valeur élevée (60 ou plus) signifie une faible dispersion.' },
    es: { term: 'Número de Abbe', match: ['números? de abbe'], def: 'Una medida de lo poco que un vidrio separa los colores; los valores altos (60 o más) significan baja dispersión.' },
  },
  Wavefront: {
    de: { term: 'Wellenfront', match: ['wellenfront(?:en)?', 'wellenfrontfehlern?', 'wellenfrontfehlers'], def: 'Eine Fläche, auf der alle Lichtwellen im Gleichtakt schwingen; ein perfektes Objektiv macht daraus eine Kugelfläche um den Bildpunkt.' },
    fr: { term: 'Front d’onde', match: ['fronts? d’ondes?', 'surfaces? d’ondes?'], def: 'Une surface sur laquelle les ondes lumineuses vibrent toutes au même pas ; un objectif parfait en fait une sphère centrée sur le point image.' },
    es: { term: 'Frente de onda', match: ['frentes? de ondas?'], def: 'Una superficie en la que todas las ondas de luz van al mismo compás; un objetivo perfecto la convierte en una esfera centrada en el punto imagen.' },
  },
  'Point-spread function': {
    de: { term: 'Punktspreizfunktion', match: ['punktspreizfunktion(?:en)?', 'punktbildfunktion(?:en)?', 'punktverwaschungsfunktion(?:en)?', 'PSFs?'], def: 'Das Bild, das ein Objektiv oder Teleskop von einem einzelnen Lichtpunkt macht (PSF); jedes Bild ist daraus zusammengesetzt.' },
    fr: { term: 'Fonction d’étalement du point', match: ['fonctions? d’étalement (?:du|de) point', 'FEP', 'PSFs?'], def: 'L’image qu’un objectif ou un télescope donne d’un seul point lumineux ; toute image est construite à partir d’elle.' },
    es: { term: 'Función de dispersión de punto', match: ['funci(?:ón|ones) de dispersión de(?:l| un)? puntos?', 'PSFs?'], def: 'La imagen que un objetivo o un telescopio forma de un solo punto de luz; todas las imágenes se componen a partir de ella.' },
  },
  'Strehl ratio': {
    de: { term: 'Strehl-Verhältnis', match: ['strehl-verhältnis(?:se|ses|sen)?', 'strehl-zahl(?:en)?', 'strehlzahl(?:en)?'], def: 'Die Spitzenhelligkeit eines Sternbilds im Vergleich zu der eines perfekten optischen Systems; 1 ist perfekt, 0,8 gilt als beugungsbegrenzt.' },
    fr: { term: 'Rapport de Strehl', match: ['rapports? de strehl'], def: 'La luminosité maximale de l’image d’une étoile comparée à celle que donnerait une optique parfaite ; 1 est parfait, et à partir de 0,8 on parle d’optique limitée par la diffraction.' },
    es: { term: 'Razón de Strehl', match: ['(?:raz(?:ón|ones)|relaci(?:ón|ones)|cocientes?) de strehl'], def: 'El brillo máximo de la imagen de una estrella comparado con el que daría un sistema óptico perfecto; 1 es perfecto y 0,8 ya se considera limitado por difracción.' },
  },
  'Zernike polynomials': {
    de: { term: 'Zernike-Polynome', match: ['zernike-polynom(?:en?|s)?', 'zernike-term(?:en?|s)?', 'zernike-koeffizient(?:en)?', 'zernike-anpassung(?:en)?'], def: 'Ein fester Satz von Wellenfrontformen (Defokus, Astigmatismus, Koma und so weiter), aus denen sich jede Wellenfront über einer runden Öffnung zusammensetzen lässt; der Anteil jeder Form ist der gemessene oder berechnete Fehler.' },
    fr: { term: 'Polynômes de Zernike', match: ['polynômes? de zernike', 'termes? de zernike', 'modes? de zernike', 'ajustements? de zernike'], def: 'Une série de formes types (défocalisation, astigmatisme, coma, etc.) dont la somme reproduit n’importe quel front d’onde sur une ouverture ronde ; la quantité de chacune chiffre l’erreur mesurée ou calculée.' },
    es: { term: 'Polinomios de Zernike', match: ['(?:polinomios?|términos?|ajustes?) de zernike'], def: 'Un conjunto estándar de formas de frente de onda (desenfoque, astigmatismo, coma, aberración esférica, etc.) que, sumadas, dan cualquier frente de onda sobre una apertura redonda; la cantidad de cada una es el error medido o calculado.' },
  },
  'Three-mirror anastigmat': {
    de: { term: 'Drei-Spiegel-Anastigmat', match: ['drei-spiegel-anastigmat(?:en?|s)?', 'dreispiegel-anastigmat(?:en?|s)?'], def: 'Ein Teleskop aus drei gekrümmten Spiegeln, deren Formen sphärische Aberration, Koma und Astigmatismus zugleich aufheben. So bleiben Sterne über ein viel größeres Feld scharf als mit zwei Spiegeln; JWST und Roman sind so gebaut.' },
    fr: { term: 'Anastigmat à trois miroirs', match: ['anastigmats? à trois miroirs'], def: 'Un télescope à trois miroirs courbes dont les formes annulent ensemble aberration sphérique, coma et astigmatisme ; les étoiles restent nettes sur un champ bien plus large qu’avec deux miroirs. JWST et Roman sont ainsi construits.' },
    es: { term: 'Anastigmático de tres espejos', match: ['anastigmáticos? de tres espejos'], def: 'Un telescopio con tres espejos curvos cuyas formas anulan a la vez la aberración esférica, el coma y el astigmatismo; da estrellas nítidas en un campo mucho más amplio que con dos espejos. Así son JWST y Roman.' },
  },
  'Full-field display': {
    de: { term: 'Vollfeld-Darstellung', match: ['vollfeld-darstellung(?:en)?', 'vollfelddarstellung(?:en)?'], def: 'Eine Karte des Bildfelds eines Teleskops, auf der an jedem Punkt ein kleiner Strich oder Pfeil zeigt, wie groß ein Abbildungsfehler dort ist und wohin er weist.' },
    fr: { term: 'Carte de champ complet', match: ['cartes? de champ complet'], def: 'Une carte du champ d’un télescope où un petit trait ou une flèche indique, en chaque point, la taille et la direction d’une aberration.' },
    es: { term: 'Mapa de campo completo', match: ['mapas? de campo completo'], def: 'Un mapa del campo de un telescopio con una rayita o flecha en cada punto que muestra cuánta aberración hay allí y hacia dónde apunta.' },
  },
  'Diffraction-limited': {
    de: { term: 'Beugungsbegrenzt', match: ['beugungsbegrenzt(?:e[nrsm]?)?'], def: 'So gut gebaut, dass die Beugung und nicht Abbildungsfehler die Schärfe begrenzt.' },
    fr: { term: 'Limité par la diffraction', match: ['limité(?:e|s|es)? par la diffraction'], def: 'Si bien réalisé que c’est la diffraction, et non les défauts de l’optique, qui fixe la netteté.' },
    es: { term: 'Limitado por difracción', match: ['limitad[oa]s? por (?:la )?difracción'], def: 'Tan bien hecho que la nitidez la fija la difracción y no los defectos del objetivo.' },
  },
  Interference: {
    de: { term: 'Interferenz', match: ['interferenz(?:en)?'], def: 'Lichtwellen verstärken sich, wo Wellenberge zusammentreffen, und löschen sich aus, wo Berg auf Tal trifft.' },
    fr: { term: 'Interférence', match: ['interférences?'], def: 'Des ondes lumineuses qui se renforcent là où leurs crêtes se rencontrent et s’annulent là où une crête rencontre un creux.' },
    es: { term: 'Interferencia', match: ['interferencias?'], def: 'La suma de ondas de luz: se refuerzan donde coinciden sus crestas y se anulan donde una cresta coincide con un valle.' },
  },
  Polarisation: {
    de: { term: 'Polarisation', match: ['polarisation', 'polarisiert(?:e[nrsm]?)?', 'polarisationen'], def: 'Die Richtung, in der eine Lichtwelle quer zu ihrer Ausbreitung schwingt.' },
    fr: { term: 'Polarisation', match: ['polarisations?', 'polarisé(?:e|s|es)?'], def: 'La direction dans laquelle vibre une onde lumineuse, en travers de sa direction de propagation.' },
    es: { term: 'Polarización', match: ['polarizaci(?:ón|ones)', 'polarizad[oa]s?'], def: 'La dirección en la que vibra una onda de luz, perpendicular a la dirección en la que avanza.' },
  },
  Sundog: {
    de: { term: 'Nebensonne', match: ['nebensonnen?'], def: 'Ein heller, oft farbiger Fleck neben der Sonne. Ihn erzeugen flache Eiskristalle, die waagerecht wie fallende Blätter schweben.' },
    fr: { term: 'Parhélie', match: ['parhélies?', 'faux soleils?'], def: 'Une tache brillante, souvent colorée, à côté du Soleil ; elle est due à des cristaux de glace plats qui flottent à l’horizontale, comme des feuilles qui tombent.' },
    es: { term: 'Parhelio', match: ['parhelios?'], def: 'Una mancha brillante, a menudo coloreada, a un lado del Sol, producida por cristales planos de hielo que flotan horizontales como hojas que caen.' },
  },
  Glory: {
    de: { term: 'Glorie', match: ['glorien?'], def: 'Farbige Ringe um den Schatten deines Kopfes oder eines Flugzeugs auf einer Wolke darunter; winzige Wolkentröpfchen werfen dabei Licht zurück.' },
    fr: { term: 'Gloire', match: ['gloires?'], def: 'Des anneaux colorés autour de l’ombre de votre tête ou d’un avion sur un nuage en contrebas, dus à de minuscules gouttelettes qui renvoient la lumière en arrière.' },
    es: { term: 'Gloria', match: ['glorias?'], def: 'Anillos de colores alrededor de la sombra de tu cabeza o de un avión sobre una nube situada debajo, formados por gotitas de nube que devuelven la luz.' },
  },
  Fogbow: {
    de: { term: 'Nebelbogen', match: ['nebelb[oö]gens?'], def: 'Ein breiter, fast weißer Regenbogen aus Nebel- oder Wolkentröpfchen, die zu klein sind, um die Farben zu trennen.' },
    fr: { term: 'Arc de brouillard', match: ['arcs? de brouillard', 'arcs?-en-ciel blancs?'], def: 'Un arc-en-ciel large et presque blanc, formé par des gouttelettes de brouillard ou de nuage trop petites pour séparer les couleurs.' },
    es: { term: 'Arco de niebla', match: ['arcos? de niebla'], def: 'Un arcoíris ancho y casi blanco, formado por gotitas de niebla o de nube demasiado pequeñas para separar los colores.' },
  },
  'Antisolar point': {
    de: { term: 'Gegenpunkt der Sonne', match: ['gegenpunkte?s? der sonne', 'sonnengegenpunkt(?:e?s|e)?'], def: 'Der Punkt am Himmel genau gegenüber der Sonne, wohin der Schatten deines Kopfes fällt; Regenbögen und Glorien haben dort ihre Mitte.' },
    fr: { term: 'Point antisolaire', match: ['points? antisolaires?'], def: 'Le point du ciel exactement opposé au Soleil, là où tombe l’ombre de votre tête ; les arcs-en-ciel et les gloires sont centrés sur lui.' },
    es: { term: 'Punto antisolar', match: ['puntos? antisolar(?:es)?'], def: 'El punto del cielo exactamente opuesto al Sol, donde cae la sombra de tu cabeza; los arcoíris y las glorias están centrados en él.' },
  },
  'Supernumerary bow': {
    de: { term: 'Interferenzbogen', match: ['interferenzb[oö]gens?', 'überzählige[nr]? regenb[oö]gens?'], def: 'Ein schwacher zusätzlicher Streifen dicht innerhalb eines Regenbogens; er entsteht durch Interferenz von Lichtwellen, die einen Tropfen unter demselben Winkel verlassen.' },
    fr: { term: 'Arc surnuméraire', match: ['arcs? surnuméraires?', 'surnuméraires'], def: 'Une faible bande supplémentaire juste à l’intérieur d’un arc-en-ciel, due à des ondes lumineuses qui sortent d’une goutte sous le même angle et interfèrent.' },
    es: { term: 'Arco supernumerario', match: ['arcos? supernumerarios?', 'supernumerarios?'], def: 'Una banda tenue adicional justo por dentro del arcoíris, formada por ondas de luz que salen de una gota con el mismo ángulo e interfieren.' },
  },
  'Photon sphere': {
    de: { term: 'Photonensphäre', match: ['photonensphären?'], def: 'Der Abstand von einem Schwarzen Loch, in dem Licht es auf einer Kreisbahn umlaufen kann: das Anderthalbfache des Horizontradius.' },
    fr: { term: 'Sphère de photons', match: ['sphères? (?:de|des) photons'], def: 'La distance à un trou noir, une fois et demie le rayon de son horizon, à laquelle la lumière peut tourner autour de lui en cercle.' },
    es: { term: 'Esfera de fotones', match: ['esferas? de fotones'], def: 'La distancia a un agujero negro, una vez y media el radio de su horizonte, a la que la luz puede dar vueltas en círculo a su alrededor.' },
  },
  'Gravitational radius': {
    de: { term: 'Gravitationsradius', match: ['gravitationsradi(?:us|en)'], def: 'Die natürliche Länge eines Schwarzen Lochs: seine Masse mal Gravitationskonstante, geteilt durch das Quadrat der Lichtgeschwindigkeit; der halbe Horizontradius.' },
    fr: { term: 'Rayon gravitationnel', match: ['rayons? gravitationnels?'], def: 'La longueur naturelle d’un trou noir : sa masse multipliée par la constante de gravitation et divisée par le carré de la vitesse de la lumière, soit la moitié du rayon de l’horizon.' },
    es: { term: 'Radio gravitacional', match: ['radios? gravitacional(?:es)?'], def: 'La longitud natural de un agujero negro: su masa por la constante de la gravitación, dividida por el cuadrado de la velocidad de la luz; es la mitad del radio del horizonte.' },
  },
  'Pixel pitch': {
    de: { term: 'Pixelabstand', match: ['pixelabst[aä]nd(?:e?s|en?)?'], def: 'Der Abstand von der Mitte eines Pixels zur Mitte des nächsten.' },
    fr: { term: 'Pas des pixels', match: ['pas (?:des|de|du) pixels?'], def: 'La distance du centre d’un pixel au centre du suivant.' },
    es: { term: 'Paso de píxel', match: ['pasos? del? píxel(?:es)?'], def: 'La distancia entre el centro de un píxel y el del siguiente.' },
  },
  'Nyquist limit': {
    de: { term: 'Nyquist-Grenze', match: ['nyquist(?:-grenze|-frequenz(?:en)?)?'], def: 'Das feinste Muster, das ein Pixelraster richtig aufzeichnen kann: eine dunkle und eine helle Linie auf zwei Pixel.' },
    fr: { term: 'Limite de Nyquist', match: ['(?:(?:limite|fréquence)s? de )?nyquist'], def: 'Le motif le plus fin qu’une grille de pixels peut enregistrer correctement : une ligne sombre et une ligne claire pour deux pixels.' },
    es: { term: 'Límite de Nyquist', match: ['(?:límites?|frecuencias?) de nyquist', 'nyquist'], def: 'El patrón más fino que una rejilla de píxeles puede registrar correctamente: una línea oscura y una clara por cada dos píxeles.' },
  },
  Aliasing: {
    de: { term: 'Aliasing', match: ['aliasing', 'alias-effekte?s?', 'alias-muster[ns]?'], def: 'Details, die für das Pixelraster zu fein sind, erscheinen als falsches, gröberes Muster.' },
    fr: { term: 'Repliement', match: ['repliements?(?: de spectre)?', 'aliasing'], def: 'Un détail trop fin pour la grille de pixels qui réapparaît sous la forme d’un faux motif, plus grossier.' },
    es: { term: 'Aliasing', match: ['aliasing'], def: 'Detalle demasiado fino para la rejilla de píxeles que reaparece como un patrón falso más grueso.' },
  },
  'Moiré': {
    de: { term: 'Moiré', match: ['moirés?', 'moiré-muster[ns]?'], def: 'Wellige falsche Muster, die entstehen, wenn ein Pixelraster ein feines regelmäßiges Muster aufnimmt.' },
    fr: { term: 'Moiré', match: ['moirés?'], def: 'De faux motifs ondulés qui apparaissent quand une grille de pixels enregistre un motif fin et régulier.' },
    es: { term: 'Muaré', match: ['muarés?', 'moirés?'], def: 'Patrones ondulados falsos que aparecen cuando una rejilla de píxeles registra un patrón fino y regular.' },
  },
  'Bayer filter': {
    de: { term: 'Bayer-Filter', match: ['bayer(?:-filter[ns]?|-farbfilter[ns]?|-sensor(?:s|en)?|-mosaike?s?|-matrix|-muster[ns]?)?'], def: 'Ein Raster aus roten, grünen und blauen Filtern über den Pixeln, mit dem ein einziger Sensor Farben aufzeichnen kann.' },
    fr: { term: 'Matrice de Bayer', match: ['(?:(?:matrice|filtre|mosaïque|capteur)s? (?:de )?)?bayer'], def: 'Une grille de filtres rouges, verts et bleus posée sur les pixels, qui permet à un seul capteur d’enregistrer la couleur.' },
    es: { term: 'Filtro de Bayer', match: ['(?:filtros?|sensor(?:es)?|mosaicos?|matri(?:z|ces)) (?:de )?bayer', 'bayer'], def: 'Una rejilla de filtros rojos, verdes y azules sobre los píxeles que permite a un solo sensor registrar el color.' },
  },
  'Shot noise': {
    de: { term: 'Schrotrauschen', match: ['schrotrauschens?', 'photonenrauschens?', 'photonen-schrotrauschens?'], def: 'Die zufällige Schwankung der Zahl eintreffender Photonen, bei wenig Licht das wichtigste Rauschen.' },
    fr: { term: 'Bruit de photons', match: ['bruits? (?:de|des) photons', 'bruits? de grenaille'], def: 'Les variations aléatoires du nombre de photons qui arrivent ; c’est le bruit principal quand la lumière est faible.' },
    es: { term: 'Ruido de disparo', match: ['ruidos? de disparo', 'ruido fotónico', 'ruido de fotones'], def: 'La variación aleatoria en el número de fotones que llegan; es el ruido principal con poca luz.' },
  },
  'Read noise': {
    de: { term: 'Ausleserauschen', match: ['ausleserauschens?'], def: 'Rauschen, das die Sensorelektronik bei jedem Auslesen eines Pixels hinzufügt.' },
    fr: { term: 'Bruit de lecture', match: ['bruits? de lecture'], def: 'Le bruit qu’ajoute l’électronique du capteur à chaque lecture d’un pixel.' },
    es: { term: 'Ruido de lectura', match: ['ruidos? de lectura'], def: 'El ruido que añade la electrónica del sensor cada vez que se lee un píxel.' },
  },
  'Signal-to-noise ratio': {
    de: { term: 'Signal-Rausch-Verhältnis', match: ['signal-rausch-verhältnis(?:se|ses|sen)?', 'SNR'], def: 'Wie viel größer das echte Signal ist als das zufällige Rauschen (SNR); ab etwa 10 sieht ein Bild sauber aus.' },
    fr: { term: 'Rapport signal sur bruit', match: ['rapports? signal(?: sur |[/-]| à )bruit', 'RSB', 'SNR'], def: 'Dit combien de fois le vrai signal dépasse le bruit aléatoire ; au-dessus de 10 environ, une image paraît propre.' },
    es: { term: 'Relación señal-ruido', match: ['relaci(?:ón|ones) señal[-/ ]ruido', 'SNR', 'S/R'], def: 'Cuántas veces mayor es la señal real que el ruido aleatorio; por encima de 10, más o menos, la imagen se ve limpia.' },
  },
  'Dynamic range': {
    de: { term: 'Dynamikumfang', match: ['dynamikumf[aä]ng(?:e?s|en?)?'], def: 'Das Verhältnis zwischen dem hellsten und dem dunkelsten Licht, das ein Sensor in einer Aufnahme festhalten kann, meist in Blendenstufen angegeben.' },
    fr: { term: 'Plage dynamique', match: ['plages? dynamiques?'], def: 'Le rapport entre la lumière la plus vive et la plus faible qu’un capteur peut enregistrer en une seule prise, compté d’ordinaire en diaphragmes.' },
    es: { term: 'Rango dinámico', match: ['rangos? dinámicos?'], def: 'La razón entre la luz más intensa y la más débil que un sensor puede registrar en una sola toma; suele contarse en pasos.' },
  },
  ISO: {
    de: { term: 'ISO', match: ['ISO', 'iso-wert(?:e?s|en?)?', 'iso-zahl(?:en)?'], def: 'Die Kameraeinstellung, die das Signal verstärkt; mehr Licht sammelt sie nicht.' },
    fr: { term: 'ISO', match: ['ISO'], def: 'Le réglage de l’appareil qui amplifie le signal ; il ne recueille pas plus de lumière.' },
    es: { term: 'ISO', match: ['ISO'], def: 'El ajuste de la cámara que amplifica la señal; no recoge más luz.' },
  },
  Photon: {
    de: { term: 'Photon', match: ['photon(?:s|en)?'], def: 'Ein einzelnes Paket Lichtenergie. Licht wird immer Photon für Photon nachgewiesen.' },
    fr: { term: 'Photon', match: ['photons?'], def: 'Un paquet élémentaire d’énergie lumineuse. La lumière est détectée un photon à la fois.' },
    es: { term: 'Fotón', match: ['fot(?:ón|ones)'], def: 'Un paquete individual de energía luminosa. La luz se detecta fotón a fotón.' },
  },
  'Rolling shutter': {
    de: { term: 'Rolling Shutter', match: ['rolling[- ]shutters?'], def: 'Ein Sensor, der sein Bild Zeile für Zeile ausliest; schnelle Bewegungen werden deshalb in jeder Zeile zu einem etwas anderen Zeitpunkt aufgezeichnet.' },
    fr: { term: 'Obturateur roulant', match: ['obturateurs? roulants?', 'rolling shutter'], def: 'Un capteur qui lit son image ligne par ligne : un mouvement rapide y est donc enregistré à des instants légèrement différents d’une ligne à l’autre.' },
    es: { term: 'Obturador rodante', match: ['obturador(?:es)? rodantes?', 'rolling shutter'], def: 'Un sensor que lee la imagen línea a línea, de modo que un movimiento rápido queda registrado en momentos algo distintos en cada línea.' },
  },
  Gamut: {
    de: { term: 'Farbumfang', match: ['farbumf[aä]ng(?:e?s|en?)?', 'gamuts?', 'displayfarbr[aä]um(?:e?s|en?)?'], def: 'Der Bereich von Farben, den ein Display, ein Drucker oder ein Satz Leuchten erzeugen kann; Farben außerhalb lassen sich nur annähern.' },
    fr: { term: 'Gamut', match: ['gamuts?'], def: 'L’ensemble des couleurs qu’un écran, une imprimante ou un jeu de lampes peut produire ; les autres couleurs ne peuvent être rendues qu’approximativement.' },
    es: { term: 'Gama de colores', match: ['gamas? de (?:colores|pantalla)', 'gamas? cromáticas?', 'gamuts?'], def: 'El conjunto de colores que puede producir una pantalla, una impresora o un grupo de luces; los colores que quedan fuera solo pueden aproximarse.' },
  },
  Chromaticity: {
    de: { term: 'Farbort', match: ['farbort(?:e?s)?', 'farbörtern?', 'farbart(?:en)?'], def: 'Farbton und Sättigung einer Farbe ohne ihre Helligkeit, angegeben als zwei Zahlen (x, y) in der CIE-Farbtafel.' },
    fr: { term: 'Chromaticité', match: ['chromaticités?'], def: 'La teinte et la saturation d’une couleur, sans sa luminosité, données par deux nombres (x, y) sur le diagramme CIE.' },
    es: { term: 'Cromaticidad', match: ['cromaticidad(?:es)?'], def: 'El tono y la saturación de un color sin su brillo, dados por dos números (x, y) en el diagrama CIE.' },
  },
  Metamerism: {
    de: { term: 'Metamerie', match: ['metamerie'], def: 'Zwei verschiedene Spektren sehen für einen Betrachter oder unter einem Licht gleichfarbig aus, für einen anderen oder unter anderem Licht aber nicht.' },
    fr: { term: 'Métamérisme', match: ['métamérisme', 'métamères?'], def: 'Deux spectres différents qui donnent la même couleur pour un observateur ou un éclairage, mais pas pour un autre.' },
    es: { term: 'Metamerismo', match: ['metamerismos?'], def: 'Dos espectros distintos que parecen el mismo color a un observador o bajo una luz, pero no a otro observador o bajo otra luz.' },
  },
  'Integral-field unit': {
    de: { term: 'Integralfeldeinheit', match: ['integralfeldeinheit(?:en)?', 'integralfeld-einheit(?:en)?', 'IFUs?'], def: 'Ein Gerät, das ein kleines Stück Himmel auf dem Spalt eines Spektrografen neu anordnet, sodass jeder Bildpunkt sein eigenes Spektrum bekommt (IFU).' },
    fr: { term: 'Unité intégrale de champ', match: ['unités? intégrales? de champ', 'unités? à champ intégral', 'IFUs?'], def: 'Un dispositif qui réarrange un petit morceau de ciel sur la fente d’un spectrographe, pour que chaque point de l’image ait son propre spectre.' },
    es: { term: 'Unidad de campo integral', match: ['unidad(?:es)? de campo integral', 'IFUs?'], def: 'Un dispositivo que reordena una pequeña zona del cielo sobre la rendija de un espectrógrafo para que cada punto de la imagen tenga su propio espectro.' },
  },
  'Image slicer': {
    de: { term: 'Bildzerleger', match: ['bildzerlegern?', 'bildzerlegers', 'image[- ]slicers?'], def: 'Ein Stapel gekippter Spiegel, der ein Bild in schmale Streifen schneidet und sie hintereinander entlang eines langen Spalts aufreiht.' },
    fr: { term: 'Découpeur d’image', match: ['découpeurs? d’images?'], def: 'Un empilement de miroirs inclinés qui coupe une image en fines bandes et les aligne bout à bout le long d’une longue fente.' },
    es: { term: 'Cortador de imagen', match: ['cortador(?:es)? de im(?:agen|ágenes)'], def: 'Una pila de espejos inclinados que corta una imagen en franjas finas y las coloca una tras otra a lo largo de una rendija larga.' },
  },
  'Data cube': {
    de: { term: 'Datenwürfel', match: ['datenwürfel[ns]?'], def: 'Ein Satz von Bildern, eines für jede Wellenlänge: zwei Richtungen am Himmel und eine für die Farbe.' },
    fr: { term: 'Cube de données', match: ['cubes? de données'], def: 'Un ensemble d’images, une par longueur d’onde : deux directions sur le ciel et une de couleur.' },
    es: { term: 'Cubo de datos', match: ['cubos? de datos'], def: 'Un conjunto de imágenes, una para cada longitud de onda: dos direcciones en el cielo y una de color.' },
  },
  Spaxel: {
    de: { term: 'Spaxel', match: ['spaxel[ns]?'], def: 'Ein räumliches Pixel eines Datenwürfels: ein Bildpunkt mit seinem ganzen Spektrum.' },
    fr: { term: 'Spaxel', match: ['spaxels?'], def: 'Un pixel spatial d’un cube de données : un point de l’image avec tout son spectre.' },
    es: { term: 'Spaxel', match: ['spáxel(?:es)?', 'spaxel(?:s|es)?'], def: 'Un píxel espacial de un cubo de datos: un punto de la imagen con todo su espectro.' },
  },
  'Beam smearing': {
    de: { term: 'Beam Smearing', match: ['beam[- ]smearings?'], def: 'Das Verwischen einer gemessenen Geschwindigkeitskarte durch das Seeing: Licht von verschieden schnellem Gas vermischt sich, und steile Geschwindigkeitsänderungen werden flacher.' },
    fr: { term: 'Beam smearing', match: ['beam smearing', 'étalement par le faisceau'], def: 'Le brouillage d’une carte de vitesses par la turbulence de l’air : il mélange la lumière de gaz aux vitesses différentes et adoucit les variations brusques de vitesse.' },
    es: { term: 'Emborronamiento del haz', match: ['emborronamiento del haz', 'beam smearing'], def: 'La pérdida de detalle que el seeing causa en un mapa de velocidades: mezcla la luz de gas que se mueve a distintas velocidades y suaviza los cambios bruscos de velocidad.' },
  },
  'Colour temperature': {
    de: { term: 'Farbtemperatur', match: ['farbtemperatur(?:en)?'], def: 'Wie warm (orange) oder kühl (blau) ein weißes Licht wirkt, angegeben als Temperatur eines glühenden Körpers dieser Farbe.' },
    fr: { term: 'Température de couleur', match: ['températures? de couleur'], def: 'Dit si une lumière blanche paraît chaude (orangée) ou froide (bleutée), au moyen de la température d’un corps incandescent de cette couleur.' },
    es: { term: 'Temperatura de color', match: ['temperaturas? de color'], def: 'Lo cálida (anaranjada) o fría (azulada) que se ve una luz blanca, expresada como la temperatura de un cuerpo incandescente de ese color.' },
  },
  'Colour rendering index': {
    de: { term: 'Farbwiedergabeindex', match: ['farbwiedergabeind(?:ex|exes|izes)'], def: 'Eine Note bis 100 dafür, wie natürlich acht Standardfarben unter einer Lampe aussehen, verglichen mit einem Referenzlicht gleicher Farbtemperatur.' },
    fr: { term: 'Indice de rendu des couleurs', match: ['indices? de rendu des couleurs', 'IRC'], def: 'Une note sur 100 qui dit si huit couleurs types paraissent naturelles sous une lampe, comparée à une lumière de référence de même température de couleur.' },
    es: { term: 'Índice de reproducción cromática', match: ['índices?(?: especiales)? de reproducción cromática'], def: 'Una puntuación sobre 100 de lo naturales que se ven ocho colores estándar bajo una lámpara, comparados con una luz de referencia de la misma temperatura de color.' },
  },
  'Fidelity index': {
    de: { term: 'Farbtreueindex', match: ['farbtreueind(?:ex|exes|izes)'], def: 'Eine neuere Note bis 100 (Rf) dafür, wie genau 99 Farben aus dem Alltag unter einer Lampe so aussehen wie unter einem Referenzlicht.' },
    fr: { term: 'Indice de fidélité', match: ['indices? de fidélité'], def: 'Une note plus récente sur 100 (Rf), qui dit à quel point 99 couleurs du monde réel ont sous une lampe le même aspect que sous une lumière de référence.' },
    es: { term: 'Índice de fidelidad', match: ['índices? de fidelidad'], def: 'Una puntuación más reciente sobre 100 (Rf) de cuánto se parecen 99 colores del mundo real vistos bajo una lámpara a los mismos bajo una luz de referencia.' },
  },
  'Gamut index': {
    de: { term: 'Farbumfangsindex', match: ['farbumfangsind(?:ex|exes|izes)'], def: 'Ein Wert (Rg), der angibt, ob eine Lampe Farben im Mittel gesättigter (über 100) oder matter (unter 100) wirken lässt als das Referenzlicht.' },
    fr: { term: 'Indice de gamut', match: ['indices? de gamut'], def: 'Une note (Rg) qui dit si une lampe rend les couleurs en moyenne plus saturées (au-dessus de 100) ou plus ternes (au-dessous de 100) que la lumière de référence.' },
    es: { term: 'Índice de gama', match: ['índices? de gama'], def: 'Un índice (Rg) que indica si una lámpara hace que los colores se vean, de media, más saturados (más de 100) o más apagados (menos de 100) que la luz de referencia.' },
  },
  TLMF: {
    de: { term: 'TLMF', match: ['TLMF'], def: 'Television Luminaire Matching Factor: wie gut eine zweite Lampe in derselben Einstellung zur ersten passt, gesehen von einer Standard-Fernsehkamera, die auf die erste abgeglichen ist.' },
    fr: { term: 'TLMF', match: ['TLMF'], def: 'Le Television Luminaire Matching Factor : il dit à quel point une seconde lampe s’accorde à la première dans le même plan, vue par une caméra de télévision type équilibrée sur la première.' },
    es: { term: 'TLMF', match: ['TLMF'], def: 'El factor de coincidencia de luminarias de televisión: indica lo bien que una segunda lámpara iguala a la primera en el mismo plano, vistas por una cámara de televisión estándar equilibrada para la primera.' },
  },
  TLCI: {
    de: { term: 'TLCI', match: ['TLCI'], def: 'Television Lighting Consistency Index: eine Note bis 100 dafür, wie gut eine Standard-Fernsehkamera Farben unter einer Lampe wiedergibt; bei 50 liegt die Grenze für einfache Korrekturen.' },
    fr: { term: 'TLCI', match: ['TLCI'], def: 'Le Television Lighting Consistency Index : une note sur 100 pour la fidélité des couleurs d’une caméra de télévision type sous une lampe ; 50 est la limite d’une correction facile.' },
    es: { term: 'TLCI', match: ['TLCI'], def: 'El índice de consistencia de la iluminación para televisión: una puntuación sobre 100 de lo bien que una cámara de televisión estándar reproduce los colores bajo una lámpara; 50 es el límite de la corrección fácil.' },
  },
  Coating: {
    de: { term: 'Vergütung', match: ['vergütung(?:en)?', 'entspiegelung(?:en)?', 'entspiegelungsschicht(?:en)?', 'beschichtung(?:en)?'], def: 'Dünne Schichten auf einer Linsenfläche, bei denen sich reflektiertes Licht selbst auslöscht, sodass weniger Licht zurückgeworfen wird.' },
    fr: { term: 'Traitement antireflet', match: ['traitements? (?:antireflets?|multicouches?|de surface)', 'couches? antireflets?', 'revêtements?'], def: 'De fines couches déposées sur une lentille, qui font s’annuler la lumière réfléchie : la surface réfléchit donc moins.' },
    es: { term: 'Recubrimiento', match: ['recubrimientos?', 'capas? antirreflectantes?'], def: 'Capas finas sobre la superficie de una lente que hacen que la luz reflejada se anule a sí misma, de modo que se refleja menos luz.' },
  },
  Parfocal: {
    de: { term: 'Parfokal', match: ['parfokal(?:e[nrsm]?)?'], def: 'Bleibt scharf gestellt, während die Brennweite verändert wird.' },
    fr: { term: 'Parfocal', match: ['parfoca(?:le?s?|ux)'], def: 'Qui reste au point quand on change la focale.' },
    es: { term: 'Parafocal', match: ['parafocal(?:es)?', 'parfocal(?:es)?'], def: 'Que mantiene el enfoque mientras cambia la distancia focal.' },
  },
  Variator: {
    de: { term: 'Variator', match: ['variator(?:s|en)?'], def: 'Die bewegliche Linsengruppe eines Zoomobjektivs, die dessen Vergrößerung verändert.' },
    fr: { term: 'Variateur', match: ['variateurs?'], def: 'Le groupe de lentilles mobile d’un zoom qui change son grandissement.' },
    es: { term: 'Variador', match: ['variador(?:es)?'], def: 'El grupo móvil de lentes de un zoom que cambia su aumento.' },
  },
  Compensator: {
    de: { term: 'Kompensator', match: ['kompensator(?:s|en)?'], def: 'Die Linsengruppe eines Zoomobjektivs, die über eine Steuerkurve so verschoben wird, dass das Bild scharf bleibt, während sich der Variator bewegt.' },
    fr: { term: 'Compensateur', match: ['compensateurs?'], def: 'Le groupe de lentilles d’un zoom qu’une came déplace pour garder l’image au point pendant que le variateur bouge.' },
    es: { term: 'Compensador', match: ['compensador(?:es)?'], def: 'El grupo de lentes de un zoom que se mueve guiado por una leva para mantener la imagen enfocada mientras se desplaza el variador.' },
  },
  Airlight: {
    de: { term: 'Luftlicht', match: ['luftlicht(?:e?s)?'], def: 'Sonnenlicht, das die Luft zwischen dir und einem fernen Gegenstand in deine Richtung streut; es legt sich wie ein Schleier über den Gegenstand und macht den Himmel am Horizont hell.' },
    fr: { term: 'Lumière de l’air', match: ['lumière de l’air', 'voile atmosphérique'], def: 'La lumière du Soleil que l’air situé entre vous et un objet lointain diffuse vers vous ; elle voile l’objet et rend le ciel clair à l’horizon.' },
    es: { term: 'Luz del aire', match: ['luz del aire', 'airlight'], def: 'Luz del Sol que el aire situado entre tú y un objeto lejano dispersa hacia ti; vela el objeto y es lo que hace brillante el cielo del horizonte.' },
  },
  'Aerial perspective': {
    de: { term: 'Luftperspektive', match: ['luftperspektive'], def: 'Ferne Gegenstände wirken blasser und blauer, weil Luft zwischen ihnen und dir liegt; daran schätzt das Auge Entfernungen ab.' },
    fr: { term: 'Perspective atmosphérique', match: ['perspectives? (?:atmosphériques?|aériennes?)'], def: 'Le pâlissement et le bleuissement des objets lointains dus à l’air qui vous en sépare ; l’œil s’en sert pour juger les distances.' },
    es: { term: 'Perspectiva aérea', match: ['perspectivas? aéreas?'], def: 'El aspecto más pálido y azulado que toman los objetos lejanos por el aire que hay entre ellos y tú; el ojo lo usa para juzgar distancias.' },
  },
  Speckle: {
    de: { term: 'Speckle', match: ['speckles?', 'speckle-muster[ns]?', 'specklemuster[ns]?'], def: 'Das körnige Muster aus hellen und dunklen Flecken, das entsteht, wenn eine raue Oberfläche Laserlicht streut und die ungeordneten Wellen interferieren.' },
    fr: { term: 'Speckle', match: ['speckles?', 'tavelures?'], def: 'L’aspect granuleux, fait de points clairs et sombres, qui apparaît quand une surface rugueuse diffuse une lumière laser et que ses ondes désordonnées interfèrent.' },
    es: { term: 'Speckle', match: ['speckles?', 'moteado(?: láser)?'], def: 'El patrón granulado de puntos brillantes y oscuros que aparece cuando una superficie rugosa dispersa luz láser y las ondas desordenadas interfieren.' },
  },
  'Coherent light': {
    de: { term: 'Kohärentes Licht', match: ['kohärente[ns]? licht(?:e?s)?', 'kohärentem licht', 'kohärent(?:e[nrsm]?)?'], def: 'Licht, dessen Wellen wie bei einem Laser in einem festen Takt zueinander schwingen, sodass sie dauerhaft interferieren können.' },
    fr: { term: 'Lumière cohérente', match: ['lumières? cohérentes?', 'cohérent(?:e|s|es)?'], def: 'Une lumière dont les ondes gardent entre elles un rythme fixe, comme dans un laser, et peuvent donc interférer de façon stable.' },
    es: { term: 'Luz coherente', match: ['luz coherente', 'coherentes?'], def: 'Luz cuyas ondas mantienen un ritmo fijo entre sí, como en un láser, de modo que pueden interferir de forma estable.' },
  },
  'Light field': {
    de: { term: 'Lichtfeld', match: ['lichtfeld(?:e?s|ern?)?'], def: 'Die Helligkeit des Lichts entlang jedes Strahls. Ein Strahl ist dadurch beschrieben, wo er zwei Ebenen durchstößt: vier Zahlen pro Strahl.' },
    fr: { term: 'Champ lumineux', match: ['champs? lumineux'], def: 'L’intensité de la lumière le long de chaque rayon, repéré par les points où il traverse deux plans : quatre nombres par rayon.' },
    es: { term: 'Campo de luz', match: ['campos? de luz'], def: 'El brillo de la luz a lo largo de cada rayo, descrito por los puntos donde el rayo cruza dos planos: cuatro números por rayo.' },
  },
  'Microlens array': {
    de: { term: 'Mikrolinsenfeld', match: ['mikrolinsenfeld(?:e?s|ern?)?', 'mikrolinsen-arrays?', 'mikrolinsenarrays?', 'mikrolinsenraster[ns]?'], def: 'Eine Platte mit Tausenden winziger Linsen nebeneinander, von denen jede ihr eigenes kleines Bild erzeugt.' },
    fr: { term: 'Matrice de microlentilles', match: ['(?:matrice|réseau)x?s? de microlentilles'], def: 'Une plaque de milliers de minuscules lentilles côte à côte, dont chacune forme sa propre petite image.' },
    es: { term: 'Matriz de microlentes', match: ['matri(?:z|ces) de microlentes'], def: 'Una lámina con miles de lentes diminutas, una junto a otra, cada una de las cuales forma su propia imagen pequeña.' },
  },
  Athermal: {
    de: { term: 'Athermal', match: ['athermal(?:e[nrsm]?)?', 'athermisch(?:e[nrsm]?)?', 'athermalisiert(?:e[nrsm]?)?', 'athermalisierung'], def: 'So konstruiert, dass sich der Fokus nicht verschiebt, wenn sich die Temperatur ändert.' },
    fr: { term: 'Athermique', match: ['athermiques?', 'athermalis(?:é(?:e|s|es)?|ation)'], def: 'Conçu pour que sa mise au point ne bouge pas quand la température change.' },
    es: { term: 'Atérmico', match: ['atérmic[oa]s?', 'atermalizad[oa]s?', 'atermalización'], def: 'Diseñado para que su foco no se mueva cuando cambia la temperatura.' },
  },
  Microlensing: {
    de: { term: 'Mikrolinseneffekt', match: ['mikrolinseneffekt(?:e?s|en?)?', 'microlensings?'], def: 'Ein ferner Stern wird heller, wenn ein anderer fast genau vor ihm vorbeizieht und dessen Schwerkraft das Licht bündelt; die Bilder liegen zu dicht beieinander, um sie zu trennen.' },
    fr: { term: 'Microlentille gravitationnelle', match: ['microlentilles? gravitationnelles?', 'microlensing'], def: 'L’éclaircissement d’une étoile lointaine quand une autre passe presque exactement devant elle et que sa gravité concentre la lumière ; les images sont trop proches pour être vues séparément.' },
    es: { term: 'Microlente gravitatoria', match: ['microlentes? (?:gravitatorias?|gravitacional(?:es)?)', 'microlensing'], def: 'El aumento de brillo de una estrella lejana cuando otra pasa casi justo por delante y su gravedad concentra la luz; las imágenes están demasiado juntas para verse separadas.' },
  },
  Caustic: {
    de: { term: 'Kaustik', match: ['kaustik(?:en)?'], def: 'Eine Kurve, an der sich viele Lichtstrahlen zu einer hellen Linie drängen; bei einer Gravitationslinse die Orte, an denen eine punktförmige Quelle unbegrenzt verstärkt würde.' },
    fr: { term: 'Caustique', match: ['caustiques?'], def: 'Une courbe où se resserrent beaucoup de rayons, formant une ligne brillante ; pour une lentille gravitationnelle, les endroits où une source ponctuelle serait amplifiée sans limite.' },
    es: { term: 'Cáustica', match: ['cáusticas?'], def: 'Una curva donde se juntan muchos rayos y la luz se concentra en una línea brillante; en una lente gravitacional, los lugares donde una fuente puntual se vería aumentada sin límite.' },
  },
  'Light curve': {
    de: { term: 'Lichtkurve', match: ['lichtkurven?'], def: 'Die Aufzeichnung der Helligkeit eines Sterns über die Zeit.' },
    fr: { term: 'Courbe de lumière', match: ['courbes? de lumière'], def: 'Le relevé de l’éclat d’une étoile au fil du temps.' },
    es: { term: 'Curva de luz', match: ['curvas? de luz'], def: 'Un registro del brillo de una estrella a lo largo del tiempo.' },
  },
  Airglow: {
    de: { term: 'Airglow', match: ['airglows?', 'nachthimmelsleuchtens?', 'nachthimmellichts?'], def: 'Das schwache Leuchten der hohen Atmosphäre bei Nacht: Atome und Moleküle, die das Sonnenlicht am Tag gespalten hat, verbinden sich in etwa 90 km Höhe wieder.' },
    fr: { term: 'Luminescence nocturne', match: ['luminescences?(?: (?:nocturne|atmosphérique)s?)?', 'airglow'], def: 'La faible lueur nocturne de la haute atmosphère : vers 90 km d’altitude, des atomes et des molécules séparés le jour par la lumière du Soleil se recombinent.' },
    es: { term: 'Luminiscencia nocturna', match: ['luminiscencia(?: nocturna| atmosférica)?', 'airglow'], def: 'La luz tenue que emite de noche la alta atmósfera, cuando los átomos y moléculas separados por la luz solar del día se recombinan a unos 90 km de altura.' },
  },
  'Zodiacal light': {
    de: { term: 'Zodiakallicht', match: ['zodiakallicht(?:e?s)?'], def: 'Sonnenlicht, das Staub zwischen den Planeten streut; zu sehen als Schimmer entlang der Ekliptik, am hellsten nahe der Sonne.' },
    fr: { term: 'Lumière zodiacale', match: ['lumières? zodiacales?'], def: 'La lumière du Soleil diffusée par la poussière entre les planètes, visible comme une lueur le long de l’écliptique, plus vive près du Soleil.' },
    es: { term: 'Luz zodiacal', match: ['luz zodiacal'], def: 'Luz del Sol dispersada por el polvo que hay entre los planetas; se ve como un resplandor a lo largo de la eclíptica, más brillante cerca del Sol.' },
  },
  Ecliptic: {
    de: { term: 'Ekliptik', match: ['ekliptik'], def: 'Der Weg der Sonne über den Himmel im Lauf eines Jahres; er zeigt zugleich die Ebene, in der die Planeten kreisen.' },
    fr: { term: 'Écliptique', match: ['écliptiques?'], def: 'Le chemin que suit le Soleil dans le ciel en un an ; c’est aussi le plan dans lequel tournent les planètes.' },
    es: { term: 'Eclíptica', match: ['eclíptica'], def: 'El camino que recorre el Sol por el cielo a lo largo de un año; es también el plano en el que los planetas giran alrededor de él.' },
  },
  Regolith: {
    de: { term: 'Regolith', match: ['regolith(?:e?s|en?)?'], def: 'Die lose Schicht aus Staub und zertrümmertem Gestein, die den Mond und viele Asteroiden bedeckt.' },
    fr: { term: 'Régolithe', match: ['régolithes?'], def: 'La couche meuble de poussière et de roche brisée qui recouvre la Lune et beaucoup d’astéroïdes.' },
    es: { term: 'Regolito', match: ['regolitos?'], def: 'La capa suelta de polvo y roca rota que cubre la Luna y muchos asteroides.' },
  },
  'Sun glint': {
    de: { term: 'Sonnenglitzern', match: ['sonnenglitzerns?', 'glitzerns?'], def: 'Das Spiegelbild der Sonne auf dem Wasser, von den geneigten Flächen der Wellen zu einem hellen Fleck verbreitert.' },
    fr: { term: 'Reflet du Soleil', match: ['reflets? (?:du soleil|solaires?)', 'glint'], def: 'L’image du Soleil réfléchie par l’eau, étalée en une tache brillante par les faces inclinées des vagues.' },
    es: { term: 'Destello solar', match: ['destellos? (?:solar(?:es)?|del sol)'], def: 'El reflejo del Sol en el agua, extendido en una mancha brillante por las caras inclinadas de las olas.' },
  },
  Centroid: {
    de: { term: 'Schwerpunkt', match: ['schwerpunkt(?:e?s|en?)?', 'lichtschwerpunkt(?:e?s|en?)?'], def: 'Die Lichtmitte eines verschwommenen Sternbilds, bei der jedes Pixel nach seiner Helligkeit gewichtet wird; sie lässt sich auf einen kleinen Bruchteil eines Pixels genau bestimmen.' },
    fr: { term: 'Centroïde', match: ['centroïdes?'], def: 'Le centre de lumière de l’image floue d’une étoile, calculé en donnant à chaque pixel un poids égal à sa luminosité ; on le situe à une petite fraction de pixel près.' },
    es: { term: 'Centroide', match: ['centroides?'], def: 'El centro de luz de la imagen borrosa de una estrella, calculado dando a cada píxel un peso según su brillo; puede situarse con una precisión de una pequeña fracción de píxel.' },
  },
  'Pulse-position modulation': {
    de: { term: 'Pulspositionsmodulation', match: ['pulspositionsmodulation(?:en)?', 'pulspositionscodes?', 'PPM'], def: 'Datenübertragung mit Lichtpulsen (PPM): Jeder Puls fällt in einen von vielen kurzen Zeitschlitzen, und die Nachricht steckt darin, in welchen.' },
    fr: { term: 'Modulation de position d’impulsion', match: ['modulations? (?:de|en|par) position d’impulsions?', 'codes? à position d’impulsions?', 'PPM'], def: 'Une façon d’envoyer des données par impulsions lumineuses : chacune tombe dans l’un de nombreux créneaux de temps très courts, et c’est le créneau choisi qui porte le message.' },
    es: { term: 'Modulación por posición de pulso', match: ['modulación por posición(?: de(?:l)? pulsos?)?', 'códigos? de posición de pulsos?', 'PPM'], def: 'Una forma de enviar datos con pulsos de luz: cada pulso cae en una de muchas ranuras cortas de tiempo, y la ranura en la que cae lleva el mensaje.' },
  },
  'Link budget': {
    de: { term: 'Streckenbilanz', match: ['streckenbilanz(?:en)?', 'linkbudgets?', 'link-budgets?'], def: 'Die Bilanz einer Funk- oder Laserverbindung: die gesendete Leistung, alle Gewinne und Verluste unterwegs und das, was beim Empfänger ankommt.' },
    fr: { term: 'Bilan de liaison', match: ['bilans? de liaison'], def: 'Le compte d’une liaison de communication : la puissance émise, chaque gain et chaque perte en route, et ce qui reste au récepteur.' },
    es: { term: 'Balance del enlace', match: ['balances? del? enlace'], def: 'Las cuentas de un enlace de comunicaciones: la potencia transmitida, todas las ganancias y pérdidas del camino y lo que queda en el receptor.' },
  },
  Seeing: {
    de: { term: 'Seeing', match: ['seeings?', 'seeing-scheibchens?'], def: 'Die Unschärfe der Sterne durch Turbulenzen in der Luft; auch die Größe des so verschwommenen Sternbilds.' },
    fr: { term: 'Seeing', match: ['seeing'], def: 'Le flou des étoiles dû à la turbulence de l’air ; désigne aussi la taille de l’image floue d’une étoile.' },
    es: { term: 'Seeing', match: ['seeing'], def: 'El emborronamiento de las estrellas por la turbulencia del aire; también, el tamaño de la imagen borrosa de la estrella.' },
  },
  'Fried parameter': {
    de: { term: 'Fried-Parameter', match: ['fried-parameter[ns]?'], def: 'Die Breite eines Luftstücks, das Licht nahezu gleichmäßig ablenkt; an einem guten Standort 10–20 cm im sichtbaren Licht.' },
    fr: { term: 'Paramètre de Fried', match: ['paramètres? de fried'], def: 'La largeur d’une zone d’air qui dévie la lumière de façon presque uniforme : 10 à 20 cm sur un bon site, en lumière visible.' },
    es: { term: 'Parámetro de Fried', match: ['parámetros? de fried'], def: 'La anchura de una zona de aire que desvía la luz de manera casi uniforme: de 10 a 20 cm en un buen lugar con luz visible.' },
  },
  'Adaptive optics': {
    de: { term: 'Adaptive Optik', match: ['adaptive[nr]? optik(?:en)?'], def: 'Ein System, das die Störung durch die Luft misst und sie Hunderte Male pro Sekunde mit einem verformbaren Spiegel ausgleicht.' },
    fr: { term: 'Optique adaptative', match: ['optiques? adaptatives?'], def: 'Un système qui mesure le flou dû à l’air et l’annule avec un miroir souple, des centaines de fois par seconde.' },
    es: { term: 'Óptica adaptativa', match: ['ópticas? adaptativas?'], def: 'Un sistema que mide el emborronamiento causado por el aire y lo anula con un espejo flexible, cientos de veces por segundo.' },
  },
  'Laser guide star': {
    de: { term: 'Laserleitstern', match: ['laserleitstern(?:e?s|en?)?'], def: 'Ein künstlicher Stern, den ein in den Himmel gerichteter Laser erzeugt. So hat die adaptive Optik überall, wohin das Teleskop zeigt, etwas Helles zum Messen.' },
    fr: { term: 'Étoile laser', match: ['étoiles? laser', 'étoiles? guides? laser'], def: 'Une étoile artificielle créée en pointant un laser vers le ciel, pour que l’optique adaptative ait une source brillante à mesurer partout où vise le télescope.' },
    es: { term: 'Estrella guía láser', match: ['estrellas? guías? láser'], def: 'Una estrella artificial creada al apuntar un láser al cielo, para que la óptica adaptativa tenga algo brillante que medir dondequiera que apunte el telescopio.' },
  },
  'Sodium layer': {
    de: { term: 'Natriumschicht', match: ['natriumschicht(?:en)?'], def: 'Eine dünne Schicht aus Natriumatomen in etwa 90 km Höhe, die verglühte Meteore hinterlassen; ein gelber Laser bringt sie als Leitstern zum Leuchten.' },
    fr: { term: 'Couche de sodium', match: ['couches? de sodium'], def: 'Une fine couche d’atomes de sodium vers 90 km d’altitude, laissée par des météores consumés ; un laser jaune les fait briller et crée une étoile laser.' },
    es: { term: 'Capa de sodio', match: ['capas? de sodio'], def: 'Una capa fina de átomos de sodio a unos 90 km de altura, dejada por meteoros que se quemaron; un láser amarillo los hace brillar como estrella guía.' },
  },
  'Cone effect': {
    de: { term: 'Kegeleffekt', match: ['kegeleffekt(?:e?s|en?)?', 'fokale[nr]? anisoplanasie'], def: 'Der Fehler eines Laserleitsterns: Sein Licht durchquert die Turbulenz in einem Kegel, der oben schmaler ist als der Zylinder aus Sternlicht, für den er stehen soll.' },
    fr: { term: 'Effet de cône', match: ['effets? de cône', 'anisoplanétisme focal'], def: 'L’erreur d’une étoile laser : sa lumière traverse la turbulence en cône, plus étroit en altitude que le cylindre de lumière stellaire qu’elle doit représenter.' },
    es: { term: 'Efecto cono', match: ['efectos? (?:de )?cono', 'anisoplanatismo focal'], def: 'El error de una estrella guía láser: su luz cruza la turbulencia en un cono, más estrecho en lo alto que el cilindro de luz estelar al que debería representar.' },
  },
  'Deformable mirror': {
    de: { term: 'Verformbarer Spiegel', match: ['verformbare[nrsm]? spiegel[ns]?', 'deformierbare[nrsm]? spiegel[ns]?'], def: 'Ein dünner Spiegel, dessen Form viele kleine Stellglieder verändern, um eine verzerrte Wellenfront zu korrigieren.' },
    fr: { term: 'Miroir déformable', match: ['miroirs? déformables?'], def: 'Un miroir mince dont de nombreux petits actionneurs changent la forme pour corriger un front d’onde déformé.' },
    es: { term: 'Espejo deformable', match: ['espejos? deformables?'], def: 'Un espejo fino cuya forma cambian muchos pequeños actuadores para corregir un frente de onda deformado.' },
  },
  'Wavefront sensor': {
    de: { term: 'Wellenfrontsensor', match: ['wellenfrontsensor(?:s|en)?', 'shack[-–]hartmann(?:-sensor(?:s|en)?|-wellenfrontsensor(?:s|en)?)?'], def: 'Ein Gerät, das misst, wie stark das einfallende Licht verzerrt ist, meist mit einem Raster winziger Linsen.' },
    fr: { term: 'Analyseur de front d’onde', match: ['analyseurs? de fronts? d’onde', 'shack[-–]hartmann'], def: 'Un appareil qui mesure les déformations de la lumière qui arrive, le plus souvent avec une grille de minuscules lentilles.' },
    es: { term: 'Sensor de frente de onda', match: ['sensor(?:es)? del? frente de onda', 'shack[-–]hartmann'], def: 'Un dispositivo que mide lo deformada que llega la luz, normalmente con una rejilla de lentes diminutas.' },
  },
  Coronagraph: {
    de: { term: 'Koronograf', match: ['koronogra(?:f|ph)(?:s|en)?'], def: 'Ein Instrument im Teleskop, das das Licht eines Sterns abdeckt, damit schwache Objekte neben ihm sichtbar werden.' },
    fr: { term: 'Coronographe', match: ['coronographes?'], def: 'Un instrument placé dans un télescope, qui bloque la lumière d’une étoile pour laisser voir les objets faibles à côté d’elle.' },
    es: { term: 'Coronógrafo', match: ['coronógrafos?'], def: 'Un instrumento dentro de un telescopio que bloquea la luz de una estrella para poder ver cosas tenues a su lado.' },
  },
  Spectrum: {
    de: { term: 'Spektrum', match: ['spektr(?:um|ums|en|a)'], def: 'Licht, nach Wellenlängen aufgefächert, von Violett bis Rot und darüber hinaus.' },
    fr: { term: 'Spectre', match: ['spectres?'], def: 'La lumière étalée selon sa longueur d’onde, du violet au rouge et au-delà.' },
    es: { term: 'Espectro', match: ['espectros?'], def: 'La luz separada por longitudes de onda, desde el violeta hasta el rojo y más allá.' },
  },
  'Resolving power': {
    de: { term: 'Auflösungsvermögen', match: ['auflösungsvermögens?'], def: 'Wie fein ein Spektrograf zwei benachbarte Wellenlängen trennt: die Wellenlänge geteilt durch den kleinsten Unterschied, den er noch erkennen kann.' },
    fr: { term: 'Pouvoir de résolution', match: ['pouvoirs? de résolution'], def: 'La finesse avec laquelle un spectrographe sépare deux longueurs d’onde voisines : la longueur d’onde divisée par la plus petite différence qu’il distingue.' },
    es: { term: 'Poder de resolución', match: ['poder(?:es)? de resolución', 'poder resolutivo'], def: 'Con qué finura separa un espectrógrafo dos longitudes de onda próximas: la longitud de onda dividida por la menor diferencia que puede distinguir.' },
  },
  Zenith: {
    de: { term: 'Zenit', match: ['zenit(?:e?s)?'], def: 'Der Punkt am Himmel genau über dir.' },
    fr: { term: 'Zénith', match: ['zénith'], def: 'Le point du ciel situé juste au-dessus de votre tête.' },
    es: { term: 'Cenit', match: ['cenit', 'cénit'], def: 'El punto del cielo situado justo encima de tu cabeza.' },
  },
  Arcsecond: {
    de: { term: 'Bogensekunde', match: ['bogensekunden?', 'quadratbogensekunden?'], def: 'Ein winziger Winkel: 1/3600 Grad, so groß wie eine Münze aus etwa 5 km Entfernung.' },
    fr: { term: 'Seconde d’arc', match: ['secondes? d’arc'], def: 'Un angle minuscule : 1/3600 de degré, la taille d’une pièce de monnaie vue à environ 5 km.' },
    es: { term: 'Segundo de arco', match: ['segundos? de arco', 'arcosegundos?'], def: 'Un ángulo diminuto: 1/3600 de grado, el tamaño de una moneda vista desde unos 5 km.' },
  },
  Magnitude: {
    de: { term: 'Größenklasse', match: ['größenklassen?', 'magnituden?'], def: 'Die Helligkeitsskala der Astronomie: 5 Größenklassen entsprechen einem Faktor 100, und größere Zahlen bedeuten schwächere Objekte.' },
    fr: { term: 'Magnitude', match: ['magnitudes?'], def: 'L’échelle d’éclat des astronomes : 5 magnitudes correspondent à un facteur 100, et plus le nombre est grand, plus l’astre est faible.' },
    es: { term: 'Magnitud', match: ['(?<!orden de |órdenes de )magnitud(?:es)?'], def: 'La escala de brillo de los astrónomos: 5 magnitudes equivalen a un factor de 100, y los números mayores corresponden a objetos más débiles.' },
  },
  'Fresnel number': {
    de: { term: 'Fresnel-Zahl', match: ['fresnel-zahl(?:en)?', 'fresnelzahl(?:en)?'], def: 'Eine Zahl, die angibt, ob der Schatten eines Schirms scharf und geometrisch ist (große Werte) oder durch Beugung verwaschen (kleine Werte).' },
    fr: { term: 'Nombre de Fresnel', match: ['nombres? de fresnel'], def: 'Un nombre qui dit si l’ombre d’un écran est nette et géométrique (grandes valeurs) ou brouillée par la diffraction (petites valeurs).' },
    es: { term: 'Número de Fresnel', match: ['números? de fresnel'], def: 'Un número que dice si la sombra de una pantalla es nítida y geométrica (valores grandes) o está difuminada por la difracción (valores pequeños).' },
  },
  'Fresnel zone': {
    de: { term: 'Fresnel-Zone', match: ['fresnel-zonen?', 'fresnelzonen?', 'fresnelschen? zonen?'], def: 'Einer der Ringe um einen Punkt, deren Abstände zum Zielort des Lichts sich jeweils um eine halbe Wellenlänge unterscheiden; Licht benachbarter Zonen kommt dort im Gegentakt an und löscht sich aus.' },
    fr: { term: 'Zone de Fresnel', match: ['zones? de fresnel'], def: 'L’un des anneaux vus depuis le point d’arrivée de la lumière, dont la distance change d’une demi-longueur d’onde de l’un au suivant ; les lumières de deux zones voisines arrivent en opposition et s’annulent.' },
    es: { term: 'Zona de Fresnel', match: ['zonas? de fresnel'], def: 'Uno de los anillos alrededor de un punto, visto desde donde llega la luz, cuyas distancias difieren media longitud de onda del siguiente; la luz de zonas vecinas llega a contratiempo y se anula.' },
  },
  'Zone plate': {
    de: { term: 'Zonenplatte', match: ['zonenplatten?', 'fresnel-zonenplatten?', 'fresnelschen? zonenplatten?'], def: 'Eine flache Linse aus abwechselnd klaren und dunklen Ringen (oder Ringen, die das Licht um eine halbe Welle verzögern); sie bündelt durch Beugung statt durch Brechung.' },
    fr: { term: 'Lentille à zones', match: ['lentilles? (?:de fresnel )?à zones', '(?:plaque|lame)s? zonées?', 'réseaux? zonés?'], def: 'Une lentille plate faite d’anneaux tour à tour transparents et opaques (ou qui retardent la lumière d’une demi-onde) ; elle focalise par diffraction et non par réfraction.' },
    es: { term: 'Placa zonal', match: ['placas? zonal(?:es)?'], def: 'Una lente plana hecha de anillos alternativamente transparentes y oscuros (o que retrasan la luz media onda), que enfoca por difracción en lugar de por refracción.' },
  },
  'Talbot effect': {
    de: { term: 'Talbot-Effekt', match: ['talbot-effekt(?:e?s|en?)?', 'talbot-selbstabbildung(?:en)?', 'talbot-teppich(?:e?s|en?)?'], def: 'Ein von einer ebenen Welle beleuchtetes Gitter erzeugt ganz ohne Linse in regelmäßigen Abständen dahinter sein eigenes Bild.' },
    fr: { term: 'Effet Talbot', match: ['effets? (?:de )?talbot', 'auto-imageries? de talbot', 'tapis de talbot'], def: 'Un réseau éclairé par une onde plane reproduit sa propre image, sans aucune lentille, à intervalles réguliers derrière lui.' },
    es: { term: 'Efecto Talbot', match: ['efectos? (?:de )?talbot', 'autoim(?:agen|ágenes) de talbot', 'alfombras? de talbot'], def: 'Una red de difracción iluminada por una onda plana reproduce su propia imagen, sin ninguna lente, a distancias regulares detrás de ella.' },
  },
  'Diffraction efficiency': {
    de: { term: 'Beugungseffizienz', match: ['beugungseffizienz(?:en)?', 'beugungswirkungsgrad(?:e?s|en?)?'], def: 'Der Anteil des Lichts, den ein Gitter oder eine Zonenplatte in die eine gewünschte Richtung oder den gewünschten Fokus lenkt.' },
    fr: { term: 'Efficacité de diffraction', match: ['(?:efficacité|rendement)s? de diffraction'], def: 'La part de la lumière qu’un réseau ou une lentille à zones envoie dans la seule direction ou le seul foyer voulu.' },
    es: { term: 'Eficiencia de difracción', match: ['eficiencias? de difracción'], def: 'La parte de la luz que una red de difracción o una placa zonal envía a la única dirección o foco que interesa.' },
  },
  'Diffraction order': {
    de: { term: 'Beugungsordnung', match: ['beugungsordnung(?:en)?'], def: 'Eine der wenigen festen Richtungen, in die ein regelmäßiges Muster wie ein Gitter Licht lenkt; der Lichtweg benachbarter Ordnungen unterscheidet sich um eine Wellenlänge.' },
    fr: { term: 'Ordre de diffraction', match: ['ordres? de diffraction'], def: 'L’une des quelques directions fixes où un motif régulier, comme un réseau, envoie la lumière ; d’un ordre au suivant, le trajet change d’une longueur d’onde.' },
    es: { term: 'Orden de difracción', match: ['(?:orden|órdenes) de difracción'], def: 'Una de las pocas direcciones fijas en las que un patrón regular, como una red de difracción, envía la luz; entre órdenes vecinos el camino difiere en una longitud de onda.' },
  },
  'IR-cut filter': {
    de: { term: 'IR-Sperrfilter', match: ['ir-sperrfilter[ns]?', 'infrarot-sperrfilter[ns]?', 'infrarotsperrfilter[ns]?'], def: 'Der Glasfilter vor einem Kamerasensor, der infrarotes Licht zurückhält, das der Sensor sonst mit aufzeichnen würde.' },
    fr: { term: 'Filtre anti-IR', match: ['filtres? anti-ir', 'filtres? anti-infrarouges?'], def: 'Le filtre en verre placé devant le capteur, qui arrête la lumière infrarouge que celui-ci enregistrerait sinon.' },
    es: { term: 'Filtro de corte IR', match: ['filtros? de corte (?:del )?(?:ir|infrarrojo)'], def: 'El filtro de vidrio situado delante del sensor de una cámara que detiene la luz infrarroja, que de otro modo el sensor registraría.' },
  },
  'Interference filter': {
    de: { term: 'Interferenzfilter', match: ['interferenzfilter[ns]?', 'dichroitische[nrsm]? filter[ns]?'], def: 'Ein Filter aus vielen dünnen Schichten, der die Farben, die er nicht durchlässt, reflektiert statt sie zu verschlucken.' },
    fr: { term: 'Filtre interférentiel', match: ['filtres? interférentiels?', 'filtres? dichroïques?'], def: 'Un filtre fait de nombreuses couches minces, qui réfléchit les couleurs qu’il ne laisse pas passer au lieu de les absorber.' },
    es: { term: 'Filtro interferencial', match: ['filtros? interferencial(?:es)?', 'filtros? de interferencia', 'filtros? dicroicos?'], def: 'Un filtro hecho de muchas capas finas que refleja los colores que no deja pasar, en lugar de absorberlos.' },
  },
  'Nulling interferometer': {
    de: { term: 'Nulling-Interferometer', match: ['nulling-interferometer[ns]?'], def: 'Mehrere Teleskope, deren Licht so überlagert wird, dass sich das Licht eines Sterns auslöscht, während Licht von daneben, etwa von einem Planeten, durchkommt.' },
    fr: { term: 'Interféromètre annulant', match: ['interféromètres? annulants?', 'interférométrie annulante'], def: 'Plusieurs télescopes dont les lumières sont combinées pour que celle d’une étoile s’annule, tandis que celle d’un objet voisin, comme une planète, passe.' },
    es: { term: 'Interferómetro de anulación', match: ['interferómetros? de anulación', 'interferometría de anulación'], def: 'Varios telescopios cuya luz se combina de modo que la de una estrella se anula mientras pasa la que llega de al lado, por ejemplo la de un planeta.' },
  },
  'Green flash': {
    de: { term: 'Grüner Blitz', match: ['grüne[nrsm]? blitz(?:e?s|en?)?'], def: 'Ein kurzes grünes Aufleuchten des letzten (oder ersten) Sonnenrands am Horizont, weil die Luft grünes Licht etwas stärker ablenkt als rotes.' },
    fr: { term: 'Rayon vert', match: ['rayon vert', 'flashs? verts?'], def: 'La brève couleur verte du dernier (ou du premier) filet de Soleil à l’horizon, parce que l’air dévie un peu plus le vert que le rouge.' },
    es: { term: 'Rayo verde', match: ['rayos? verdes?', 'destellos? verdes?'], def: 'Un breve color verde en el último (o el primer) filo del Sol en el horizonte, que aparece porque el aire desvía la luz verde un poco más que la roja.' },
  },
  'Rods and cones': {
    de: { term: 'Zapfen und Stäbchen', match: ['zapfen und stäbchen', 'stäbchen und zapfen'], def: 'Die zwei Arten von Lichtsinneszellen im Auge: Zapfen sehen bei hellem Licht Farben, Stäbchen nur Hell und Dunkel, dafür noch bei sehr schwachem Licht.' },
    fr: { term: 'Cônes et bâtonnets', match: ['cônes et (?:les |des )?bâtonnets', 'bâtonnets et (?:les |des )?cônes'], def: 'Les deux sortes de capteurs de lumière de l’œil : les cônes voient les couleurs en lumière vive, les bâtonnets ne distinguent que le clair et le sombre, mais fonctionnent en très faible lumière.' },
    es: { term: 'Conos y bastones', match: ['conos y (?:los )?bastones', 'bastones y (?:los )?conos'], def: 'Los dos tipos de sensores de luz del ojo: los conos ven el color con mucha luz; los bastones solo distinguen claro y oscuro, pero funcionan con muy poca luz.' },
  },
  'Mesopic vision': {
    de: { term: 'Mesopisches Sehen', match: ['mesopische[ns]? sehens?', 'mesopisch(?:e[nrsm]?)?', 'dämmerungssehens?'], def: 'Das Sehen in der Dämmerung und unter Straßenlampen, wenn Zapfen und Stäbchen beide beitragen.' },
    fr: { term: 'Vision mésopique', match: ['(?:(?:vision|photométrie)s? )?mésopiques?'], def: 'La vision au crépuscule et sous les lampadaires, quand les cônes et les bâtonnets contribuent ensemble.' },
    es: { term: 'Visión mesópica', match: ['(?:visión|fotometría) mesópica', 'mesópic[oa]s?'], def: 'La visión en el crepúsculo y bajo las farolas, cuando contribuyen tanto los conos como los bastones.' },
  },
  'S/P ratio': {
    de: { term: 'S/P-Verhältnis', match: ['s/p-verhältnis(?:se|ses|sen)?'], def: 'Wie stark ein Licht die Stäbchen (skotopisch) im Vergleich zu den Zapfen (photopisch) anregt; bläuliches Licht hat ein hohes Verhältnis, Natriumlampen ein niedriges.' },
    fr: { term: 'Rapport S/P', match: ['rapports? s/p'], def: 'Dit combien une lumière stimule les bâtonnets (scotopique) par rapport aux cônes (photopique) ; il est élevé pour une lumière bleutée, faible pour les lampes au sodium.' },
    es: { term: 'Relación S/P', match: ['(?:relaci(?:ón|ones)|raz(?:ón|ones)|cocientes?) s/p'], def: 'Cuánto estimula una luz los bastones (escotópica) en comparación con los conos (fotópica); la luz azulada tiene una relación alta y las lámparas de sodio, una baja.' },
  },
  'Contrast sensitivity': {
    de: { term: 'Kontrastempfindlichkeit', match: ['kontrastempfindlichkeit(?:en)?'], def: 'Der Kehrwert des schwächsten Kontrasts, den das Auge noch sieht; sie hängt davon ab, wie fein das Muster ist.' },
    fr: { term: 'Sensibilité au contraste', match: ['sensibilités? au contraste'], def: 'L’inverse du plus faible contraste que l’œil peut voir ; elle dépend de la finesse du motif.' },
    es: { term: 'Sensibilidad al contraste', match: ['sensibilidad(?:es)? al contraste'], def: 'El inverso del contraste más débil que el ojo puede ver; depende de lo fino que sea el patrón.' },
  },
  'Lateral inhibition': {
    de: { term: 'Laterale Hemmung', match: ['laterale[nr]? hemmung'], def: 'Nervenzellen in der Netzhaut ziehen das Signal ihrer Nachbarn ab; das unterdrückt langsame Übergänge und betont Kanten.' },
    fr: { term: 'Inhibition latérale', match: ['inhibitions? latérales?'], def: 'La façon dont les cellules nerveuses de la rétine soustraient le signal de leurs voisines, ce qui atténue les variations lentes et accentue les bords.' },
    es: { term: 'Inhibición lateral', match: ['inhibición lateral'], def: 'La forma en que las células nerviosas de la retina restan la señal de sus vecinas, lo que atenúa los cambios lentos y exagera los bordes.' },
  },
  'Mach bands': {
    de: { term: 'Machsche Streifen', match: ['machsche[nr]? streifens?', 'mach-streifens?', 'machsche[nr]? b[aä]nd(?:ern?|es)?'], def: 'Helle und dunkle Streifen, die man neben einer weichen Kante sieht, obwohl sie im Licht gar nicht vorkommen; die laterale Hemmung erzeugt sie.' },
    fr: { term: 'Bandes de Mach', match: ['bandes? de mach'], def: 'Des bandes claires et sombres que l’on voit près d’un bord progressif, mais qui n’existent pas dans la lumière elle-même : l’inhibition latérale les crée.' },
    es: { term: 'Bandas de Mach', match: ['bandas? de mach'], def: 'Franjas claras y oscuras que se ven junto a un borde suave pero no están en la luz misma; las dibuja la inhibición lateral.' },
  },
  Acutance: {
    de: { term: 'Akutanz', match: ['akutanz'], def: 'Ein Maß dafür, wie scharf eine Kante wirkt, bestimmt daraus, wie steil sich ihre Helligkeit ändert.' },
    fr: { term: 'Acutance', match: ['acutances?'], def: 'Une mesure de la netteté apparente d’un bord, d’après la rapidité avec laquelle sa luminosité change.' },
    es: { term: 'Acutancia', match: ['acutancias?'], def: 'Una medida de lo nítido que parece un borde, según lo bruscamente que cambia su brillo.' },
  },
  'Quarter-wave plate': {
    de: { term: 'Viertelwellenplatte', match: ['viertelwellenplatten?', 'viertelwellenplättchens?', 'lambda-viertel-platten?'], def: 'Eine dünne Kristallscheibe, die eine Schwingungsrichtung um eine Viertelwelle gegen die andere verzögert und so linear polarisiertes Licht in zirkular polarisiertes verwandelt.' },
    fr: { term: 'Lame quart d’onde', match: ['lames? quart d’onde'], def: 'Une fine lame de cristal qui retarde une direction de vibration d’un quart d’onde par rapport à l’autre et change une lumière polarisée linéairement en lumière circulaire.' },
    es: { term: 'Lámina de cuarto de onda', match: ['láminas? (?:de )?(?:un )?cuarto de onda'], def: 'Una lámina fina de cristal que retrasa una dirección de vibración un cuarto de onda respecto a la otra y convierte la luz con polarización lineal en luz con polarización circular.' },
  },
  'Poincaré sphere': {
    de: { term: 'Poincaré-Kugel', match: ['poincaré-kugel'], def: 'Eine Kugel, auf der jeder Polarisationszustand ein Punkt ist: lineare Zustände auf dem Äquator, zirkulare an den Polen.' },
    fr: { term: 'Sphère de Poincaré', match: ['sphères? de poincaré'], def: 'Un globe où chaque état de polarisation est un point : les états linéaires sur l’équateur, les états circulaires aux pôles.' },
    es: { term: 'Esfera de Poincaré', match: ['esferas? de poincaré'], def: 'Un globo en el que cada estado de polarización es un punto: los estados lineales están en el ecuador y los circulares, en los polos.' },
  },
  Asphere: {
    de: { term: 'Asphäre', match: ['asphären?', 'asphärisch(?:e[nrsm]?)?', 'asphärische[nr]? (?:flächen?|linsen?)'], def: 'Eine Linsenfläche, die von der Kugelform abweicht, damit alle Strahlen eines Punktes in einem einzigen Fokus zusammenlaufen.' },
    fr: { term: 'Surface asphérique', match: ['(?:(?:surface|lentille)s? )?asphériques?', 'asphères?'], def: 'Une surface de lentille qui n’est pas une portion de sphère, utilisée pour réunir en un seul foyer tous les rayons d’un point.' },
    es: { term: 'Superficie asférica', match: ['(?:superficies?|lentes?) asféricas?', 'asféric[oa]s?', 'asferas?'], def: 'Una superficie de lente cuya forma no es parte de una esfera; se usa para llevar todos los rayos de un punto a un mismo foco.' },
  },
  'Sine condition': {
    de: { term: 'Sinusbedingung', match: ['sinusbedingung(?:en)?'], def: 'Abbes Regel, dass jeder Ring einer Linse gleich stark vergrößern muss; sonst bekommen Punkte neben der Achse Kometenschweife (Koma).' },
    fr: { term: 'Condition des sinus', match: ['conditions? des sinus'], def: 'La règle d’Abbe selon laquelle chaque anneau d’un objectif doit donner le même grandissement ; sinon, les points voisins de l’axe prennent une queue de comète (coma).' },
    es: { term: 'Condición de los senos', match: ['condici(?:ón|ones) de los senos', 'condición del seno'], def: 'La regla de Abbe según la cual todos los anillos de una lente deben aumentar lo mismo; si no se cumple, a los puntos junto al eje les sale cola de cometa (coma).' },
  },
  Aplanatic: {
    de: { term: 'Aplanatisch', match: ['aplanatisch(?:e[nrsm]?)?', 'aplanat(?:e?s|en?)?', 'aplanasie'], def: 'Frei von sphärischer Aberration und zugleich von Koma.' },
    fr: { term: 'Aplanétique', match: ['aplanétiques?', 'aplanétisme', 'aplanats?'], def: 'Sans aberration sphérique ni coma.' },
    es: { term: 'Aplanático', match: ['aplanátic[oa]s?'], def: 'Libre a la vez de aberración esférica y de coma.' },
  },
  'Lens hood': {
    de: { term: 'Gegenlichtblende', match: ['gegenlichtblenden?', 'streulichtblenden?', 'sonnenblenden?', 'tulpenblenden?'], def: 'Ein Rohr oder Schirm vor dem Objektiv, der Licht von außerhalb des Bildes von der Frontlinse fernhält.' },
    fr: { term: 'Pare-soleil', match: ['pare-soleils?'], def: 'Un tube ou un cache devant l’objectif, qui empêche la lumière venue d’en dehors de l’image d’atteindre la lentille frontale.' },
    es: { term: 'Parasol', match: ['parasol(?:es)?(?: de pétalos)?(?! estelar)'], def: 'Un tubo o visera delante de un objetivo que impide que la luz de fuera de la imagen llegue a la lente frontal.' },
  },
  'Cover glass': {
    de: { term: 'Deckglas', match: ['deckgl(?:as|ases|äser|äsern)'], def: 'Das dünne Glas (oft mit dem Infrarotfilter), das einen Kamerasensor schützt, etwa einen Millimeter über den Pixeln.' },
    fr: { term: 'Vitre du capteur', match: ['vitres? (?:de protection )?(?:du|des) capteurs?', 'vitres? de protection'], def: 'Le verre mince (souvent avec le filtre infrarouge) qui protège le capteur, à un millimètre environ au-dessus des pixels.' },
    es: { term: 'Cristal protector', match: ['(?:cristal|vidrio)(?:es|s)? protector(?:es)?', '(?:cristal|vidrio) del sensor', 'vidrio de cubierta'], def: 'El cristal fino (a menudo con el filtro infrarrojo) que protege el sensor de una cámara, más o menos un milímetro por encima de los píxeles.' },
  },
  Blooming: {
    de: { term: 'Blooming', match: ['bloomings?', 'ccd-bloomings?', 'blooming-streifens?'], def: 'Ladung aus einem überfüllten CCD-Pixel läuft entlang der Spalte in die Nachbarpixel über; ein heller Stern bekommt dadurch einen hellen Streifen.' },
    fr: { term: 'Éblouissement du capteur', match: ['éblouissements? (?:du|des|d’un) (?:capteur|pixel|ccd)s?', 'traînées? d’éblouissement', 'blooming'], def: 'La charge d’un pixel de CCD trop plein qui déborde sur ses voisins le long de la colonne ; elle dessine un trait vif sur une étoile brillante.' },
    es: { term: 'Blooming', match: ['blooming'], def: 'Carga de un píxel de CCD demasiado lleno que se derrama sobre los vecinos de su columna; se ve como una espiga brillante que sale de una estrella intensa.' },
  },
  Smear: {
    de: { term: 'Smear', match: ['smears?', 'smear-streifens?', 'ccd-smears?'], def: 'Ein schwacher Streifen entlang einer CCD-Spalte durch ein helles Objekt; er stammt von Licht, das noch einfiel, während die Ladung zum Auslesen verschoben wurde.' },
    fr: { term: 'Traînage', match: ['traînages?', 'bandes? de traînée', 'smear'], def: 'Une faible bande le long d’une colonne de CCD passant par un objet brillant, due à la lumière recueillie pendant le transfert des charges vers la lecture.' },
    es: { term: 'Smear', match: ['smear'], def: 'Una franja tenue a lo largo de una columna del CCD que pasa por un objeto brillante, debida a la luz recogida mientras se desplazaba la carga para leerla.' },
  },
  'Frame-transfer CCD': {
    de: { term: 'Frame-Transfer-CCD', match: ['frame-transfer-ccds?', 'frame-transfer'], def: 'Ein CCD, der sein ganzes Bild schnell in einen abgedeckten Speicherbereich verschiebt und dort ausliest, während schon die nächste Belichtung beginnt.' },
    fr: { term: 'CCD à transfert de trame', match: ['ccds? à transfert de trame', 'transferts? de trame'], def: 'Un CCD qui transfère vite toute son image vers une zone de stockage masquée, où elle est lue pendant que la pose suivante commence.' },
    es: { term: 'CCD de transferencia de cuadro', match: ['ccds? de transferencia de (?:cuadro|imagen|trama)'], def: 'Un CCD que desplaza con rapidez toda su imagen a una zona de almacenamiento cubierta y la lee desde allí mientras empieza la siguiente exposición.' },
  },
  'Floating element': {
    de: { term: 'Floating Element', match: ['floating[- ]elements?', 'schwimmende[nr]? (?:gruppen?|linsengruppen?|linsenglied(?:e?s|ern?)?)'], def: 'Eine Linsengruppe im Objektiv, die sich beim Fokussieren anders bewegt als der Rest, damit das Bild auch im Nahbereich scharf bleibt.' },
    fr: { term: 'Élément flottant', match: ['(?:élément|groupe|lentille)s? flottant(?:e?s?)', 'système flottant'], def: 'Un groupe de lentilles d’un objectif qui, pendant la mise au point, se déplace différemment du reste pour garder l’image nette de près.' },
    es: { term: 'Elemento flotante', match: ['(?:elementos?|grupos?|sistemas?) flotantes?'], def: 'Un grupo de lentes dentro de un objetivo que, al enfocar, se mueve una distancia distinta que el resto para mantener nítida la imagen de cerca.' },
  },
  'Unit focusing': {
    de: { term: 'Gesamtfokussierung', match: ['gesamtfokussierung'], def: 'Fokussieren, indem das ganze Objektiv vom Sensor weg oder zu ihm hin bewegt wird, ohne dass sich die Abstände in seinem Inneren ändern.' },
    fr: { term: 'Mise au point globale', match: ['mises? au point globales?'], def: 'La mise au point par déplacement de tout l’objectif par rapport au capteur, sans changer les écarts entre ses lentilles.' },
    es: { term: 'Enfoque unitario', match: ['enfoque unitario'], def: 'Enfocar alejando o acercando al sensor todo el objetivo, sin cambiar las separaciones entre sus lentes.' },
  },
  Retardance: {
    de: { term: 'Retardation', match: ['retardation(?:en)?', 'retardanz(?:en)?', 'phasenverzögerung(?:en)?'], def: 'Wie weit eine Polarisation des Lichts beim Durchgang durch ein Element hinter der anderen zurückbleibt, in Wellen oder Radiant.' },
    fr: { term: 'Retard de phase', match: ['retards? de phase', 'retardances?'], def: 'De combien une polarisation de la lumière prend du retard sur l’autre en traversant un élément, en longueurs d’onde ou en radians.' },
    es: { term: 'Retardo', match: ['retardos?(?: de fase| óptico)?(?! temporal)', 'retardancias?'], def: 'Cuánto se atrasa una polarización de la luz respecto a la otra al pasar por un elemento, en ondas o en radianes.' },
  },
  Diattenuation: {
    de: { term: 'Diattenuation', match: ['diattenuation(?:en)?'], def: 'Wie viel mehr ein Element von der einen Polarisation durchlässt als von der anderen, von 0 (gleich viel) bis 1 (perfekter Polarisator).' },
    fr: { term: 'Diatténuation', match: ['diatténuations?'], def: 'Dit combien un élément laisse mieux passer une polarisation que l’autre, de 0 (à égalité) à 1 (polariseur parfait).' },
    es: { term: 'Diatenuación', match: ['diatenuaci(?:ón|ones)'], def: 'Cuánto más deja pasar un elemento de una polarización que de la otra, desde 0 (igual) hasta 1 (un polarizador perfecto).' },
  },
  'Jones pupil': {
    de: { term: 'Jones-Pupille', match: ['jones-pupillen?'], def: 'Eine Karte über die Öffnung eines Objektivs oder Teleskops; sie gibt für jeden Strahl die 2 × 2-Matrix an, die seine Wirkung auf die beiden Polarisationen beschreibt.' },
    fr: { term: 'Pupille de Jones', match: ['pupilles? de jones'], def: 'Une carte de l’ouverture d’un objectif ou d’un télescope, qui donne en chaque point le tableau de 2 × 2 nombres décrivant l’effet du rayon sur les deux polarisations.' },
    es: { term: 'Pupila de Jones', match: ['pupilas? de jones'], def: 'Un mapa sobre la apertura de un objetivo o telescopio de la matriz de 2 × 2 que dice qué hace cada rayo a las dos polarizaciones.' },
  },
  'Maltese cross': {
    de: { term: 'Malteserkreuz', match: ['malteserkreuz(?:e?s|en?)?'], def: 'Das dunkle Kreuz, das man sieht, wenn eine Linse zwischen gekreuzten Polarisatoren steht: In den beiden Polarisatorrichtungen dringt nichts durch, dazwischen ein wenig.' },
    fr: { term: 'Croix de Malte', match: ['croix de malte'], def: 'La croix sombre visible quand une lentille est placée entre deux polariseurs croisés : rien ne passe le long de leurs deux directions, un peu de lumière passe entre elles.' },
    es: { term: 'Cruz de Malta', match: ['cruz de malta', 'cruces de malta'], def: 'La cruz oscura que se ve al colocar una lente entre polarizadores cruzados: en las dos direcciones de los polarizadores no se filtra nada; entre ellas pasa un poco de luz.' },
  },
  'Back illumination': {
    de: { term: 'Rückseitenbelichtung', match: ['rückseitenbelichtung', 'rückseitig belichtet(?:e[nrsm]?)?', 'rückseitig beleuchtet(?:e[nrsm]?)?', 'rückbelichtet(?:e[nrsm]?)?', 'BSI'], def: 'Ein normal gefertigter Sensor wird umgedreht und dünn geschliffen, damit das Licht von hinten ins Silizium fällt, ohne die Metallverdrahtung zu durchqueren (BSI).' },
    fr: { term: 'Éclairage par la face arrière', match: ['éclairages? par (?:la face |l’)arrière', 'éclairé(?:e|s|es)? par (?:la face |l’)arrière', 'BSI'], def: 'Un capteur fabriqué comme les autres, puis retourné et aminci pour que la lumière entre dans le silicium par l’arrière, sans traverser les fils métalliques.' },
    es: { term: 'Iluminación trasera', match: ['iluminación trasera', 'retroiluminad[oa]s?', 'BSI'], def: 'Diseño de un sensor que se fabrica como de costumbre, luego se da la vuelta y se adelgaza para que la luz entre en el silicio por detrás, sin pasar por el cableado metálico.' },
  },
  'Front illumination': {
    de: { term: 'Frontseitenbelichtung', match: ['frontseitenbelichtung', 'vorderseitenbelichtung', '(?:front|vorder)seitig belichtet(?:e[nrsm]?)?', '(?:front|vorder)seitig beleuchtet(?:e[nrsm]?)?', 'FSI'], def: 'Der gewöhnliche Sensoraufbau, bei dem das Licht das Silizium durch die darüberliegenden Schichten der Metallverdrahtung erreicht (FSI).' },
    fr: { term: 'Éclairage par la face avant', match: ['éclairages? par (?:la face |l’)avant', 'éclairé(?:e|s|es)? par (?:la face |l’)avant', 'FSI'], def: 'La disposition ordinaire d’un capteur, où la lumière traverse les couches de fils métalliques situées au-dessus du silicium avant de l’atteindre.' },
    es: { term: 'Iluminación frontal', match: ['iluminación frontal', 'FSI'], def: 'La disposición corriente de un sensor, en la que la luz llega al silicio a través de las capas de cableado metálico que tiene encima.' },
  },
  'Quantum efficiency': {
    de: { term: 'Quanteneffizienz', match: ['quanteneffizienz(?:en)?', 'quantenausbeuten?'], def: 'Der Anteil der auf den Sensor treffenden Photonen, die ein gezähltes Elektron freisetzen: 0,8 bedeutet acht von zehn.' },
    fr: { term: 'Efficacité quantique', match: ['(?:efficacité|rendement)s? quantiques?'], def: 'La part des photons arrivant au capteur qui libèrent un électron effectivement compté : 0,8 signifie huit sur dix.' },
    es: { term: 'Eficiencia cuántica', match: ['eficiencias? cuánticas?'], def: 'La parte de los fotones que llegan a un sensor que liberan un electrón que se cuenta: 0,8 significa ocho de cada diez.' },
  },
  'Absorption length': {
    de: { term: 'Absorptionslänge', match: ['absorptionslängen?'], def: 'Die Tiefe, in der ein Stoff das eindringende Licht bis auf etwa ein Drittel (1/e) verschluckt hat.' },
    fr: { term: 'Longueur d’absorption', match: ['longueurs? d’absorption'], def: 'La profondeur sur laquelle un matériau absorbe la lumière qui y entre, sauf un tiers environ (1/e).' },
    es: { term: 'Longitud de absorción', match: ['longitud(?:es)? de absorción'], def: 'La profundidad en la que un material absorbe toda la luz que entra en él, salvo aproximadamente un tercio (1/e).' },
  },
  'Dead layer': {
    de: { term: 'Tote Schicht', match: ['tote[nr]? schicht(?:en)?', 'totschicht(?:en)?'], def: 'Eine dünne Schicht an der Oberfläche eines Sensors, in der vom Licht freigesetzte Elektronen verloren gehen, bevor sie gezählt werden können.' },
    fr: { term: 'Couche morte', match: ['couches? mortes?'], def: 'Une couche mince à la surface d’un capteur, où les électrons libérés par la lumière se perdent avant d’être comptés.' },
    es: { term: 'Capa muerta', match: ['capas? muertas?'], def: 'Una capa fina en la superficie de un sensor donde los electrones liberados por la luz se pierden antes de poder contarse.' },
  },
  'Optical crosstalk': {
    de: { term: 'Optisches Übersprechen', match: ['optische[ns]? übersprechens?', 'optischem übersprechen', 'farbübersprechens?', 'pixel-übersprechens?'], def: 'Licht, das für ein Pixel bestimmt ist, landet im Nachbarpixel; dadurch vermischen sich ihre Signale und bei Farbfiltern auch die Farben.' },
    fr: { term: 'Diaphonie optique', match: ['diaphonies?(?: (?:optiques?|des pixels|(?:de|des) couleurs?))?'], def: 'De la lumière destinée à un pixel qui aboutit dans son voisin, ce qui mélange leurs signaux et, avec des filtres colorés, leurs couleurs.' },
    es: { term: 'Diafonía óptica', match: ['diafonías? ópticas?', 'diafonía de color', 'diafonía entre píxeles'], def: 'Luz destinada a un píxel que acaba en el vecino, de modo que se mezclan sus señales y, con filtros de color, sus colores.' },
  },
  'Fully depleted': {
    de: { term: 'Vollständig verarmt', match: ['voll(?:ständig)? verarmt(?:e[nrsm]?)?', 'tiefverarmt(?:e[nrsm]?)?', 'tiefe[nr]? verarmung'], def: 'Beschreibt dickes Sensorsilizium, das durchgehend unter Spannung steht, sodass überall darin freigesetzte Elektronen zu den Pixeln gezogen werden.' },
    fr: { term: 'Entièrement déplété', match: ['(?:entièrement|totalement|complètement) déplété(?:e|s|es)?', 'déplétion (?:profonde|totale|complète)'], def: 'Se dit d’un silicium de capteur épais, maintenu partout sous tension : les électrons libérés en n’importe quel endroit sont attirés vers les pixels.' },
    es: { term: 'Totalmente empobrecido', match: ['(?:totalmente|completamente) empobrecid[oa]s?', 'empobrecimiento profundo', 'deplexión (?:profunda|total)'], def: 'Describe el silicio grueso de un sensor sometido a una tensión eléctrica en todo su espesor, de modo que los electrones liberados en cualquier punto son arrastrados hacia los píxeles.' },
  },
  'Pointing jitter': {
    de: { term: 'Ausrichtungszittern', match: ['ausrichtungszitterns?', 'pointing-jitters?'], def: 'Kleines, schnelles Wackeln der Blickrichtung eines Teleskops während der Belichtung, das die Bilder aller Sterne verwischt.' },
    fr: { term: 'Gigue de pointage', match: ['gigues? de pointage', 'instabilités? de pointage'], def: 'De petits tremblements rapides de la ligne de visée d’un télescope pendant la pose, qui étalent l’image de chaque étoile.' },
    es: { term: 'Vibración de apuntado', match: ['(?:vibraci(?:ón|ones)|inestabilidad|fluctuaci(?:ón|ones)) del? apuntado'], def: 'Temblores pequeños y rápidos de la línea de visión de un telescopio durante una exposición, que emborronan la imagen de todas las estrellas.' },
  },
  'Reaction wheel': {
    de: { term: 'Reaktionsrad', match: ['reaktionsr(?:ad|ads|ades|äder|ädern)'], def: 'Ein rotierendes Schwungrad in einem Raumfahrzeug; wird es beschleunigt oder gebremst, dreht sich das Raumfahrzeug ohne Treibstoff in die Gegenrichtung.' },
    fr: { term: 'Roue à réaction', match: ['roues? (?:à|de) réaction', 'roues? d’inertie'], def: 'Un volant qui tourne dans un engin spatial ; quand on l’accélère ou le ralentit, l’engin tourne dans l’autre sens, sans carburant.' },
    es: { term: 'Rueda de reacción', match: ['ruedas? de reacción'], def: 'Un volante de inercia que gira dentro de una nave espacial; al acelerarlo o frenarlo, la nave gira en sentido contrario, sin gastar combustible.' },
  },
  Judder: {
    de: { term: 'Judder', match: ['judders?', 'schwenkruckelns?'], def: 'Ein ungleichmäßiges Ruckeln eigentlich glatter Bewegungen, weil Videobilder verschieden lange gezeigt werden, etwa bei 24 Bildern pro Sekunde auf einem 60-Hz-Bildschirm.' },
    fr: { term: 'Saccades', match: ['saccades', 'saccadé(?:e|s|es)?', 'judder'], def: 'L’aspect irrégulier et haché d’un mouvement fluide, quand les images d’une vidéo restent affichées pendant des durées inégales, comme 24 images par seconde sur un écran à 60 Hz.' },
    es: { term: 'Tirones', match: ['tirones', 'judder'], def: 'El aspecto irregular, a saltos, de un movimiento continuo (judder) cuando los fotogramas de un vídeo se muestran durante tiempos desiguales, como 24 fotogramas por segundo en una pantalla de 60 Hz.' },
  },
  'Smooth pursuit': {
    de: { term: 'Gleitende Augenfolgebewegung', match: ['(?:gleitende[nr]? )?augenfolgebewegung(?:en)?'], def: 'Die Augenbewegung, die einem bewegten Gegenstand gleichmäßig folgt und sein Bild auf der Netzhaut ruhig hält.' },
    fr: { term: 'Poursuite oculaire', match: ['poursuites? (?:oculaires?|visuelles?|lisses?)'], def: 'Le mouvement par lequel l’œil suit régulièrement un objet qui se déplace et garde son image immobile sur la rétine.' },
    es: { term: 'Seguimiento ocular suave', match: ['seguimiento(?: ocular)? (?:suave|lento)'], def: 'El movimiento del ojo que sigue de forma continua a un objeto que se mueve y mantiene su imagen quieta en la retina.' },
  },
  Telecine: {
    de: { term: 'Filmabtastung', match: ['filmabtastung(?:en)?', 'telecine'], def: 'Das Übertragen von Film auf Video; für 60-Hz-Fernsehen werden dabei 24 Filmbilder im 3:2-Rhythmus auf 60 Halbbilder verteilt.' },
    fr: { term: 'Télécinéma', match: ['télécinémas?'], def: 'Le transfert d’un film en vidéo ; pour la télévision à 60 Hz, il répartit 24 images de film sur 60 trames avec la cadence 3:2.' },
    es: { term: 'Telecine', match: ['telecines?', 'telecinado'], def: 'El paso de una película de cine a vídeo; para la televisión de 60 Hz reparte 24 fotogramas en 60 campos con la cadencia 3:2.' },
  },
  Interlacing: {
    de: { term: 'Zeilensprungverfahren', match: ['zeilensprungverfahrens?', 'zeilensprungs?', 'interlacing', 'interlaced'], def: 'Video, das die ungeraden und geraden Zeilen jedes Bildes nacheinander als zwei getrennte Halbbilder überträgt.' },
    fr: { term: 'Entrelacement', match: ['entrelacements?', 'entrelacé(?:e|s|es)?'], def: 'Une vidéo qui transmet les lignes impaires et paires de chaque image en deux trames séparées, l’une après l’autre.' },
    es: { term: 'Entrelazado', match: ['entrelazad[oa]s?'], def: 'Vídeo que envía las líneas impares y pares de cada fotograma como dos campos separados, uno después del otro.' },
  },
  'Incident-light meter': {
    de: { term: 'Belichtungsmesser für Lichtmessung', match: ['belichtungsmessern?s? für lichtmessung', 'lichtmessung(?:en)?', 'handbelichtungsmesser[ns]?'], def: 'Ein Belichtungsmesser, den man ans Motiv hält. Er misst das Licht, das darauf fällt; sein Wert hängt deshalb nicht davon ab, wie hell oder dunkel das Motiv selbst ist.' },
    fr: { term: 'Posemètre en lumière incidente', match: ['(?:posemètre|cellule)s? (?:en|à|pour) lumière incidente', 'mesures? en lumière incidente'], def: 'Un posemètre placé près du sujet, qui mesure la lumière qui tombe sur lui : son résultat ne dépend pas de la teinte claire ou sombre du sujet.' },
    es: { term: 'Fotómetro de luz incidente', match: ['fotómetros? de (?:luz )?incidente'], def: 'Un fotómetro que se coloca junto al sujeto y mide la luz que cae sobre él, por lo que su lectura no depende de lo claro u oscuro que sea.' },
  },
  'Reflected-light meter': {
    de: { term: 'Belichtungsmesser für Objektmessung', match: ['belichtungsmessern?s? für objektmessung', 'objektmessung(?:en)?', 'objektmesser[ns]?'], def: 'Ein Belichtungsmesser wie der in der Kamera, der das von der Szene zurückkommende Licht misst und die Belichtung so wählt, dass sie mittelgrau wiedergegeben würde.' },
    fr: { term: 'Posemètre en lumière réfléchie', match: ['(?:posemètre|cellule)s? (?:en|à|pour) lumière réfléchie', 'mesures? en lumière réfléchie'], def: 'Un posemètre, comme celui d’un appareil photo, qui mesure la lumière renvoyée par la scène et choisit l’exposition qui la rendrait gris moyen.' },
    es: { term: 'Fotómetro de luz reflejada', match: ['fotómetros? de (?:luz )?reflejada'], def: 'Un fotómetro, como el de una cámara, que mide la luz que devuelve la escena y ajusta la exposición que la mostraría en gris medio.' },
  },
  'Excess-noise factor': {
    de: { term: 'Zusatzrauschfaktor', match: ['zusatzrauschfaktor(?:s|en)?', 'zusatzrauschens?', 'exzessrauschens?'], def: 'Wie stark eine zufällige Verstärkung das Rauschen des verstärkten Signals erhöht: F² = 2 bei einem EMCCD, als ginge die Hälfte der Photonen verloren.' },
    fr: { term: 'Facteur de bruit excédentaire', match: ['(?:facteurs? de )?bruits? excédentaires?', 'facteurs? d’excès de bruit'], def: 'Dit combien une amplification aléatoire augmente le bruit du signal qu’elle amplifie : F² = 2 pour un EMCCD, comme si la moitié des photons étaient perdus.' },
    es: { term: 'Factor de exceso de ruido', match: ['factor(?:es)? de exceso de ruido', 'exceso de ruido'], def: 'Cuánto aumenta una amplificación aleatoria el ruido de la señal que amplifica: F² = 2 en un EMCCD, como si se perdiera la mitad de los fotones.' },
  },
  'Clock-induced charge': {
    de: { term: 'Taktinduzierte Ladung', match: ['taktinduzierte[nr]? ladung(?:en)?'], def: 'Falsche Elektronen, die in einem CCD beim Verschieben der Ladung von Pixel zu Pixel entstehen; in einem EMCCD werden sie wie echte Fotoelektronen verstärkt.' },
    fr: { term: 'Charge induite par l’horloge', match: ['charges? induites? par l’horloge'], def: 'Des électrons parasites créés dans un CCD quand on déplace les charges de pixel en pixel ; dans un EMCCD, ils sont amplifiés comme de vrais électrons dus à la lumière.' },
    es: { term: 'Carga inducida por el reloj', match: ['cargas? inducidas? por (?:el )?reloj'], def: 'Electrones falsos que se crean en un CCD al mover la carga de píxel a píxel; en un EMCCD se amplifican igual que los electrones liberados por la luz.' },
  },
  'Photon counting': {
    de: { term: 'Photonenzählung', match: ['photonenzählung', 'photonenzählens?'], def: 'Ein Detektor wird so schnell und mit so hoher Verstärkung ausgelesen, dass jedes Pixel in jedem Bild nur als getroffen oder nicht getroffen gilt; das Verstärkerrauschen spielt dann keine Rolle mehr.' },
    fr: { term: 'Comptage de photons', match: ['comptages? (?:de|des) photons'], def: 'Une lecture si rapide et si amplifiée que chaque pixel de chaque image est seulement classé touché ou non : seul compte alors le nombre de photons, pas le bruit de l’amplificateur.' },
    es: { term: 'Recuento de fotones', match: ['(?:recuento|conteo) de fotones'], def: 'Leer un detector tan rápido y con tanta ganancia que cada píxel de cada imagen se clasifica solo como «con fotón» o «sin fotón»; así cuenta el número de fotones y no el ruido del amplificador.' },
  },
  'Impact ionisation': {
    de: { term: 'Stoßionisation', match: ['stoßionisation(?:en)?'], def: 'Ein von einem starken Feld beschleunigtes Elektron schlägt ein zweites Elektron aus dem Silizium frei; so vervielfachen EMCCDs und Lawinenfotodioden ihr Signal.' },
    fr: { term: 'Ionisation par impact', match: ['ionisations? par (?:impact|choc)s?'], def: 'Un électron accéléré par un champ intense en arrache un second au silicium : c’est ainsi que les EMCCD et les photodiodes à avalanche multiplient les électrons.' },
    es: { term: 'Ionización por impacto', match: ['ionizaci(?:ón|ones) por impacto'], def: 'Un electrón acelerado por un campo intenso arranca un segundo electrón del silicio: es el proceso de multiplicación en los EMCCD y los fotodiodos de avalancha.' },
  },
  'Petzval sum': {
    de: { term: 'Petzval-Summe', match: ['petzval-summen?', 'petzvalsummen?', 'petzval-wölbung(?:en)?', 'petzval-krümmung(?:en)?', 'petzval-flächen?'], def: 'Die Summe aus der Brechkraft jeder Linse geteilt durch ihre Brechzahl; sie bestimmt, wie stark das Bild einer ebenen Szene gewölbt ist, unabhängig von der Form der Linsen.' },
    fr: { term: 'Somme de Petzval', match: ['(?:somme|courbure|surface)s? de petzval'], def: 'La somme, pour toutes les lentilles, de la puissance divisée par l’indice de réfraction ; elle fixe la courbure de l’image d’une scène plane, quelle que soit la forme des lentilles.' },
    es: { term: 'Suma de Petzval', match: ['(?:sumas?|curvaturas?|superficies?) de petzval'], def: 'La suma de la potencia de cada lente dividida por su índice de refracción; determina cuánto se curva la imagen de una escena plana, sea cual sea la forma de las lentes.' },
  },
  'Field flattener': {
    de: { term: 'Bildfeldebner', match: ['bildfeldebnern?', 'bildfeldebners', 'bildfeldebnungslinsen?', 'flattener[ns]?'], def: 'Eine Linse dicht vor dem Bild, die die Wölbung der Bildfläche aufhebt, aber den Fokus und die anderen Abbildungsfehler kaum verändert.' },
    fr: { term: 'Aplanisseur de champ', match: ['aplanisseurs?(?: de champ)?'], def: 'Une lentille placée près de l’image, qui annule la courbure de la surface image sans guère changer la mise au point ni les autres défauts.' },
    es: { term: 'Aplanador de campo', match: ['aplanador(?:es)?(?: de campo)?'], def: 'Una lente situada cerca de la imagen que anula la curvatura de la superficie imagen sin apenas cambiar el enfoque ni los demás defectos.' },
  },
  'Critical angle': {
    de: { term: 'Grenzwinkel', match: ['grenzwinkel[ns]?'], def: 'Der Winkel zum Lot, ab dem Licht aus Glas (oder Wasser) nicht mehr in die Luft austreten kann und vollständig reflektiert wird.' },
    fr: { term: 'Angle critique', match: ['angles? critiques?', 'angles? limites?'], def: 'L’angle, compté depuis la perpendiculaire, au-delà duquel la lumière dans le verre (ou l’eau) ne peut plus sortir dans l’air et est entièrement réfléchie.' },
    es: { term: 'Ángulo crítico', match: ['ángulos? críticos?', 'ángulos? límite'], def: 'El ángulo respecto a la perpendicular a partir del cual la luz que va por el vidrio (o el agua) no puede salir al aire y se refleja por completo.' },
  },
  'Total internal reflection': {
    de: { term: 'Totalreflexion', match: ['totalreflexion(?:en)?', 'total ?reflektiert(?:e[nrsm]?)?'], def: 'Die vollständige Reflexion von Licht, das aus dem Inneren eines dichteren Stoffes unter mehr als dem Grenzwinkel auf dessen Oberfläche trifft; dabei geht kein Licht verloren.' },
    fr: { term: 'Réflexion totale interne', match: ['réflexions? totales?(?: internes?)?', 'totalement réfléchi(?:e|s|es)?'], def: 'La réflexion complète de la lumière qui atteint de l’intérieur la surface d’un milieu plus dense, au-delà de l’angle critique ; aucune lumière n’est perdue.' },
    es: { term: 'Reflexión total interna', match: ['reflexi(?:ón|ones) total(?:es)?(?: internas?)?', 'reflexión interna total', 'refleja totalmente', 'RTI'], def: 'La reflexión completa de la luz que llega desde dentro a la superficie de un medio más denso con un ángulo mayor que el crítico; no se pierde luz.' },
  },
  'Porro prism': {
    de: { term: 'Porroprisma', match: ['porroprism(?:a|as|en)', 'porro-prism(?:a|as|en)'], def: 'Ein rechtwinkliges Prisma, das in Ferngläsern paarweise eingesetzt wird: Vier Totalreflexionen richten das Bild auf und falten den Lichtweg.' },
    fr: { term: 'Prisme de Porro', match: ['prismes? de porro'], def: 'Un prisme à angle droit utilisé par paires dans les jumelles : quatre réflexions totales redressent l’image et replient le trajet de la lumière.' },
    es: { term: 'Prisma de Porro', match: ['prismas? de porro'], def: 'Un prisma de ángulo recto que se usa por parejas en los prismáticos: cuatro reflexiones totales enderezan la imagen y pliegan el camino de la luz.' },
  },
  'Frustrated total internal reflection': {
    de: { term: 'Verhinderte Totalreflexion', match: ['verhinderte[nr]? totalreflexion(?:en)?', 'frustrierte[nr]? totalreflexion(?:en)?', 'gestörte[nr]? totalreflexion(?:en)?'], def: 'Licht überwindet mit der evaneszenten Welle einen Spalt, der dünner als etwa eine Wellenlänge ist, obwohl es ohne eine zweite Fläche in der Nähe totalreflektiert würde.' },
    fr: { term: 'Réflexion totale interne frustrée', match: ['réflexions? totales?(?: internes?)? frustrées?', 'RTI frustrée'], def: 'De la lumière qui franchit, grâce à l’onde évanescente, un intervalle plus mince qu’une longueur d’onde environ, alors qu’elle serait totalement réfléchie sans seconde surface toute proche.' },
    es: { term: 'Reflexión total interna frustrada', match: ['reflexión total(?: interna)? frustrada', 'RTI frustrada'], def: 'Luz que cruza, mediante la onda evanescente, una rendija más fina que una longitud de onda, más o menos, aunque se reflejaría por completo si no hubiera una segunda superficie cerca.' },
  },
  'Total integrated scatter': {
    de: { term: 'Gesamtstreuung', match: ['gesamtstreuung', 'integrierte[nr]? gesamtstreuung', 'TIS'], def: 'Der Anteil des Lichts, den eine Oberfläche aus dem reflektierten oder durchgelassenen Strahl in alle anderen Richtungen wirft (TIS).' },
    fr: { term: 'Diffusion totale intégrée', match: ['diffusions? (?:totales? intégrées?|intégrées? totales?)', 'TIS'], def: 'La part de la lumière qu’une surface envoie hors du faisceau réfléchi ou transmis, dans toutes les autres directions.' },
    es: { term: 'Dispersión total integrada', match: ['dispersión total integrada', 'dispersión integrada total', 'TIS'], def: 'La parte de la luz que una superficie saca del haz reflejado o transmitido y envía en todas las demás direcciones.' },
  },
  BSDF: {
    de: { term: 'BSDF', match: ['BSDF', 'BRDF', 'streuverteilungsfunktion(?:en)?'], def: 'Bidirektionale Streuverteilungsfunktion: wie hell das in eine Richtung gestreute Licht ist, pro Raumwinkel und als Anteil des Lichts, das auf die Oberfläche fällt.' },
    fr: { term: 'BSDF', match: ['BSDF', 'BRDF'], def: 'Fonction de distribution de la diffusion bidirectionnelle : la lumière diffusée dans une direction, par unité d’angle solide, rapportée à la lumière qui tombe sur la surface.' },
    es: { term: 'BSDF', match: ['BSDF', 'BRDF'], def: 'Función de distribución de la dispersión bidireccional: el brillo de la luz dispersada en una dirección, por unidad de ángulo sólido, como fracción de la luz que cae sobre la superficie.' },
  },
  'Power spectral density': {
    de: { term: 'Spektrale Leistungsdichte', match: ['spektrale[nr]? leistungsdichten?', 'leistungsdichtespektr(?:um|ums|en)', 'PSD'], def: 'Wie sich die Schwankungen eines Zufallssignals oder einer rauen Fläche auf die Ortsfrequenzen verteilen: welche Wellengrößen darin vorkommen und wie stark jede ist (PSD).' },
    fr: { term: 'Densité spectrale de puissance', match: ['densités? spectrales? de puissance', 'DSP', 'PSD'], def: 'La répartition des variations d’un signal ou d’une surface aléatoire selon leur finesse : quelles tailles d’ondulation sont présentes, et avec quelle force.' },
    es: { term: 'Densidad espectral de potencia', match: ['densidad(?:es)? espectral(?:es)? de potencia', 'PSD'], def: 'Cómo se reparte la varianza de una señal o superficie aleatoria entre las frecuencias espaciales: qué tamaños de ondulación contiene y cuánta fuerza tiene cada uno.' },
  },
  'Correlation length': {
    de: { term: 'Korrelationslänge', match: ['korrelationslängen?'], def: 'Die typische Strecke, über die eine zufällig raue Fläche ihre Höhe beibehält; ungefähr die Breite ihrer Unebenheiten.' },
    fr: { term: 'Longueur de corrélation', match: ['longueurs? de corrélation'], def: 'La distance typique sur laquelle une surface aléatoire garde la même hauteur : à peu près la largeur de ses bosses.' },
    es: { term: 'Longitud de correlación', match: ['longitud(?:es)? de correlación'], def: 'La distancia típica en la que una superficie aleatoria mantiene la misma altura: aproximadamente la anchura de sus bultos.' },
  },
  'Evanescent wave': {
    de: { term: 'Evaneszente Welle', match: ['evaneszente[nr]? wellen?', 'evaneszent(?:e[nrsm]?)?'], def: 'Eine Welle, die an einer Oberfläche haftet und innerhalb etwa einer Wellenlänge abklingt, statt sich zu entfernen; sie trägt kein Licht fort.' },
    fr: { term: 'Onde évanescente', match: ['(?:ondes? )?évanescent(?:e|s|es)?'], def: 'Une onde qui reste collée à une surface et s’éteint en une longueur d’onde environ au lieu de s’éloigner ; elle n’emporte pas de lumière.' },
    es: { term: 'Onda evanescente', match: ['ondas? evanescentes?', 'evanescentes?'], def: 'Una onda que queda pegada a una superficie y se extingue en una longitud de onda, más o menos, en lugar de propagarse; no se lleva luz consigo.' },
  },
  'Beam waist': {
    de: { term: 'Strahltaille', match: ['strahltaillen?', 'taillen?'], def: 'Die schmalste Stelle eines Laserstrahls, an der seine Wellenfronten eben sind; zu beiden Seiten wird der Strahl langsam breiter.' },
    fr: { term: 'Col du faisceau', match: ['cols?(?: (?:du|de|des) faisceaux?)?'], def: 'L’endroit le plus étroit d’un faisceau laser, où ses fronts d’onde sont plans ; de part et d’autre, le faisceau s’élargit lentement.' },
    es: { term: 'Cintura del haz', match: ['cinturas?(?: del haz)?'], def: 'El lugar más estrecho de un haz láser, donde sus frentes de onda son planos; a ambos lados el haz se ensancha poco a poco.' },
  },
  'Rayleigh range': {
    de: { term: 'Rayleigh-Länge', match: ['rayleigh-längen?', 'rayleighlängen?'], def: 'Wie weit ein Laserstrahl von seiner Taille aus schmal bleibt: An dieser Stelle ist seine Breite um den Faktor √2 gewachsen (seine Fläche hat sich verdoppelt).' },
    fr: { term: 'Longueur de Rayleigh', match: ['(?:longueur|distance)s? de rayleigh'], def: 'La distance au col sur laquelle un faisceau laser reste étroit : au bout, sa largeur a été multipliée par √2 (sa surface a doublé).' },
    es: { term: 'Longitud de Rayleigh', match: ['(?:longitud(?:es)?|distancias?|rangos?) de rayleigh'], def: 'La distancia desde la cintura hasta la que un haz láser sigue siendo estrecho: allí su anchura ha crecido en un factor √2 (su área se ha duplicado).' },
  },
  'Gouy phase': {
    de: { term: 'Gouy-Phase', match: ['gouy-phasen?'], def: 'Die zusätzliche halbe Periode, um die sich eine Welle beim Durchgang durch einen Fokus gegenüber einer ebenen Welle verschiebt.' },
    fr: { term: 'Phase de Gouy', match: ['phases? de gouy'], def: 'Le décalage supplémentaire d’une demi-période que prend une onde en traversant un foyer, par rapport à une onde plane.' },
    es: { term: 'Fase de Gouy', match: ['fases? de gouy'], def: 'El medio periodo adicional que se desfasa una onda al pasar por un foco, en comparación con una onda plana.' },
  },
  'Beam quality': {
    de: { term: 'Strahlqualität', match: ['strahlqualität(?:en)?', 'beugungsmaßzahl(?:en)?', 'M²'], def: 'M² gibt an, wie viel schneller ein wirklicher Laserstrahl auseinanderläuft als ein perfekter Gaußstrahl mit gleicher Taille; 1 ist perfekt.' },
    fr: { term: 'Qualité de faisceau', match: ['qualités? (?:de|du|des) faisceaux?', 'M²'], def: 'M² dit combien de fois plus vite un vrai faisceau laser s’élargit qu’un faisceau gaussien parfait de même col ; 1 est parfait.' },
    es: { term: 'Calidad de haz', match: ['calidad del? haz', 'M²'], def: 'M², cuántas veces más rápido se ensancha un haz láser real que un haz gaussiano perfecto con la misma cintura; 1 es perfecto.' },
  },
  'Sunny 16 rule': {
    de: { term: 'Sonnige-16-Regel', match: ['sonnige-16-regel', 'sonne-16-regel', 'sunny[- ]16(?:-regel)?'], def: 'Eine Faustregel für die Belichtung: Bei heller Sonne und f/16 ist die Belichtungszeit eins geteilt durch die ISO-Zahl, zum Beispiel 1/100 s bei ISO 100.' },
    fr: { term: 'Règle du f/16 ensoleillé', match: ['règles? du f/16(?: ensoleillé)?', 'sunny[- ]16'], def: 'Une règle pratique d’exposition : en plein soleil, à f/16, le temps de pose vaut un divisé par la valeur ISO, par exemple 1/100 s à ISO 100.' },
    es: { term: 'Regla del f/16 soleado', match: ['reglas? del? (?:f/)?16(?: soleado)?', 'f/16 soleado', 'sunny[- ]16'], def: 'Una regla práctica de exposición: a pleno sol y a f/16, el tiempo de obturación es uno dividido por el número ISO, por ejemplo 1/100 s a ISO 100.' },
  },
  'Inner working angle': {
    de: { term: 'Innerer Arbeitswinkel', match: ['innere[nrsm]? arbeitswinkel[ns]?'], def: 'Der kleinste Winkelabstand von einem Stern, bei dem ein Sternenschirm oder Koronograf das Licht eines Planeten noch durchlässt.' },
    fr: { term: 'Angle de travail intérieur', match: ['angles? de travail (?:intérieur|interne)s?'], def: 'Le plus petit angle à partir d’une étoile où un écran occulteur ou un coronographe laisse encore passer la lumière d’une planète.' },
    es: { term: 'Ángulo de trabajo interior', match: ['ángulos? de trabajo (?:interior(?:es)?|internos?)'], def: 'El menor ángulo desde una estrella en el que una pantalla estelar o un coronógrafo todavía deja pasar la luz de un planeta.' },
  },
  'Bessel function': {
    de: { term: 'Bessel-Funktion', match: ['bessel-funktion(?:en)?', 'besselfunktion(?:en)?', 'bessel-reihen?', 'riccati-bessel-funktion(?:en)?'], def: 'Eine Familie wellenartiger Kurven, die beschreiben, wie sich Wellen von etwas Rundem wie einer Linse oder Scheibe ausbreiten.' },
    fr: { term: 'Fonction de Bessel', match: ['fonctions? de bessel', 'séries? de bessel', 'fonctions? de riccati-bessel'], def: 'Une famille de courbes en forme d’ondes qui décrivent comment les ondes s’étalent à partir de tout ce qui est rond, comme une lentille ou un disque.' },
    es: { term: 'Función de Bessel', match: ['(?:funci(?:ón|ones)|series?) de bessel', 'funci(?:ón|ones) de riccati-bessel'], def: 'Una familia de curvas parecidas a ondas que describen cómo se extienden las ondas desde cualquier cosa redonda, como una lente o un disco.' },
  },
  'Fraunhofer transform': {
    de: { term: 'Fraunhofer-Transformation', match: ['fraunhofer-transformation(?:en)?', 'fraunhofer-beugung', 'fraunhoferbeugung'], def: 'Die Rechnung, die aus dem Licht in der Öffnung eines Teleskops das Bild eines fernen Punktes macht: Jede Neigung der einfallenden Welle landet an ihrer eigenen Stelle.' },
    fr: { term: 'Transformée de Fraunhofer', match: ['transformées? de fraunhofer', 'diffraction de fraunhofer'], def: 'Le calcul qui, de la lumière sur l’ouverture d’un télescope, tire l’image d’un point lointain : à chaque inclinaison de l’onde qui arrive correspond un endroit de l’image.' },
    es: { term: 'Transformada de Fraunhofer', match: ['transformadas? de fraunhofer', 'difracción de fraunhofer'], def: 'El cálculo que convierte la luz que llena la apertura de un telescopio en la imagen que este forma de un punto lejano: cada inclinación de la onda que entra cae en su propio lugar.' },
  },
  'Error budget': {
    de: { term: 'Fehlerbudget', match: ['fehlerbudgets?'], def: 'Eine Tabelle, die festlegt, wie viel jeder Fertigungs- oder Justierfehler kosten darf, damit alle zusammen das Ziel noch einhalten.' },
    fr: { term: 'Budget d’erreur', match: ['(?:budget|bilan)s? d’erreurs?'], def: 'Un tableau qui répartit ce que peut coûter chaque défaut de fabrication ou d’alignement, pour que tous ensemble respectent encore l’objectif.' },
    es: { term: 'Presupuesto de error', match: ['presupuestos? de error(?:es)?'], def: 'Una tabla que reparte cuánto puede costar cada error de fabricación o de alineación para que, todos juntos, aún se cumpla el objetivo.' },
  },
  'Gaussian curvature': {
    de: { term: 'Gaußsche Krümmung', match: ['gaußschen? krümmung(?:en)?', 'gaußscher krümmung(?:en)?', 'gauß-krümmung(?:en)?'], def: 'Wie stark eine Fläche an einem Punkt in beiden Richtungen gebogen ist: das Produkt ihrer zwei Krümmungen. Je größer sie ist, desto dünner verteilt ein gewölbter Spiegel das reflektierte Licht.' },
    fr: { term: 'Courbure de Gauss', match: ['courbures? (?:de gauss|gaussiennes?)'], def: 'La force avec laquelle une surface se courbe dans deux directions en un point, soit le produit de ses deux courbures ; plus elle est grande, plus un miroir courbe disperse la lumière réfléchie.' },
    es: { term: 'Curvatura gaussiana', match: ['curvaturas? gaussianas?', 'curvaturas? de gauss'], def: 'Cuánto se curva una superficie en las dos direcciones en un punto, es decir, el producto de sus dos curvaturas; cuanto mayor es, más reparte un espejo curvo la luz reflejada.' },
  },
  'Linear programming': {
    de: { term: 'Lineare Optimierung', match: ['lineare[nr]? optimierung(?:en)?', 'lineare[nrsm]? programm(?:e?s|en?)?', 'lineare[nr]? programmierung'], def: 'Ein Verfahren, das für viele Zahlen die beste Wahl findet, wenn das Ziel und alle Grenzen lineare Regeln sind; es findet immer das wahre Optimum, falls es eines gibt.' },
    fr: { term: 'Programmation linéaire', match: ['programmation linéaire', 'programmes? linéaires?'], def: 'Une méthode pour trouver le meilleur choix de nombreux nombres quand l’objectif et toutes les limites sont des règles linéaires (en ligne droite) ; elle trouve toujours le vrai optimum, s’il existe.' },
    es: { term: 'Programación lineal', match: ['programación lineal', 'programas? lineal(?:es)?'], def: 'Un método para elegir los mejores valores de muchos números cuando el objetivo y todos los límites son reglas lineales, de línea recta; siempre encuentra la mejor solución, si existe.' },
  },
  'Spatial spectrum': {
    de: { term: 'Ortsfrequenzspektrum', match: ['ortsfrequenzspektr(?:um|ums|en)', 'räumliche[nrsm]? spektr(?:um|ums|en)'], def: 'Wie viel von der Unebenheit einer Fläche oder Kante auf Wellen jeder Länge entfällt, von langen, sanften Wellen bis zu kurzem Gekräusel.' },
    fr: { term: 'Spectre spatial', match: ['spectres? spatia(?:l|ux)'], def: 'La part des irrégularités d’une surface ou d’un bord qui revient aux ondulations de chaque longueur, des longues et douces aux plus courtes.' },
    es: { term: 'Espectro espacial', match: ['espectros? espacial(?:es)?'], def: 'Qué parte de las irregularidades de una superficie o de un borde corresponde a ondas de cada longitud, desde ondulaciones largas y suaves hasta rizos cortos.' },
  },
  'Perturbation theory': {
    de: { term: 'Störungstheorie', match: ['störungstheorie', 'störungsrechnung(?:en)?'], def: 'Man berechnet die Wirkung einer kleinen Änderung und behält nur den Teil, der im gleichen Verhältnis mit ihr wächst; das ist genau, solange die Änderung klein bleibt.' },
    fr: { term: 'Théorie des perturbations', match: ['théories? des perturbations'], def: 'Une façon de calculer l’effet d’un petit changement en ne gardant que la part qui lui est proportionnelle ; elle est exacte tant que le changement reste petit.' },
    es: { term: 'Teoría de perturbaciones', match: ['teoría de (?:las )?perturbaciones'], def: 'Calcular el efecto de un cambio pequeño conservando solo la parte que crece en proporción a él; el resultado es preciso mientras el cambio siga siendo pequeño.' },
  },
  'Einstein ring': {
    de: { term: 'Einsteinring', match: ['einsteinring(?:e?s|en?)?', 'einstein-ring(?:e?s|en?)?'], def: 'Das ringförmige Bild einer fernen Galaxie; es entsteht, wenn eine massereiche Galaxie genau vor ihr liegt.' },
    fr: { term: 'Anneau d’Einstein', match: ['anneaux? d’einstein'], def: 'L’image en forme d’anneau d’une galaxie lointaine, formée quand une galaxie massive se trouve exactement devant elle.' },
    es: { term: 'Anillo de Einstein', match: ['anillos? de einstein'], def: 'La imagen en forma de anillo de una galaxia lejana, que se forma cuando una galaxia masiva está justo delante de ella.' },
  },
  Exoplanet: {
    de: { term: 'Exoplanet', match: ['exoplanet(?:en)?'], def: 'Ein Planet, der einen anderen Stern als die Sonne umkreist.' },
    fr: { term: 'Exoplanète', match: ['exoplanètes?'], def: 'Une planète qui tourne autour d’une autre étoile que le Soleil.' },
    es: { term: 'Exoplaneta', match: ['exoplanetas?'], def: 'Un planeta que gira alrededor de una estrella distinta del Sol.' },
  },
};
