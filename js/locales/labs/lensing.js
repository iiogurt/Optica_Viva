// Gravitational lensing: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: 'ae620186',
  de: r`<p>Masse lenkt Licht ab. Steht zwischen uns und einer ferneren Galaxie eine massereiche Galaxie, so wirkt sie wie eine riesige Linse, die nicht aus Glas besteht, sondern aus Schwerkraft. Sie kann die ferne Galaxie zu Bögen verzerren, sie in mehrere Bilder aufspalten oder, wenn beide genau hintereinander stehen, einen vollständigen Kreis aus ihr machen: einen <strong>Einsteinring</strong>.</p>
<p>Gravitationslinsen vergrößern auch. Astronominnen und Astronomen nutzen sie deshalb als natürliche Teleskope, um Galaxien zu sehen, die sonst zu lichtschwach wären. Und weil die Ablenkung nur von der Masse abhängt, wiegen sie Galaxien, samt ihrer unsichtbaren Dunklen Materie.</p>`,
  fr: r`<p>La masse dévie la lumière. Une galaxie massive placée entre nous et une galaxie plus lointaine agit comme une lentille géante, faite non pas de verre mais de gravité. Elle peut étirer la galaxie lointaine en arcs, la dédoubler en plusieurs images ou, quand les deux sont exactement alignées, en faire un cercle complet, un <strong>anneau d’Einstein</strong>.</p>
<p>Les lentilles gravitationnelles agrandissent aussi : les astronomes s’en servent comme de télescopes naturels pour voir des galaxies autrement trop faibles. Et comme la déviation ne dépend que de la masse, elles pèsent les galaxies, y compris leur matière noire invisible.</p>`,
  es: r`<p>La masa desvía la luz. Una galaxia masiva situada entre nosotros y otra más lejana actúa como una lente gigante, hecha no de vidrio, sino de gravedad. Puede estirar la galaxia lejana en arcos, dividirla en varias imágenes o, cuando las dos están alineadas con exactitud, convertirla en un círculo completo, un <strong>anillo de Einstein</strong>.</p>
<p>Las lentes gravitacionales también amplían, así que en astronomía se usan como telescopios naturales para ver galaxias que de otro modo serían demasiado débiles. Y como la desviación solo depende de la masa, sirven para pesar galaxias, incluida su materia oscura invisible.</p>` },
// try 1
{ of: 'cf9e87fe',
  de: r`Wähle das Modell <strong>Punktmasse</strong> und setze die Quelle genau hinter die Linse: Die Bögen schließen sich zu einem Einsteinring.`,
  fr: r`Choisissez le modèle <strong>Masse ponctuelle</strong> et placez la source juste derrière la lentille : les arcs se referment en un anneau d’Einstein.`,
  es: r`Elige el modelo <strong>Masa puntual</strong> y coloca la fuente justo detrás de la lente: los arcos se cierran en un anillo de Einstein.` },
// try 2
{ of: '72bb8d9b',
  de: r`Wechsle zu <strong>SIE + Scherung</strong> und verringere das <strong>Achsenverhältnis</strong>: Der Ring zerfällt in vier Bilder, ein Einsteinkreuz.`,
  fr: r`Passez à <strong>SIE + cisaillement</strong> et diminuez le <strong>Rapport des axes</strong> : l’anneau se brise en quatre images, une croix d’Einstein.`,
  es: r`Cambia a <strong>SIE + cizalla</strong> y baja la <strong>Razón de ejes</strong>: el anillo se rompe en cuatro imágenes, una cruz de Einstein.` },
// try 3
{ of: '9ad31d07',
  de: r`Rücke die <strong>Rotverschiebung der Linse</strong> näher an die der Quelle: Für denselben Einsteinradius ist jetzt viel mehr Masse nötig.`,
  fr: r`Rapprochez le <strong>Décalage vers le rouge de la lentille</strong> de celui de la source : le même rayon d’Einstein demande maintenant beaucoup plus de masse.`,
  es: r`Acerca el <strong>Corrimiento al rojo de la lente</strong> al de la fuente: el mismo radio de Einstein exige ahora mucha más masa.` },
// rule
{ of: 'a2ac42b6',
  de: r`\[\theta_E = \sqrt{\frac{4GM}{c^2}\,\frac{D_{ls}}{D_l D_s}}\]
<p>Der Einsteinradius \(\theta_E\) wächst mit der Quadratwurzel der Linsenmasse \(M\) und hängt von den Entfernungen zur Linse (\(D_l\)), zur Quelle (\(D_s\)) und zwischen beiden (\(D_{ls}\)) ab. Bei doppelter Masse wächst der Ring um den Faktor \(\sqrt2\). Steht die Linse bei der Rotverschiebung 0,3 und die Quelle bei 2, so umschließt ein Ring von 1,4″ etwa \(2{,}9 \times 10^{11}\) Sonnenmassen. Galaxien erzeugen Ringe von etwa 1″, Galaxienhaufen solche von einigen zehn Bogensekunden. Bilder erscheinen nahe \(\theta_E\) und werden am stärksten vergrößert, wenn die Quelle genau hinter der Linse steht.</p>`,
  fr: r`\[\theta_E = \sqrt{\frac{4GM}{c^2}\,\frac{D_{ls}}{D_l D_s}}\]
<p>Le rayon d’Einstein \(\theta_E\) croît comme la racine carrée de la masse \(M\) de la lentille et dépend des distances à la lentille (\(D_l\)), à la source (\(D_s\)) et entre les deux (\(D_{ls}\)). Doublez la masse et l’anneau grandit d’un facteur \(\sqrt2\). Avec la lentille à un décalage vers le rouge de 0,3 et la source à 2, un anneau de 1,4″ renferme environ \(2{,}9 \times 10^{11}\) masses solaires. Les galaxies forment des anneaux d’environ 1″, les amas de galaxies des anneaux de quelques dizaines de secondes d’arc. Les images apparaissent près de \(\theta_E\) et sont le plus amplifiées quand la source est juste derrière la lentille.</p>`,
  es: r`\[\theta_E = \sqrt{\frac{4GM}{c^2}\,\frac{D_{ls}}{D_l D_s}}\]
<p>El radio de Einstein \(\theta_E\) crece con la raíz cuadrada de la masa \(M\) de la lente y depende de las distancias a la lente (\(D_l\)), a la fuente (\(D_s\)) y entre ambas (\(D_{ls}\)). Si se duplica la masa, el anillo crece en un factor \(\sqrt2\). Con la lente a un corrimiento al rojo de 0,3 y la fuente a 2, un anillo de 1,4″ encierra unas \(2{,}9 \times 10^{11}\) masas solares. Las galaxias forman anillos de alrededor de 1″; los cúmulos de galaxias, de decenas de segundos de arco. Las imágenes aparecen cerca de \(\theta_E\) y se amplifican más cuando la fuente está justo detrás de la lente.</p>` },
// rule, limits
{ of: 'ad5ecd55',
  de: 'Für eine Punktmasse ist die Formel exakt, und bei jeder runden Linse liefert sie die vom Ring umschlossene Masse. Echte Galaxien sind ausgedehnt und elliptisch und stehen in Gruppen, die eine Scherung hinzufügen. Bildpositionen erfordern daher ein vollständiges Linsenmodell wie das hier verwendete SIE, und die Entfernungen hängen vom kosmologischen Modell ab.',
  fr: 'La formule est exacte pour une masse ponctuelle et, pour toute lentille ronde, elle donne la masse renfermée par l’anneau. Les vraies galaxies sont étendues et elliptiques, et elles se trouvent dans des groupes qui ajoutent du cisaillement : la position des images demande donc un modèle de lentille complet, comme le SIE utilisé ici, et les distances dépendent du modèle cosmologique.',
  es: 'La fórmula es exacta para una masa puntual, y para cualquier lente redonda da la masa encerrada por el anillo. Las galaxias reales son extensas y elípticas y están en grupos que añaden cizalla, así que las posiciones de las imágenes requieren un modelo de lente completo, como el SIE que se usa aquí, y las distancias dependen del modelo cosmológico.' },
// theory, title
{ of: 'a2b0cb84',
  de: 'Der Gravitationslinseneffekt als Optik',
  fr: 'Les lentilles gravitationnelles vues comme de l’optique',
  es: 'Las lentes gravitacionales como óptica' },
// theory
{ of: 'd1737ce7',
  de: r`<div class="theory-cols"><div>
<h3>Eine effektive Brechzahl</h3>
<p>In einem schwachen, statischen Gravitationspotential \(\Phi\ (|\Phi|\ll c^2)\) bewegt sich Licht aufgrund der Metrik wie durch ein Medium mit der Brechzahl \(n = 1 - 2\Phi/c^2 \ge 1\). Das Fermatsche Prinzip liefert dann die Ablenkung</p>
\[\hat{\boldsymbol\alpha} = \frac{2}{c^2}\int\nabla_\perp\Phi\,dl,\qquad \hat\alpha = \frac{4GM}{c^2b}\ \text{(Punktmasse)}.\]
<p>Das ist das Doppelte des Newtonschen Werts, wie Eddington 1919 bestätigte. Am Sonnenrand sind es 1,75″.</p>
<h3>Die Linsengleichung</h3>
<p>In der Näherung der dünnen Linse, mit den Winkeldurchmesserdistanzen \(D_l, D_s, D_{ls}\), ist eine Quelle an der Winkelposition \(\boldsymbol\beta\) an jedem \(\boldsymbol\theta\) zu sehen, das folgende Gleichung erfüllt:</p>
\[\boldsymbol\beta = \boldsymbol\theta - \boldsymbol\alpha(\boldsymbol\theta),\qquad \boldsymbol\alpha = \frac{D_{ls}}{D_s}\hat{\boldsymbol\alpha} = \nabla\psi,\]
<p>Dabei ist \(\psi\) das Linsenpotential (das projizierte \(\Phi\)). Die Abbildung von \(\boldsymbol\theta\) auf \(\boldsymbol\beta\) ist eindeutig, und das macht das <em>inverse Ray-Shooting</em> trivial. Jedes Bildpixel schlägt die Helligkeit der Quelle bei \(\boldsymbol\beta(\boldsymbol\theta)\) nach. Weil die Flächenhelligkeit erhalten bleibt (Satz von Liouville, das gravitative Gegenstück zur Invarianz der Strahldichte), ist das Bild photometrisch exakt. Es wird mit 2 × 2 Strahlen je Pixel in den Rechen-Workern berechnet oder, wo der Browser eine GPU anbietet (WebGPU), bei jeder Änderung von einem Compute-Shader in den Gerätepixeln der Zeichenfläche. Der Shader rechnet mit 32-Bit-Gleitkommazahlen. Seine Pixel stimmen auf eine von 255 Stufen mit denen der Worker überein, bis auf wenige auf den kritischen Kurven, wo die Vergrößerung die Rundungsfehler verstärkt.</p>
<h3>Einsteinradius</h3>
<p>Eine Quelle direkt hinter einer kreisförmigen Linse erscheint als Ring mit dem Radius</p>
\[\theta_E = \sqrt{\frac{4GM(<\theta_E)}{c^2}\frac{D_{ls}}{D_lD_s}},\qquad \theta_E^{SIS} = 4\pi\frac{\sigma_v^2}{c^2}\frac{D_{ls}}{D_s}.\]
<p>Die Entfernungen stammen hier aus einem flachen ΛCDM-Modell (\(H_0 = 70\), \(\Omega_m = 0{,}3\)), also ergibt θ_E die umschlossene Masse. So wiegt der Gravitationslinseneffekt Dunkle Materie.</p>
</div><div>
<h3>Vergrößerung, kritische Kurven und Kaustiken</h3>
<p>Die Jacobi-Matrix \(A_{ij} = \partial\beta_i/\partial\theta_j = \delta_{ij} - \partial_i\partial_j\psi\) ist die „Aberrationsmatrix“ der Gravitationslinse. Ihr isotroper Teil ist die Konvergenz \(\kappa\) (Fokussierung), ihr spurfreier Teil die Scherung \(\gamma\) (Astigmatismus). Die Vergrößerung ist \(\mu = 1/\det A = 1/[(1-\kappa)^2 - \gamma^2]\). Wo \(\det A = 0\) ist, liegen die <strong>kritischen Kurven</strong> (cyan), und ihre Bilder in der Quellebene sind die <strong>Kaustiken</strong> (bernsteinfarben). Immer wenn die Quelle eine Kaustik überquert, entsteht oder verschwindet ein Bildpaar. Innerhalb der rautenförmigen tangentialen Kaustik einer elliptischen Linse hat die Quelle fünf Bilder, eines davon verkleinert im Zentrum. Das ist die Anordnung des „Einsteinkreuzes“.</p>
<h3>Die 3-D-Ansicht</h3>
<p>Die Ansicht findet jedes Bild \(\boldsymbol\theta_i\) der Quellmitte, indem sie die Linsengleichung löst (Gittersuche nach Näherungslösungen, dann Newton-Verfahren mit der Jacobi-Matrix \(A\)). Sie zeichnet jeden Lichtweg als zwei gerade Abschnitte, die sich in der Linsenebene treffen. Entlang der Sichtlinie stehen die Ebenen in ihren <em>mitbewegten</em> Entfernungen \(\chi = (1+z)D_A\). In einem flachen Universum ist der Raum in mitbewegten Koordinaten euklidisch. Licht läuft dort also geradeaus, und es gilt \(\chi_s = \chi_l + \chi_{ls}\), was die Winkeldurchmesserdistanzen nicht erfüllen (jenseits von \(z \approx 1{,}6\) hat eine fernere Galaxie sogar ein kleineres \(D_A\)). Wegen \(D_{ls}/D_s = \chi_{ls}/\chi_s\) ist der Knick jedes gezeichneten Wegs genau die Ablenkung \(\hat\alpha\). Quer zur Sichtlinie sind alle Winkel mit 40 000 multipliziert, sonst wären Knicke von Bogensekunden über Gigaparsec hinweg unsichtbar. Der goldene Doppelkegel ist der Einsteinring: die Richtungen \(\theta_E\) vom Teleskop aus, die sich in der Quellebene auf der Achse wieder treffen.</p>
<h3>Verbindung zur gewöhnlichen Optik</h3>
<p>Gravitationslinsen haben extrem starke Aberrationen: Eine Punktmasse hat statt eines Brennpunkts nur eine Brennlinie, und ihre „sphärische Aberration“ ist unendlich. Kaustiken sind hier dieselben mathematischen Objekte wie die hellen Linien am Boden eines Schwimmbeckens oder die Kaustik in der Fokusansicht der <a href="#/raytracer">Strahlverfolgung</a>. Die Katastrophentheorie teilt sie in Falten und Spitzen ein.</p>
<h3>In der Praxis</h3>
<p>Haufenlinsen vergrößern Galaxien bei \(z>10\) für JWST um Faktoren von 10–100, etwa in den „gelinsten“ Feldern von Abell 2744 und MACS 0416. Zeitverzögerungen zwischen mehreren Bildern eines veränderlichen Quasars messen \(H_0\) (H0LiCOW, TDCOSMO). Der Mikrolinseneffekt durch Sterne weist Exoplaneten nach, und Euclid kartiert mit dem schwachen Gravitationslinseneffekt die Dunkle Materie statistisch über ein Drittel des Himmels.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Un indice de réfraction effectif</h3>
<p>Dans un potentiel gravitationnel faible et statique \(\Phi\ (|\Phi|\ll c^2)\), la métrique fait voyager la lumière comme à travers un milieu d’indice \(n = 1 - 2\Phi/c^2 \ge 1\). Le principe de Fermat donne alors la déviation</p>
\[\hat{\boldsymbol\alpha} = \frac{2}{c^2}\int\nabla_\perp\Phi\,dl,\qquad \hat\alpha = \frac{4GM}{c^2b}\ \text{(masse ponctuelle)}.\]
<p>C’est le double de la valeur newtonienne, comme Eddington l’a confirmé en 1919. Au bord du Soleil, elle vaut 1,75″.</p>
<h3>L’équation de la lentille</h3>
<p>Dans l’approximation de la lentille mince, avec les distances de diamètre angulaire \(D_l, D_s, D_{ls}\), une source à la position angulaire \(\boldsymbol\beta\) est vue en tout \(\boldsymbol\theta\) qui vérifie</p>
\[\boldsymbol\beta = \boldsymbol\theta - \boldsymbol\alpha(\boldsymbol\theta),\qquad \boldsymbol\alpha = \frac{D_{ls}}{D_s}\hat{\boldsymbol\alpha} = \nabla\psi,\]
<p>où \(\psi\) est le potentiel de lentille (le \(\Phi\) projeté). L’application de \(\boldsymbol\theta\) vers \(\boldsymbol\beta\) est univoque, ce qui rend trivial le <em>tir de rayons inverse</em>. Chaque pixel de l’image va chercher la luminosité de la source en \(\boldsymbol\beta(\boldsymbol\theta)\). Comme la brillance de surface se conserve (théorème de Liouville, l’analogue gravitationnel de l’invariance de la luminance), le rendu est photométriquement exact. Avec 2 × 2 rayons par pixel, il s’exécute dans les workers de calcul ou, si le navigateur donne accès à un GPU (WebGPU), dans un compute shader, aux pixels physiques du canevas et à chaque changement. Le shader calcule en virgule flottante sur 32 bits, et ses pixels coïncident avec ceux des workers à un niveau près sur 255, sauf quelques-uns sur les courbes critiques, où l’amplification accroît les erreurs d’arrondi.</p>
<h3>Rayon d’Einstein</h3>
<p>Une source située exactement derrière une lentille circulaire apparaît comme un anneau de rayon</p>
\[\theta_E = \sqrt{\frac{4GM(<\theta_E)}{c^2}\frac{D_{ls}}{D_lD_s}},\qquad \theta_E^{SIS} = 4\pi\frac{\sigma_v^2}{c^2}\frac{D_{ls}}{D_s}.\]
<p>Les distances viennent ici d’un modèle ΛCDM plat (\(H_0 = 70\), \(\Omega_m = 0{,}3\)), et θ_E donne donc la masse renfermée. C’est ainsi que l’effet de lentille pèse la matière noire.</p>
</div><div>
<h3>Amplification, courbes critiques et caustiques</h3>
<p>La jacobienne \(A_{ij} = \partial\beta_i/\partial\theta_j = \delta_{ij} - \partial_i\partial_j\psi\) est la « matrice d’aberration » de la lentille. Sa partie isotrope est la convergence \(\kappa\) (focalisation) et sa partie sans trace le cisaillement \(\gamma\) (astigmatisme). L’amplification vaut \(\mu = 1/\det A = 1/[(1-\kappa)^2 - \gamma^2]\). Là où \(\det A = 0\) se trouvent les <strong>courbes critiques</strong> (cyan), et leurs images dans le plan source sont les <strong>caustiques</strong> (ambre). Chaque fois que la source traverse une caustique, une paire d’images apparaît ou disparaît. À l’intérieur de la caustique tangentielle en losange d’une lentille elliptique, la source a cinq images, dont une, réduite, au centre. C’est la configuration de la « croix d’Einstein ».</p>
<h3>La vue 3-D</h3>
<p>La vue trouve chaque image \(\boldsymbol\theta_i\) du centre de la source en résolvant l’équation de la lentille (recherche de solutions approchées sur une grille, puis méthode de Newton avec la jacobienne \(A\)) et dessine chaque trajet de la lumière comme deux segments droits qui se rejoignent dans le plan de la lentille. Le long de la ligne de visée, les plans sont placés à leurs distances <em>comobiles</em> \(\chi = (1+z)D_A\). Dans un univers plat, l’espace est euclidien en coordonnées comobiles : la lumière y va en ligne droite et \(\chi_s = \chi_l + \chi_{ls}\), ce que les distances de diamètre angulaire ne vérifient pas (au-delà de \(z \approx 1{,}6\), une galaxie plus lointaine a même un \(D_A\) plus petit). Comme \(D_{ls}/D_s = \chi_{ls}/\chi_s\), le coude de chaque trajet dessiné est exactement la déviation \(\hat\alpha\). Perpendiculairement à la ligne de visée, tous les angles sont multipliés par 40 000, sans quoi des coudes de l’ordre de la seconde d’arc seraient invisibles sur des gigaparsecs. Le double cône doré est l’anneau d’Einstein : les directions \(\theta_E\) depuis le télescope, qui se referment sur l’axe dans le plan source.</p>
<h3>Lien avec l’optique ordinaire</h3>
<p>Les lentilles gravitationnelles ont des aberrations extrêmes : une masse ponctuelle a une ligne focale au lieu d’un foyer, et son « aberration sphérique » est infinie. Les caustiques sont ici les mêmes objets mathématiques que les lignes brillantes au fond d’une piscine, ou que la caustique de la vue du foyer dans le <a href="#/raytracer">tracé de rayons</a>. La théorie des catastrophes les classe en plis et en fronces.</p>
<h3>En pratique</h3>
<p>Les amas de galaxies amplifient pour le JWST des galaxies à \(z>10\) d’un facteur 10 à 100, comme dans les champs « lentillés » d’Abell 2744 et de MACS 0416. Les retards temporels entre les images multiples d’un quasar variable mesurent \(H_0\) (H0LiCOW, TDCOSMO). L’effet de microlentille gravitationnelle des étoiles révèle des exoplanètes, et les lentilles faibles d’Euclid cartographient statistiquement la matière noire sur un tiers du ciel.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Un índice de refracción efectivo</h3>
<p>En un potencial gravitatorio débil y estático \(\Phi\ (|\Phi|\ll c^2)\), la métrica hace que la luz viaje como a través de un medio de índice \(n = 1 - 2\Phi/c^2 \ge 1\). El principio de Fermat da entonces la desviación</p>
\[\hat{\boldsymbol\alpha} = \frac{2}{c^2}\int\nabla_\perp\Phi\,dl,\qquad \hat\alpha = \frac{4GM}{c^2b}\ \text{(masa puntual)}.\]
<p>Es el doble del valor newtoniano, como confirmó Eddington en 1919. En el borde del Sol vale 1,75″.</p>
<h3>La ecuación de la lente</h3>
<p>En la aproximación de lente delgada, con las distancias de diámetro angular \(D_l, D_s, D_{ls}\), una fuente en la posición angular \(\boldsymbol\beta\) se ve en todo \(\boldsymbol\theta\) que cumpla</p>
\[\boldsymbol\beta = \boldsymbol\theta - \boldsymbol\alpha(\boldsymbol\theta),\qquad \boldsymbol\alpha = \frac{D_{ls}}{D_s}\hat{\boldsymbol\alpha} = \nabla\psi,\]
<p>donde \(\psi\) es el potencial de lente (el \(\Phi\) proyectado). La aplicación de \(\boldsymbol\theta\) en \(\boldsymbol\beta\) es unívoca, lo que hace trivial el <em>trazado inverso de rayos</em>. Cada píxel de la imagen consulta el brillo de la fuente en \(\boldsymbol\beta(\boldsymbol\theta)\). Como el brillo superficial se conserva (teorema de Liouville, el análogo gravitatorio de la invariancia de la radiancia), el render es fotométricamente exacto. Con 2 × 2 rayos por píxel, se ejecuta en los workers de cálculo o, cuando el navegador ofrece una GPU (WebGPU), en un compute shader con los píxeles físicos del lienzo y en cada cambio. El shader usa coma flotante de 32 bits, y sus píxeles coinciden con los de los workers con una diferencia máxima de un nivel de 255, salvo unos pocos en las curvas críticas, donde la magnificación amplía el redondeo.</p>
<h3>Radio de Einstein</h3>
<p>Una fuente situada justo detrás de una lente circular aparece como un anillo de radio</p>
\[\theta_E = \sqrt{\frac{4GM(<\theta_E)}{c^2}\frac{D_{ls}}{D_lD_s}},\qquad \theta_E^{SIS} = 4\pi\frac{\sigma_v^2}{c^2}\frac{D_{ls}}{D_s}.\]
<p>Las distancias proceden aquí de un modelo ΛCDM plano (\(H_0 = 70\), \(\Omega_m = 0{,}3\)), así que θ_E da la masa encerrada. Así es como las lentes gravitacionales pesan la materia oscura.</p>
</div><div>
<h3>Magnificación, curvas críticas y cáusticas</h3>
<p>El jacobiano \(A_{ij} = \partial\beta_i/\partial\theta_j = \delta_{ij} - \partial_i\partial_j\psi\) es la «matriz de aberración» de la lente. Su parte isótropa es la convergencia \(\kappa\) (enfoque), y su parte sin traza, la cizalla \(\gamma\) (astigmatismo). La magnificación es \(\mu = 1/\det A = 1/[(1-\kappa)^2 - \gamma^2]\). Donde \(\det A = 0\) están las <strong>curvas críticas</strong> (cian), y sus imágenes en el plano fuente son las <strong>cáusticas</strong> (ámbar). Cada vez que la fuente cruza una cáustica, se crea o se destruye un par de imágenes. Dentro de la cáustica tangencial en forma de rombo de una lente elíptica, la fuente tiene cinco imágenes, una de ellas reducida en el centro. Es la configuración de la «cruz de Einstein».</p>
<h3>La vista 3-D</h3>
<p>La vista encuentra cada imagen \(\boldsymbol\theta_i\) del centro de la fuente resolviendo la ecuación de la lente (una búsqueda en rejilla de soluciones aproximadas y luego el método de Newton con el jacobiano \(A\)) y dibuja cada camino de la luz como dos tramos rectos que se unen en el plano de la lente. A lo largo de la línea de visión, los planos se sitúan a sus distancias <em>comóviles</em> \(\chi = (1+z)D_A\). En un universo plano, el espacio es euclídeo en coordenadas comóviles, así que en ellas la luz viaja en línea recta y \(\chi_s = \chi_l + \chi_{ls}\), algo que las distancias de diámetro angular no cumplen (más allá de \(z \approx 1{,}6\), una galaxia más lejana tiene incluso un \(D_A\) menor). Como \(D_{ls}/D_s = \chi_{ls}/\chi_s\), el quiebro de cada camino dibujado es exactamente la desviación \(\hat\alpha\). En sentido transversal a la línea de visión, todos los ángulos se multiplican por 40 000; si no, los quiebros de segundos de arco serían invisibles a lo largo de gigapársecs. El doble cono dorado es el anillo de Einstein: las direcciones \(\theta_E\) desde el telescopio, que se cierran sobre el eje en el plano fuente.</p>
<h3>Conexión con la óptica ordinaria</h3>
<p>Las lentes gravitacionales tienen aberraciones extremas: una masa puntual tiene una línea focal en lugar de un punto focal, y su «aberración esférica» es infinita. Las cáusticas son aquí los mismos objetos matemáticos que las líneas brillantes del fondo de una piscina o que la cáustica de la vista del foco en el <a href="#/raytracer">trazado de rayos</a>. La teoría de catástrofes las clasifica en pliegues y cúspides.</p>
<h3>En la práctica</h3>
<p>Los cúmulos amplifican para el JWST galaxias a \(z>10\) en factores de 10 a 100, como en los campos de Abell 2744 y MACS 0416, vistos a través de esas «lentes». Los retardos temporales entre las imágenes múltiples de un cuásar variable miden \(H_0\) (H0LiCOW, TDCOSMO). El efecto de microlente gravitatoria de las estrellas detecta exoplanetas, y las lentes débiles de Euclid cartografían estadísticamente la materia oscura en un tercio del cielo.</p>
</div></div>` },
];
