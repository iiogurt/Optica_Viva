// Aliasing, moiré & Bayer: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: '0897159b',
  de: r`<p>Ein Sensor zeichnet ein Bild als Gitter aus Pixeln auf, ein wenig so, als würde man eine Landschaft nur an den Pfosten eines Zauns vermessen. Was sich schneller ändert, als die Pfosten aufeinander folgen, lässt sich nicht richtig erfassen. Sind die Streifen eines Hemdes feiner als zwei Pixel pro Streifenpaar, erscheinen sie als breite, wellige falsche Muster: <strong>Moiré</strong>.</p>
<p>Farbe macht es noch schlimmer. Die meisten Sensoren haben auf jedem Pixel einen roten, grünen oder blauen Filter. Jede Farbe wird also noch lückenhafter abgetastet, und feine graue Details können in falschen Farben zurückkommen. Ein optischer Tiefpassfilter vor dem Sensor macht das Bild ganz leicht unscharf, um das zu verhindern.</p>`,
  fr: r`<p>Un capteur enregistre une image sous forme de grille de pixels, un peu comme si l’on ne mesurait un paysage qu’aux poteaux d’une clôture. Tout ce qui change plus vite que l’écart entre les poteaux ne peut pas être saisi correctement. Les rayures d’une chemise, si elles sont plus fines que deux pixels par paire de rayures, ressortent en larges motifs ondulés et faux : du <strong>moiré</strong>.</p>
<p>La couleur aggrave les choses. La plupart des capteurs portent un filtre rouge, vert ou bleu sur chaque pixel : chaque couleur est donc échantillonnée de façon encore plus espacée, et de fins détails gris peuvent revenir en fausses couleurs. Pour l’éviter, un filtre passe-bas optique placé devant le capteur rend l’image très légèrement floue.</p>`,
  es: r`<p>Un sensor registra una imagen como una rejilla de píxeles, un poco como si midieras un paisaje solo en los postes de una valla. Lo que cambia más deprisa que la separación entre los postes no se puede captar bien. Las rayas de una camisa, si son más finas que dos píxeles por cada par de rayas, salen como dibujos falsos, anchos y ondulados: el <strong>muaré</strong>.</p>
<p>El color lo empeora. La mayoría de los sensores llevan un filtro rojo, verde o azul en cada píxel, así que cada color se muestrea con aún más separación, y los detalles grises finos pueden volver con colores falsos. Un filtro paso bajo óptico delante del sensor desenfoca muy ligeramente la imagen para evitarlo.</p>` },
// try 1
{ of: '7612bb5b',
  de: r`Erhöhe das <strong>Szenendetail</strong> langsam: Ab einem gewissen Punkt werden aus den feinen Ringen große falsche Muster.`,
  fr: r`Augmentez lentement le <strong>Détail de la scène</strong> : au-delà d’un certain point, les anneaux fins se changent en grands motifs faux.`,
  es: r`Sube despacio el <strong>Detalle de la escena</strong>: a partir de cierto punto, los anillos finos se convierten en grandes dibujos falsos.` },
// try 2
{ of: 'c3e534d2',
  de: r`Stelle die <strong>Strahlteilung des Tiefpassfilters</strong> auf 1 Pixel: Das Moiré verblasst, auf Kosten von ein wenig Schärfe.`,
  fr: r`Réglez la <strong>Séparation du filtre passe-bas</strong> sur 1 pixel : le moiré s’estompe, au prix d’un peu de netteté.`,
  es: r`Pon la <strong>Separación del filtro paso bajo</strong> en 1 píxel: el muaré se atenúa, a costa de un poco de nitidez.` },
// try 3
{ of: 'ab2f8e59',
  de: r`Schiebe die <strong>Eingangsfrequenz</strong> der 1-D-Faltungsdemo über 0,5 Perioden pro Pixel hinaus: Die aufgezeichnete Welle wird langsamer statt schneller.`,
  fr: r`Poussez la <strong>fréquence d’entrée</strong> de la démo 1-D au-delà de 0,5 cycle par pixel : l’onde enregistrée devient plus lente au lieu de plus rapide.`,
  es: r`Lleva la <strong>frecuencia de entrada</strong> de la demostración 1-D más allá de 0,5 ciclos por píxel: la onda registrada se vuelve más lenta en lugar de más rápida.` },
// rule
{ of: '8dbfa476',
  de: r`\[f_\text{Nyquist} = \frac{1}{2p}\]
<p>Ein Pixelraster mit dem Abstand \(p\) zeichnet Muster bis zu einer Periode (einer dunklen und einer hellen Linie) auf zwei Pixeln auf. Alles Feinere taucht bei \(|f - k/p|\) wieder auf, einer niedrigeren, falschen Frequenz. Bei Pixeln von 4 µm liegt die Grenze bei 125 Perioden pro Millimeter, und ein Muster mit 150 Perioden/mm kommt als eines mit 100 zurück. Bei einem Bayer-Sensor liegen die roten und die blauen Pixel jeweils zwei Pixel auseinander, ihre Grenze ist also halb so hoch.</p>`,
  fr: r`\[f_\text{Nyquist} = \frac{1}{2p}\]
<p>Une grille de pixels de pas \(p\) enregistre les motifs jusqu’à un cycle (une ligne sombre et une ligne claire) pour deux pixels. Tout ce qui est plus fin réapparaît à \(|f - k/p|\), une fréquence plus basse et fausse. Avec des pixels de 4 µm, la limite est de 125 cycles par millimètre, et un motif de 150 cycles/mm revient à 100. Dans un capteur de Bayer, les pixels rouges sont espacés de deux pixels, les bleus aussi : leur limite est donc deux fois plus basse.</p>`,
  es: r`\[f_\text{Nyquist} = \frac{1}{2p}\]
<p>Una rejilla de píxeles de paso \(p\) registra patrones de hasta un ciclo (una línea oscura y una clara) por cada dos píxeles. Todo lo más fino reaparece en \(|f - k/p|\), una frecuencia más baja y falsa. Con píxeles de 4 µm el límite es de 125 ciclos por milímetro, y un patrón de 150 ciclos/mm vuelve como uno de 100. En un sensor de Bayer los píxeles rojos están separados dos píxeles entre sí, igual que los azules, así que su límite es la mitad.</p>` },
// rule, limits
{ of: 'bea96277',
  de: 'Sie setzt ideale punktförmige Abtastung voraus. Echte Pixel mitteln das Licht über ihre Fläche, und auch das Objektiv macht es unscharf. Beides dämpft feine Details, bevor Aliasing entstehen kann; wie stark das Moiré ist, hängt also von allen gemeinsam ab. Das Demosaicing rekonstruiert die Farbe aus benachbarten Pixeln und kann Falschfarben verbergen oder erzeugen.',
  fr: 'Elle suppose un échantillonnage ponctuel idéal. Les vrais pixels font la moyenne de la lumière sur leur surface, et l’objectif la rend floue lui aussi, ce qui atténue les détails fins avant qu’ils ne puissent se replier ; l’intensité du moiré dépend donc de tout cela à la fois. Le dématriçage reconstruit la couleur à partir des pixels voisins et peut masquer ou créer de fausses couleurs.',
  es: 'Supone un muestreo puntual ideal. Los píxeles reales promedian la luz sobre su superficie, y el objetivo también la desenfoca; eso atenúa los detalles finos antes de que puedan producir aliasing, así que la intensidad del muaré depende de todo ello. El demosaicado reconstruye el color a partir de los píxeles vecinos y puede ocultar o crear colores falsos.' },
// theory, title
{ of: 'd2499b80',
  de: 'Abtasttheorie für Bildsensoren',
  fr: 'Théorie de l’échantillonnage pour les capteurs d’image',
  es: 'Teoría del muestreo para sensores de imagen' },
// theory
{ of: '1c28c9c9',
  de: r`<div class="theory-cols"><div>
<h3>Shannon-Nyquist auf einem Pixelgitter</h3>
<p>Die Bildentstehung auf einem Sensor besteht aus drei Operationen: der Faltung mit der PSF der Optik, der Faltung mit der Apertur des Pixels \(\mathrm{rect}(x/a)\) und der Multiplikation mit einem Gitter von Deltafunktionen \(\mathrm{comb}(x/p)\). Im Frequenzraum faltet der letzte Schritt das Spektrum mit einem Kamm vom Abstand \(1/p\):</p>
\[\tilde I_s(\nu) = \sum_k \tilde I(\nu - k/p)\cdot\mathrm{MTF}_\text{opt}\,\mathrm{sinc}(a\nu)\big|_{\nu - k/p}.\]
<p>Jede Energie oberhalb von \(\nu_N = 1/(2p)\) überlappt mit einer benachbarten Kopie und wird als \(\nu_\text{alias} = |\nu - k/p|\) aufgezeichnet. In zwei Dimensionen hat die Alias-Frequenz auch eine andere <em>Orientierung</em>. Deshalb tauchen die äußeren Ringe der Zonenplatte als Phantom-Ringsysteme mit anderem Mittelpunkt wieder auf, und deshalb wird aus Stoff wirbelndes Moiré.</p>
<h3>Anti-Aliasing (OLPF)</h3>
<p>Zwei gekreuzte doppelbrechende Platten (Quarz oder Lithiumniobat) versetzen den ordentlichen und den außerordentlichen Strahl um \(d\) gegeneinander und machen so aus jedem Punkt vier. Die MTF ist \(|\cos\pi d\nu|\) je Achse, mit der ersten Nullstelle bei \(1/(2d)\). Wählt man \(d \approx p\), liegt diese Nullstelle bei Nyquist. Der Preis ist eine um etwa 10–15 % niedrigere MTF50. Deshalb lassen hochauflösende Kameras den Filter immer häufiger weg und verlassen sich auf die Weichheit des Objektivs oder die Beugung.</p>
</div><div>
<h3>Farbfiltermosaike</h3>
<p>Das Bayer-Muster RGGB tastet Grün auf einem Quincunx-Gitter ab (Nyquist \(0{,}5\) Perioden/px horizontal und vertikal), Rot und Blau auf quadratischen Gittern vom Abstand \(2p\) (Nyquist \(0{,}25\) Perioden/px). Bei Luminanzdetails zwischen 0,25 und 0,5 Perioden/px entsteht das Aliasing also in den drei Kanälen <em>unterschiedlich</em>. Aus einem neutralgrauen Muster werden farbige Säume: Falschfarben. Demosaicing-Algorithmen verringern das, indem sie die Korrelation zwischen den Kanälen nutzen. Malvar-He-Cutler (2004) addiert zur bilinearen Schätzung einen skalierten Laplace-Term des bekannten Kanals, mit fünf 5×5-Kernen. In der Praxis arbeiten Kameras und Konverter mit adaptivem, kantengeführtem und inzwischen auch neuronalem Demosaicing.</p>
<h3>Auswege aus der Bayer-Grenze</h3>
<ul>
<li><strong>Pixel-Shift</strong> nimmt vier Belichtungen auf, die um je ein Pixel versetzt sind, sodass jeder Ort R, G und B sieht: volle Farbabtastung ohne Interpolation.</li>
<li><strong>Foveon</strong> stapelt drei Fotodioden übereinander und nutzt die wellenlängenabhängige Absorptionstiefe von Silizium.</li>
<li><strong>X-Trans</strong> verwendet ein weniger regelmäßiges 6×6-Muster, das Farb-Aliasing zu weniger störenden Frequenzen verschiebt.</li>
<li><strong>Die Astronomie</strong> verwendet monochrome Sensoren mit Filterrädern und <em>Dithering</em> mit Drizzle gegen die Unterabtastung.</li>
</ul>
<h3>Video</h3>
<p>Videomodi, die Zeilen überspringen oder Pixel zusammenfassen, tasten mit Lücken ab (Füllfaktor ≪ 1); das führt zu starkem Aliasing. Genau deshalb sind Modi mit vollständiger Auslesung und Überabtastung von 6K auf 4K sichtbar sauberer.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Shannon-Nyquist sur un réseau de pixels</h3>
<p>La formation de l’image sur un capteur comprend trois opérations : la convolution avec la FEP de l’optique, la convolution avec l’ouverture du pixel \(\mathrm{rect}(x/a)\) et la multiplication par un réseau de fonctions delta \(\mathrm{comb}(x/p)\). Dans le domaine fréquentiel, la dernière étape convolue le spectre avec un peigne d’intervalle \(1/p\) :</p>
\[\tilde I_s(\nu) = \sum_k \tilde I(\nu - k/p)\cdot\mathrm{MTF}_\text{opt}\,\mathrm{sinc}(a\nu)\big|_{\nu - k/p}.\]
<p>Toute énergie au-dessus de \(\nu_N = 1/(2p)\) recouvre une réplique voisine et est enregistrée à \(\nu_\text{alias} = |\nu - k/p|\). En deux dimensions, la fréquence repliée a aussi une <em>orientation</em> différente. C’est pourquoi les anneaux extérieurs de la lentille à zones réapparaissent en systèmes d’anneaux fantômes centrés ailleurs, et pourquoi un tissu se transforme en moiré tourbillonnant.</p>
<h3>Anticrénelage (OLPF)</h3>
<p>Deux lames biréfringentes croisées (quartz ou niobate de lithium) écartent de \(d\) les rayons ordinaire et extraordinaire, et font de chaque point quatre points. La FTM vaut \(|\cos\pi d\nu|\) par axe, avec un premier zéro à \(1/(2d)\). Le choix \(d \approx p\) place ce zéro à la limite de Nyquist. Le prix à payer est une FTM50 plus basse d’environ 10 à 15 % ; c’est pourquoi les appareils à haute résolution omettent de plus en plus souvent le filtre et comptent sur la douceur de l’objectif ou sur la diffraction.</p>
</div><div>
<h3>Matrices de filtres colorés</h3>
<p>Le motif de Bayer RGGB échantillonne le vert sur un réseau en quinconce (Nyquist à \(0{,}5\) cycle/px horizontalement et verticalement), le rouge et le bleu sur des réseaux carrés de pas \(2p\) (Nyquist à \(0{,}25\) cycle/px). Les détails de luminance entre 0,25 et 0,5 cycle/px se replient donc <em>différemment</em> dans les trois canaux. Un motif gris neutre devient des franges colorées : de fausses couleurs. Les algorithmes de dématriçage les réduisent en exploitant la corrélation entre canaux. Malvar-He-Cutler (2004) ajoute à l’estimation bilinéaire un laplacien pondéré du canal connu, avec cinq noyaux 5×5. Les chaînes de traitement réelles emploient un dématriçage adaptatif, guidé par les contours et désormais neuronal.</p>
<h3>Échapper à la limite de Bayer</h3>
<ul>
<li>Le <strong>décalage de pixels</strong> (pixel-shift) prend quatre poses décalées d’un pixel, de sorte que chaque site voit R, G et B : un échantillonnage en couleurs complètes, sans interpolation.</li>
<li><strong>Foveon</strong> empile verticalement trois photodiodes et utilise la profondeur d’absorption du silicium, qui dépend de la longueur d’onde.</li>
<li><strong>X-Trans</strong> utilise un motif 6×6 moins régulier qui repousse le repliement des couleurs vers des fréquences moins gênantes.</li>
<li><strong>L’astronomie</strong> utilise des capteurs monochromes avec des roues à filtres, et le <em>dithering</em> avec drizzle contre le sous-échantillonnage.</li>
</ul>
<h3>Vidéo</h3>
<p>Les modes vidéo qui sautent des lignes ou regroupent des pixels échantillonnent avec des trous (taux de remplissage ≪ 1), ce qui provoque un repliement sévère. C’est exactement pour cette raison que les modes suréchantillonnés 6K→4K à lecture complète sont visiblement plus propres.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Shannon-Nyquist en una red de píxeles</h3>
<p>La formación de la imagen en un sensor consta de tres operaciones: la convolución con la PSF de la óptica, la convolución con la apertura del píxel \(\mathrm{rect}(x/a)\) y la multiplicación por una red de funciones delta \(\mathrm{comb}(x/p)\). En el dominio de la frecuencia, el último paso convoluciona el espectro con un peine de separación \(1/p\):</p>
\[\tilde I_s(\nu) = \sum_k \tilde I(\nu - k/p)\cdot\mathrm{MTF}_\text{opt}\,\mathrm{sinc}(a\nu)\big|_{\nu - k/p}.\]
<p>Toda la energía por encima de \(\nu_N = 1/(2p)\) se solapa con una réplica vecina y se registra como \(\nu_\text{alias} = |\nu - k/p|\). En dos dimensiones, el alias tiene además otra <em>orientación</em>. Por eso los anillos exteriores de la placa zonal reaparecen como sistemas de anillos fantasma centrados en otro lugar, y por eso una tela se convierte en un muaré que forma remolinos.</p>
<h3>Antialiasing (OLPF)</h3>
<p>Dos láminas birrefringentes cruzadas (cuarzo o niobato de litio) separan una distancia \(d\) los rayos ordinario y extraordinario, y convierten cada punto en cuatro. La MTF es \(|\cos\pi d\nu|\) en cada eje, con su primer cero en \(1/(2d)\). Si se elige \(d \approx p\), ese cero queda en Nyquist. El precio es una MTF50 más o menos un 10–15 % menor; por eso las cámaras de alta resolución prescinden cada vez más del filtro y confían en la suavidad del objetivo o en la difracción.</p>
</div><div>
<h3>Matrices de filtros de color</h3>
<p>El patrón de Bayer RGGB muestrea el verde en una red en quincunce (Nyquist en \(0{,}5\) ciclos/px en horizontal y en vertical), y el rojo y el azul en redes cuadradas de paso \(2p\) (Nyquist en \(0{,}25\) ciclos/px). Por tanto, los detalles de luminancia entre 0,25 y 0,5 ciclos/px sufren un aliasing <em>distinto</em> en los tres canales. Un patrón gris neutro se convierte en franjas de colores: color falso. Los algoritmos de demosaicado lo reducen aprovechando la correlación entre canales. Malvar-He-Cutler (2004) suma a la estimación bilineal un laplaciano escalado del canal conocido, con cinco núcleos de 5×5. Los procesos de revelado reales usan demosaicado adaptativo, guiado por los bordes y, ahora, también neuronal.</p>
<h3>Cómo escapar del límite de Bayer</h3>
<ul>
<li>El <strong>desplazamiento de píxel</strong> (pixel-shift) toma cuatro exposiciones desplazadas un píxel, de modo que cada posición ve R, G y B: muestreo a todo color sin interpolación.</li>
<li><strong>Foveon</strong> apila tres fotodiodos en vertical y aprovecha que la profundidad de absorción del silicio depende de la longitud de onda.</li>
<li><strong>X-Trans</strong> usa un patrón de 6×6 menos regular que lleva el aliasing de color a frecuencias menos molestas.</li>
<li><strong>La astronomía</strong> usa sensores monocromos con ruedas de filtros, y <em>dithering</em> con drizzle para vencer el submuestreo.</li>
</ul>
<h3>Vídeo</h3>
<p>Los modos de vídeo que se saltan líneas o agrupan píxeles muestrean con huecos (factor de relleno ≪ 1), lo que produce un aliasing intenso. Por esa misma razón, los modos sobremuestreados 6K→4K con lectura completa se ven claramente más limpios.</p>
</div></div>` },
];
