// Imaging a black hole: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: '794eac8b',
  de: r`<p>Ein Schwarzes Loch lenkt Licht so stark ab, dass Licht, das nahe daran vorbeikommt, es umrunden kann oder hineinfällt und nie wieder herauskommt. Aus großer Ferne gesehen wirft es einen dunklen „Schatten“ auf das leuchtende Gas, das es umkreist. Dieser Schatten ist etwa zweieinhalbmal so breit wie der Rand des Lochs.</p>
<p>Das Gas ist so heiß, dass es leuchtet, und es bewegt sich mit einem großen Bruchteil der Lichtgeschwindigkeit. Darum sieht die Seite heller aus, die auf uns zukommt. Licht vom Gas hinter dem Loch wird darüber und darunter herumgelenkt, sodass wir auch die Rückseite der Scheibe sehen. Um das in Wirklichkeit zu sehen, braucht man ein Teleskop, so groß wie die Erde: das Event Horizon Telescope.</p>`,
  fr: r`<p>Un trou noir dévie la lumière si fortement que celle qui passe tout près peut en faire le tour, ou y tomber et ne jamais ressortir. Vu de très loin, il projette une « ombre » sur le gaz lumineux qui tourbillonne autour de lui, environ deux fois et demie plus large que le bord du trou.</p>
<p>Le gaz est si chaud qu’il brille, et il se déplace à une fraction importante de la vitesse de la lumière : le côté qui vient vers nous paraît donc plus lumineux. La lumière du gaz situé derrière le trou est courbée par-dessus et par-dessous, si bien que nous voyons aussi l’arrière du disque. Pour voir cela en vrai, il faut un télescope aussi grand que la Terre : l’Event Horizon Telescope.</p>`,
  es: r`<p>Un agujero negro desvía la luz con tanta fuerza que la que pasa cerca puede dar vueltas a su alrededor, o caer dentro y no salir nunca. Visto desde muy lejos, proyecta una «sombra» oscura sobre el gas brillante que gira a su alrededor, unas dos veces y media más ancha que el borde del agujero.</p>
<p>El gas está tan caliente que brilla, y se mueve a una gran fracción de la velocidad de la luz, así que el lado que viene hacia nosotros se ve más brillante. La luz del gas que está detrás del agujero se curva por encima y por debajo de él, de modo que vemos también la parte trasera del disco. Para verlo de verdad hace falta un telescopio tan grande como la Tierra: el Event Horizon Telescope.</p>` },
// try 1
{ of: '1518eb38',
  de: r`Kippe die Scheibe mit <strong>Inklination</strong> von 10° auf 85°: Ihre Rückseite scheint über und unter dem Schatten aufzusteigen.`,
  fr: r`Inclinez le disque avec <strong>Inclinaison</strong>, de 10° à 85° : le côté éloigné du disque semble s’élever au-dessus et au-dessous de l’ombre.`,
  es: r`Inclina el disco con <strong>Inclinación</strong> de 10° a 85°: el lado lejano del disco parece alzarse por encima y por debajo de la sombra.` },
// try 2
{ of: 'cd1b912c',
  de: r`Stelle <strong>Bilder</strong> auf <strong>Nur direktes Bild</strong>: Der dünne helle Ring um den Schatten verschwindet. Welches Licht hat ihn erzeugt?`,
  fr: r`Réglez <strong>Images</strong> sur <strong>Image directe seulement</strong> : le mince anneau brillant autour de l’ombre disparaît. Quelle lumière le formait ?`,
  es: r`Pon <strong>Imágenes</strong> en <strong>Solo la imagen directa</strong>: el fino anillo brillante que rodea la sombra desaparece. ¿Qué luz lo formaba?` },
// try 3
{ of: 'ae6d913b',
  de: 'Rate zuerst und prüfe dann: Sieht der Schatten von Sgr A*, der 1600-mal weniger Masse hat als M87*, von der Erde aus größer oder kleiner aus?',
  fr: 'Devinez, puis vérifiez : l’ombre de Sgr A*, 1600 fois moins massif que M87*, paraît-elle plus grande ou plus petite depuis la Terre ?',
  es: 'Predice y luego comprueba: la sombra de Sgr A*, 1600 veces menos masivo que M87*, ¿se ve más grande o más pequeña desde la Tierra?' },
// rule
{ of: 'f11682f3',
  de: r`\[\theta_\text{shadow} = 2\sqrt{27}\,\frac{GM}{c^2D}\]
<p>Licht, das ein Schwarzes Loch der Masse \(M\) näher als \(b_c = 3\sqrt3\,GM/c^2\) passiert, fällt hinein. Vor leuchtendem Gas zeigt ein Schwarzes Loch daher eine dunkle Scheibe, deren Radius das \(\sqrt{27} \approx 5{,}2\)-Fache seines Gravitationsradius beträgt. Bei M87* (6,5 Milliarden Sonnenmassen, 16,8 Mpc entfernt) sind das 40 µas: so groß wie ein Donut auf dem Mond, von der Erde aus gesehen.</p>`,
  fr: r`\[\theta_\text{shadow} = 2\sqrt{27}\,\frac{GM}{c^2D}\]
<p>La lumière qui passe à moins de \(b_c = 3\sqrt3\,GM/c^2\) d’un trou noir de masse \(M\) y tombe : devant un gaz lumineux, un trou noir montre donc un disque sombre dont le rayon vaut \(\sqrt{27} \approx 5{,}2\) fois son rayon gravitationnel. Pour M87* (6,5 milliards de masses solaires, à 16,8 Mpc), cela fait 40 µas : la taille d’un donut posé sur la Lune, vu de la Terre.</p>`,
  es: r`\[\theta_\text{shadow} = 2\sqrt{27}\,\frac{GM}{c^2D}\]
<p>La luz que pasa a menos de \(b_c = 3\sqrt3\,GM/c^2\) de un agujero negro de masa \(M\) cae en él, así que, ante un gas brillante, un agujero negro muestra un disco oscuro cuyo radio es \(\sqrt{27} \approx 5{,}2\) veces su radio gravitacional. Para M87* (6500 millones de masas solares, a 16,8 Mpc) son 40 µas: el tamaño de un dónut en la Luna visto desde la Tierra.</p>` },
// rule, limits
{ of: '2a40777e',
  de: 'Exakt für ein nicht rotierendes (Schwarzschildsches) Schwarzes Loch, aus großer Ferne gesehen. Rotation flacht den Schatten ab und verschiebt ihn um einige Prozent, der helle Ring liegt knapp außerhalb des Schattenrands (das EHT maß 42 ± 3 µas für M87*), und die wirkliche Strahlung kommt aus einer dicken, turbulenten Strömung und nicht aus einer dünnen Scheibe.',
  fr: 'Exact pour un trou noir sans rotation (de Schwarzschild) vu de très loin. La rotation aplatit et décale l’ombre de quelques pour cent, l’anneau brillant se situe légèrement à l’extérieur du bord de l’ombre (l’EHT a mesuré 42 ± 3 µas pour M87*), et l’émission réelle vient d’un écoulement épais et turbulent plutôt que d’un disque mince.',
  es: 'Exacto para un agujero negro sin rotación (de Schwarzschild) visto desde muy lejos. La rotación aplana y desplaza la sombra en unos pocos por ciento, el anillo brillante queda ligeramente por fuera del borde de la sombra (el EHT midió 42 ± 3 µas para M87*), y la emisión real procede de un flujo grueso y turbulento, no de un disco delgado.' },
// theory, title
{ of: 'f161a3ab',
  de: 'Licht nahe einem Schwarzen Loch',
  fr: 'La lumière près d’un trou noir',
  es: 'La luz cerca de un agujero negro' },
// theory
{ of: '69ca09fb',
  de: r`<div class="theory-cols"><div>
<h3>Photonenbahnen</h3>
<p>Außerhalb einer nicht rotierenden Masse \(M\) (Schwarzschild-Metrik; im Folgenden \(G = c = M = 1\)) bewegt sich ein Photon in einer Ebene. Mit \(u = 1/r\) gehorcht seine Bahn</p>
\[\frac{d^2u}{d\varphi^2} + u = 3u^2,\qquad \left(\frac{du}{d\varphi}\right)^2 = \frac{1}{b^2} - u^2 + 2u^3,\]
<p>Dabei ist \(b\) der Stoßparameter, also der seitliche Abstand des Photons vom Loch, wie ihn der ferne Beobachter sieht. In großer Entfernung ist der Term \(3u^2\) winzig, und die Ablenkung beträgt \(4M/b\), doppelt so viel wie nach Newton. Bei \(r = 3M\) kann Licht umlaufen (die Photonensphäre). Photonen mit \(b < 3\sqrt3\,M\) stürzen spiralförmig hinein, solche knapp darüber laufen mehrmals herum, bevor sie entkommen. Das Labor integriert die Bahn mit dem Runge-Kutta-Verfahren vierter Ordnung in \(\varphi\) (Schrittweite 0,004 rad) für rund 1100 Stoßparameter, am dichtesten nahe \(3\sqrt3\), und prüft die Ablenkung im schwachen Feld \(4/b + 15\pi/(4b^2) + 128/(3b^3)\) sowie die Einfangschwelle.</p>
<h3>Eine Scheibe abbilden</h3>
<p>Nach Luminet (1979) ist jedes Pixel des Bildes ein Strahl, der vom Beobachter aus zurückverfolgt wird, mit einem Stoßparameter \(b\) und einer Richtung am Himmel. Seine Bahnebene schneidet die Scheibenebene in einer Geraden, also durchquert der Strahl die Scheibe bei \(\varphi = \varphi_0, \varphi_0 + \pi, \dots\): Die erste Durchquerung ergibt das direkte Bild, die nächste das gelinste Bild der Scheibenrückseite, und die folgenden bilden den dünnen Photonenring. Die erste Durchquerung zwischen \(r = 6M\) (der innersten stabilen Kreisbahn) und dem Außenrand leuchtet. Die Bahnen hängen nur von \(b\) ab und werden deshalb ein einziges Mal für 1131 Stoßparameter tabelliert. Das Bild kostet dann wenig je Pixel: In den Rechen-Workern entsteht ein schnelles Bild, während sich die Regler bewegen, und eines in den Gerätepixeln der Zeichenfläche mit 2 × 2 Strahlen, sobald sie ruhen. Wo der Browser eine GPU anbietet (WebGPU), liest ein Compute-Shader dieselbe Tabelle und zeichnet bei jeder Änderung das volle Bild mit 32-Bit-Gleitkommazahlen; es stimmt mit dem Bild der Worker auf \(10^{-6}\) überein.</p>
</div><div>
<h3>Helligkeit: Rotverschiebung und Beaming</h3>
<p>Die Scheibe strahlt den Page-Thorne-Fluss \(F(r)\) einer dünnen Scheibe um ein Schwarzschild-Loch ab. Gas auf Kreisbahnen läuft mit \(\Omega = r^{-3/2}\) um. Ein Photon mit dem Drehimpuls \(\lambda\) um die Scheibenachse erreicht uns mit dem Frequenzverhältnis \(g = 1/[u^t(1 - \Omega\lambda)]\), \(u^t = (1 - 3/r)^{-1/2}\), das die gravitative Rotverschiebung und die Doppler-Verschiebung vereint. Da \(I_\nu/\nu^3\) entlang eines Strahls erhalten bleibt, skaliert die bolometrische Intensität mit \(g^4\): Die Seite, die auf uns zukommt, ist viel heller.</p>
<h3>Das Event Horizon Telescope</h3>
<p>Der Schatten von M87* ist etwa 40 µas breit. Um ihn aufzulösen, braucht man \(\lambda/B \approx\) 25 µas: Radioteleskope über die ganze Erde verteilt (\(B \approx\) 10 700 km) bei \(\lambda\) = 1,3 mm, verbunden durch Very-Long-Baseline-Interferometrie (siehe das Labor zur Interferometrie). Das „Teleskopbild“ ist hier das Modell, mit einem Gauß-Strahl dieser Breite unscharf gemacht; echte EHT-Bilder werden aus einer lückenhaften u-v-Abdeckung rekonstruiert.</p>
<h3>Grenzen</h3>
<p>Keine Rotation (Kerr) und keine dicke oder turbulente Strömung; die Scheibe ist geometrisch dünn und optisch dick; die Strahlung ist bolometrisch, ohne das Spektrum bei 1,3 mm und ohne Synchrotronphysik; der Beobachter steht im Unendlichen.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Orbites des photons</h3>
<p>À l’extérieur d’une masse \(M\) sans rotation (métrique de Schwarzschild ; \(G = c = M = 1\) ci-dessous), un photon se déplace dans un plan. Avec \(u = 1/r\), son orbite obéit à</p>
\[\frac{d^2u}{d\varphi^2} + u = 3u^2,\qquad \left(\frac{du}{d\varphi}\right)^2 = \frac{1}{b^2} - u^2 + 2u^3,\]
<p>où \(b\) est le paramètre d’impact, l’écart latéral du photon par rapport au trou tel que le voit l’observateur lointain. Loin du trou, le terme \(3u^2\) est minuscule et la déviation vaut \(4M/b\), le double de la valeur de Newton. À \(r = 3M\), la lumière peut tourner en orbite (la sphère de photons) ; les photons dont \(b < 3\sqrt3\,M\) tombent en spirale, ceux qui sont légèrement au-dessus font plusieurs tours avant de s’échapper. Le laboratoire intègre l’orbite par la méthode de Runge-Kutta d’ordre quatre en \(\varphi\) (pas de 0,004 rad) pour environ 1100 paramètres d’impact, plus serrés près de \(3\sqrt3\), et vérifie la déviation en champ faible \(4/b + 15\pi/(4b^2) + 128/(3b^3)\) ainsi que le seuil de capture.</p>
<h3>Former l’image d’un disque</h3>
<p>D’après Luminet (1979), chaque pixel de l’image est un rayon remonté depuis l’observateur, avec un paramètre d’impact \(b\) et une direction sur le ciel. Son plan orbital coupe le plan du disque selon une droite, si bien que le rayon traverse le disque en \(\varphi = \varphi_0, \varphi_0 + \pi, \dots\) : la première traversée est l’image directe, la suivante l’image lentillée de l’arrière du disque, et les autres le mince anneau de photons. La première traversée entre \(r = 6M\) (la dernière orbite circulaire stable) et le bord extérieur émet. Les orbites ne dépendent que de \(b\) ; elles sont donc tabulées une fois pour toutes, pour 1131 paramètres d’impact. L’image coûte alors peu par pixel : dans les workers de calcul, une image rapide pendant que les réglages bougent, puis les pixels physiques du canevas avec 2 × 2 rayons dès qu’ils s’arrêtent. Si le navigateur donne accès à un GPU (WebGPU), un compute shader lit la même table et dessine l’image complète à chaque changement, en virgule flottante sur 32 bits ; elle concorde avec celle des workers à \(10^{-6}\) près.</p>
</div><div>
<h3>Luminosité : décalage vers le rouge et focalisation relativiste</h3>
<p>Le disque rayonne le flux de Page et Thorne \(F(r)\) d’un disque mince autour d’un trou de Schwarzschild. Le gaz en orbite circulaire tourne à \(\Omega = r^{-3/2}\) ; un photon de moment cinétique \(\lambda\) autour de l’axe du disque nous parvient avec le rapport de fréquences \(g = 1/[u^t(1 - \Omega\lambda)]\), \(u^t = (1 - 3/r)^{-1/2}\), qui réunit le décalage gravitationnel vers le rouge et l’effet Doppler. Comme \(I_\nu/\nu^3\) se conserve le long d’un rayon, l’intensité bolométrique varie comme \(g^4\) : le côté qui s’approche est bien plus lumineux.</p>
<h3>L’Event Horizon Telescope</h3>
<p>L’ombre de M87* mesure environ 40 µas de large. Pour la résoudre, il faut \(\lambda/B \approx\) 25 µas : des radiotélescopes répartis sur toute la Terre (\(B \approx\) 10 700 km) à \(\lambda\) = 1,3 mm, combinés par interférométrie à très longue base (voir le laboratoire d’interférométrie). L’image « du télescope » est ici le modèle flouté par un lobe gaussien de cette largeur ; les vraies images de l’EHT sont reconstruites à partir d’une couverture u-v clairsemée.</p>
<h3>Limites</h3>
<p>Pas de rotation (Kerr), ni d’écoulement épais ou turbulent ; le disque est géométriquement mince et optiquement épais ; l’émission est bolométrique, sans le spectre à 1,3 mm ni la physique du rayonnement synchrotron ; l’observateur est à l’infini.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Órbitas de los fotones</h3>
<p>Fuera de una masa \(M\) sin rotación (métrica de Schwarzschild; en lo que sigue, \(G = c = M = 1\)), un fotón se mueve en un plano. Con \(u = 1/r\), su órbita obedece a</p>
\[\frac{d^2u}{d\varphi^2} + u = 3u^2,\qquad \left(\frac{du}{d\varphi}\right)^2 = \frac{1}{b^2} - u^2 + 2u^3,\]
<p>donde \(b\) es el parámetro de impacto, la separación lateral entre el fotón y el agujero tal como la ve el observador lejano. Lejos del agujero, el término \(3u^2\) es minúsculo y la desviación vale \(4M/b\), el doble del valor de Newton. En \(r = 3M\) la luz puede orbitar (la esfera de fotones); los fotones con \(b < 3\sqrt3\,M\) caen en espiral, y los que están ligeramente por encima dan varias vueltas antes de escapar. El laboratorio integra la órbita con el método de Runge-Kutta de cuarto orden en \(\varphi\) (paso de 0,004 rad) para unos 1100 parámetros de impacto, más densos cerca de \(3\sqrt3\), y comprueba la desviación en campo débil \(4/b + 15\pi/(4b^2) + 128/(3b^3)\) y el umbral de captura.</p>
<h3>La imagen de un disco</h3>
<p>Siguiendo a Luminet (1979), cada píxel de la imagen es un rayo trazado hacia atrás desde el observador, con un parámetro de impacto \(b\) y una dirección en el cielo. Su plano orbital corta el plano del disco en una recta, así que el rayo cruza el disco en \(\varphi = \varphi_0, \varphi_0 + \pi, \dots\): el primer cruce es la imagen directa; el siguiente, la imagen del lado lejano del disco formada por la lente gravitacional; y los demás, el fino anillo de fotones. El primer cruce entre \(r = 6M\) (la órbita circular estable más interna) y el borde exterior emite. Las órbitas solo dependen de \(b\), así que se tabulan una sola vez para 1131 parámetros de impacto. La imagen cuesta entonces poco por píxel: en los workers de cálculo, una imagen rápida mientras se mueven los controles y otra con los píxeles físicos del lienzo y 2 × 2 rayos cuando se detienen. Si el navegador ofrece una GPU (WebGPU), un compute shader lee la misma tabla y dibuja la imagen completa en cada cambio, con coma flotante de 32 bits; coincide con la de los workers hasta \(10^{-6}\).</p>
</div><div>
<h3>Brillo: corrimiento al rojo y haz relativista</h3>
<p>El disco radia el flujo de Page y Thorne \(F(r)\) de un disco delgado alrededor de un agujero de Schwarzschild. El gas en órbitas circulares se mueve a \(\Omega = r^{-3/2}\); un fotón de momento angular \(\lambda\) respecto al eje del disco nos llega con una razón de frecuencias \(g = 1/[u^t(1 - \Omega\lambda)]\), \(u^t = (1 - 3/r)^{-1/2}\), que combina el corrimiento al rojo gravitatorio y el efecto Doppler. Como \(I_\nu/\nu^3\) se conserva a lo largo de un rayo, la intensidad bolométrica varía como \(g^4\): el lado que se acerca es mucho más brillante.</p>
<h3>El Event Horizon Telescope</h3>
<p>La sombra de M87* mide unos 40 µas de ancho. Para resolverla se necesita \(\lambda/B \approx\) 25 µas: radiotelescopios repartidos por toda la Tierra (\(B \approx\) 10 700 km) a \(\lambda\) = 1,3 mm, combinados mediante interferometría de muy larga base (véase el laboratorio de interferometría). La imagen «del telescopio» es aquí el modelo desenfocado con un haz gaussiano de esa anchura; las imágenes reales del EHT se reconstruyen a partir de una cobertura u-v dispersa.</p>
<h3>Límites</h3>
<p>Sin rotación (Kerr) y sin flujo grueso ni turbulento; el disco es geométricamente delgado y ópticamente grueso; la emisión es bolométrica, sin el espectro a 1,3 mm ni la física del sincrotrón; el observador está en el infinito.</p>
</div></div>` },
];
