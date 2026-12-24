// The human eye: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: '1cc5a2c1',
  de: r`<p>Dein Auge ist eine Kamera: Hornhaut und Linse bündeln das Licht auf der Netzhaut, die Iris ist die Blende, und die lichtempfindlichen Zellen der Netzhaut sind die Pixel. Seine Optik ist überraschend unvollkommen. Blaues Licht wird merklich weiter vorn scharf als rotes, und das Bild ist bei einer mittelgroßen Pupille am schärfsten, nicht bei der größten.</p>
<p>Das Auge entscheidet auch, was auf einem Foto als scharf gilt. Aus Leseabstand erkennt es auf einem Abzug keine Details unter etwa 0,1–0,2 mm. Jede kleinere Unschärfe, auf den Sensor zurückgerechnet, sieht deshalb vollkommen scharf aus. Daher stammt der bekannte „Zerstreuungskreis“ der Fotografie von 0,03 mm.</p>`,
  fr: r`<p>Votre œil est un appareil photo : la cornée et le cristallin concentrent la lumière sur la rétine, l’iris est le diaphragme, qui règle l’ouverture, et les cellules de la rétine sensibles à la lumière sont les pixels. Son optique est étonnamment imparfaite. La lumière bleue devient nette sensiblement en avant de la rouge, et l’image est la plus nette avec une pupille moyenne, pas avec la plus grande.</p>
<p>L’œil décide aussi de ce qui passe pour net sur une photo. À distance de lecture, il ne voit pas sur un tirage les détails plus petits que 0,1 à 0,2 mm environ. Tout flou inférieur, ramené à l’échelle du capteur, paraît donc parfaitement net. C’est de là que vient le fameux « cercle de confusion » de 0,03 mm des photographes.</p>`,
  es: r`<p>Tu ojo es una cámara: la córnea y el cristalino enfocan la luz sobre la retina, el iris hace de apertura y las células de la retina sensibles a la luz son los píxeles. Su óptica es sorprendentemente imperfecta. La luz azul se enfoca bastante por delante de la roja, y la imagen es más nítida con una pupila de tamaño medio, no con la más abierta.</p>
<p>El ojo también decide qué pasa por nítido en una fotografía. A la distancia de lectura no distingue en una copia detalles menores de unos 0,1–0,2 mm, así que cualquier desenfoque más pequeño, llevado a la escala del sensor, parece perfectamente nítido. De ahí viene el conocido «círculo de confusión» de 0,03 mm de la fotografía.</p>` },
// try 1
{ of: '09f3b49e',
  de: r`Verschiebe die Wellenlänge der markierten Strahlen von <strong>450</strong> auf <strong>650 nm</strong>: Blau wird vor der Netzhaut scharf, Rot ein wenig dahinter.`,
  fr: r`Faites passer la longueur d’onde des rayons marqués de <strong>450</strong> à <strong>650 nm</strong> : le bleu converge devant la rétine, le rouge légèrement derrière.`,
  es: r`Lleva la longitud de onda de los rayos marcados de <strong>450</strong> a <strong>650 nm</strong>: el azul se enfoca delante de la retina y el rojo, un poco detrás.` },
// try 2
{ of: 'bfdb18c5',
  de: r`Ändere unter <em>Pupillengröße, Aberrationen und das Netzhautbild</em> den <strong>Pupillendurchmesser</strong> von 1 auf 8 mm. Rate, welche Größe das schärfste Bild gibt, und lies dann „Beste Pupille für 30 Per./Grad“ ab.`,
  fr: r`Sous <em>Taille de la pupille, aberrations et image rétinienne</em>, faites passer le <strong>diamètre de la pupille</strong> de 1 à 8 mm. Devinez quelle taille donne l’image la plus nette, puis lisez « Meilleure pupille pour 30 c/deg ».`,
  es: r`En <em>Tamaño de la pupila, aberraciones e imagen retiniana</em>, cambia el <strong>diámetro de la pupila</strong> de 1 a 8 mm. Adivina qué tamaño da la imagen más nítida y luego lee «Mejor pupila para 30 c/grado».` },
// try 3
{ of: '9e3f7087',
  de: r`Verdopple unter <em>Von der Sehschärfe zum Zerstreuungskreis</em> den <strong>Betrachtungsabstand</strong>: Der zulässige Zerstreuungskreis verdoppelt sich ebenfalls.`,
  fr: r`Sous <em>De l’acuité visuelle au cercle de confusion</em>, doublez la <strong>distance d’observation</strong> : le cercle de confusion admissible double aussi.`,
  es: r`En <em>De la agudeza visual al círculo de confusión</em>, duplica la <strong>distancia de observación</strong>: el círculo de confusión admisible también se duplica.` },
// text
{ of: 'fbfca2ec',
  de: 'Die Schärfentiefeskalen auf Objektiven setzen voraus, dass eine Unschärfe, die kleiner ist als der Zerstreuungskreis, scharf aussieht. Diese Grenze ist keine optische: Es ist die Unschärfe, die ein Betrachter auf dem fertigen Abzug nicht sehen kann. Eine Sehschärfe von 1′ ist das Beste, was das Auge leistet; der übliche Wert entspricht etwa 2,3′, einem großzügigen Maßstab für einen Abzug, den man aus einem Abstand gleich seiner Diagonale betrachtet.',
  fr: 'Les échelles de profondeur de champ gravées sur les objectifs supposent qu’un flou plus petit que le cercle de confusion paraît net. Cette limite n’est pas optique : c’est le flou qu’un observateur ne peut pas voir sur le tirage final. Une acuité de 1′ est ce que l’œil fait de mieux ; la valeur traditionnelle correspond à environ 2,3′, un critère peu exigeant pour un tirage vu à une distance égale à sa diagonale.',
  es: 'Las escalas de profundidad de campo de los objetivos suponen que un desenfoque menor que el círculo de confusión parece nítido. Ese límite no es óptico: es el desenfoque que un observador no puede ver en la copia final. Una agudeza de 1′ es lo mejor que da el ojo; el valor tradicional corresponde a unas 2,3′, un criterio poco exigente para una copia vista a una distancia igual a su diagonal.' },
// rule
{ of: '4f5a73d0',
  de: r`\[c = \frac{V\,\alpha}{E}\]
<p>Der Zerstreuungskreis \(c\) auf dem Sensor ist die kleinste Unschärfe, die das Auge auf dem Abzug sehen kann (Betrachtungsabstand \(V\) mal Auflösungswinkel \(\alpha\) des Auges), geteilt durch die Vergrößerung \(E\) vom Sensor zum Abzug. Ein 25 cm breiter Abzug von einem 36 mm breiten Vollformatsensor ist 7-fach vergrößert. Betrachtet ihn aus 25 cm ein Auge, das 2,3′ auflöst, so ist auf dem Abzug Unschärfe bis hinunter zu 0,17 mm sichtbar; das sind 0,024 mm auf dem Sensor. Die klassischen 0,03 mm ergeben sich aus derselben Überlegung mit etwas gröberen Annahmen.</p>`,
  fr: r`\[c = \frac{V\,\alpha}{E}\]
<p>Le cercle de confusion \(c\) sur le capteur est le plus petit flou que l’œil peut voir sur le tirage (la distance d’observation \(V\) multipliée par l’angle de résolution \(\alpha\) de l’œil), divisé par l’agrandissement \(E\) du capteur au tirage. Un tirage de 25 cm de large, issu d’un capteur plein format de 36 mm de large, est agrandi 7 fois. Vu à 25 cm par un œil qui résout 2,3′, le tirage laisse voir un flou à partir de 0,17 mm, soit 0,024 mm sur le capteur. Le classique 0,03 mm vient du même raisonnement, avec des hypothèses un peu plus grossières.</p>`,
  es: r`\[c = \frac{V\,\alpha}{E}\]
<p>El círculo de confusión \(c\) en el sensor es el menor desenfoque que el ojo puede ver en la copia (la distancia de observación \(V\) por el ángulo de resolución \(\alpha\) del ojo) dividido por la ampliación \(E\) del sensor a la copia. Una copia de 25 cm de ancho hecha con un sensor de formato completo de 36 mm de ancho está ampliada 7 veces. Vista a 25 cm por un ojo que resuelve 2,3′, la copia deja ver el desenfoque a partir de 0,17 mm, que son 0,024 mm en el sensor. Los clásicos 0,03 mm salen del mismo razonamiento con supuestos algo más gruesos.</p>` },
// rule, limits
{ of: '218b3e25',
  de: 'Die Sehschärfe hängt von Kontrast, Helligkeit und Alter ab, und große Abzüge betrachtet man auch aus der Nähe. Wer Bilder am Bildschirm Pixel für Pixel prüft, für den wird der Pixelabstand zur Grenze: wenige Mikrometer, weit unter 0,03 mm.',
  fr: 'L’acuité visuelle dépend du contraste, de la luminosité et de l’âge, et l’on regarde les grands tirages de près. Quand on examine une image pixel par pixel à l’écran, la limite devient le pas des pixels, quelques micromètres, bien en dessous de 0,03 mm.',
  es: 'La agudeza visual depende del contraste, del brillo y de la edad, y las copias grandes también se miran de cerca. Cuando se inspecciona una imagen píxel a píxel en una pantalla, el límite pasa a ser el paso de píxel, unos pocos micrómetros, muy por debajo de 0,03 mm.' },
// theory, title
{ of: 'f3de5dd7',
  de: 'Das Auge als optisches Instrument',
  fr: 'L’œil comme instrument d’optique',
  es: 'El ojo como instrumento óptico' },
// theory
{ of: '270bec79',
  de: r`<div class="theory-cols"><div>
<h3>Eine Kamera mit 60 Dioptrien</h3>
<p>Das vollständige theoretische Auge nach Le Grand hat eine Hornhaut (n = 1,3771) und eine Augenlinse (n = 1,42) zwischen Kammerwasser und Glaskörper. Seine Brechkraft beträgt insgesamt 59,94 dpt, die bildseitige Brennweite im Glaskörper also 22,3 mm; eine Bogenminute überspannt damit 4,9 µm auf der Netzhaut. Die Dispersion der Augenmedien ist fast die von Wasser. Das Auge hat deshalb über den sichtbaren Bereich etwa 1–1,2 dpt chromatische Aberration in Längsrichtung, weit mehr, als man einem Kameraobjektiv zugesteht. Das Modell gibt das gemessene „chromatische Auge“ von Thibos et al. ohne Anpassung auf 10 % genau wieder. Farbsäume sehen wir nicht, weil das Sehsystem die Mitte des Spektrums stärker gewichtet, das Makulapigment Blau absorbiert und in der Mitte der Fovea keine Blauzapfen vorkommen.</p>
<h3>Die beste Pupille</h3>
<p>Eine kleine Pupille ist beugungsbegrenzt: Ihre Grenzfrequenz \(D/\lambda\) liegt bei 1 mm bei 31 Perioden/Grad. Eine große Pupille lässt die Aberrationen herein. Unter ihnen überwiegt die sphärische Aberration, die mit der vierten Potenz des Durchmessers wächst. Am besten ist das Netzhautbild bei einer Pupille von 2,5–3,5 mm (Campbell &amp; Gubisch 1966). Dort reicht die MTF gerade noch bis 60 Perioden/Grad, der Nyquist-Frequenz des Zapfenmosaiks in der Fovea (≈ 2,5 µm Abstand). Optik und Abtastung passen zueinander. Der Stiles-Crawford-Effekt, die geringere Empfindlichkeit der Zapfen für Licht, das nahe am Pupillenrand eintritt, wirkt wie eine gaußförmige Apodisierung \(10^{-0{,}05 r^2}\) und mildert die Wirkung einer großen Pupille.</p>
</div><div>
<h3>Von der Sehschärfe zum Zerstreuungskreis</h3>
<p>Löst das Auge im Betrachtungsabstand \(V\) einen Winkel \(\alpha\) auf, so kann ein \(E\)-fach vergrößerter Abzug auf dem Sensor Unschärfe verbergen bis zu</p>
\[c = \frac{V\alpha}{E}\]
<p>Betrachtet man einen Abzug aus einem Abstand gleich seiner Diagonale, so wird das Ergebnis von der Abzugsgröße unabhängig: \(c = d\,\alpha\), mit der Sensordiagonale \(d\). Der klassische Wert \(c = d/1500\) (0,029 mm beim Vollformat) entspricht \(\alpha \approx 2{,}3'\), einem großzügigen Maßstab; ein kritischer Betrachter mit 1′ Sehschärfe braucht etwa \(d/3400\).</p>
<p>Hier modelliert: ein paraxiales schematisches Auge mit homogenen Medien (echte Augenlinsen haben einen Brechzahlgradienten); für die Bevölkerung typische Aberrationen höherer Ordnung (einzelne Augen unterscheiden sich stark); monochromatische MTFs bei 555 nm.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Un appareil photo de 60 dioptries</h3>
<p>L’œil théorique complet de Le Grand possède une cornée (n = 1,3771) et un cristallin (n = 1,42) placé entre l’humeur aqueuse et l’humeur vitrée. Sa puissance totale est de 59,94 D, soit une focale image de 22,3 mm dans le vitré ; une minute d’arc couvre donc 4,9 µm sur la rétine. Les milieux oculaires ont presque la même dispersion que l’eau. L’œil présente ainsi environ 1 à 1,2 D d’aberration chromatique longitudinale sur le visible, bien plus que ce qu’on tolère d’un objectif photo. Le modèle reproduit à 10 % près, sans ajustement, l’« œil chromatique » mesuré par Thibos et al. Nous ne voyons pas de franges colorées, parce que le système visuel privilégie le milieu du spectre, que le pigment maculaire absorbe le bleu et que les cônes bleus sont absents du centre de la fovéa.</p>
<h3>La meilleure pupille</h3>
<p>Une petite pupille est limitée par la diffraction : sa fréquence de coupure \(D/\lambda\) est de 31 cycles/degré à 1 mm. Une grande pupille laisse entrer les aberrations, dominées par l’aberration sphérique, qui croît comme la puissance quatrième du diamètre. L’image rétinienne est la meilleure pour une pupille de 2,5 à 3,5 mm (Campbell &amp; Gubisch 1966), où la FTM atteint encore tout juste 60 cycles/degré, la fréquence de Nyquist de la mosaïque des cônes de la fovéa (espacement ≈ 2,5 µm). L’optique et l’échantillonnage sont accordés. L’effet Stiles-Crawford, c’est-à-dire la moindre efficacité des cônes pour la lumière qui entre près du bord de la pupille, agit comme une apodisation gaussienne \(10^{-0{,}05 r^2}\) qui adoucit l’effet d’une grande pupille.</p>
</div><div>
<h3>De l’acuité au cercle de confusion</h3>
<p>Si l’œil résout un angle \(\alpha\) à la distance d’observation \(V\), un tirage agrandi \(E\) fois peut cacher, sur le capteur, un flou allant jusqu’à</p>
\[c = \frac{V\alpha}{E}\]
<p>Regarder un tirage à une distance égale à sa diagonale rend le résultat indépendant de la taille du tirage : \(c = d\,\alpha\), où \(d\) est la diagonale du capteur. La valeur classique \(c = d/1500\) (0,029 mm en plein format) correspond à \(\alpha \approx 2{,}3'\), un critère peu exigeant ; un observateur critique, d’acuité 1′, demande environ \(d/3400\).</p>
<p>Ce qui est modélisé ici : un œil schématique paraxial aux milieux homogènes (le vrai cristallin a un gradient d’indice) ; des aberrations d’ordre supérieur typiques de la population (elles varient beaucoup d’un œil à l’autre) ; des FTM monochromatiques à 555 nm.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Una cámara de 60 dioptrías</h3>
<p>El ojo teórico completo de Le Grand tiene una córnea (n = 1,3771) y un cristalino (n = 1,42) entre los humores acuoso y vítreo. Suma 59,94 D, es decir, una distancia focal imagen de 22,3 mm en el vítreo, así que un minuto de arco abarca 4,9 µm en la retina. Los medios oculares dispersan la luz casi como el agua. Por eso el ojo tiene alrededor de 1–1,2 D de aberración cromática longitudinal en el visible, mucho más de lo que se le permite a cualquier objetivo fotográfico. El modelo reproduce con un margen del 10 %, sin ajuste, el «ojo cromático» medido por Thibos et al. No vemos franjas de color porque el sistema visual da más peso al centro del espectro, el pigmento macular absorbe el azul y en el centro de la fóvea no hay conos azules.</p>
<h3>La mejor pupila</h3>
<p>Una pupila pequeña está limitada por difracción: su frecuencia de corte \(D/\lambda\) es de 31 ciclos/grado con 1 mm. Una pupila grande deja entrar las aberraciones, dominadas por la aberración esférica, que crece con la cuarta potencia del diámetro. La imagen retiniana es mejor con una pupila de 2,5–3,5 mm (Campbell &amp; Gubisch 1966), donde la MTF todavía llega justo a 60 ciclos/grado, la frecuencia de Nyquist del mosaico de conos de la fóvea (separación ≈ 2,5 µm). La óptica y el muestreo están ajustados entre sí. El efecto Stiles-Crawford, la menor eficiencia de los conos para la luz que entra cerca del borde de la pupila, actúa como una apodización gaussiana \(10^{-0{,}05 r^2}\) que suaviza el efecto de una pupila grande.</p>
</div><div>
<h3>De la agudeza al círculo de confusión</h3>
<p>Si el ojo resuelve un ángulo \(\alpha\) a la distancia de observación \(V\), una copia ampliada \(E\) veces puede ocultar un desenfoque en el sensor de hasta</p>
\[c = \frac{V\alpha}{E}\]
<p>Observar una copia a una distancia igual a su diagonal hace que el resultado no dependa del tamaño de la copia: \(c = d\,\alpha\), donde \(d\) es la diagonal del sensor. El valor clásico \(c = d/1500\) (0,029 mm en formato completo) corresponde a \(\alpha \approx 2{,}3'\), un criterio poco exigente; un observador crítico con una agudeza de 1′ necesita alrededor de \(d/3400\).</p>
<p>Lo que se modela aquí: un ojo esquemático paraxial con medios homogéneos (los cristalinos reales tienen un gradiente de índice); aberraciones de orden superior típicas de la población (cada ojo es muy distinto); MTF monocromáticas a 555 nm.</p>
</div></div>` },
];
