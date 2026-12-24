// Noise & exposure: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: 'b911d402',
  de: r`<p>Licht kommt in winzigen Paketen an, den Photonen, und sie treffen zufällig ein, wie Regentropfen auf dem Gehweg. Selbst bei völlig gleichmäßigem Licht fangen benachbarte Pixel leicht unterschiedlich viele davon auf. Diese Zufälligkeit heißt <strong>Schrotrauschen</strong>, und sie ist der Hauptgrund, warum Fotos bei wenig Licht körnig aussehen: Je weniger Photonen, desto größer die relative Streuung.</p>
<p>Die Elektronik der Kamera fügt eigenes Rauschen hinzu. Ein höherer ISO-Wert sammelt nicht mehr Licht. Er verstärkt nur das Signal; das hilft in den Schatten ein wenig gegen das elektronische Rauschen, lässt aber helle Bereiche früher ausbrennen. Wirklich hilft nur mehr Licht, durch eine weitere Blendenöffnung oder eine längere Belichtung.</p>`,
  fr: r`<p>La lumière arrive en minuscules paquets, les photons, et ils arrivent au hasard, comme des gouttes de pluie sur un trottoir. Même sous un éclairage parfaitement uniforme, des pixels voisins en reçoivent des nombres légèrement différents. Ce hasard est le <strong>bruit de photons</strong>, et c’est la principale raison pour laquelle les photos prises en faible lumière paraissent granuleuses : moins il y a de photons, plus la dispersion relative est grande.</p>
<p>L’électronique de l’appareil ajoute son propre bruit. Augmenter l’ISO ne recueille pas plus de lumière ; cela amplifie seulement le signal, ce qui aide un peu contre le bruit électronique dans les ombres, mais fait saturer plus tôt les zones claires. Le vrai remède, c’est davantage de lumière, par une ouverture plus grande ou une exposition plus longue.</p>`,
  es: r`<p>La luz llega en paquetes diminutos, los fotones, y llegan al azar, como gotas de lluvia sobre una acera. Incluso con una luz perfectamente uniforme, los píxeles vecinos reciben cantidades algo distintas. Ese azar es el <strong>ruido de disparo</strong>, y es la razón principal de que las fotos hechas con poca luz se vean granuladas: cuantos menos fotones, mayor es la dispersión relativa.</p>
<p>La electrónica de la cámara añade su propio ruido. Subir el ISO no recoge más luz; solo amplifica la señal, lo que ayuda un poco contra el ruido electrónico en las sombras, pero hace que las zonas claras se saturen antes. El verdadero remedio es más luz, con una apertura más grande o una exposición más larga.</p>` },
// try 1
{ of: '4c5770db',
  de: 'Stelle die Helligkeit der Szene auf eine nächtliche Straße und erhöhe den ISO-Wert, wobei das Aufhellen in der Nachbearbeitung eingeschaltet ist: Das Rauschen wird erst geringer, dann bessert es sich nicht mehr.',
  fr: 'Réglez la luminosité de la scène sur une rue de nuit et augmentez l’ISO, l’éclaircissement en post-traitement étant activé : le bruit diminue d’abord, puis cesse de s’améliorer.',
  es: 'Pon el brillo de la escena en una calle de noche y sube el ISO, con el aclarado en edición activado: el ruido mejora al principio y luego deja de mejorar.' },
// try 2
{ of: 'e8435bd0',
  de: r`Öffne die Blende auf <strong>f/1,4</strong> oder belichte länger, statt den ISO-Wert zu erhöhen: Jetzt geht das Rauschen wirklich zurück.`,
  fr: r`Au lieu d’augmenter l’ISO, ouvrez à <strong>f/1,4</strong> ou allongez le temps de pose : cette fois, le bruit diminue vraiment.`,
  es: r`En lugar de subir el ISO, abre la apertura a <strong>f/1,4</strong> o alarga el tiempo de obturación: ahora el ruido baja de verdad.` },
// try 3
{ of: 'ea35a048',
  de: r`Vergleiche bei gleichen Einstellungen <strong>Vollformat</strong> mit dem Sensor der <strong>Handy</strong>-Kamera: Die kleineren Pixel fangen viel weniger Photonen auf.`,
  fr: r`Comparez le <strong>plein format</strong> avec le capteur du <strong>téléphone</strong>, aux mêmes réglages : les pixels plus petits reçoivent bien moins de photons.`,
  es: r`Compara el <strong>formato completo</strong> con el sensor del <strong>móvil</strong> con los mismos ajustes: los píxeles más pequeños reciben muchos menos fotones.` },
// rule
{ of: '09a911ac',
  de: r`\[\mathrm{SNR} = \sqrt{n}\]
<p>Bei \(n\) gesammelten Photonen beträgt das Schrotrauschen \(\sqrt n\). Das Signal-Rausch-Verhältnis (SNR) ist also \(\sqrt n\), solange das elektronische Rauschen kleiner ist. 100 Photonen ergeben ein SNR von 10, das sieht verrauscht aus; 10 000 ergeben 100, das sieht sauber aus. Jede zusätzliche Blendenstufe Licht verdoppelt \(n\) und verbessert das SNR um 41 %. Ein Pixel mit der vierfachen Fläche sammelt viermal so viele Photonen und verdoppelt es.</p>`,
  fr: r`\[\mathrm{SNR} = \sqrt{n}\]
<p>Avec \(n\) photons recueillis, le bruit de photons vaut \(\sqrt n\) ; le rapport signal sur bruit (RSB, noté SNR dans les formules) vaut donc \(\sqrt n\) tant que le bruit électronique est plus faible. 100 photons donnent un RSB de 10, ce qui paraît bruité ; 10 000 donnent 100, ce qui paraît propre. Chaque cran de lumière en plus double \(n\) et améliore le RSB de 41 %, et un pixel quatre fois plus grand en surface recueille quatre fois plus de photons, ce qui double le RSB.</p>`,
  es: r`\[\mathrm{SNR} = \sqrt{n}\]
<p>Con \(n\) fotones recogidos, el ruido de disparo es \(\sqrt n\), así que la relación señal-ruido (SNR) es \(\sqrt n\) mientras el ruido electrónico sea menor. 100 fotones dan una SNR de 10, que se ve ruidosa; 10 000 dan 100, que se ve limpia. Cada paso más de luz duplica \(n\) y mejora la SNR un 41 %, y un píxel con cuatro veces más superficie recoge cuatro veces más fotones, lo que la duplica.</p>` },
// rule, limits
{ of: '2927ffee',
  de: r`In tiefen Schatten kommt zum Schrotrauschen das Ausleserauschen \(\sigma_r\) der Elektronik hinzu, \(\mathrm{SNR} = n/\sqrt{n + \sigma_r^2}\), und in hellen Bereichen begrenzt das Fassungsvermögen des Pixels (Full-Well-Kapazität) \(n\). Bei langen Belichtungen spielen auch das Festmusterrauschen und der Dunkelstrom eine Rolle.`,
  fr: r`Dans les ombres profondes, le bruit de lecture \(\sigma_r\) de l’électronique s’ajoute au bruit de photons, \(\mathrm{SNR} = n/\sqrt{n + \sigma_r^2}\), et dans les zones claires la capacité du pixel (capacité de puits) plafonne \(n\). Le bruit à motif fixe et le courant d’obscurité comptent dans les longues poses.`,
  es: r`En las sombras profundas, el ruido de lectura \(\sigma_r\) de la electrónica se suma al ruido de disparo, \(\mathrm{SNR} = n/\sqrt{n + \sigma_r^2}\), y en las zonas claras la capacidad del píxel (pozo lleno) limita \(n\). El ruido de patrón fijo y la corriente de oscuridad importan en las exposiciones largas.` },
// theory, title
{ of: '4a54a8d7',
  de: 'Das Photonentransfer-Modell',
  fr: 'Le modèle du transfert photonique',
  es: 'El modelo de transferencia fotónica' },
// theory
{ of: 'dbe1f3fc',
  de: r`<div class="theory-cols"><div>
<h3>Von der Szene zu den Elektronen</h3>
<p>Ein Belichtungsmesser für Objektmessung mit der Kalibrierkonstante \(K = 12{,}5\ \text{cd/m}^2\) verknüpft die Leuchtdichte der Szene mit dem Lichtwert über \(L = K\,2^{EV}/100\), bezogen auf 18-%-Grau. Die Kameragleichung liefert daraus die Beleuchtungsstärke in der Bildebene, und die mittlere Zahl der Photoelektronen pro Pixel ist</p>
\[\bar n = \frac{\pi T L}{4N^2}\,t\;A_\text{px}\;\Phi_\gamma\;\eta,\]
<p>mit \(\Phi_\gamma\approx1{,}2\times10^4\) Photonen \(\text{lx}^{-1}\text{s}^{-1}\mu\text{m}^{-2}\) für Tageslicht zwischen 400 und 700 nm und der Quanteneffizienz \(\eta\approx0{,}5\). Das Eintreffen der Photonen ist ein Poisson-Prozess, die Varianz ist also gleich dem Mittelwert. Dieses Schrotrauschen ist eine Eigenschaft des Lichts, nicht des Sensors.</p>
<h3>Die Rauschbilanz</h3>
\[\sigma^2 = \underbrace{\bar n}_\text{shot} + \underbrace{Dt}_\text{dark} + \underbrace{\sigma_r^2}_\text{read} + \underbrace{(P\bar n)^2}_\text{PRNU} + \underbrace{q^2/12}_\text{quantisation}.\]
<p>In doppelt logarithmischer Auftragung (der <em>Photonentransferkurve</em> nach Janesick) steigt das SNR mit der Steigung 1, wo das Ausleserauschen überwiegt, und mit der Steigung ½, wo das Schrotrauschen überwiegt. Es flacht bei \(1/P\) ab, wo die Verstärkungsunterschiede von Pixel zu Pixel überwiegen, bis die Full-Well-Kapazität erreicht ist und das Signal abgeschnitten wird.</p>
</div><div>
<h3>Was ISO wirklich bewirkt</h3>
<p>ISO ist eine analoge Verstärkung, die <em>hinter</em> der Photodiode ansetzt; an der Zahl der Photonen ändert sie nichts. Das Ausleserauschen hat zwei Anteile: einen Anteil vor dem Verstärker, \(\sigma_\text{pre}\), gegen den ISO nichts ausrichtet, und das nachgelagerte Rauschen des A/D-Wandlers, \(\sigma_\text{post}\), das auf den Eingang zurückgerechnet mit der Verstärkung abnimmt:</p>
\[\sigma_r(g) = \sqrt{\sigma_\text{pre}^2 + (\sigma_\text{post}/g)^2}.\]
<p>Ein höherer ISO-Wert senkt daher zunächst das auf den Eingang bezogene Ausleserauschen. Sobald \(\sigma_\text{post}/g \ll \sigma_\text{pre}\) gilt, ist der Sensor <em>ISO-invariant</em>: Bei niedrigem ISO-Wert unterzubelichten und später aufzuhellen liefert dasselbe Ergebnis, mit mehr Reserve in den Lichtern. Jede Verdopplung des ISO-Werts halbiert die Sättigungsgrenze, sodass der Dynamikumfang in diesem Bereich um etwa 1 EV pro Stufe sinkt.</p>
<h3>Warum die Sensorgröße zählt</h3>
<p>Bei gleicher Blendenzahl und Belichtungszeit sammelt ein größeres Pixel proportional mehr Photonen. Pro Flächeneinheit des Bildes sammeln alle Sensoren bei gleicher Belichtung dieselbe Photonendichte; das SNR des gesamten Bildes wächst daher mit \(\sqrt{\text{Fläche}}\) (siehe <a href="#/sensor">Sensorgröße</a>).</p>
<h3>Astronomie</h3>
<p>Wissenschaftliche CCDs und CMOS-Sensoren erreichen ein Ausleserauschen unter 1 e⁻ (EMCCDs und qCMOS effektiv 0,3 e⁻) und gekühlt einen Dunkelstrom um \(10^{-3}\ e^-/\text{s}\). Die HgCdTe-Arrays des JWST nutzen das Up-the-Ramp-Verfahren: Jedes Pixel wird während einer Belichtung viele Male zerstörungsfrei ausgelesen, um das Ausleserauschen zu drücken und Treffer kosmischer Strahlung zu verwerfen. Lange Belichtungen lichtschwacher Galaxien sind durch den Himmelshintergrund begrenzt; dort wächst das SNR nur mit \(\sqrt{t}\).</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>De la scène aux électrons</h3>
<p>Un posemètre en lumière réfléchie de constante d’étalonnage \(K = 12{,}5\ \text{cd/m}^2\) relie la luminance de la scène à l’indice de lumination par \(L = K\,2^{EV}/100\), pour un gris à 18 %. L’équation de l’appareil photo donne ensuite l’éclairement dans le plan image, et le nombre moyen de photoélectrons par pixel est</p>
\[\bar n = \frac{\pi T L}{4N^2}\,t\;A_\text{px}\;\Phi_\gamma\;\eta,\]
<p>avec \(\Phi_\gamma\approx1{,}2\times10^4\) photons \(\text{lx}^{-1}\text{s}^{-1}\mu\text{m}^{-2}\) pour la lumière du jour entre 400 et 700 nm, et une efficacité quantique \(\eta\approx0{,}5\). L’arrivée des photons est un processus de Poisson : la variance est égale à la moyenne. Ce bruit de photons est une propriété de la lumière, non du capteur.</p>
<h3>Le bilan de bruit</h3>
\[\sigma^2 = \underbrace{\bar n}_\text{shot} + \underbrace{Dt}_\text{dark} + \underbrace{\sigma_r^2}_\text{read} + \underbrace{(P\bar n)^2}_\text{PRNU} + \underbrace{q^2/12}_\text{quantisation}.\]
<p>Tracé en échelle log-log (la <em>courbe de transfert photonique</em> de Janesick), le RSB croît avec une pente 1 là où domine le bruit de lecture, avec une pente ½ là où domine le bruit de photons, et plafonne à \(1/P\) là où domine la variation de gain d’un pixel à l’autre, jusqu’à la saturation du puits.</p>
</div><div>
<h3>Ce que fait vraiment l’ISO</h3>
<p>L’ISO est un gain analogique appliqué <em>après</em> la photodiode ; il ne change donc pas le nombre de photons. Le bruit de lecture a deux composantes : l’une avant l’amplificateur, \(\sigma_\text{pre}\), contre laquelle l’ISO ne peut rien, et l’autre en aval, le bruit du convertisseur analogique-numérique \(\sigma_\text{post}\), que le gain réduit quand on le ramène à l’entrée :</p>
\[\sigma_r(g) = \sqrt{\sigma_\text{pre}^2 + (\sigma_\text{post}/g)^2}.\]
<p>Augmenter l’ISO abaisse donc d’abord le bruit de lecture ramené à l’entrée. Dès que \(\sigma_\text{post}/g \ll \sigma_\text{pre}\), le capteur est <em>ISO-invariant</em> : sous-exposer à bas ISO puis éclaircir donne le même résultat, avec plus de marge dans les hautes lumières. Chaque doublement de l’ISO divise par deux le seuil de saturation ; dans ce régime, la plage dynamique perd donc environ 1 IL par cran.</p>
<h3>Pourquoi la taille du capteur compte</h3>
<p>À nombre d’ouverture et temps de pose égaux, un pixel plus grand recueille proportionnellement plus de photons. Par unité de surface d’image, tous les capteurs reçoivent à exposition égale la même densité de photons ; le RSB de l’image entière varie donc comme \(\sqrt{\text{surface}}\) (voir <a href="#/sensor">Taille du capteur</a>).</p>
<h3>Astronomie</h3>
<p>Les CCD et les capteurs CMOS scientifiques atteignent un bruit de lecture inférieur à 1 e⁻ (0,3 e⁻ effectif pour les EMCCD et les qCMOS) et, refroidis, un courant d’obscurité d’environ \(10^{-3}\ e^-/\text{s}\). Les matrices HgCdTe du JWST utilisent l’échantillonnage en rampe (« up-the-ramp ») : chaque pixel est lu de nombreuses fois sans destruction pendant la pose, afin de réduire le bruit de lecture et de rejeter les impacts de rayons cosmiques. Les longues poses de galaxies faibles sont limitées par le fond de ciel, régime où le RSB ne croît que comme \(\sqrt{t}\).</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>De la escena a los electrones</h3>
<p>Un fotómetro de luz reflejada con constante de calibración \(K = 12{,}5\ \text{cd/m}^2\) relaciona la luminancia de la escena con el valor de exposición mediante \(L = K\,2^{EV}/100\), para un gris del 18 %. La ecuación de la cámara da entonces la iluminancia en el plano imagen, y el número medio de fotoelectrones por píxel es</p>
\[\bar n = \frac{\pi T L}{4N^2}\,t\;A_\text{px}\;\Phi_\gamma\;\eta,\]
<p>con \(\Phi_\gamma\approx1{,}2\times10^4\) fotones \(\text{lx}^{-1}\text{s}^{-1}\mu\text{m}^{-2}\) para luz diurna entre 400 y 700 nm, y una eficiencia cuántica \(\eta\approx0{,}5\). La llegada de los fotones es un proceso de Poisson, así que la varianza es igual a la media. Este ruido de disparo es una propiedad de la luz, no del sensor.</p>
<h3>El balance de ruido</h3>
\[\sigma^2 = \underbrace{\bar n}_\text{shot} + \underbrace{Dt}_\text{dark} + \underbrace{\sigma_r^2}_\text{read} + \underbrace{(P\bar n)^2}_\text{PRNU} + \underbrace{q^2/12}_\text{quantisation}.\]
<p>En ejes log-log (la <em>curva de transferencia fotónica</em> de Janesick), la SNR sube con pendiente 1 donde domina el ruido de lectura, con pendiente ½ donde domina el ruido de disparo, y se aplana en \(1/P\) donde domina la variación de ganancia de un píxel a otro, hasta que el pozo se llena y la señal se satura.</p>
</div><div>
<h3>Qué hace realmente el ISO</h3>
<p>El ISO es una ganancia analógica que se aplica <em>después</em> del fotodiodo, así que no cambia el número de fotones. El ruido de lectura tiene dos partes: una anterior al amplificador, \(\sigma_\text{pre}\), contra la que el ISO no puede nada, y el ruido posterior del convertidor analógico-digital, \(\sigma_\text{post}\), que la ganancia reduce al referirlo a la entrada:</p>
\[\sigma_r(g) = \sqrt{\sigma_\text{pre}^2 + (\sigma_\text{post}/g)^2}.\]
<p>Por eso, subir el ISO reduce al principio el ruido de lectura referido a la entrada. Una vez que \(\sigma_\text{post}/g \ll \sigma_\text{pre}\), el sensor es <em>ISO-invariante</em>: subexponer a ISO bajo y aclarar después da el mismo resultado, con más margen en las altas luces. Cada duplicación del ISO reduce a la mitad el punto de saturación, de modo que en ese régimen el rango dinámico baja alrededor de 1 EV por paso.</p>
<h3>Por qué importa el tamaño del sensor</h3>
<p>Con igual número f y tiempo de obturación, un píxel más grande recoge proporcionalmente más fotones. Por unidad de superficie de imagen, todos los sensores con igual exposición reciben la misma densidad de fotones, así que la SNR de la imagen completa varía como \(\sqrt{\text{superficie}}\) (véase <a href="#/sensor">Tamaño del sensor</a>).</p>
<h3>Astronomía</h3>
<p>Los CCD y los sensores CMOS científicos alcanzan un ruido de lectura inferior a 1 e⁻ (los EMCCD y los qCMOS, 0,3 e⁻ efectivos) y, refrigerados, una corriente de oscuridad de alrededor de \(10^{-3}\ e^-/\text{s}\). Las matrices de HgCdTe del JWST emplean el muestreo en rampa («up-the-ramp»): cada píxel se lee muchas veces de forma no destructiva durante una exposición, para reducir el ruido de lectura y descartar los impactos de rayos cósmicos. Las exposiciones largas de galaxias débiles están limitadas por el fondo del cielo, régimen en el que la SNR solo crece como \(\sqrt{t}\).</p>
</div></div>` },
// check, question
{ of: '6c24a1be',
  de: 'Ein Foto aus einem dunklen Raum bei ISO 6400 ist verrauscht. Was ist die Hauptursache des Rauschens?',
  fr: 'Une photo prise dans une pièce sombre à ISO 6400 est bruitée. Quelle est la cause principale du bruit ?',
  es: 'Una foto hecha en una habitación oscura a ISO 6400 tiene ruido. ¿Cuál es la causa principal?' },
// check, option 1
{ of: '80df9b65',
  de: 'Die hohe ISO-Einstellung fügt Rauschen hinzu',
  fr: 'Le réglage ISO élevé ajoute du bruit',
  es: 'El ajuste de ISO alto añade ruido' },
// check, option 2
{ of: '90882643',
  de: 'Zu wenige Photonen haben jedes Pixel erreicht',
  fr: 'Trop peu de photons ont atteint chaque pixel',
  es: 'Llegaron muy pocos fotones a cada píxel' },
// check, option 3
{ of: '487728bc',
  de: 'Der Sensor erwärmt sich bei hohem ISO-Wert',
  fr: 'Le capteur chauffe à ISO élevé',
  es: 'El sensor se calienta con un ISO alto' },
// check, why
{ of: '7984e23c',
  de: 'Licht kommt als Photonen an, und zwar zufällig. Je weniger es sind, desto größer ist die relative Streuung. Der hohe ISO-Wert verstärkt nur ein schwaches Signal, das bereits verrauscht ist. Bei gleicher Belichtungszeit und Blende sieht ein Bild mit niedrigem ISO-Wert, das später aufgehellt wird, auf modernen Sensoren etwa genauso verrauscht aus.',
  fr: 'La lumière arrive sous forme de photons, au hasard, et moins il y en a, plus la dispersion relative est grande. L’ISO élevé ne fait qu’amplifier un signal faible, déjà bruité ; avec le même temps de pose et la même ouverture, une image prise à bas ISO puis éclaircie paraît à peu près aussi bruitée sur les capteurs modernes.',
  es: 'La luz llega en forma de fotones, al azar, y cuantos menos hay, mayor es la dispersión relativa. El ISO alto solo amplifica una señal débil que ya tiene ruido; con el mismo tiempo de obturación y la misma apertura, una foto a ISO bajo aclarada después se ve más o menos igual de ruidosa en los sensores modernos.' },
];
