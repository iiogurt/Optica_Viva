// Filters & HDR: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: '3f499df4',
  de: r`<p>Bei einem Sonnenuntergang kann es nahe der Sonne eine Million Mal heller sein als in den tiefsten Schatten. Ein Kamerasensor erfasst in einer einzigen Aufnahme aber nur einen Bereich von etwa zehntausend zu eins. Belichtest du auf den Himmel, werden die Schatten schwarz; belichtest du auf die Schatten, wird der Himmel weiß.</p>
<p>Es gibt zwei Auswege. Ein <strong>Verlaufsfilter</strong>, oben dunkel und unten klar, hält den hellen Himmel zurück, bevor das Licht den Sensor erreicht. Oder du machst mehrere Fotos mit verschiedenen Belichtungen, eine <strong>Belichtungsreihe</strong>, und fügst sie zusammen: die dunklen Bilder für die Lichter, die hellen für die Schatten.</p>`,
  fr: r`<p>Un coucher de soleil peut être un million de fois plus lumineux près du soleil que dans les ombres les plus profondes, alors qu’un capteur n’enregistre en une seule prise qu’une plage d’environ dix mille à un. Exposez pour le ciel, et les ombres deviennent noires ; exposez pour les ombres, et le ciel devient blanc.</p>
<p>Il y a deux solutions. Un <strong>filtre dégradé</strong>, sombre en haut et clair en bas, retient le ciel lumineux avant que la lumière n’atteigne le capteur. Ou bien vous prenez plusieurs photos à des expositions différentes, un <strong>bracketing</strong>, et vous les fusionnez : les images sombres servent pour les hautes lumières, les claires pour les ombres.</p>`,
  es: r`<p>Una puesta de sol puede ser un millón de veces más brillante cerca del sol que en las sombras más profundas, mientras que el sensor de una cámara solo registra en una toma un rango de unos diez mil a uno. Si expones para el cielo, las sombras se vuelven negras; si expones para las sombras, el cielo se vuelve blanco.</p>
<p>Hay dos salidas. Un <strong>filtro degradado</strong>, oscuro arriba y transparente abajo, frena el cielo brillante antes de que la luz llegue al sensor. O haces varias fotos con exposiciones distintas, un <strong>horquillado</strong>, y las combinas: las tomas oscuras para las altas luces y las claras para las sombras.</p>` },
// try 1
{ of: 'f0de6835',
  de: r`Stelle <strong>Bilder der Belichtungsreihe</strong> auf 1: Entweder brennt der Himmel aus, oder die Schatten versinken im Rauschen. Probiere dann 3 und 5 Bilder.`,
  fr: r`Réglez <strong>Images du bracketing</strong> sur 1 : soit le ciel sature, soit les ombres se noient dans le bruit. Essayez ensuite 3 et 5 images.`,
  es: r`Pon <strong>Tomas del horquillado</strong> en 1: o el cielo se quema o las sombras se ahogan en ruido. Prueba luego con 3 y 5 tomas.` },
// try 2
{ of: '0143d989',
  de: r`Gib bei einem einzelnen Bild 3 Blendenstufen <strong>Grauverlaufsfilter</strong> hinzu und verschiebe den Übergang auf den Horizont.`,
  fr: r`Avec une seule image, ajoutez 3 crans de <strong>Filtre gris dégradé</strong> et placez sa transition sur l’horizon.`,
  es: r`Con una sola toma, añade 3 pasos de <strong>Filtro degradado ND</strong> y lleva su transición al horizonte.` },
// try 3
{ of: '3e5172f1',
  de: r`Ändere bei 3 Bildern den <strong>Abstand der Belichtungsreihe</strong> von 2 auf 1 EV: Der gemeinsame Umfang schrumpft um 2 Blendenstufen.`,
  fr: r`Avec 3 images, faites passer le <strong>Pas du bracketing</strong> de 2 à 1 IL : la plage fusionnée perd 2 crans.`,
  es: r`Con 3 tomas, cambia el <strong>Paso del horquillado</strong> de 2 a 1 EV: el rango combinado se reduce en 2 pasos.` },
// rule
{ of: 'fa922b1f',
  de: r`\[\mathrm{DR}_\text{bracket} \approx \mathrm{DR}_1 + (n-1)\,\Delta\]
<p>Jedes weitere Bild einer Belichtungsreihe mit dem Abstand \(\Delta\) (in Blendenstufen) erweitert den erfassbaren Umfang um \(\Delta\) Stufen. Ein Sensor mit 12 Blendenstufen Dynamikumfang im Einzelbild deckt mit 3 Bildern im Abstand von 2 Stufen 16 Stufen ab; 5 Bilder decken 20 ab, genug für die meisten Sonnenuntergänge. Jede Stufe verdoppelt das Licht, 20 Stufen sind also ein Kontrast von einer Million zu eins.</p>`,
  fr: r`\[\mathrm{DR}_\text{bracket} \approx \mathrm{DR}_1 + (n-1)\,\Delta\]
<p>Dans un bracketing, chaque image supplémentaire, décalée de \(\Delta\) crans, ajoute \(\Delta\) crans à la plage enregistrable. Un capteur dont la plage dynamique est de 12 crans par image couvre 16 crans avec 3 images espacées de 2 crans ; 5 images en couvrent 20, assez pour la plupart des couchers de soleil. Chaque cran double la lumière : 20 crans représentent donc un contraste d’un million à un.</p>`,
  es: r`\[\mathrm{DR}_\text{bracket} \approx \mathrm{DR}_1 + (n-1)\,\Delta\]
<p>Cada toma adicional de un horquillado, separada \(\Delta\) pasos de la anterior, añade \(\Delta\) pasos al rango que puedes registrar. Un sensor con 12 pasos de rango dinámico en una sola toma cubre 16 pasos con 3 tomas separadas 2 pasos; 5 tomas cubren 20, suficiente para la mayoría de las puestas de sol. Cada paso duplica la luz, así que 20 pasos son un contraste de un millón a uno.</p>` },
// rule, limits
{ of: '3cdf3ca5',
  de: 'Sie setzt voraus, dass sich zwischen den Bildern nichts bewegt; Wind, Wasser und Menschen hinterlassen Geisterbilder im Ergebnis. Abstände von deutlich mehr als 2–3 Blendenstufen lassen verrauschte Lücken, und das Ergebnis muss immer noch auf die wenigen Stufen verdichtet werden, die ein Bildschirm oder ein Abzug zeigen kann. Das ist die Aufgabe des Tonemappings.',
  fr: 'Elle suppose que rien ne bouge entre les images ; le vent, l’eau et les passants laissent des images fantômes dans la fusion. Des pas bien supérieurs à 2–3 crans laissent des lacunes bruitées, et il faut encore comprimer le résultat dans les quelques crans qu’un écran ou un tirage peut montrer : c’est le rôle du mappage tonal.',
  es: 'Supone que nada se mueve entre las tomas; el viento, el agua y las personas dejan fantasmas en la combinación. Los pasos mucho mayores de 2–3 dejan huecos con ruido, y aún hay que comprimir el resultado en los pocos pasos que puede mostrar una pantalla o una copia; de eso se encarga el mapeo tonal.' },
// theory, title
{ of: '49ad3558',
  de: 'Mehr Blendenstufen erfassen, als der Sensor hat',
  fr: 'Enregistrer plus de crans que n’en a le capteur',
  es: 'Captar más pasos de los que tiene el sensor' },
// theory
{ of: '0f36acec',
  de: r`<div class="theory-cols"><div>
<h3>Dynamikumfang einer Belichtung</h3>
<p>Ein Pixel sammelt \(S = L\,k\,t\) Photoelektronen. Sein Rauschen besteht aus dem Schrotrauschen \(\sqrt S\) und dem Ausleserauschen \(\sigma_r\), und bei der Full-Well-Kapazität ist es gesättigt. Der technische Dynamikumfang reicht von dem Signal mit SNR = 1, für das \(S^2 = S + \sigma_r^2\) gilt, bis zur Full-Well-Kapazität:</p>
\[\mathrm{DR} = \log_2\frac{S_\text{FWC}}{\tfrac12\left(1+\sqrt{1+4\sigma_r^2}\right)}.\]
<p>Moderne Vollformatsensoren erreichen etwa 14 EV, Smartphone-Sensoren etwa 11. Ein Sonnenuntergang mit der Sonne im Bild umfasst 20 (die schattierten Bänder im Diagramm: Vordergrund und Himmel).</p>
<h3>Filter</h3>
<p>Ein Graufilter der optischen Dichte OD lässt \(10^{-\mathrm{OD}}\) des Lichts durch, das sind \(3{,}32\,\mathrm{OD}\) Blendenstufen. Ein Grauverlaufsfilter dunkelt nur den Himmel ab. Sein Übergang muss dem Horizont folgen: Eine harte Kante passt zum flachen Meer, eine weiche verbirgt die Linie, dunkelt aber Berggipfel ab, die über sie hinausragen. Filter verbessern die Bilanz der Photonen selbst: Der Vordergrund erhält die volle Belichtung, ohne dass der Himmel ausbrennt.</p>
</div><div>
<h3>Eine Belichtungsreihe zusammenführen</h3>
<p>Jedes Bild \(i\) liefert für die Strahldichte den Schätzwert \(S_i/(k t_i)\) mit der Varianz \((S_i+\sigma_r^2)/(k t_i)^2\). Die Kombination mit der kleinsten Varianz gewichtet jeden nicht gesättigten Schätzwert mit dem Kehrwert dieser Varianz,</p>
\[\hat L = \frac{\sum_i w_i\,S_i/(kt_i)}{\sum_i w_i},\qquad w_i = \frac{t_i^2}{S_i+\sigma_r^2},\qquad \mathrm{SNR}^2 = \sum_i \mathrm{SNR}_i^2,\]
<p>das ist die orange Kurve. Eine Belichtungsreihe aus \(n\) Bildern im Abstand \(\Delta\) EV erweitert den Umfang um \((n-1)\Delta\). Die zusammengeführte Strahldichte muss dann für die Anzeige per Tonemapping umgesetzt werden, hier mit Reinhards globalem Operator \(L_d = L_s/(1+L_s)\), bezogen auf den logarithmischen Mittelwert. Bewegung zwischen den Bildern (Wind, Menschen) muss gesondert behandelt werden und wird hier nicht simuliert.</p>
<h3>Exposure Fusion</h3>
<p>Mertens, Kautz und Van Reeth verzichten auf die Strahldichtekarte. Jedes Ausgabepixel ist eine gewichtete Mischung der bereits für die Anzeige kodierten Bilder; die Gewichte bevorzugen Kontrast, Sättigung und Mitteltöne. Mischt man die Laplace-Pyramiden der Bilder mit den Gauß-Pyramiden der Gewichte, so entstehen keine Nähte. Das Ergebnis wirkt natürlich, hat aber keine physikalische Strahldichteskala.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Plage dynamique d’une seule exposition</h3>
<p>Un pixel recueille \(S = L\,k\,t\) photoélectrons. Son bruit réunit le bruit de photons \(\sqrt S\) et le bruit de lecture \(\sigma_r\), et il sature à la capacité de puits. La plage dynamique technique va du signal de RSB = 1, pour lequel \(S^2 = S + \sigma_r^2\), jusqu’au puits plein :</p>
\[\mathrm{DR} = \log_2\frac{S_\text{FWC}}{\tfrac12\left(1+\sqrt{1+4\sigma_r^2}\right)}.\]
<p>Les capteurs plein format modernes atteignent environ 14 IL, ceux des téléphones environ 11. Un coucher de soleil avec le soleil dans le cadre en couvre 20 (les bandes ombrées du graphique : premier plan et ciel).</p>
<h3>Filtres</h3>
<p>Un filtre gris neutre de densité optique OD transmet \(10^{-\mathrm{OD}}\), soit \(3{,}32\,\mathrm{OD}\) crans d’atténuation. Un filtre gris dégradé n’assombrit que le ciel. Sa transition doit suivre l’horizon : un bord net convient à une mer plate, tandis qu’un bord doux cache la ligne mais assombrit les sommets qui la dépassent. Les filtres améliorent le bilan de photons lui-même : le premier plan reçoit l’exposition complète sans que le ciel sature.</p>
</div><div>
<h3>Fusionner un bracketing</h3>
<p>Chaque image \(i\) donne de la radiance l’estimation \(S_i/(k t_i)\), de variance \((S_i+\sigma_r^2)/(k t_i)^2\). La combinaison de variance minimale pondère chaque estimation non saturée par l’inverse de cette variance,</p>
\[\hat L = \frac{\sum_i w_i\,S_i/(kt_i)}{\sum_i w_i},\qquad w_i = \frac{t_i^2}{S_i+\sigma_r^2},\qquad \mathrm{SNR}^2 = \sum_i \mathrm{SNR}_i^2,\]
<p>ce qui donne la courbe orange. Un bracketing de \(n\) images espacées de \(\Delta\) IL étend la plage de \((n-1)\Delta\). La radiance fusionnée doit ensuite subir un mappage tonal pour l’affichage, ici avec l’opérateur global de Reinhard \(L_d = L_s/(1+L_s)\), calé sur la moyenne logarithmique. Le mouvement entre les images (vent, passants) doit être traité à part et n’est pas simulé ici.</p>
<h3>Fusion d’expositions</h3>
<p>Mertens, Kautz et Van Reeth se passent de la carte de radiance. Chaque pixel de sortie est un mélange pondéré des images déjà codées pour l’affichage, avec des poids qui favorisent le contraste, la saturation et les tons moyens. Mélanger les pyramides laplaciennes des images selon les pyramides gaussiennes des poids évite les raccords visibles. Le résultat paraît naturel, mais n’a pas d’échelle physique de radiance.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Rango dinámico de una exposición</h3>
<p>Un píxel recoge \(S = L\,k\,t\) fotoelectrones. Su ruido reúne el ruido de disparo \(\sqrt S\) y el ruido de lectura \(\sigma_r\), y se satura al llegar a la capacidad de pozo lleno. El rango dinámico técnico va desde la señal con SNR = 1, donde \(S^2 = S + \sigma_r^2\), hasta el pozo lleno:</p>
\[\mathrm{DR} = \log_2\frac{S_\text{FWC}}{\tfrac12\left(1+\sqrt{1+4\sigma_r^2}\right)}.\]
<p>Los sensores modernos de formato completo alcanzan unos 14 EV; los de los móviles, unos 11. Una puesta de sol con el sol en el encuadre abarca 20 (las bandas sombreadas de la gráfica: primer plano y cielo).</p>
<h3>Filtros</h3>
<p>Un filtro de densidad neutra con densidad óptica OD transmite \(10^{-\mathrm{OD}}\), es decir, atenúa \(3{,}32\,\mathrm{OD}\) pasos. Un filtro degradado ND solo oscurece el cielo. Su transición debe seguir el horizonte: un borde duro va bien con un mar plano, mientras que uno suave disimula la línea, pero oscurece las cumbres que la cruzan. Los filtros mejoran el propio balance de fotones: el primer plano recibe la exposición completa sin que el cielo se sature.</p>
</div><div>
<h3>Combinar un horquillado</h3>
<p>Cada toma \(i\) estima la radiancia como \(S_i/(k t_i)\), con varianza \((S_i+\sigma_r^2)/(k t_i)^2\). La combinación de varianza mínima pondera cada estimación no saturada con el inverso de esa varianza,</p>
\[\hat L = \frac{\sum_i w_i\,S_i/(kt_i)}{\sum_i w_i},\qquad w_i = \frac{t_i^2}{S_i+\sigma_r^2},\qquad \mathrm{SNR}^2 = \sum_i \mathrm{SNR}_i^2,\]
<p>que es la curva naranja. Un horquillado de \(n\) tomas separadas \(\Delta\) EV amplía el rango en \((n-1)\Delta\). Después hay que aplicar a la radiancia combinada un mapeo tonal para mostrarla, aquí con el operador global de Reinhard \(L_d = L_s/(1+L_s)\), referido a la media logarítmica. El movimiento entre tomas (viento, personas) debe tratarse aparte y aquí no se simula.</p>
<h3>Fusión de exposiciones</h3>
<p>Mertens, Kautz y Van Reeth prescinden del mapa de radiancia. Cada píxel de salida es una mezcla ponderada de las tomas ya codificadas para la pantalla, con pesos que favorecen el contraste, la saturación y los tonos medios. Mezclar las pirámides laplacianas de las tomas con las pirámides gaussianas de los pesos evita las costuras. El resultado parece natural, pero no tiene una escala física de radiancia.</p>
</div></div>` },
];
