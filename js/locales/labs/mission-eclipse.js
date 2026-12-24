// Photograph a total solar eclipse: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: '3d457852',
  de: r`<p>Bei einer totalen Sonnenfinsternis verdeckt der Mond die Sonne für ein paar Minuten, und um die schwarze Scheibe erscheint die schwache äußere Atmosphäre der Sonne, die <strong>Korona</strong>. Davor und danach ist die unbedeckte Sonne so gefährlich wie immer: Kamera und Augen brauchen einen richtigen Sonnenfilter, der nur ein Hunderttausendstel des Lichts durchlässt.</p>
<p>Die Korona selbst umfasst eine riesige Spanne an Helligkeit, von glühenden rosa Flammen am Rand bis zu schwachen Strahlen weit draußen. Das ist mehr, als eine einzelne Belichtung fassen kann. Fotografen machen deshalb während der Totalität eine schnelle Belichtungsreihe und fügen sie zusammen. Diese Mission plant den Filter, den Bildausschnitt, die Belichtungsreihe und ob du eine Nachführung brauchst.</p>`,
  fr: r`<p>Pendant une éclipse totale de Soleil, la Lune cache le Soleil quelques minutes et la faible atmosphère externe du Soleil, la <strong>couronne</strong>, apparaît autour du disque noir. Avant et après, le Soleil découvert est aussi dangereux que d’habitude : l’appareil et vos yeux ont besoin d’un vrai filtre solaire, qui ne laisse passer qu’un cent-millième de la lumière.</p>
<p>La couronne elle-même couvre une gamme de luminosités énorme, des flammes roses qui brillent au bord jusqu’aux faibles jets très loin du disque, plus que n’en peut contenir une seule pose. Les photographes prennent donc, pendant la totalité, une série rapide de poses échelonnées et les fusionnent. Cette mission prévoit le filtre, le cadrage, l’échelle de poses et dit s’il vous faut une monture de suivi.</p>`,
  es: r`<p>Durante un eclipse total de Sol, la Luna tapa el Sol unos minutos y alrededor del disco negro aparece la tenue atmósfera exterior del Sol, la <strong>corona</strong>. Antes y después, el Sol descubierto es tan peligroso como siempre: la cámara y tus ojos necesitan un filtro solar adecuado que deje pasar solo una cienmilésima parte de la luz.</p>
<p>La propia corona abarca una gama enorme de brillos, desde las llamas rosadas que resplandecen en el borde hasta los tenues rayos muy alejados del disco, más de lo que cabe en una sola exposición. Por eso los fotógrafos hacen durante la totalidad una rápida escala de exposiciones y las combinan. Esta misión planifica el filtro, el encuadre, la escala y si necesitas una montura de seguimiento.</p>` },
// try 1
{ of: '9e53d368',
  de: r`Vergleiche die <strong>Einzelbelichtung</strong> mit der <strong>zusammengeführten Belichtungsreihe</strong>: Entweder brennt das innere Leuchten aus oder die äußeren Strahlen verschwinden; beides zugleich ist nie zu sehen.`,
  fr: r`Comparez la <strong>pose unique</strong> et l’<strong>échelle fusionnée</strong> : soit la lueur interne est brûlée, soit les jets externes disparaissent ; on ne voit jamais les deux à la fois.`,
  es: r`Compara la <strong>exposición única</strong> con la <strong>escala combinada</strong>: o se quema el resplandor interior o desaparecen los rayos exteriores; nunca se ven ambos a la vez.` },
// try 2
{ of: 'c9108bf6',
  de: r`Erhöhe die <strong>Brennweite</strong> von 400 auf 1200 mm: Die Sonne wird größer, aber die äußere Korona passt nicht mehr ins Bild.`,
  fr: r`Augmentez la <strong>focale</strong> de 400 à 1200 mm : le Soleil grandit, mais la couronne externe ne tient plus dans le cadre.`,
  es: r`Sube la <strong>distancia focal</strong> de 400 a 1200 mm: el Sol crece, pero la corona exterior ya no cabe.` },
// try 3
{ of: '81695e5b',
  de: r`Stelle die Montierung auf <strong>Festes Stativ</strong>: Die langen Belichtungen der Korona verwischen um viele Pixel.`,
  fr: r`Réglez la monture sur <strong>Trépied fixe</strong> : les longues poses de la couronne s’étalent sur de nombreux pixels.`,
  es: r`Pon la montura en <strong>Trípode fijo</strong>: las exposiciones largas de la corona se corren muchos píxeles.` },
// text
{ of: 'b1ec5c76',
  de: 'Filter für die partiellen Phasen',
  fr: 'Filtre pour les phases partielles',
  es: 'Filtro para las fases parciales' },
// text
{ of: '55120d71',
  de: 'Bildausschnitt',
  fr: 'Cadrage',
  es: 'Encuadre' },
// text
{ of: '7398efed',
  de: 'Belichtungsreihe der Totalität',
  fr: 'Échelle de poses de la totalité',
  es: 'Escala de exposiciones de la totalidad' },
// text
{ of: '3e12805a',
  de: 'Montierung',
  fr: 'Monture',
  es: 'Montura' },
// text
{ of: '5554d4c1',
  de: r`ND 5,0 <small>(1/100 000 des Lichts)</small>`,
  fr: r`ND 5,0 <small>(1/100 000 de la lumière)</small>`,
  es: r`ND 5,0 <small>(1/100 000 de la luz)</small>` },
// text
{ of: '142cba67',
  de: r`Ein zertifizierter Sonnenfilter gehört in jeder partiellen Phase <strong>vor</strong> das Objektiv und kommt erst zu Beginn der Totalität ab. Dahinter braucht f/{N} bei ISO {iso} etwa {t}. Augen brauchen eine Sonnenfinsternisbrille nach ISO 12312-2.`,
  fr: r`Un filtre solaire certifié se place <strong>devant</strong> l’objectif pendant toutes les phases partielles et ne s’enlève qu’au début de la totalité. Derrière lui, f/{N} à {iso} ISO demande environ {t}. Les yeux ont besoin de lunettes d’éclipse conformes à la norme ISO 12312-2.`,
  es: r`Un filtro solar certificado va <strong>delante</strong> del objetivo en todas las fases parciales y se quita solo al empezar la totalidad. Detrás de él, f/{N} a ISO {iso} necesita alrededor de {t}. Los ojos necesitan gafas de eclipse según ISO 12312-2.` },
// text
{ of: '3cc53577',
  de: r`{mm} mm große Sonne <small>({px} px)</small>`,
  fr: r`Soleil de {mm} mm <small>({px} px)</small>`,
  es: r`Sol de {mm} mm <small>({px} px)</small>` },
// text
{ of: '0d1220c5',
  de: 'Bei {f} mm zeigt das Bild die Korona bis {h} Sonnenradien über dem Rand.',
  fr: 'À {f} mm, le cadre contient la couronne jusqu’à {h} rayons solaires au-dessus du bord.',
  es: 'A {f} mm el encuadre contiene la corona hasta {h} radios solares por encima del borde.' },
// text
{ of: '31b11466',
  de: 'Für die Korona bis 4 R☉ nimm höchstens {f} mm.',
  fr: 'Pour la couronne jusqu’à 4 R☉, ne dépassez pas {f} mm.',
  es: 'Para la corona hasta 4 R☉ usa como máximo {f} mm.' },
// text
{ of: 'c37204e5',
  de: 'Das zeigt die langen Strahlen.',
  fr: 'On y voit les longs jets.',
  es: 'Así se ven los largos penachos.' },
// text
{ of: 'cbb399c3',
  de: r`{t0} bis {t1} <small>({n} Belichtungen)</small>`,
  fr: r`{t0} à {t1} <small>({n} poses)</small>`,
  es: r`{t0} a {t1} <small>({n} exposiciones)</small>` },
// text
{ of: 'ab18dd0b',
  de: 'Von den Bailyschen Perlen bis zur äußeren Korona sind es {q} Blendenstufen. Ein Durchgang der Belichtungsreihe dauert {t} s bei {fps} Bildern pro Sekunde und passt daher {n}-mal in {dur} s Totalität. Nimm das helle Ende beim zweiten und dritten Kontakt auf, das schwache Ende in der Mitte der Totalität.',
  fr: 'Des grains de Baily à la couronne externe, il y a {q} crans. Un passage de l’échelle prend {t} s à {fps} images par seconde ; il tient donc {n} fois dans {dur} s de totalité. Photographiez le côté lumineux aux deuxième et troisième contacts, le côté faible au milieu de la totalité.',
  es: 'De las perlas de Baily a la corona exterior hay {q} pasos. Una pasada de la escala dura {t} s a {fps} fotogramas por segundo, así que cabe {n} veces en {dur} s de totalidad. Dispara el extremo brillante en el segundo y el tercer contacto, y el débil a mitad de la totalidad.' },
// text
{ of: 'a060ff7e',
  de: 'Nachführung: in Ordnung',
  fr: 'Suivi : c’est bon',
  es: 'Seguimiento: bien' },
// text
{ of: '4210f3cb',
  de: '{px} px verwischt',
  fr: 'filé de {px} px',
  es: '{px} px de arrastre' },
// text
{ of: '1b507163',
  de: 'Stativ: in Ordnung',
  fr: 'Trépied : c’est bon',
  es: 'Trípode: bien' },
// text
{ of: '0fa60fff',
  de: 'Eine nachgeführte Montierung folgt der Sonne; auf einem festen Stativ würde die Belichtung der äußeren Korona mit {t} um {px} Pixel verwischen (die Sonne wandert bei {f} mm in {ms} ms um einen Pixel).',
  fr: 'Une monture motorisée suit le Soleil ; sur un trépied fixe, la pose de {t} pour la couronne externe filerait de {px} pixels (le Soleil se déplace d’un pixel en {ms} ms à {f} mm).',
  es: 'Una montura con seguimiento sigue al Sol; sobre un trípode fijo, la exposición de {t} para la corona exterior se correría {px} píxeles (el Sol se desplaza un píxel en {ms} ms a {f} mm).' },
// text
{ of: '9245e374',
  de: 'Die Sonne wandert bei {f} mm alle {ms} ms um einen Pixel. Nimm eine nachgeführte Montierung, oder halte die Belichtungen auf dem Stativ unter {t} und nimm eine schwächere äußere Korona in Kauf.',
  fr: 'Le Soleil se déplace d’un pixel toutes les {ms} ms à {f} mm. Utilisez une monture motorisée, ou gardez les poses sur trépied sous {t} et acceptez une couronne externe plus faible.',
  es: 'El Sol se desplaza un píxel cada {ms} ms a {f} mm. Usa una montura con seguimiento, o mantén las exposiciones con trípode por debajo de {t} y acepta una corona exterior más débil.' },
// text
{ of: 'cc62359a',
  de: 'Bei dieser Brennweite bleibt die Wanderung selbst bei der längsten Belichtung unter einem Pixel.',
  fr: 'À cette focale, le déplacement reste sous le pixel même pour la pose la plus longue.',
  es: 'Con esta distancia focal el desplazamiento queda por debajo de un píxel incluso en la exposición más larga.' },
// rule
{ of: '03e3c898',
  de: r`\[t = \frac{N^2}{I \cdot 2^{Q}}\]
<p>Espenaks Belichtungstabelle gibt jedem Motiv der Finsternis einen Helligkeitsexponenten \(Q\); jeder Schritt in \(Q\) ist ein Faktor zwei. Bei f/8 und ISO 200 brauchen die Bailyschen Perlen (\(Q = 12\)) 1/12 800 s (in der Praxis die kürzeste Verschlusszeit), die innere Korona bei 0,2 Sonnenradien (\(Q = 5\)) 1/100 s und die äußere Korona bei 4 Radien (\(Q = -1\)) 0,6 s: dreizehn Blendenstufen vom hellsten zum schwächsten Motiv der Totalität.</p>`,
  fr: r`\[t = \frac{N^2}{I \cdot 2^{Q}}\]
<p>Le guide d’exposition d’Espenak attribue à chaque sujet de l’éclipse un exposant de luminosité \(Q\) ; chaque pas de \(Q\) est un facteur deux. À f/8 et ISO 200, les grains de Baily (\(Q = 12\)) demandent 1/12 800 s (en pratique, la vitesse la plus rapide de l’appareil), la couronne interne à 0,2 rayon solaire (\(Q = 5\)) 1/100 s, et la couronne externe à 4 rayons (\(Q = -1\)) 0,6 s : treize crans du sujet le plus brillant au plus faible de la totalité.</p>`,
  es: r`\[t = \frac{N^2}{I \cdot 2^{Q}}\]
<p>La guía de exposición de Espenak asigna a cada motivo del eclipse un exponente de brillo \(Q\); cada unidad de \(Q\) es un factor de dos. A f/8 e ISO 200, las perlas de Baily (\(Q = 12\)) necesitan 1/12 800 s (en la práctica, el tiempo más corto de la cámara), la corona interior a 0,2 radios solares (\(Q = 5\)) 1/100 s y la corona exterior a 4 radios (\(Q = -1\)) 0,6 s: trece pasos desde el motivo más brillante de la totalidad hasta el más tenue.</p>` },
// rule, limits
{ of: '25b75edd',
  de: 'Die Tabelle ist ein Ausgangspunkt: Die Helligkeit der Korona ändert sich mit dem Sonnenzyklus, dünne Wolken oder Dunst dunkeln alles ab, und die Himmelshelligkeit während der Totalität begrenzt, wie weit nach außen sich die Korona verfolgen lässt. Belichte um jeden Wert herum eine Reihe, und setze für die partiellen Phasen immer den Sonnenfilter auf.',
  fr: 'Le tableau est un point de départ : la luminosité de la couronne varie avec le cycle solaire, un voile nuageux ou la brume assombrit tout, et la luminosité du ciel pendant la totalité limite la distance jusqu’à laquelle on peut suivre la couronne. Encadrez chaque valeur par des poses plus courtes et plus longues, et mettez toujours le filtre solaire pendant les phases partielles.',
  es: 'La tabla es un punto de partida: el brillo de la corona cambia con el ciclo solar, las nubes finas o la calima lo oscurecen todo, y el brillo del cielo durante la totalidad limita hasta dónde se puede seguir la corona. Haz exposiciones por encima y por debajo de cada valor, y pon siempre el filtro solar en las fases parciales.' },
// theory, title
{ of: '332eb806',
  de: 'Wie der Plan berechnet wird',
  fr: 'Comment le plan est calculé',
  es: 'Cómo se calcula el plan' },
// theory
{ of: '87527453',
  de: r`<div class="theory-cols"><div>
<h3>Belichtung</h3>
<p>Espenaks Anleitung (NASA TP-2004-212762, Tabelle 23) schreibt die Belichtungszeit als \(t = N^2/(I\,2^Q)\): die bekannte Belichtungsgleichung, in der die Leuchtdichte des Motivs im Exponenten \(Q\) steckt. Seine Werte reichen von 12 für die Bailyschen Perlen und 11 für die Chromosphäre über 9 für Protuberanzen bis zur Korona bei 0,1, 0,2, 0,5, 1, 2, 4 und 8 Sonnenradien über dem Rand (\(Q\) = 7, 5, 3, 1, 0, −1, −3); für die partiellen Phasen hinter einem ND-5,0-Filter gilt \(Q = 8\). Die Seite rundet jede Zeit auf die nächste übliche Verschlusszeit.</p>
<h3>Filter</h3>
<p>Die optische Dichte 5,0 lässt \(10^{-5}\) des Lichts durch, das sind etwa 17 Blendenstufen. Der Filter gehört vor das Objektiv, damit gebündeltes Sonnenlicht nie ungefiltert in die Kamera gelangt. Zum Beobachten müssen Finsternisbrillen die ISO 12312-2 erfüllen.</p>
</div><div>
<h3>Bildausschnitt und Drift</h3>
<p>Der mittlere scheinbare Radius der Sonne beträgt 0,267°; ihr Bild ist also \(2f\tan 0{,}267^\circ\) breit, etwa 4,7 mm bei 500 mm. Die Korona bis zur Höhe \(h\) über dem Rand passt auf die kurze Sensorseite \(s\), wenn \(f \le s/[2\tan((1+h)\,0{,}267^\circ)]\). Auf einem festen Stativ driftet die Sonne fast mit der siderischen Rate (\(7{,}29\times10^{-5}\) rad/s, am Äquator im ungünstigsten Fall), also um ein Pixel in \(p/(f\omega)\).</p>
<h3>Die berechnete Korona</h3>
<p>Die Helligkeit ist \(2^{Q(h)}\), wobei \(Q\) zwischen den Höhen der Tabelle logarithmisch interpoliert wird; die Formen der Strahlen und Büschel sind illustrativ. Die Einzelbelichtung läuft beim gewählten \(Q\) in die Sättigung; die Zusammenführung bildet \(\log_2\) der Helligkeit linear ab, wie es das HDR-Stacking der Reihe tut.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Exposition</h3>
<p>Le guide d’Espenak (NASA TP-2004-212762, tableau 23) écrit le temps de pose \(t = N^2/(I\,2^Q)\) : l’équation d’exposition habituelle, où la luminance du sujet se cache dans l’exposant \(Q\). Ses valeurs vont de 12 pour les grains de Baily et 11 pour la chromosphère, en passant par 9 pour les protubérances, jusqu’à la couronne à 0,1, 0,2, 0,5, 1, 2, 4 et 8 rayons solaires au-dessus du limbe (\(Q\) = 7, 5, 3, 1, 0, −1, −3) ; les phases partielles derrière un filtre ND 5,0 utilisent \(Q = 8\). La page arrondit chaque durée à la vitesse d’obturation normalisée la plus proche.</p>
<h3>Filtres</h3>
<p>Une densité optique de 5,0 transmet \(10^{-5}\) de la lumière, soit environ 17 crans ; le filtre se place devant l’objectif, pour que la lumière solaire concentrée n’atteigne jamais l’appareil sans filtre. Pour l’observation, les lunettes d’éclipse doivent respecter la norme ISO 12312-2.</p>
</div><div>
<h3>Cadrage et dérive</h3>
<p>Le rayon apparent moyen du Soleil est de 0,267° ; son image a donc une largeur de \(2f\tan 0{,}267^\circ\), environ 4,7 mm à 500 mm. La couronne jusqu’à une hauteur \(h\) au-dessus du limbe tient dans le petit côté \(s\) du capteur quand \(f \le s/[2\tan((1+h)\,0{,}267^\circ)]\). Sur un trépied fixe, le Soleil dérive presque à la vitesse sidérale (\(7{,}29\times10^{-5}\) rad/s, à l’équateur, le cas le plus défavorable), soit un pixel en \(p/(f\omega)\).</p>
<h3>La couronne calculée</h3>
<p>La luminosité vaut \(2^{Q(h)}\), où \(Q\) est interpolé logarithmiquement entre les hauteurs du tableau ; les formes des jets et des plumes sont illustratives. La pose unique sature au \(Q\) choisi ; la fusion représente \(\log_2\) de la luminosité de façon linéaire, comme le fait l’empilement HDR de la série.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Exposición</h3>
<p>La guía de Espenak (NASA TP-2004-212762, tabla 23) escribe el tiempo de exposición como \(t = N^2/(I\,2^Q)\): la conocida ecuación de exposición, con la luminancia del motivo escondida en el exponente \(Q\). Sus valores van de 12 para las perlas de Baily y 11 para la cromosfera, pasando por 9 para las protuberancias, hasta la corona a 0,1, 0,2, 0,5, 1, 2, 4 y 8 radios solares sobre el limbo (\(Q\) = 7, 5, 3, 1, 0, −1, −3); las fases parciales tras un filtro ND 5,0 usan \(Q = 8\). La página redondea cada tiempo al tiempo de obturación normalizado más próximo.</p>
<h3>Filtros</h3>
<p>Una densidad óptica de 5,0 transmite \(10^{-5}\) de la luz, unos 17 pasos; el filtro va delante del objetivo, para que la luz solar concentrada nunca llegue a la cámara sin filtrar. Para mirar, las gafas de eclipse deben cumplir la norma ISO 12312-2.</p>
</div><div>
<h3>Encuadre y deriva</h3>
<p>El radio aparente medio del Sol es de 0,267°, así que su imagen mide \(2f\tan 0{,}267^\circ\) de ancho, unos 4,7 mm a 500 mm. La corona hasta una altura \(h\) sobre el limbo cabe en el lado corto \(s\) del sensor cuando \(f \le s/[2\tan((1+h)\,0{,}267^\circ)]\). En un trípode fijo el Sol deriva casi a la velocidad sidérea (\(7{,}29\times10^{-5}\) rad/s, en el ecuador, el caso más desfavorable): un píxel en \(p/(f\omega)\).</p>
<h3>La corona calculada</h3>
<p>El brillo es \(2^{Q(h)}\), con \(Q\) interpolado logarítmicamente entre las alturas de la tabla; las formas de los rayos y los penachos son ilustrativas. La exposición única se satura en el \(Q\) elegido; la combinación representa \(\log_2\) del brillo de forma lineal, como hace el apilado HDR de la escala.</p>
</div></div>` },
];
