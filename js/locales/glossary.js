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
    de: { term: 'Blende', match: ['blendenöffnung(?:en)?', 'blenden?'], def: 'Die Öffnung, durch die Licht in ein Objektiv oder Teleskop fällt. Eine größere Öffnung sammelt mehr Licht und kann feinere Details zeigen.' },
    fr: { term: 'Ouverture', match: ['ouvertures?'], def: 'L’orifice par lequel la lumière entre dans un objectif ou un télescope. Une plus grande ouverture recueille plus de lumière et peut montrer des détails plus fins.' },
    es: { term: 'Apertura', match: ['aperturas?'], def: 'El orificio por el que entra la luz en un objetivo o un telescopio. Una apertura mayor recoge más luz y puede mostrar detalles más finos.' },
  },
  'f-number': {
    de: { term: 'Blendenzahl', match: ['blendenzahl(?:en)?'], def: 'Die Brennweite geteilt durch die Breite der Objektivöffnung, geschrieben f/2,8 oder f/8. Eine größere Blendenzahl bedeutet eine kleinere Öffnung und weniger Licht.' },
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
};
