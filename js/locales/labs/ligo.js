// LIGO: light at the quantum limit: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: 'ec781e1d',
  de: r`<p>LIGO misst mit Licht eine Längenänderung, die tausendmal kleiner ist als ein Proton. Ein Laserstrahl wird geteilt, in zwei 4 km lange Arme zwischen Spiegeln geschickt und wieder zusammengeführt. Eine durchlaufende Gravitationswelle dehnt den einen Arm und staucht den anderen, und das Licht am Ausgang ändert sich.</p>
<p>Licht kommt in Körnern (Photonen), und das setzt zwei Grenzen. Sind es zu wenige Photonen, verdeckt ihr zufälliges Eintreffen das Signal, wie wenn man Regen Tropfen für Tropfen zählt. Sind es zu viele, rütteln ihre zufälligen Stöße an den 40 kg schweren Spiegeln. Dazwischen liegt das Beste, was gewöhnliches Licht leisten kann: die <strong>Standard-Quantengrenze</strong>. „Gequetschtes“ Licht unterbietet sie.</p>`,
  fr: r`<p>LIGO mesure avec de la lumière une variation de longueur mille fois plus petite qu’un proton. Un faisceau laser est divisé, envoyé entre des miroirs dans deux bras de 4 km, puis recombiné ; une onde gravitationnelle qui passe étire un bras et comprime l’autre, et la lumière change à la sortie.</p>
<p>La lumière arrive par grains (les photons), ce qui impose deux limites. S’il y a trop peu de photons, leur arrivée au hasard cache le signal, comme une pluie que l’on compterait goutte à goutte. S’il y en a trop, leurs poussées aléatoires secouent les miroirs de 40 kg. Entre les deux se trouve le mieux que puisse faire la lumière ordinaire : la <strong>limite quantique standard</strong>. La lumière « comprimée » fait mieux.</p>`,
  es: r`<p>LIGO mide con luz un cambio de longitud mil veces menor que un protón. Un haz láser se divide, se envía por dos brazos de 4 km entre espejos y se vuelve a unir; una onda gravitatoria que pasa estira un brazo y encoge el otro, y la luz de la salida cambia.</p>
<p>La luz llega en granos (fotones), y eso impone dos límites. Si hay muy pocos fotones, su llegada al azar oculta la señal, como una lluvia contada gota a gota. Si hay demasiados, sus empujones aleatorios sacuden los espejos de 40 kg. En medio está lo mejor que puede hacer la luz corriente: el <strong>límite cuántico estándar</strong>. La luz «comprimida» lo supera.</p>` },
// try 1
{ of: '89a7f4ce',
  de: r`Erhöhe die <strong>Laserleistung</strong>: Welcher Teil des Rauschens sinkt und welcher steigt? Wo treffen sie sich?`,
  fr: r`Augmentez la <strong>puissance laser</strong> : quelle partie du bruit baisse, et laquelle monte ? Où se rejoignent-elles ?`,
  es: r`Aumenta la <strong>potencia del láser</strong>: ¿qué parte del ruido baja y cuál sube? ¿Dónde se encuentran?` },
// try 2
{ of: 'bad69b13',
  de: r`Mach die <strong>Spiegel schwerer</strong>: Was geschieht mit dem Strahlungsdruckrauschen und mit der Quantengrenze?`,
  fr: r`Rendez les <strong>miroirs plus lourds</strong> : que deviennent le bruit de pression de radiation et la limite quantique ?`,
  es: r`Haz los <strong>espejos más pesados</strong>: ¿qué les pasa al ruido de presión de radiación y al límite cuántico?` },
// try 3
{ of: 'af6a5881',
  de: r`Schalte das <strong>Squeezing der Phase</strong> ein: Warum hilft es bei hohen Frequenzen, schadet aber bei niedrigen, und was ändert frequenzabhängiges Squeezing daran?`,
  fr: r`Activez la <strong>compression de la phase</strong> : pourquoi aide-t-elle aux hautes fréquences mais nuit-elle aux basses, et que change la compression dépendante de la fréquence ?`,
  es: r`Activa la <strong>compresión de la fase</strong>: ¿por qué ayuda a frecuencias altas pero perjudica a las bajas, y qué cambia la compresión dependiente de la frecuencia?` },
// rule
{ of: 'ef4e8965',
  de: r`\[h_\text{SQL} = \sqrt{\frac{8\hbar}{m\,\Omega^2 L^2}}\]
<p>Mit gewöhnlichem Licht bringt keine Wahl der Leistung das Dehnungsrauschen unter diese Kurve: Mehr Leistung senkt das Schrotrauschen, erhöht aber das Strahlungsdruckrauschen um denselben Faktor, und die Summe berührt \(h_\text{SQL}\) nur dort, wo beide gleich groß sind. Für 40-kg-Spiegel und 4-km-Arme bei 100 Hz ist \(h_\text{SQL} \approx 1{,}8\times10^{-24}\) pro √Hz, ein Längenrauschen von \(7\times10^{-21}\) m/√Hz. Schwerere Spiegel und längere Arme senken die Grenze; gequetschtes Licht mit frequenzabhängigem Winkel unterbietet sie.</p>`,
  fr: r`\[h_\text{SQL} = \sqrt{\frac{8\hbar}{m\,\Omega^2 L^2}}\]
<p>Avec de la lumière ordinaire, aucun choix de puissance ne fait passer le bruit de déformation sous cette courbe : plus de puissance réduit le bruit de photons (ou bruit de grenaille) mais augmente du même facteur le bruit de pression de radiation, et la somme ne touche \(h_\text{SQL}\) que là où les deux sont égaux. Pour des miroirs de 40 kg et des bras de 4 km, à 100 Hz, \(h_\text{SQL} \approx 1{,}8\times10^{-24}\) par √Hz, soit un bruit de longueur de \(7\times10^{-21}\) m/√Hz. Des miroirs plus lourds et des bras plus longs l’abaissent ; la lumière comprimée avec un angle qui dépend de la fréquence fait mieux.</p>`,
  es: r`\[h_\text{SQL} = \sqrt{\frac{8\hbar}{m\,\Omega^2 L^2}}\]
<p>Con luz corriente, ninguna elección de la potencia lleva el ruido de deformación por debajo de esta curva: más potencia reduce el ruido de disparo pero aumenta en el mismo factor el ruido de presión de radiación, y la suma solo toca \(h_\text{SQL}\) donde ambos son iguales. Para espejos de 40 kg y brazos de 4 km a 100 Hz, \(h_\text{SQL} \approx 1{,}8\times10^{-24}\) por √Hz, un ruido de longitud de \(7\times10^{-21}\) m/√Hz. Los espejos más pesados y los brazos más largos lo bajan; la luz comprimida con un ángulo que depende de la frecuencia lo supera.</p>` },
// rule, limits
{ of: '19ff5db0',
  de: 'Nur Quantenrauschen: Unterhalb von etwa 20 Hz bestimmen seismisches Rauschen und Aufhängungsrauschen die Empfindlichkeit von LIGO, im mittleren Bereich das thermische Rauschen der Beschichtungen auf den Spiegeln; beides lässt diese Seite weg. Optische Verluste begrenzen das nutzbare Squeezing heute auf etwa 6 dB. Das Signal ist die newtonsche Einspiralphase eines optimal orientierten Doppelsystems bis zur innersten stabilen Umlaufbahn, ohne Verschmelzung, Abklingphase und Rotverschiebung.',
  fr: 'Bruit quantique seulement : au-dessous d’environ 20 Hz, la sensibilité de LIGO est fixée par le bruit sismique et celui des suspensions, et dans la bande intermédiaire par le bruit thermique des revêtements des miroirs, que cette page laisse de côté. Les pertes optiques limitent aujourd’hui la compression utile à environ 6 dB. Le signal est la spirale newtonienne d’un système binaire orienté de façon optimale, jusqu’à la dernière orbite stable, sans fusion, ni relaxation finale, ni décalage vers le rouge.',
  es: 'Solo ruido cuántico: por debajo de unos 20 Hz la sensibilidad de LIGO la fijan el ruido sísmico y el de las suspensiones, y en la banda intermedia el ruido térmico de los recubrimientos de los espejos, que esta página omite. Las pérdidas ópticas limitan hoy la compresión útil a unos 6 dB. La señal es la espiral newtoniana de un sistema binario con orientación óptima hasta la última órbita estable, sin fusión, relajación final ni corrimiento al rojo.' },
// theory, title
{ of: '26acc3ae',
  de: 'Interferometrie an der Quantengrenze',
  fr: 'L’interférométrie à la limite quantique',
  es: 'Interferometría en el límite cuántico' },
// theory
{ of: '06e0c1dd',
  de: r`<div class="theory-cols"><div>
<h3>Das Instrument</h3>
<p>Ein Michelson-Interferometer, das auf einem dunklen Interferenzstreifen gehalten wird, macht aus einem Längenunterschied \(\delta L\) seiner Arme Licht am Ausgang. In den Armen lassen Fabry-Pérot-Resonatoren (Finesse etwa 450) das Licht Hunderte Male hin- und herlaufen. Power-Recycling am Eingang und Signal-Recycling am Ausgang steigern die gespeicherte Leistung auf Hunderte Kilowatt und legen die Bandbreite des Detektors fest. Eine Dehnung \(h\) ändert die Differenz der Armlängen um \(hL\).</p>
<h3>Zwei Gesichter desselben Vakuums</h3>
<p>Caves (1980) zeigte, dass beide Quantenrauscharten von Vakuumfluktuationen stammen, die am dunklen Ausgang eintreten. Ihre Phasenquadratur fügt dem Ausgangslicht eine zufällige Phase hinzu: Das ist das Schrotrauschen, \(\sqrt{S}\propto\sqrt{\hbar\omega_0/P}\), das mit der Leistung sinkt und bis zur Bandbreite \(\gamma\) flach verläuft. Ihre Amplitudenquadratur erzeugt mit dem Träger eine schwankende Kraft auf die Spiegel: Das ist das Strahlungsdruckrauschen, \(\propto\sqrt{P}/(m\Omega^2)\), das mit der Leistung wächst und zu niedrigen Frequenzen hin steil ansteigt.</p>
</div><div>
<h3>Standard-Quantengrenze</h3>
<p>Kimble et al. (2001) schreiben die Summe als \(S_h = \tfrac12 h_\text{SQL}^2(1/K + K)\), mit der Kopplung \(K\) zwischen Licht und Spiegelbewegung. Wegen \(1/K + K \ge 2\) gilt \(S_h \ge h_\text{SQL}^2\) bei jeder Frequenz, gleich bei welcher Leistung: Das ist die Heisenberg-Grenze einer fortlaufenden Ortsmessung an einer freien Masse.</p>
<h3>Squeezing</h3>
<p>Gequetschtes Vakuum, das am dunklen Ausgang eingespeist wird, hat in der einen Quadratur weniger Rauschen und in der anderen mehr. Quetscht man die Phasenquadratur, sinkt das Schrotrauschen, aber der Strahlungsdruck rauscht stärker. Dreht man den Squeezing-Winkel in einem 300 m langen Filterresonator mit der Frequenz (bei LIGO seit 2023), sinkt beides. LIGO misst etwa 6 dB Squeezing.</p>
<h3>Signal</h3>
<p>Das Spektrum einer Einspiralphase fällt in der Näherung der stationären Phase wie \(f^{-7/6}\) ab; das Signal-Rausch-Verhältnis bei angepasstem Filter ist \(\rho^2 = 4\int|\tilde h|^2/S_h\,df\). Das Diagramm vergleicht \(2\sqrt f\,|\tilde h|\) mit \(\sqrt{S_h}\); die Fläche dazwischen zeigt also, wo das Signal gesammelt wird.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>L’instrument</h3>
<p>Un interféromètre de Michelson maintenu sur une frange sombre transforme une différence \(\delta L\) entre ses bras en lumière à la sortie. Des cavités de Fabry-Perot dans les bras (finesse d’environ 450) font faire à la lumière des centaines d’allers-retours ; le recyclage de puissance à l’entrée et le recyclage du signal à la sortie portent la puissance stockée à des centaines de kilowatts et fixent la bande passante du détecteur. Une déformation \(h\) change la différence des bras de \(hL\).</p>
<h3>Deux visages du même vide</h3>
<p>Caves (1980) a montré que les deux bruits quantiques proviennent de fluctuations du vide qui entrent par le port sombre. Leur quadrature de phase ajoute une phase aléatoire à la sortie : c’est le bruit de grenaille (le bruit de photons), \(\sqrt{S}\propto\sqrt{\hbar\omega_0/P}\), qui diminue avec la puissance et reste plat jusqu’à la bande passante \(\gamma\). Leur quadrature d’amplitude bat avec la porteuse et produit une force fluctuante sur les miroirs : c’est le bruit de pression de radiation, \(\propto\sqrt{P}/(m\Omega^2)\), qui croît avec la puissance et monte fortement aux basses fréquences.</p>
</div><div>
<h3>Limite quantique standard</h3>
<p>Kimble et al. (2001) écrivent le total sous la forme \(S_h = \tfrac12 h_\text{SQL}^2(1/K + K)\), où \(K\) est le couplage entre la lumière et le mouvement des miroirs. Comme \(1/K + K \ge 2\), \(S_h \ge h_\text{SQL}^2\) à toute fréquence, quelle que soit la puissance : c’est la limite de Heisenberg d’une mesure continue de la position d’une masse libre.</p>
<h3>Compression</h3>
<p>Le vide comprimé injecté par le port sombre a moins de bruit dans une quadrature et davantage dans l’autre. Comprimer la quadrature de phase réduit le bruit de grenaille mais augmente celui de la pression de radiation ; faire tourner l’angle de compression avec la fréquence dans une cavité de filtrage de 300 m (LIGO depuis 2023) réduit les deux. LIGO détecte environ 6 dB de compression.</p>
<h3>Signal</h3>
<p>Dans l’approximation de la phase stationnaire, le spectre d’une spirale décroît comme \(f^{-7/6}\) ; le rapport signal sur bruit du filtrage adapté est \(\rho^2 = 4\int|\tilde h|^2/S_h\,df\). Le graphique compare \(2\sqrt f\,|\tilde h|\) à \(\sqrt{S_h}\) : l’aire entre les deux courbes montre donc où le signal est recueilli.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>El instrumento</h3>
<p>Un interferómetro de Michelson mantenido en una franja oscura convierte una diferencia \(\delta L\) entre sus brazos en luz en el puerto de salida. Unas cavidades de Fabry-Perot en los brazos (finesse de alrededor de 450) hacen que la luz recorra cientos de viajes de ida y vuelta; el reciclado de potencia en la entrada y el reciclado de señal en la salida elevan la potencia almacenada a cientos de kilovatios y fijan el ancho de banda del detector. Una deformación \(h\) cambia la diferencia entre los brazos en \(hL\).</p>
<h3>Dos caras del mismo vacío</h3>
<p>Caves (1980) demostró que los dos ruidos cuánticos provienen de fluctuaciones del vacío que entran por el puerto oscuro. Su cuadratura de fase añade una fase aleatoria a la salida: es el ruido de disparo, \(\sqrt{S}\propto\sqrt{\hbar\omega_0/P}\), que baja con la potencia y es plano hasta el ancho de banda \(\gamma\). Su cuadratura de amplitud bate con la portadora y produce una fuerza fluctuante sobre los espejos: es el ruido de presión de radiación, \(\propto\sqrt{P}/(m\Omega^2)\), que crece con la potencia y aumenta abruptamente a bajas frecuencias.</p>
</div><div>
<h3>Límite cuántico estándar</h3>
<p>Kimble et al. (2001) escriben el total como \(S_h = \tfrac12 h_\text{SQL}^2(1/K + K)\), con el acoplamiento \(K\) entre la luz y el movimiento de los espejos. Como \(1/K + K \ge 2\), \(S_h \ge h_\text{SQL}^2\) a cualquier frecuencia, sea cual sea la potencia: es el límite de Heisenberg de una medida continua de la posición de una masa libre.</p>
<h3>Compresión</h3>
<p>El vacío comprimido que se inyecta por el puerto oscuro tiene menos ruido en una cuadratura y más en la otra. Comprimir la cuadratura de fase baja el ruido de disparo pero sube el de la presión de radiación; girar el ángulo de compresión con la frecuencia en una cavidad de filtrado de 300 m (LIGO desde 2023) baja ambos. LIGO detecta unos 6 dB de compresión.</p>
<h3>Señal</h3>
<p>En la aproximación de fase estacionaria, el espectro de una espiral cae como \(f^{-7/6}\); la relación señal-ruido del filtro adaptado es \(\rho^2 = 4\int|\tilde h|^2/S_h\,df\). El gráfico compara \(2\sqrt f\,|\tilde h|\) con \(\sqrt{S_h}\), de modo que el área entre ambas curvas muestra dónde se recoge la señal.</p>
</div></div>` },
];
