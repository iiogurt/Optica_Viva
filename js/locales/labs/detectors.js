// Detector physics in space: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: '465d1d02',
  de: r`<p>Die Kamera eines Weltraumteleskops ist mehr als ein Raster aus Lichteimern. Infrarotdetektoren lassen sich während einer Belichtung immer wieder auslesen, ohne gelöscht zu werden; so sieht man die Ladung in jedem Pixel Schritt für Schritt wachsen. Trifft ein Teilchen der kosmischen Strahlung ein Pixel, springt dessen Ladung plötzlich, und dieser Sprung lässt sich herausschneiden, statt die Messung zu verderben.</p>
<p>Auch kleine Effekte zählen: Benachbarte Pixel geben ein wenig Signal aneinander ab, von Strahlung geschädigte CCDs verschmieren Ladung zu Schweifen, und helle Sterne hinterlassen Geisterbilder in der nächsten Belichtung. Genaue Messungen gelingen nur, wenn man jeden dieser Effekte nachrechnet.</p>`,
  fr: r`<p>La caméra d’un télescope spatial est plus qu’une grille de seaux à lumière. Les détecteurs infrarouges peuvent être lus encore et encore pendant une même pose sans être effacés : on voit donc la charge de chaque pixel monter pas à pas. Si une particule du rayonnement cosmique frappe un pixel, sa charge saute d’un coup, et ce saut peut être retiré au lieu de gâcher la mesure.</p>
<p>Les petits effets comptent aussi : les pixels voisins se transmettent un peu de signal, les CCD abîmés par les radiations étalent la charge en traînées, et les étoiles brillantes laissent des images fantômes dans la pose suivante. Une mesure précise exige de modéliser chacun d’eux.</p>`,
  es: r`<p>La cámara de un telescopio espacial es más que una cuadrícula de cubos de luz. Los detectores infrarrojos se pueden leer una y otra vez durante una misma exposición sin borrarse, así que se ve crecer paso a paso la carga de cada píxel. Si una partícula de rayos cósmicos golpea un píxel, su carga salta de repente, y ese salto se puede recortar en lugar de arruinar la medida.</p>
<p>Los efectos pequeños también cuentan: los píxeles vecinos se pasan un poco de señal, los CCD dañados por la radiación dejan estelas de carga y las estrellas brillantes dejan imágenes fantasma en la exposición siguiente. Las medidas precisas dependen de modelar todos y cada uno de ellos.</p>` },
// try 1
{ of: 'fffa4b9b',
  de: 'Vergleiche bei eingeschaltetem Treffer kosmischer Strahlung die Schätzung aus erster und letzter Auslesung (CDS) mit der Anpassung, die Sprünge erkennt: Ein einziger Treffer verdirbt die einfache Schätzung.',
  fr: 'Avec le rayon cosmique activé, comparez l’estimation tirée de la première et de la dernière lecture (CDS) à l’ajustement qui détecte les sauts : un seul impact ruine l’estimation simple.',
  es: 'Con el rayo cósmico activado, compara la estimación de la primera y la última lectura (CDS) con el ajuste que detecta saltos: un solo impacto arruina la estimación simple.' },
// try 2
{ of: '5cafb7ff',
  de: r`Erhöhe die <strong>Auslesungen pro Belichtung</strong> von 2 auf 100 und sieh zu, wie das Rauschen der Steigung sinkt.`,
  fr: r`Augmentez les <strong>lectures par pose</strong> de 2 à 100 et regardez le bruit de la pente diminuer.`,
  es: r`Aumenta las <strong>lecturas por exposición</strong> de 2 a 100 y observa cómo baja el ruido de la pendiente.` },
// try 3
{ of: 'dc2fcac9',
  de: 'Erhöhe unten im Abschnitt über die Kapazität zwischen den Pixeln die Kopplung: Ein einzelnes heißes Pixel breitet sich zu einem Kreuz aus.',
  fr: 'Dans la partie sur la capacité entre pixels, plus bas, augmentez le couplage : un seul pixel chaud s’étale en croix.',
  es: 'En la sección sobre la capacitancia entre píxeles, más abajo, aumenta el acoplamiento: un solo píxel caliente se extiende en forma de cruz.' },
// rule
{ of: '2d907fac',
  de: r`\[\sigma_\text{slope} \approx \sqrt{\frac{12}{N}}\,\frac{\sigma_r}{T}\]
<p>Passt man eine Gerade an \(N\) Auslesungen an, die über die Belichtungszeit \(T\) verteilt sind, so sinkt der Einfluss des Ausleserauschens \(\sigma_r\) wie \(1/\sqrt N\). Bei 15 e⁻ Ausleserauschen ergeben 100 Auslesungen in 1000 s \(\sqrt{12/100} \times 15/1000 = 0{,}005\) e⁻/s, gegenüber \(\sqrt2 \times 15/1000 = 0{,}021\) e⁻/s allein aus der ersten und letzten Auslesung: viermal besser.</p>`,
  fr: r`\[\sigma_\text{slope} \approx \sqrt{\frac{12}{N}}\,\frac{\sigma_r}{T}\]
<p>Ajuster une droite à \(N\) lectures réparties sur le temps de pose \(T\) réduit l’effet du bruit de lecture \(\sigma_r\) comme \(1/\sqrt N\). Avec 15 e⁻ de bruit de lecture, 100 lectures en 1000 s donnent \(\sqrt{12/100} \times 15/1000 = 0{,}005\) e⁻/s, contre \(\sqrt2 \times 15/1000 = 0{,}021\) e⁻/s avec la première et la dernière lecture seules : quatre fois mieux.</p>`,
  es: r`\[\sigma_\text{slope} \approx \sqrt{\frac{12}{N}}\,\frac{\sigma_r}{T}\]
<p>Ajustar una recta a \(N\) lecturas repartidas a lo largo del tiempo de exposición \(T\) reduce el efecto del ruido de lectura \(\sigma_r\) como \(1/\sqrt N\). Con 15 e⁻ de ruido de lectura, 100 lecturas en 1000 s dan \(\sqrt{12/100} \times 15/1000 = 0{,}005\) e⁻/s, frente a \(\sqrt2 \times 15/1000 = 0{,}021\) e⁻/s con solo la primera y la última lectura: cuatro veces mejor.</p>` },
// rule, limits
{ of: 'a72b410e',
  de: 'Das ist der Grenzfall, in dem das Ausleserauschen überwiegt. Bei hellen Quellen dominiert das Rauschen der Photonen selbst und macht die Auslesungen korreliert; dann ändern sich die besten Gewichte (das vollständige Modell berechnet sie), und jeder erkannte Treffer kosmischer Strahlung kostet die Auslesungen um ihn herum.',
  fr: 'C’est la limite où domine le bruit de lecture. Pour les sources brillantes, le bruit de photons l’emporte et corrèle les lectures ; les meilleurs poids changent alors (le modèle complet les calcule), et chaque rayon cosmique détecté coûte les lectures qui l’entourent.',
  es: 'Este es el límite en que domina el ruido de lectura. En las fuentes brillantes domina el ruido de los fotones y las lecturas quedan correlacionadas, así que cambian los mejores pesos (el modelo completo los calcula), y cada rayo cósmico detectado cuesta las lecturas que lo rodean.' },
// theory, title
{ of: '68e79059',
  de: 'Detektoren im Weltraum',
  fr: 'Les détecteurs dans l’espace',
  es: 'Detectores en el espacio' },
// theory
{ of: 'fcb8f4ca',
  de: r`<div class="theory-cols"><div>
<h3>Auslesen entlang der Rampe (up-the-ramp)</h3>
<p>Infrarot-Arrays wie die HgCdTe-Detektoren des JWST werden ausgelesen, ohne zurückgesetzt zu werden; jede Belichtung ist daher eine Rampe aus \(N\) Auslesungen. Die korrelierte Doppelabtastung (CDS) verwendet nur die erste und die letzte Auslesung: Varianz \(2\sigma_r^2/T^2 + f/T\). Eine Kleinste-Quadrate-Anpassung nutzt alle Auslesungen und schlägt CDS, wenn das Ausleserauschen überwiegt. Weil die gesammelte Ladung eine laufende Summe ist, ist das Photonenrauschen aufeinanderfolgender Auslesungen korreliert. Die exakte Varianz der angepassten Steigung ist</p>
\[\sigma^2 = \frac{\sigma_r^2}{\sum_i(t_i-\bar t)^2} + f\,\Delta t\sum_k\Big(\sum_{i\ge k}w_i\Big)^2,\qquad w_i=\frac{t_i-\bar t}{\sum(t-\bar t)^2},\]
<p>was die Testsuite an Monte-Carlo-Rampen überprüft. Ein Treffer kosmischer Strahlung fügt eine Stufe hinzu. Eine Anpassung über sie hinweg ist stark verfälscht, doch die Stufe sticht in den Differenzen aufeinanderfolgender Auslesungen hervor. Passt man die Abschnitte davor und danach getrennt an und kombiniert sie, so erhält man den Fluss zurück. Nach diesem Prinzip erkennen die Datenpipelines von JWST und Roman Sprünge.</p>
<h3>Photon für Photon</h3>
<p>Photoelektronen treffen als Poisson-Prozess ein: Die Wartezeiten zwischen ihnen sind unabhängig und exponentialverteilt mit dem Mittelwert \(1/f\), und die bis zur Zeit \(t\) gesammelte Anzahl ist Poisson-verteilt mit Mittelwert und Varianz \(ft\). Der Abschnitt oben würfelt die Ankunftszeiten auf diese Weise aus, liest den laufenden Zählerstand alle 10 s aus und fügt gaußsches Ausleserauschen hinzu. Liegt \(\sigma_r\) deutlich unter einem Elektron, so sagt jede Auslesung genau, wie viele Elektronen angekommen sind. Das ist Photonenzählung. Skipper-CCDs (die dieselbe Ladung wiederholt zerstörungsfrei messen) und Quanta-Image-Sensoren erreichen sie, und sie streicht das Ausleserauschen vollständig aus dem Fehlerbudget.</p>
<h3>Kapazität zwischen den Pixeln</h3>
<p>Ladung in einem Pixel induziert eine kleine Spannung in seinen Nachbarn: α ≈ 1–2 % je Nachbar bei HgCdTe-Arrays. Das Signal bleibt erhalten, aber das Rauschen ist zwischen den Pixeln korreliert, sodass die Varianz eines Flatfields um den Faktor \((1-4\alpha)^2+4\alpha^2\) schrumpft. Die Photonentransfer-Methode überschätzt dann den Umrechnungsfaktor (conversion gain) um mehrere Prozent, und Punktquellen und Treffer kosmischer Strahlung sehen leicht unscharf aus.</p>
</div><div>
<h3>Ladungstransferverluste</h3>
<p>Ein CCD wird ausgelesen, indem jedes Ladungspaket über alle Zeilen zwischen ihm und dem Register getaktet wird. Strahlung im Weltraum erzeugt Gitterdefekte, die Elektronen einfangen und später, hinter dem Paket, wieder freigeben. Nach \(n\) Transfers behält der Kern eines Sterns \((1-\varepsilon)^n\) seiner Ladung; der Rest erscheint als Schweif. Schwache Quellen verlieren in echten Detektoren anteilig mehr, weil wenige Elektronen wenige Fallen füllen. Diese Verfälschung von Fluss und Schwerpunkt muss korrigiert werden, bevor sich die Scherung durch den schwachen Gravitationslinseneffekt messen lässt (ACS von Hubble, Gaia, Euclid). Diese Seite verwendet eine einzige Fallenart mit exponentieller Freisetzung.</p>
<h3>Persistenz</h3>
<p>Ladung, die während einer stark gesättigten Belichtung eingefangen wurde, sickert über Minuten bis Stunden wieder heraus und hinterlässt Geisterbilder in den folgenden Belichtungen. Ihr Abklingen folgt annähernd einem Potenzgesetz der Zeit. Die Kurven hier dienen der Veranschaulichung und sind nicht auf einen bestimmten Detektor kalibriert.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Échantillonnage le long de la rampe</h3>
<p>Les matrices infrarouges, comme les détecteurs HgCdTe du JWST, sont lues sans remise à zéro : chaque pose est donc une rampe de \(N\) lectures. Le double échantillonnage corrélé (CDS) n’utilise que la première et la dernière lecture : variance \(2\sigma_r^2/T^2 + f/T\). Un ajustement aux moindres carrés exploite toutes les lectures et surpasse le CDS quand le bruit de lecture domine. Comme la charge accumulée est une somme courante, le bruit de photons des lectures successives est corrélé. La variance exacte de la pente ajustée est</p>
\[\sigma^2 = \frac{\sigma_r^2}{\sum_i(t_i-\bar t)^2} + f\,\Delta t\sum_k\Big(\sum_{i\ge k}w_i\Big)^2,\qquad w_i=\frac{t_i-\bar t}{\sum(t-\bar t)^2},\]
<p>ce que la suite de tests vérifie sur des rampes Monte-Carlo. Un rayon cosmique ajoute une marche. Un ajustement qui la traverse est fortement biaisé, mais la marche ressort dans les différences entre lectures consécutives. En ajustant les segments de part et d’autre, puis en les combinant, on retrouve le flux. C’est le principe de la détection des sauts dans les chaînes de traitement du JWST et de Roman.</p>
<h3>Photon par photon</h3>
<p>Les photoélectrons arrivent selon un processus de Poisson : les temps d’attente entre eux sont indépendants et suivent une loi exponentielle de moyenne \(1/f\), et le nombre recueilli à l’instant \(t\) suit une loi de Poisson de moyenne et de variance \(ft\). La partie ci-dessus tire ainsi les instants d’arrivée et lit le compte en cours toutes les 10 s, en ajoutant un bruit de lecture gaussien. Quand \(\sigma_r\) est bien inférieur à un électron, chaque lecture dit exactement combien d’électrons sont arrivés. C’est le comptage de photons, atteint par les CCD Skipper (mesure non destructive répétée de la même charge) et les capteurs d’image à quanta ; il retire entièrement le bruit de lecture du budget d’erreur.</p>
<h3>Capacité entre pixels</h3>
<p>La charge d’un pixel induit une petite tension chez ses voisins : α ≈ 1–2 % chacun dans les matrices HgCdTe. Le signal est conservé, mais le bruit est corrélé d’un pixel à l’autre, si bien que la variance d’un champ plat est réduite du facteur \((1-4\alpha)^2+4\alpha^2\). La méthode du transfert de photons surestime alors le gain de conversion de plusieurs pour cent, et les sources ponctuelles comme les rayons cosmiques paraissent légèrement flous.</p>
</div><div>
<h3>Inefficacité du transfert de charge</h3>
<p>Un CCD se lit en transférant chaque paquet de charge, au rythme de l’horloge, à travers toutes les lignes qui le séparent du registre. Dans l’espace, les radiations créent des défauts du réseau cristallin qui piègent des électrons et les libèrent plus tard, derrière le paquet. Après \(n\) transferts, le cœur d’une étoile conserve \((1-\varepsilon)^n\) de sa charge ; le reste apparaît sous forme de traînée. Dans les détecteurs réels, les sources faibles perdent proportionnellement davantage, car peu d’électrons remplissent peu de pièges. Ce biais sur le flux et le centroïde doit être corrigé avant de mesurer le cisaillement dû aux lentilles gravitationnelles faibles (ACS de Hubble, Gaia, Euclid). Cette page utilise une seule espèce de pièges, à libération exponentielle.</p>
<h3>Persistance</h3>
<p>La charge piégée pendant une pose fortement saturée s’échappe en quelques minutes à quelques heures et laisse des images fantômes dans les poses suivantes. Sa décroissance est proche d’une loi de puissance du temps. Les courbes présentées ici sont illustratives et ne sont pas étalonnées sur un détecteur particulier.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Muestreo a lo largo de la rampa</h3>
<p>Las matrices infrarrojas, como los detectores HgCdTe del JWST, se leen sin reiniciarlas, así que cada exposición es una rampa de \(N\) lecturas. El doble muestreo correlacionado (CDS) usa solo la primera y la última lectura: varianza \(2\sigma_r^2/T^2 + f/T\). Un ajuste por mínimos cuadrados aprovecha todas las lecturas y supera al CDS cuando domina el ruido de lectura. Como la carga acumulada es una suma progresiva, el ruido de los fotones en lecturas sucesivas está correlacionado. La varianza exacta de la pendiente ajustada es</p>
\[\sigma^2 = \frac{\sigma_r^2}{\sum_i(t_i-\bar t)^2} + f\,\Delta t\sum_k\Big(\sum_{i\ge k}w_i\Big)^2,\qquad w_i=\frac{t_i-\bar t}{\sum(t-\bar t)^2},\]
<p>algo que la batería de pruebas comprueba con rampas de Montecarlo. Un rayo cósmico añade un escalón. Un ajuste que lo atraviese queda muy sesgado, pero el escalón destaca en las diferencias entre lecturas consecutivas. Si se ajustan los tramos de cada lado y se combinan, se recupera el flujo. Ese es el principio de la detección de saltos en el procesado de datos del JWST y de Roman.</p>
<h3>Fotón a fotón</h3>
<p>Los fotoelectrones llegan como un proceso de Poisson: los tiempos de espera entre ellos son independientes y siguen una distribución exponencial de media \(1/f\), y el número recogido hasta el instante \(t\) es de Poisson, con media y varianza \(ft\). La sección de arriba sortea así los instantes de llegada y lee el recuento acumulado cada 10 s, añadiendo ruido de lectura gaussiano. Cuando \(\sigma_r\) es muy inferior a un electrón, cada lectura dice exactamente cuántos electrones han llegado. Eso es el recuento de fotones, que alcanzan los CCD Skipper (medida no destructiva repetida de la misma carga) y los sensores de imagen de cuantos, y que elimina por completo el ruido de lectura del presupuesto de error.</p>
<h3>Capacitancia entre píxeles</h3>
<p>La carga de un píxel induce una pequeña tensión en sus vecinos: α ≈ 1–2 % en cada uno en las matrices HgCdTe. La señal se conserva, pero el ruido queda correlacionado entre píxeles, de modo que la varianza de un campo plano se reduce por el factor \((1-4\alpha)^2+4\alpha^2\). El método de transferencia de fotones sobrestima entonces la ganancia de conversión en varios puntos porcentuales, y las fuentes puntuales y los rayos cósmicos se ven ligeramente borrosos.</p>
</div><div>
<h3>Ineficiencia de transferencia de carga</h3>
<p>Un CCD se lee desplazando cada paquete de carga, al ritmo del reloj, por todas las filas que lo separan del registro. En el espacio, la radiación crea defectos en la red cristalina que atrapan electrones y los liberan más tarde, detrás del paquete. Tras \(n\) transferencias, el núcleo de una estrella conserva \((1-\varepsilon)^n\) de su carga; el resto aparece como una estela. En los detectores reales, las fuentes débiles pierden proporcionalmente más, porque pocos electrones llenan pocas trampas. Ese sesgo del flujo y del centroide debe corregirse antes de poder medir la cizalla de las lentes gravitatorias débiles (ACS del Hubble, Gaia, Euclid). Esta página usa una sola especie de trampa con liberación exponencial.</p>
<h3>Persistencia</h3>
<p>La carga atrapada durante una exposición muy saturada se escapa a lo largo de minutos u horas y deja imágenes fantasma en las exposiciones siguientes. Su decaimiento se aproxima a una ley de potencias del tiempo. Las curvas de aquí son ilustrativas y no están calibradas para un detector concreto.</p>
</div></div>` },
];
