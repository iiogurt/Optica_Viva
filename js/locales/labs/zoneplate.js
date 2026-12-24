// Zone plates & Talbot images: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: 'e9c641f1',
  de: r`<p>Licht lässt sich nicht nur mit einer Linse bündeln. Eine <em>Zonenplatte</em> ist eine flache Scheibe aus abwechselnd durchsichtigen und dunklen Ringen. Sie sind so gezeichnet, dass das Licht aus allen durchsichtigen Ringen an einem Punkt im Gleichtakt ankommt. Die Platte bündelt also wie eine Linse, doch nur ein Zehntel des Lichts gelangt in den Brennpunkt, und ihre Brennweite hängt stark von der Farbe ab. Zonenplatten bündeln auch Röntgenstrahlen, die keine Glaslinse ablenken kann.</p>
<p>Ein Gitter aus feinen Streifen tut etwas noch Seltsameres: In bestimmten Abständen dahinter zeichnet das Licht eine perfekte Kopie der Streifen, ganz ohne Linse.</p>`,
  fr: r`<p>Une lentille n’est pas le seul moyen de concentrer la lumière. Une <em>lentille à zones</em> est un disque plat fait d’anneaux, tour à tour transparents et sombres, dessinés pour que la lumière de tous les anneaux transparents arrive au même pas en un même point. Elle fait converger la lumière comme une lentille ordinaire, mais un dixième seulement de la lumière va au foyer, et sa focale change fortement avec la couleur. Les lentilles à zones concentrent aussi les rayons X, qu’aucune lentille de verre ne sait dévier.</p>
<p>Un réseau de fines rayures fait quelque chose de plus étrange : à certaines distances derrière lui, la lumière dessine une copie parfaite des rayures, sans aucune lentille.</p>`,
  es: r`<p>Una lente no es la única manera de concentrar la luz. Una <em>placa zonal</em> es un disco plano con anillos, transparentes y oscuros por turnos, dibujados para que la luz de todos los anillos transparentes llegue acompasada a un mismo punto. Enfoca como una lente, pero solo una décima parte de la luz va al foco, y su distancia focal cambia mucho con el color. Las placas zonales enfocan también los rayos X, que ninguna lente de vidrio puede desviar.</p>
<p>Una red de rayas finas hace algo más extraño: a ciertas distancias por detrás, la luz dibuja una copia perfecta de las rayas, sin lente alguna.</p>` },
// try 1
{ of: '086feee0',
  de: r`Ändere die <strong>Wellenlänge</strong> von Grün auf Rot: Rückt der Brennpunkt der Zonenplatte näher oder weiter weg?`,
  fr: r`Faites passer la <strong>longueur d’onde</strong> du vert au rouge : le foyer de la lentille à zones se rapproche-t-il ou s’éloigne-t-il ?`,
  es: r`Cambia la <strong>longitud de onda</strong> del verde al rojo: ¿el foco de la placa zonal se acerca o se aleja?` },
// try 2
{ of: 'eb4b4d1f',
  de: r`Wechsle zu einer Zonenplatte mit <strong>Phasenstufen</strong>: Um wie viel heller wird der Brennpunkt?`,
  fr: r`Passez à une lentille à zones à <strong>marches de phase</strong> : de combien le foyer devient-il plus lumineux ?`,
  es: r`Cambia a una placa zonal con <strong>escalones de fase</strong>: ¿cuánto más brillante es el foco?` },
// try 3
{ of: '6964d0db',
  de: r`Stelle die Gitterperiode auf <strong>2 µm</strong>: Kehren die Kopien der Streifen dann immer noch perfekt wieder?`,
  fr: r`Réglez la période du réseau sur <strong>2 µm</strong> : les copies des rayures reviennent-elles encore parfaitement ?`,
  es: r`Pon el periodo de la red en <strong>2 µm</strong>: ¿las copias de las rayas siguen volviendo perfectas?` },
// rule
{ of: 'b4ab89a6',
  de: r`\[r_n = \sqrt{n\lambda f},\qquad z_T = \frac{2d^2}{\lambda}\]
<p>Bei einer Zonenplatte für grünes Licht (550 nm) mit 100 mm Brennweite liegt der erste Ring 0,23 mm von der Mitte entfernt und der vierzigste 1,48 mm; dieser ist nur 19 µm breit. Die Breite der äußersten Zone bestimmt die Auflösung: Sie beträgt etwa das 1,22-Fache davon. Ein Gitter mit 20 µm Periode kopiert sich alle \(2\times(20\ \mu\text{m})^2/550\ \text{nm} = 1{,}45\) mm selbst.</p>`,
  fr: r`\[r_n = \sqrt{n\lambda f},\qquad z_T = \frac{2d^2}{\lambda}\]
<p>Dans une lentille à zones pour la lumière verte (550 nm), de 100 mm de focale, le premier anneau est à 0,23 mm du centre et le quarantième à 1,48 mm ; ce dernier n’a que 19 µm de large. C’est la largeur de la zone extérieure qui fixe la résolution, égale à environ 1,22 fois cette largeur. Un réseau de 20 µm de période se recopie tous les \(2\times(20\ \mu\text{m})^2/550\ \text{nm} = 1{,}45\) mm.</p>`,
  es: r`\[r_n = \sqrt{n\lambda f},\qquad z_T = \frac{2d^2}{\lambda}\]
<p>En una placa zonal para luz verde (550 nm) con una distancia focal de 100 mm, el primer anillo está a 0,23 mm del centro y el cuadragésimo a 1,48 mm; este último solo mide 19 µm de ancho. La anchura de la zona exterior fija la resolución, que es unas 1,22 veces esa anchura. Una red de 20 µm de periodo se copia a sí misma cada \(2\times(20\ \mu\text{m})^2/550\ \text{nm} = 1{,}45\) mm.</p>` },
// rule, limits
{ of: 'b3a7cc10',
  de: 'Beide Gesetze sind paraxial: Die Zonen müssen viel breiter sein als die Wellenlänge und die Gitterperiode viel länger, sonst verschwimmen die Kopien (probiere 2 µm). Eine Zonenplatte fokussiert nur eine Farbe; ihre anderen Ordnungen (f/3, f/5 …) und das Licht, das gerade hindurchgeht, legen einen Untergrund darüber.',
  fr: 'Les deux lois sont paraxiales : les zones doivent être bien plus larges que la longueur d’onde, et la période du réseau bien plus longue, sinon les copies deviennent floues (essayez 2 µm). Une lentille à zones ne met au point qu’une seule couleur ; ses autres ordres (f/3, f/5 …) et la lumière qui passe tout droit ajoutent un fond.',
  es: 'Ambas leyes son paraxiales: las zonas deben ser mucho más anchas que la longitud de onda y el periodo de la red mucho más largo; si no, las copias se emborronan (prueba con 2 µm). Una placa zonal enfoca un solo color; sus demás órdenes (f/3, f/5 …) y la luz que pasa de largo añaden un fondo.' },
// theory, title
{ of: '0e2155ce',
  de: 'Bündeln und Abbilden durch Beugung',
  fr: 'Focaliser et former des images par diffraction',
  es: 'Enfocar y formar imágenes por difracción' },
// theory
{ of: 'df9da45c',
  de: r`<div class="theory-cols"><div>
<h3>Die Zonenplatte</h3>
<p>Von einem Punkt im Abstand \(f\) aus gesehen sind die Fresnel-Zonen einer ebenen Welle Ringe, deren Ränder jeweils eine halbe Wellenlänge weiter entfernt liegen: \(r_n = \sqrt{n\lambda f}\) im paraxialen Grenzfall (exakt gilt \(r_n^2 = n\lambda f + n^2\lambda^2/4\)). In der Variablen \(q = \rho^2\) ist jede Zone ein Intervall derselben Breite \(\lambda f\), und das Feld auf der Achse im Abstand \(z\),</p>
\[U(z) = -\frac{i\pi}{\lambda z}\sum_n t_n\int_{q_{n-1}}^{q_n}e^{i\pi q/\lambda z}\,dq,\]
<p>ist eine Summe elementarer Integrale. Bei \(z = f\) trägt jede offene Zone den Betrag \(2\) bei, alle in Phase. \(N\) Zonen, von denen die Hälfte offen ist, ergeben also \(|U|^2 = N^2\); eine perfekte Linse mit derselben Öffnung ergibt \((\pi N)^2\). Das Verhältnis \(1/\pi^2 = 10{,}1\,\%\) ist die Beugungseffizienz der Platte: der Anteil des Lichts, der in den Brennpunkt erster Ordnung geht. Eine Phasenplatte, die die übrigen Zonen um eine halbe Welle verzögert, statt sie zu sperren, erreicht \(4/\pi^2 = 40{,}5\,\%\). Die Transmission ist periodisch in \(q\). Sie hat deshalb Fourier-Komponenten, die bei \(f/3, f/5, \dots\) mit den Effizienzen \(1/m^2\pi^2\) bündeln, und eine, die gerade hindurchgeht.</p>
<p>Die Brennweite ist \(f\lambda_0/\lambda\): Die Dispersion der Platte ist groß und der von Glas entgegengesetzt. Der Brennfleck ist das Airy-Muster der Plattenöffnung; seine erste Nullstelle liegt bei \(0{,}61\lambda f/r_N = 1{,}22\,\Delta r_N\), wobei \(\Delta r_N\) die Breite der äußersten Zone ist. Röntgenmikroskope erreichen auf diese Weise einige zehn Nanometer; die Grenze setzt, wie fein sich die äußersten Zonen herstellen lassen.</p>
</div><div>
<h3>Der Talbot-Effekt</h3>
<p>Ein Gitter der Periode \(d\) spaltet eine ebene Welle in Ordnungen \(m\) mit den transversalen Frequenzen \(m/d\) auf. Dahinter breitet sich jede Ordnung mit der Phase \(kz\sqrt{1 - (m\lambda/d)^2}\) aus; im paraxialen Grenzfall betragen die Phasenunterschiede \(-\pi\lambda z m^2/d^2\). In der Talbot-Länge \(z_T = 2d^2/\lambda\) ist jeder \(m^2\)-Term ein Vielfaches von \(2\pi\), und das Feld wiederholt das Gitter exakt (Talbot 1836; erklärt von Rayleigh 1881). Bei \(z_T/2\) sind die ungeraden Ordnungen umgekehrt, und die Kopie ist um eine halbe Periode verschoben. Bei Bruchteilen von \(z_T\) ist das Feld eine Summe verschobener Kopien und zeichnet den fraktalen „Teppich“. Bei einem Gitter mit gleich breiten Stegen und Lücken ist das Licht bei \(z_T/4\) gleichmäßig verteilt.</p>
<p>Wenn \(d\) nur einige Wellenlängen beträgt, sind die exakten Phasen \(\sqrt{1 - (m\lambda/d)^2}\) nicht mehr quadratisch in \(m\). Die Ordnungen kommen nie wieder alle in Phase, und die Selbstbilder verblassen; das zeigt das Diagramm der Korrelation. Selbst ein grobes Gitter ist nicht vollständig paraxial: Seine höchsten Ordnungen, mit \(m\lambda/d\) nahe 1, tragen die scharfen Kanten der Stege, daher kehren die Kopien mit weicheren Kanten zurück (Korrelation 0,91 für 20 µm bei 550 nm, gegenüber genau 1 im paraxialen Grenzfall). Mit der Talbot-Abbildung druckt man Gitter berührungslos, und Talbot-Lau-Interferometer nutzen sie für die Röntgen-Phasenbildgebung und zur Vermessung von Wellenfronten.</p>
<h3>Näherungen</h3>
<p>Skalare Beugung einer ebenen Welle mit einer einzigen Wellenlänge; dünne, vollkommen undurchlässige oder vollkommen phasenschiebende Zonen und Stege; ein unendlich ausgedehntes Gitter. Die Fourier-Reihe des Talbot-Feldes wird nach 40 Ordnungen (und bei den evaneszenten) abgebrochen, was an den Kanten der Stege kleine Welligkeiten hinterlässt.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>La lentille à zones</h3>
<p>Vues d’un point situé à la distance \(f\), les zones de Fresnel d’une onde plane sont des anneaux dont les bords sont chaque fois plus éloignés d’une demi-longueur d’onde : \(r_n = \sqrt{n\lambda f}\) dans la limite paraxiale (exactement, \(r_n^2 = n\lambda f + n^2\lambda^2/4\)). En fonction de \(q = \rho^2\), chaque zone est un intervalle de même largeur \(\lambda f\), et le champ sur l’axe à la distance \(z\),</p>
\[U(z) = -\frac{i\pi}{\lambda z}\sum_n t_n\int_{q_{n-1}}^{q_n}e^{i\pi q/\lambda z}\,dq,\]
<p>est une somme d’intégrales élémentaires. En \(z = f\), chaque zone ouverte apporte une contribution de module \(2\), toutes en phase ; \(N\) zones dont la moitié sont ouvertes donnent donc \(|U|^2 = N^2\), alors qu’une lentille parfaite de même ouverture donne \((\pi N)^2\). Le rapport, \(1/\pi^2 = 10{,}1\,\%\), est l’efficacité de diffraction de la lentille à zones : la part de la lumière qui va au foyer du premier ordre. Une version à marches de phase, qui retarde les autres zones d’une demi-onde au lieu de les bloquer, donne \(4/\pi^2 = 40{,}5\,\%\). La transmission est périodique en \(q\) : elle a donc des composantes de Fourier qui convergent en \(f/3, f/5, \dots\) avec les efficacités \(1/m^2\pi^2\), et une autre qui passe tout droit.</p>
<p>La focale vaut \(f\lambda_0/\lambda\) : la dispersion est grande et de sens opposé à celle du verre. La tache focale est la figure d’Airy de l’ouverture ; son premier zéro est à \(0{,}61\lambda f/r_N = 1{,}22\,\Delta r_N\), où \(\Delta r_N\) est la largeur de la zone extérieure. Les microscopes à rayons X atteignent ainsi quelques dizaines de nanomètres, avec pour limite la finesse avec laquelle on sait fabriquer les zones extérieures.</p>
</div><div>
<h3>L’effet Talbot</h3>
<p>Un réseau de période \(d\) sépare une onde plane en ordres \(m\) de fréquences transverses \(m/d\). Derrière lui, chaque ordre se propage avec la phase \(kz\sqrt{1 - (m\lambda/d)^2}\) ; dans la limite paraxiale, les différences de phase valent \(-\pi\lambda z m^2/d^2\). À la distance de Talbot \(z_T = 2d^2/\lambda\), chaque terme en \(m^2\) est un multiple de \(2\pi\), et le champ répète exactement le réseau (Talbot 1836 ; expliqué par Rayleigh en 1881). À \(z_T/2\), les ordres impairs changent de signe et la copie est décalée d’une demi-période ; aux fractions de \(z_T\), le champ est une somme de copies décalées, qui dessine le « tapis » fractal. Pour un réseau dont les barres et les intervalles sont égaux, la lumière est uniforme à \(z_T/4\).</p>
<p>Quand \(d\) ne vaut que quelques longueurs d’onde, les phases exactes \(\sqrt{1 - (m\lambda/d)^2}\) ne sont plus quadratiques en \(m\), les ordres ne se retrouvent jamais tous en phase, et les auto-images s’estompent : le graphique de la corrélation le montre. Même un réseau grossier n’est pas entièrement paraxial : ses ordres les plus élevés, où \(m\lambda/d\) est proche de 1, portent les bords nets des barres, et les copies reviennent donc avec des bords adoucis (une corrélation de 0,91 pour 20 µm à 550 nm, contre exactement 1 dans la limite paraxiale). L’imagerie de Talbot sert à imprimer des réseaux sans contact, et les interféromètres de Talbot-Lau l’emploient pour l’imagerie X par contraste de phase et pour l’analyse de front d’onde.</p>
<h3>Approximations</h3>
<p>Diffraction scalaire d’une onde plane d’une seule longueur d’onde ; zones et barres minces, parfaitement opaques ou parfaitement déphasantes ; réseau infini. La série de Fourier du champ de Talbot est tronquée à 40 ordres (et aux ordres évanescents), ce qui laisse de petites ondulations aux bords des barres.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>La placa zonal</h3>
<p>Vistas desde un punto a la distancia \(f\), las zonas de Fresnel de una onda plana son anillos cuyos bordes quedan cada vez media longitud de onda más lejos: \(r_n = \sqrt{n\lambda f}\) en el límite paraxial (exactamente, \(r_n^2 = n\lambda f + n^2\lambda^2/4\)). En \(q = \rho^2\), cada zona es un intervalo de la misma anchura \(\lambda f\), y el campo en el eje a la distancia \(z\),</p>
\[U(z) = -\frac{i\pi}{\lambda z}\sum_n t_n\int_{q_{n-1}}^{q_n}e^{i\pi q/\lambda z}\,dq,\]
<p>es una suma de integrales elementales. En \(z = f\), cada zona abierta contribuye con módulo \(2\), todas en fase, así que \(N\) zonas, la mitad de ellas abiertas, dan \(|U|^2 = N^2\); una lente perfecta de la misma apertura da \((\pi N)^2\). El cociente, \(1/\pi^2 = 10{,}1\,\%\), es la eficiencia de difracción de la placa: la parte de la luz que va al foco de primer orden. Una placa de fase, que retrasa las otras zonas media onda en vez de bloquearlas, da \(4/\pi^2 = 40{,}5\,\%\). La transmisión es periódica en \(q\), así que tiene componentes de Fourier que enfocan en \(f/3, f/5, \dots\) con eficiencias \(1/m^2\pi^2\), y otra que pasa de largo.</p>
<p>La distancia focal es \(f\lambda_0/\lambda\): la dispersión de la placa es grande y opuesta a la del vidrio. La mancha focal es el patrón de Airy de la apertura de la placa; su primer cero está en \(0{,}61\lambda f/r_N = 1{,}22\,\Delta r_N\), donde \(\Delta r_N\) es la anchura de la zona más externa. Los microscopios de rayos X alcanzan así decenas de nanómetros, con el límite que impone lo finas que se puedan fabricar las zonas exteriores.</p>
</div><div>
<h3>El efecto Talbot</h3>
<p>Una red de periodo \(d\) divide una onda plana en órdenes \(m\) con frecuencias transversales \(m/d\). Detrás de ella, cada orden se propaga con la fase \(kz\sqrt{1 - (m\lambda/d)^2}\); en el límite paraxial, las diferencias de fase son \(-\pi\lambda z m^2/d^2\). A la distancia de Talbot \(z_T = 2d^2/\lambda\), cada término en \(m^2\) es un múltiplo de \(2\pi\), y el campo repite la red exactamente (Talbot 1836; explicado por Rayleigh en 1881). En \(z_T/2\) los órdenes impares se invierten y la copia queda desplazada medio periodo; en fracciones de \(z_T\) el campo es una suma de copias desplazadas que dibuja la «alfombra» fractal. En una red con barras y huecos iguales, la luz es uniforme en \(z_T/4\).</p>
<p>Cuando \(d\) mide solo unas pocas longitudes de onda, las fases exactas \(\sqrt{1 - (m\lambda/d)^2}\) dejan de ser cuadráticas en \(m\), los órdenes nunca vuelven a coincidir todos en fase y las autoimágenes se desvanecen: lo muestra la gráfica de la correlación. Ni siquiera una red gruesa es del todo paraxial: sus órdenes más altos, con \(m\lambda/d\) cerca de 1, llevan los bordes nítidos de las barras, así que las copias vuelven con los bordes suavizados (una correlación de 0,91 para 20 µm a 550 nm, frente a exactamente 1 en el límite paraxial). La imagen de Talbot se usa para imprimir redes sin contacto, y los interferómetros de Talbot-Lau la aprovechan para obtener imágenes de fase con rayos X y para medir frentes de onda.</p>
<h3>Aproximaciones</h3>
<p>Difracción escalar de una onda plana de una sola longitud de onda; zonas y barras delgadas, perfectamente opacas o perfectamente desfasadoras; una red infinita. La serie de Fourier del campo de Talbot se trunca en 40 órdenes (y en los evanescentes), lo que deja pequeñas ondulaciones en los bordes de las barras.</p>
</div></div>` },
];
