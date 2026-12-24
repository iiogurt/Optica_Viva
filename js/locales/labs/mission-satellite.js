// Design an Earth-observation satellite: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: '7d3f2ee3',
  de: r`<p>Geh davon aus, was du sehen willst: Für Autos braucht man Pixel von etwa einem halben Meter am Boden, für Felder und Wälder 10 m. Alles andere folgt daraus. Die Pixel der Kamera, mal der Höhe der Umlaufbahn und geteilt durch die Brennweite, müssen dieser Größe entsprechen. Der Spiegel muss breit genug sein, damit die Beugung das Bild nicht verwischt. Und weil der Satellit über den Boden rast, bekommt jede Bildzeile nur für einen Bruchteil einer Millisekunde Licht.</p>
<p>Diese Mission bestimmt die Größe des Teleskops, wie oft jede Zeile belichtet wird, um genug Licht zu sammeln, und die Datenflut, die die Kamera erzeugt.</p>`,
  fr: r`<p>Partez de ce que vous voulez voir : pour des voitures, il faut des pixels d’environ un demi-mètre au sol ; pour des champs et des forêts, 10 m. Tout le reste en découle. Les pixels de la caméra, multipliés par l’altitude de l’orbite et divisés par la focale, doivent correspondre à cette taille ; le miroir doit être assez large pour que la diffraction ne brouille pas l’image ; et comme le satellite file au-dessus du sol, chaque ligne de l’image ne reçoit de la lumière que pendant une fraction de milliseconde.</p>
<p>Cette mission dimensionne le télescope, le nombre de fois où chaque ligne est exposée pour recueillir assez de lumière, et le flot de données que produit la caméra.</p>`,
  es: r`<p>Parte de lo que quieres ver: los coches exigen píxeles de medio metro en el suelo, más o menos; los campos y bosques, de 10 m. Todo lo demás se deduce de ahí. Los píxeles de la cámara, multiplicados por la altura de la órbita y divididos por la distancia focal, deben corresponder a ese tamaño; el espejo debe ser lo bastante ancho para que la difracción no emborrone la imagen; y como el satélite pasa a toda velocidad sobre el suelo, cada línea de la imagen recibe luz solo durante una fracción de milisegundo.</p>
<p>Esta misión dimensiona el telescopio, el número de veces que se expone cada línea para recoger luz suficiente y el torrente de datos que produce la cámara.</p>` },
// try 1
{ of: '0e2ca7b1',
  de: r`Halbiere die <strong>Bodenauflösung</strong> von 1 m auf 0,5 m: Der Spiegel wird doppelt so breit.`,
  fr: r`Réduisez de moitié la <strong>distance d’échantillonnage au sol</strong>, de 1 m à 0,5 m : le miroir devient deux fois plus large.`,
  es: r`Reduce a la mitad la <strong>distancia de muestreo en el terreno</strong>, de 1 m a 0,5 m: el espejo dobla su anchura.` },
// try 2
{ of: 'ed41dfcc',
  de: r`Erhöhe die <strong>Streifenbreite</strong> von 15 auf 100 km: Die Datenrate wächst fast auf das Siebenfache.`,
  fr: r`Augmentez la <strong>largeur de la fauchée</strong> de 15 à 100 km : le débit de données est multiplié par près de sept.`,
  es: r`Aumenta el <strong>ancho de franja</strong> de 15 a 100 km: el flujo de datos se multiplica casi por siete.` },
// try 3
{ of: 'a2d62457',
  de: 'Senke die Umlaufbahn von 600 auf 400 km: Ein kürzeres Teleskop leistet dasselbe, aber der Satellit spürt mehr Luftwiderstand.',
  fr: 'Abaissez l’orbite de 600 à 400 km : un télescope plus court fait le même travail, mais le satellite subit davantage de frottement de l’air.',
  es: 'Baja la órbita de 600 a 400 km: un telescopio más corto hace el mismo trabajo, pero el satélite encuentra más resistencia del aire.' },
// text
{ of: '6868d8ae',
  de: 'Brennweite',
  fr: 'Distance focale',
  es: 'Distancia focal' },
// text
{ of: '1d247ee2',
  de: 'Spiegel',
  fr: 'Miroir',
  es: 'Espejo' },
// text
{ of: '2df595a3',
  de: 'Licht: TDI-Stufen',
  fr: 'Lumière : étages TDI',
  es: 'Luz: etapas TDI' },
// text
{ of: '3f5279c5',
  de: 'Daten',
  fr: 'Données',
  es: 'Datos' },
// text
{ of: '2b2dfde0',
  de: 'Ein Pixel von {p} µm deckt aus {H} km Höhe {gsd} ab, wenn die Brennweite {f} beträgt. Mit einem Fangspiegel gefaltet, wie in den meisten Satellitenteleskopen, ist der Tubus einige Male kürzer.',
  fr: 'Un pixel de {p} µm vu depuis {H} km couvre {gsd} quand la focale est de {f}. Replié par un miroir secondaire, comme dans la plupart des télescopes de satellite, le tube est plusieurs fois plus court.',
  es: 'Un píxel de {p} µm desde {H} km de altura cubre {gsd} cuando la distancia focal es de {f}. Plegado con un espejo secundario, como en la mayoría de los telescopios de satélite, el tubo es varias veces más corto.' },
// text
{ of: 'def10160',
  de: '{D} breit',
  fr: '{D} de large',
  es: '{D} de ancho' },
// text
{ of: '53675fa3',
  de: 'Bei Q = {Q} passt die Beugungsunschärfe ({blur} am Boden bei 550 nm) zum Pixel; mit einem kleineren Spiegel wären die Pixel feiner als die Details, die die Optik liefern kann. Kontrast beim feinsten aufgezeichneten Muster: {c} %.',
  fr: 'À Q = {Q}, le flou de diffraction ({blur} au sol à 550 nm) correspond au pixel ; avec un miroir plus petit, les pixels seraient plus fins que le détail que l’optique peut fournir. Contraste du motif le plus fin enregistré : {c} %.',
  es: 'Con Q = {Q}, el desenfoque por difracción ({blur} en el suelo a 550 nm) se ajusta al píxel; con un espejo menor los píxeles serían más finos que el detalle que puede dar la óptica. Contraste del patrón más fino registrado: {c} %.' },
// text
{ of: 'af8de316',
  de: r`{N} Stufen <small>(SNR {snr})</small>`,
  fr: r`{N} étages <small>(RSB {snr})</small>`,
  es: r`{N} etapas <small>(SNR {snr})</small>` },
// text
{ of: 'bb741749',
  de: r`{N} Stufen <small>(SNR {snr} von den geforderten {need}: <strong>nicht erreicht</strong>)</small>`,
  fr: r`{N} étages <small>(RSB {snr} sur les {need} exigés : <strong>non atteint</strong>)</small>`,
  es: r`{N} etapas <small>(SNR {snr} de los {need} exigidos: <strong>no se alcanza</strong>)</small>` },
// text
{ of: '8d7b004e',
  de: 'Der Boden zieht mit {v} km/s vorbei, also bekommt jede Zeile {t} µs. Belichtet man jede Zeile beim Vorbeiziehen {N}-mal (Time-Delay Integration), sammelt sie {e} Elektronen von einem zu 20 % grauen Boden bei 45° Sonnenhöhe.',
  fr: 'Le sol défile à {v} km/s : chaque ligne dispose donc de {t} µs. En exposant chaque ligne {N} fois à son passage (intégration à retard temporel, TDI), on recueille {e} électrons d’un sol gris à 20 % sous un Soleil à 45°.',
  es: 'El suelo se mueve a {v} km/s, así que cada línea dispone de {t} µs. Exponer cada línea {N} veces mientras pasa (integración con retardo temporal, TDI) recoge {e} electrones de un suelo gris del 20 % con el Sol a 45°.' },
// text
{ of: '184df134',
  de: r`<strong>Die Anforderung ist nicht erfüllt:</strong> Selbst der größte Standardsensor mit {max} Stufen erreicht nur SNR {snr} von den verlangten {need}. Ein größerer Spiegel (kleineres Q), eine gröbere Bodenauflösung, eine hellere Szene oder ein niedrigeres gefordertes SNR würde die Lücke schließen.`,
  fr: r`<strong>L’exigence n’est pas satisfaite :</strong> même le plus grand capteur standard, à {max} étages, n’atteint qu’un RSB de {snr} sur les {need} demandés. Un miroir plus grand (un Q plus faible), un échantillonnage au sol plus grossier, une scène plus claire ou un RSB exigé plus bas combleraient l’écart.`,
  es: r`<strong>No se cumple el requisito:</strong> incluso el mayor sensor estándar, de {max} etapas, solo llega a una SNR de {snr} de los {need} pedidos. Un espejo mayor (un Q más bajo), una GSD más gruesa, una escena más brillante o una SNR exigida menor cerrarían la brecha.` },
// text
{ of: 'feab0fd7',
  de: '{n} Pixel quer über den Streifen, {lines} Zeilen pro Sekunde, je 11 Bit: {gb} GB pro Aufnahmeminute. Funkverbindungen zum Boden schaffen grob 0,1–3 Gbit/s, daher werden Bilder komprimiert und bis zum nächsten Überflug einer Bodenstation gespeichert.',
  fr: '{n} pixels sur la largeur de la fauchée, {lines} lignes par seconde, 11 bits chacun : {gb} Go par minute de prise de vue. Les liaisons radio vers le sol transportent en gros 0,1–3 Gbit/s : les images sont donc compressées et stockées jusqu’au prochain passage au-dessus d’une station.',
  es: '{n} píxeles a lo ancho de la franja, {lines} líneas por segundo, 11 bits cada uno: {gb} GB por minuto de captura. Los enlaces de radio de bajada llevan más o menos 0,1–3 Gbit/s, así que las imágenes se comprimen y se guardan hasta el siguiente paso sobre una estación terrestre.' },
// rule
{ of: 'd1710c59',
  de: r`\[f = \frac{H\,p}{\text{GSD}},\qquad D = \frac{\lambda f}{Q\,p} \approx \frac{\lambda H}{Q\,\text{GSD}}\]
<p>Welchen Spiegel eine Bodenauflösung (GSD) verlangt, hängt nur von der Höhe und der Wellenlänge ab: \(D \approx 0{,}55\,\mu\text{m}\times 600\,\text{km}/0{,}5\,\text{m} = 0{,}66\) m bei Q = 1 für 50-cm-Pixel. Halbiert man das Pixel am Boden, verdoppeln sich der Spiegel und, bei fester Pixelgröße, auch die Brennweite. Masse und Kosten des Satelliten wachsen noch schneller; deshalb brauchen Bilder mit weniger als 30 cm pro Pixel Spiegel von einem Meter oder mehr.</p>`,
  fr: r`\[f = \frac{H\,p}{\text{GSD}},\qquad D = \frac{\lambda f}{Q\,p} \approx \frac{\lambda H}{Q\,\text{GSD}}\]
<p>Le miroir nécessaire pour une résolution au sol donnée (GSD, <em>ground sample distance</em>) ne dépend que de l’altitude et de la longueur d’onde : \(D \approx 0{,}55\,\mu\text{m}\times 600\,\text{km}/0{,}5\,\text{m} = 0{,}66\) m à Q = 1 pour des pixels de 50 cm. Diviser par deux le pixel au sol double le miroir et, à taille de pixel fixe, la focale ; la masse et le coût du satellite augmentent plus vite encore, et c’est pourquoi les images à moins de 30 cm demandent des miroirs d’un mètre ou plus.</p>`,
  es: r`\[f = \frac{H\,p}{\text{GSD}},\qquad D = \frac{\lambda f}{Q\,p} \approx \frac{\lambda H}{Q\,\text{GSD}}\]
<p>El espejo que exige una resolución en el suelo (GSD, <em>ground sample distance</em>) depende solo de la altura y de la longitud de onda: \(D \approx 0{,}55\,\mu\text{m}\times 600\,\text{km}/0{,}5\,\text{m} = 0{,}66\) m con Q = 1 para píxeles de 50 cm. Reducir a la mitad el píxel en el suelo duplica el espejo y, con un tamaño de píxel fijo, la distancia focal; la masa y el coste del satélite crecen aún más deprisa, y por eso las imágenes de menos de 30 cm necesitan espejos de un metro o más.</p>` },
// rule, limits
{ of: '95b69f2f',
  de: 'Diese Werte gelten im Nadir für ein beugungsbegrenztes Teleskop im sichtbaren Licht. Ein schräger Blick dehnt das Pixel am Boden, Atmosphäre und Ausrichtungszittern machen es zusätzlich unscharf, und reale Entwürfe wägen Q, Öffnung und TDI gegen Masse, Leistung und Downlink-Kapazität ab.',
  fr: 'Ces valeurs sont données au nadir, pour un télescope limité par la diffraction dans le visible. Une visée oblique étire le pixel au sol, l’atmosphère et la gigue de pointage le brouillent davantage, et les conceptions réelles arbitrent entre Q, ouverture et TDI d’un côté, masse, puissance et capacité de liaison descendante de l’autre.',
  es: 'Son valores en el nadir para un telescopio limitado por difracción en el visible. Mirar de lado alarga el píxel en el suelo, la atmósfera y la vibración de apuntado lo emborronan más, y los diseños reales sopesan Q, apertura y TDI frente a masa, potencia y capacidad del enlace descendente.' },
// theory, title
{ of: 'e58f3a17',
  de: 'Wie der Entwurf berechnet wird',
  fr: 'Comment la conception est calculée',
  es: 'Cómo se calcula el diseño' },
// theory
{ of: '4e936c7c',
  de: r`<div class="theory-cols"><div>
<h3>Optik</h3>
<p>Die Brennweite folgt aus GSD \(= Hp/f\), die Teleskopöffnung aus \(Q = \lambda f/(Dp)\) bei 550 nm. Mit \(Q = 2\) liegt die optische Grenzfrequenz genau bei der Nyquist-Frequenz des Detektors; die meisten Systeme zur Erdbeobachtung wählen \(Q \approx 1\) und nehmen etwas Aliasing für mehr Licht und Kontrast in Kauf. Die angezeigte MTF ist die der beugungsbegrenzten kreisförmigen Öffnung, multipliziert mit den MTFs der Pixelapertur und der Verwischung um ein Pixel, bei Nyquist, wie im Labor zur Erdbeobachtung.</p>
</div><div>
<h3>Licht und Daten</h3>
<p>Jede Zeile integriert über die Zeit \(\text{GSD}/v_g\). Das Signal benutzt das Labormodell eines sonnenbeschienenen Lambertschen Bodens (Reflexionsgrad 0,2, Sonne bei 45°, Transmission auf Hin- und Rückweg 0,75) in einem 300 nm breiten panchromatischen Band, mit Transmission × Quanteneffizienz von 0,4 und 2 e⁻ Ausleserauschen pro Stufe. Die Zahl der TDI-Stufen ist die kleinste übliche Zahl (1 bis 256), die das verlangte SNR erreicht. Erreicht es keine, zeigt der Plan das Ergebnis mit 256 Stufen als bestmöglichen Versuch und sagt, dass die Anforderung nicht erfüllt ist. Die Rohdatenrate ist Pixel pro Zeile × Zeilenrate × 11 Bit, vor der Kompression.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Optique</h3>
<p>La focale découle de GSD \(= Hp/f\), l’ouverture de \(Q = \lambda f/(Dp)\) à 550 nm. \(Q = 2\) place la coupure optique à la fréquence de Nyquist du détecteur ; la plupart des systèmes d’observation de la Terre choisissent \(Q \approx 1\) et acceptent un peu de repliement en échange de plus de lumière et de contraste. La FTM affichée est celle de l’ouverture circulaire limitée par la diffraction, multipliée par les FTM de l’ouverture du pixel et d’un filé d’un pixel, à Nyquist, comme dans le laboratoire d’observation de la Terre.</p>
</div><div>
<h3>Lumière et données</h3>
<p>Chaque ligne intègre pendant \(\text{GSD}/v_g\). Le signal reprend le modèle du laboratoire pour un sol lambertien ensoleillé (réflectance de 0,2, Soleil à 45°, transmission aller-retour de 0,75) dans une bande panchromatique de 300 nm, avec un produit transmission × efficacité quantique de 0,4 et 2 e⁻ de bruit de lecture par étage ; le nombre d’étages TDI est le plus petit nombre normalisé (de 1 à 256) qui atteint le RSB requis. Si aucun ne l’atteint, le plan montre le résultat à 256 étages comme le mieux possible et signale que l’exigence n’est pas remplie. Le débit de données brutes vaut pixels par ligne × fréquence de ligne × 11 bits, avant compression.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Óptica</h3>
<p>La distancia focal sale de GSD \(= Hp/f\), y la apertura, de \(Q = \lambda f/(Dp)\) a 550 nm. Con \(Q = 2\) el corte óptico coincide con la frecuencia de Nyquist del detector; la mayoría de los sistemas de observación de la Tierra eligen \(Q \approx 1\) y aceptan algo de aliasing a cambio de más luz y contraste. La MTF que se muestra es la de la apertura circular limitada por difracción, multiplicada por las MTF de la abertura del píxel y de un arrastre de un píxel, en Nyquist, como en el laboratorio de observación de la Tierra.</p>
</div><div>
<h3>Luz y datos</h3>
<p>Cada línea integra durante \(\text{GSD}/v_g\). La señal usa el modelo del laboratorio para un suelo lambertiano iluminado por el Sol (reflectancia 0,2, Sol a 45°, transmisión de ida y vuelta 0,75) en una banda pancromática de 300 nm, con un producto de transmisión × eficiencia cuántica de 0,4 y 2 e⁻ de ruido de lectura por etapa; el número de etapas TDI es el menor valor habitual (de 1 a 256) que alcanza la SNR requerida. Si ninguno la alcanza, el plan muestra el resultado con 256 etapas como el mejor posible y avisa de que el requisito no se cumple. El flujo de datos en bruto es píxeles por línea × frecuencia de línea × 11 bits, antes de la compresión.</p>
</div></div>` },
];
