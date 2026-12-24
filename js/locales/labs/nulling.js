// Nulling interferometry: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: 'c68c0075',
  de: r`<p>Im Infrarotlicht überstrahlt ein Stern wie die Sonne einen erdähnlichen Planeten etwa zehnmillionenfach, und aus großer Ferne gesehen stehen beide enger beisammen, als ein Teleskop trennen kann. Ein <em>Nulling-Interferometer</em> vereint das Licht von zwei oder mehr Teleskopen so, dass die Lichtwellen des Sterns genau gegenläufig ankommen und sich auslöschen. Das funktioniert wie bei Kopfhörern mit Geräuschunterdrückung, nur dass die Auslöschung allein für eine Richtung gelingt. Das Licht eines Planeten knapp daneben erreicht die Teleskope mit einer kleinen zusätzlichen Verzögerung und wird deshalb nicht mehr ausgelöscht. Dreht man die Teleskopanordnung um die Richtung zum Stern, wird das Licht des Planeten abwechselnd heller und dunkler.</p>`,
  fr: r`<p>En lumière infrarouge, une étoile comme le Soleil est environ dix millions de fois plus brillante qu’une planète semblable à la Terre, et, vues de loin, les deux sont plus proches l’une de l’autre que ce qu’un télescope peut séparer. Un <em>interféromètre annulant</em> combine la lumière de deux télescopes ou plus de façon que les ondes lumineuses de l’étoile arrivent exactement en opposition et s’annulent. Cela marche comme un casque à réduction de bruit, sauf que l’annulation ne fonctionne que pour une seule direction. La lumière d’une planète située légèrement à côté atteint les télescopes avec un petit retard supplémentaire ; elle n’est donc plus annulée. Quand on fait tourner les télescopes autour de la direction de l’étoile, la lumière de la planète monte et descend.</p>`,
  es: r`<p>En luz infrarroja, una estrella como el Sol brilla unos diez millones de veces más que un planeta parecido a la Tierra y, vistos desde lejos, los dos están más juntos de lo que un telescopio puede separar. Un <em>interferómetro de anulación</em> combina la luz de dos o más telescopios de modo que las ondas de luz de la estrella lleguen exactamente a contrapaso y se anulen. Funciona como unos auriculares con cancelación de ruido, salvo que la cancelación solo sirve para una dirección. La luz de un planeta situado un poco al lado llega a los telescopios con un pequeño retraso adicional, así que ya no se anula. Al girar los telescopios en torno a la dirección de la estrella, la luz del planeta sube y baja.</p>` },
// try 1
{ of: '025bc7e0',
  de: r`Verdopple die <strong>Basislinie</strong>: Sickert mehr oder weniger Sternlicht durch?`,
  fr: r`Doublez la <strong>base</strong> : laisse-t-on fuir plus ou moins de lumière de l’étoile ?`,
  es: r`Duplica la <strong>línea de base</strong>: ¿se filtra más o menos luz de la estrella?` },
// try 2
{ of: '11ed911c',
  de: r`Wechsle zu <strong>Vier in einer Linie</strong>: Wie viel tiefer wird die Nullstelle, und was geschieht mit dem Planeten?`,
  fr: r`Passez à <strong>Quatre en ligne</strong> : de combien l’extinction devient-elle plus profonde, et que devient la planète ?`,
  es: r`Cambia a <strong>Cuatro en línea</strong>: ¿cuánto más profundo se hace el nulo y qué le pasa al planeta?` },
// try 3
{ of: '9b4e45f3',
  de: r`Wähle für den Phasenschub eine <strong>Verzögerungsstrecke</strong> und ändere die Wellenlänge: Wie tief ist die Nullstelle abseits von 10 µm?`,
  fr: r`Choisissez une <strong>ligne à retard</strong> pour le déphasage et changez la longueur d’onde : quelle est la profondeur de l’extinction loin de 10 µm ?`,
  es: r`Elige una <strong>línea de retardo</strong> para el desfase y cambia la longitud de onda: ¿qué profundidad tiene el nulo lejos de 10 µm?` },
// rule
{ of: '3a815fb4',
  de: r`\[N_\star \approx \frac{1}{4}\left(\frac{\pi B\theta_\star}{\lambda}\right)^2\]
<p>Ein Bracewell-Paar lässt diesen Anteil des Lichts eines Sterns mit dem Winkelradius \(\theta_\star\) durch. Für die Sonne aus 10 pc Entfernung (\(\theta_\star\) = 0,465 mas), eine Basislinie von 10 m und Licht von 10 µm ist \(N_\star = 1{,}3\times10^{-5}\). Eine Erde dort hat einen Kontrast von \(8\times10^{-8}\); selbst ein perfektes Paar lässt also etwa 150-mal mehr Sternlicht als Planetenlicht übrig. Das Leck ist konstant und lässt sich kalibrieren, aber sein Photonenrauschen bleibt.</p>`,
  fr: r`\[N_\star \approx \frac{1}{4}\left(\frac{\pi B\theta_\star}{\lambda}\right)^2\]
<p>Une paire de Bracewell laisse fuir cette part de la lumière d’une étoile de rayon angulaire \(\theta_\star\). Pour le Soleil vu à 10 pc (\(\theta_\star\) = 0,465 mas), une base de 10 m et une lumière de 10 µm, \(N_\star = 1{,}3\times10^{-5}\). Une Terre y a un contraste de \(8\times10^{-8}\) ; même une paire parfaite laisse donc environ 150 fois plus de lumière de l’étoile que de la planète : la fuite est stable et peut être étalonnée, mais son bruit de photons demeure.</p>`,
  es: r`\[N_\star \approx \frac{1}{4}\left(\frac{\pi B\theta_\star}{\lambda}\right)^2\]
<p>Un par de Bracewell deja pasar esta fracción de la luz de una estrella de radio angular \(\theta_\star\). Para el Sol visto desde 10 pc (\(\theta_\star\) = 0,465 mas), una línea de base de 10 m y luz de 10 µm, \(N_\star = 1{,}3\times10^{-5}\). Una Tierra allí tiene un contraste de \(8\times10^{-8}\), así que incluso un par perfecto deja unas 150 veces más luz de la estrella que del planeta: la fuga es estable y se puede calibrar, pero su ruido de fotones permanece.</p>` },
// rule, limits
{ of: 'c26e2334',
  de: r`Die Formel gilt für ein Paar und eine kleine, gleichmäßig helle Sternscheibe. Anordnungen aus vier Teleskopen können das Sternlicht bis auf ein Leck unterdrücken, das wie \(\theta_\star^4\) oder \(\theta_\star^6\) geht; dann setzen die Fehler des Instruments selbst, von der Größenordnung \((\delta\phi^2 + \delta a^2)/4\), die Untergrenze: Ein Nanometer Wegfehler bei 10 µm ergibt schon etwa \(10^{-7}\).`,
  fr: r`La formule vaut pour une paire et un petit disque stellaire uniforme. Avec quatre télescopes, la fuite peut varier comme \(\theta_\star^4\) ou \(\theta_\star^6\), et ce sont alors les erreurs propres de l’instrument, de l’ordre de \((\delta\phi^2 + \delta a^2)/4\), qui fixent le plancher : un nanomètre d’erreur de chemin à 10 µm donne déjà environ \(10^{-7}\).`,
  es: r`La fórmula vale para un par y un disco estelar pequeño y uniforme. Con redes de cuatro telescopios la fuga puede variar como \(\theta_\star^4\) o \(\theta_\star^6\), y entonces el mínimo lo fijan los errores del propio instrumento, del orden de \((\delta\phi^2 + \delta a^2)/4\): un nanómetro de error de camino a 10 µm ya da unos \(10^{-7}\).` },
// theory, title
{ of: '975525f0',
  de: 'Einen Stern auslöschen',
  fr: 'Annuler une étoile',
  es: 'Anular una estrella' },
// theory
{ of: 'a7e355b0',
  de: r`<div class="theory-cols"><div>
<h3>Transmissionskarten</h3>
<p>Teleskope an den Orten \(\mathbf{r}_k\) empfangen eine ebene Welle aus der Richtung \(\boldsymbol\theta\) mit den Phasen \(2\pi\,\mathbf{r}_k\cdot\boldsymbol\theta/\lambda\). Kombiniert man sie mit komplexen Gewichten \(w_k\), so ist der Ausgang</p>
\[T(\boldsymbol\theta) = \frac{\left|\sum_k w_k\, e^{2\pi i\,\mathbf{r}_k\cdot\boldsymbol\theta/\lambda}\right|^2}{\left(\sum_k |w_k|\right)^2},\]
<p>so normiert, dass Licht, das sich von allen Teleskopen in Phase addiert, 1 ergibt. Gewichte mit der Summe null löschen den Stern auf der Achse aus. Für das Bracewell-Paar, \(w = (1, -1)\) bei \(\pm B/2\), ist \(T = \sin^2(\pi B\theta_x/\lambda)\): Der erste helle Streifen liegt \(\lambda/2B\) vom Stern entfernt. Vier Teleskope in einer Linie mit den Gewichten \((1, -3, 3, -1)\) ergeben \(T = \sin^6(\pi B\theta_x/\lambda)\), eine weit breitere und tiefere Nullstelle, im Sinne der vier Elemente in einer Linie von Angel und Woolf; der Preis dafür ist, dass auch Planeten nahe am Stern ausgelöscht werden. Das X-Array, das für LIFE gewählt wurde, kombiniert zwei Bracewell-Paare mit \(\pm 90^\circ\) und zieht die beiden Ausgänge voneinander ab. Alles, was zum Stern symmetrisch ist, etwa sein Leck, der Zodiakalstaub um ihn herum und viele Instrumentendriften, hebt sich in der Differenz auf, und der Planet bleibt als antisymmetrisches Signal übrig.</p>
<h3>Das Leck des Sterns</h3>
<p>Ein Stern ist kein Punkt. Mittelt man \(T\) über eine gleichmäßig helle Scheibe mit dem Winkelradius \(\theta_\star\), so erhält man für das Paar exakt</p>
\[N_\star = \tfrac12\left(1 - \frac{2J_1(k)}{k}\right),\qquad k = \frac{2\pi B\theta_\star}{\lambda},\]
<p>Für kleine Sterne ist das \(x^2/4\), mit \(x = \pi B\theta_\star/\lambda\); die Viererlinie lässt \(5x^6/64\) durch und jeder Ausgang des X-Arrays \(x^2/8\). Andere Anordnungen werden numerisch über die Scheibe gemittelt (16 Radien, 48 Winkel); das Diagramm zeigt die Steigungen 2 und 6 auf logarithmischen Achsen.</p>
</div><div>
<h3>Das eigene Leck des Instruments</h3>
<p>Kommt ein Strahl eines Paares mit einem Phasenfehler \(\delta\phi\) und einem relativen Amplitudenfehler \(\delta a\) an, so ist die Nulltiefe \(|1 - (1-\delta a)e^{i\delta\phi}|^2/4 \approx (\delta\phi^2 + \delta a^2)/4\). Auf dieser Seite erhält jedes Teleskop einen zufälligen Kolbenfehler (rms \(\sigma\), also \(\delta\phi = 2\pi\sqrt2\,\sigma/\lambda\) zwischen zweien) und einen zufälligen Amplitudenfehler, und das Leck wird über 400 Ziehungen mit festem Startwert gemittelt. Für jede Anordnung, deren Gewichte sich zu null summieren, lassen kleine unabhängige Fehler \(\phi = 2\pi\sigma/\lambda\) und \(\varepsilon\) je Teleskop \((\phi^2+\varepsilon^2)\sum|w_k|^2/(\sum|w_k|)^2\) durch: das \(\tfrac12\)-Fache der Klammer beim Paar, das \(\tfrac{5}{16}\)-Fache bei der Linie und das \(\tfrac14\)-Fache bei jedem Ausgang des X-Arrays. Lay (2004) zeigte, dass eine echte Mission nicht durch dieses mittlere Leck begrenzt wird, das sich kalibrieren lässt, sondern durch seine Schwankungen, bei denen Produkte aus Amplituden- und Phasenfehlern überwiegen.</p>
<h3>Achromatische Phasenschübe</h3>
<p>Eine Verzögerungsstrecke von der halben Entwurfswellenlänge \(\lambda_0\) verschiebt die Phase um \(\pi\lambda_0/\lambda\), also nur bei \(\lambda_0\) genau um π. Das Leck \(\sin^2(\tfrac{\pi}{2}(1 - \lambda_0/\lambda))\) beträgt bei 8 µm 15 %, wenn \(\lambda_0\) = 10 µm ist. Echte Nulling-Instrumente benutzen deshalb achromatische Phasenschieber (Periskope, die das Feld umklappen, Durchgänge durch einen Fokus oder dispersive Platten).</p>
<h3>Warum das mittlere Infrarot</h3>
<p>In der Wärmestrahlung hat eine Erde mit 255 K gegenüber einer Sonne mit 5772 K den Kontrast \((R_\oplus/R_\odot)^2 B_\lambda(255\ \text{K})/B_\lambda(5772\ \text{K})\), etwa \(10^{-7}\) bei 10 µm, gegenüber etwa \(10^{-10}\) im sichtbaren reflektierten Licht. Die Gleichgewichtstemperatur des Planeten ist hier \(T_\star\sqrt{R_\star/2a}\,(1-A)^{1/4}\) mit der Bond-Albedo \(A = 0{,}3\).</p>
<h3>Näherungen</h3>
<p>Monochromatische, skalare, perfekt angepasste Einmodenstrahlen (weder das Bildfeld der einzelnen Teleskope noch die Beugung an ihnen); eine gleichmäßig helle Sternscheibe; die Lecks durch die Größe des Sterns, den Phasenschieber und die Zufallsfehler als unabhängige Terme addiert; Spektren schwarzer Körper; kein Zodiakalstaub, kein exozodiakaler Staub und kein Rauschen der Photonen.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Cartes de transmission</h3>
<p>Des télescopes placés en \(\mathbf{r}_k\) reçoivent une onde plane venant de la direction \(\boldsymbol\theta\) avec les phases \(2\pi\,\mathbf{r}_k\cdot\boldsymbol\theta/\lambda\). Combinés avec des poids complexes \(w_k\), ils donnent en sortie</p>
\[T(\boldsymbol\theta) = \frac{\left|\sum_k w_k\, e^{2\pi i\,\mathbf{r}_k\cdot\boldsymbol\theta/\lambda}\right|^2}{\left(\sum_k |w_k|\right)^2},\]
<p>avec une normalisation telle que de la lumière s’ajoutant en phase depuis tous les télescopes donne 1. Des poids de somme nulle annulent l’étoile sur l’axe. Pour la paire de Bracewell, \(w = (1, -1)\) en \(\pm B/2\), \(T = \sin^2(\pi B\theta_x/\lambda)\) : la première frange brillante est à \(\lambda/2B\) de l’étoile. Quatre télescopes en ligne avec les poids \((1, -3, 3, -1)\) donnent \(T = \sin^6(\pi B\theta_x/\lambda)\), une extinction bien plus large et plus profonde, dans l’esprit des quatre éléments en ligne d’Angel et Woolf ; le prix à payer est que les planètes proches de l’étoile sont annulées elles aussi. Le réseau en X, choisi pour LIFE, combine deux paires de Bracewell avec \(\pm 90^\circ\) et soustrait les deux sorties. Tout ce qui est symétrique autour de l’étoile, comme sa fuite, la poussière zodiacale qui l’entoure et de nombreuses dérives instrumentales, s’annule dans la différence, et la planète subsiste sous la forme d’un signal antisymétrique.</p>
<h3>Fuite stellaire</h3>
<p>Une étoile n’est pas un point. La moyenne de \(T\) sur un disque uniforme de rayon angulaire \(\theta_\star\) donne exactement, pour la paire,</p>
\[N_\star = \tfrac12\left(1 - \frac{2J_1(k)}{k}\right),\qquad k = \frac{2\pi B\theta_\star}{\lambda},\]
<p>soit \(x^2/4\) pour les petites étoiles, avec \(x = \pi B\theta_\star/\lambda\) ; la ligne de quatre laisse fuir \(5x^6/64\) et chaque sortie du réseau en X \(x^2/8\). Pour les autres dispositions, la moyenne sur le disque est calculée numériquement (16 rayons, 48 angles) ; le graphique montre les pentes 2 et 6 sur des axes logarithmiques.</p>
</div><div>
<h3>La fuite propre à l’instrument</h3>
<p>Si un faisceau d’une paire arrive avec une erreur de phase \(\delta\phi\) et une erreur relative d’amplitude \(\delta a\), l’extinction vaut \(|1 - (1-\delta a)e^{i\delta\phi}|^2/4 \approx (\delta\phi^2 + \delta a^2)/4\). Sur cette page, chaque télescope reçoit un piston aléatoire (de valeur rms \(\sigma\), donc \(\delta\phi = 2\pi\sqrt2\,\sigma/\lambda\) entre deux télescopes) et une erreur d’amplitude aléatoire, et la fuite est moyennée sur 400 tirages à graine fixe. Pour toute disposition dont les poids ont une somme nulle, de petites erreurs indépendantes \(\phi = 2\pi\sigma/\lambda\) et \(\varepsilon\) par télescope laissent fuir \((\phi^2+\varepsilon^2)\sum|w_k|^2/(\sum|w_k|)^2\) : \(\tfrac12\) de la parenthèse pour la paire, \(\tfrac{5}{16}\) pour la ligne et \(\tfrac14\) pour chaque sortie du réseau en X. Lay (2004) a montré que ce qui limite une vraie mission n’est pas cette fuite moyenne, que l’on peut étalonner, mais ses fluctuations, dominées par les produits d’erreurs d’amplitude et de phase.</p>
<h3>Déphasages achromatiques</h3>
<p>Une ligne à retard d’une demi-longueur d’onde de conception \(\lambda_0\) décale la phase de \(\pi\lambda_0/\lambda\), soit exactement π à \(\lambda_0\) seulement. La fuite \(\sin^2(\tfrac{\pi}{2}(1 - \lambda_0/\lambda))\) est de 15 % à 8 µm pour \(\lambda_0\) = 10 µm. Les vrais instruments annulants utilisent donc des déphaseurs achromatiques (périscopes qui retournent le champ, passages par un foyer ou lames dispersives).</p>
<h3>Pourquoi l’infrarouge moyen</h3>
<p>En émission thermique, une Terre à 255 K face à un Soleil à 5772 K a le contraste \((R_\oplus/R_\odot)^2 B_\lambda(255\ \text{K})/B_\lambda(5772\ \text{K})\), environ \(10^{-7}\) à 10 µm, contre environ \(10^{-10}\) en lumière visible réfléchie. La température d’équilibre de la planète est ici \(T_\star\sqrt{R_\star/2a}\,(1-A)^{1/4}\), avec l’albédo de Bond \(A = 0{,}3\).</p>
<h3>Approximations</h3>
<p>Faisceaux monomodes monochromatiques, scalaires et parfaitement adaptés (ni champ de vue ni figure de diffraction de chaque télescope) ; un disque stellaire uniforme ; les fuites dues à la taille de l’étoile, au déphaseur et aux erreurs aléatoires ajoutées comme des termes indépendants ; des spectres de corps noir ; ni poussière zodiacale, ni poussière exozodiacale, ni fluctuation du nombre de photons.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Mapas de transmisión</h3>
<p>Unos telescopios situados en \(\mathbf{r}_k\) reciben una onda plana procedente de la dirección \(\boldsymbol\theta\) con fases \(2\pi\,\mathbf{r}_k\cdot\boldsymbol\theta/\lambda\). Combinados con pesos complejos \(w_k\), dan a la salida</p>
\[T(\boldsymbol\theta) = \frac{\left|\sum_k w_k\, e^{2\pi i\,\mathbf{r}_k\cdot\boldsymbol\theta/\lambda}\right|^2}{\left(\sum_k |w_k|\right)^2},\]
<p>normalizada de modo que la luz que se suma en fase desde todos los telescopios dé 1. Los pesos que suman cero anulan la estrella en el eje. Para el par de Bracewell, \(w = (1, -1)\) en \(\pm B/2\), \(T = \sin^2(\pi B\theta_x/\lambda)\): la primera franja brillante está a \(\lambda/2B\) de la estrella. Cuatro telescopios en línea con pesos \((1, -3, 3, -1)\) dan \(T = \sin^6(\pi B\theta_x/\lambda)\), un nulo mucho más ancho y profundo, en el espíritu de los cuatro elementos en línea de Angel y Woolf; el precio es que también se anulan los planetas cercanos a la estrella. La red en X, elegida para LIFE, combina dos pares de Bracewell con \(\pm 90^\circ\) y resta las dos salidas. Todo lo que es simétrico alrededor de la estrella, como su fuga, el polvo zodiacal que la rodea y muchas derivas instrumentales, se cancela en la diferencia, y el planeta queda como una señal antisimétrica.</p>
<h3>Fuga estelar</h3>
<p>Una estrella no es un punto. Al promediar \(T\) sobre un disco uniforme de radio angular \(\theta_\star\) se obtiene, para el par, exactamente</p>
\[N_\star = \tfrac12\left(1 - \frac{2J_1(k)}{k}\right),\qquad k = \frac{2\pi B\theta_\star}{\lambda},\]
<p>que es \(x^2/4\) para estrellas pequeñas, con \(x = \pi B\theta_\star/\lambda\); la línea de cuatro deja pasar \(5x^6/64\) y cada salida de la red en X \(x^2/8\). Las demás disposiciones se promedian numéricamente sobre el disco (16 radios, 48 ángulos); el gráfico muestra las pendientes 2 y 6 en ejes logarítmicos.</p>
</div><div>
<h3>La fuga propia del instrumento</h3>
<p>Si un haz de un par llega con un error de fase \(\delta\phi\) y un error relativo de amplitud \(\delta a\), el nulo vale \(|1 - (1-\delta a)e^{i\delta\phi}|^2/4 \approx (\delta\phi^2 + \delta a^2)/4\). En esta página cada telescopio recibe un pistón aleatorio (de valor rms \(\sigma\), de modo que \(\delta\phi = 2\pi\sqrt2\,\sigma/\lambda\) entre dos de ellos) y un error de amplitud aleatorio, y la fuga se promedia sobre 400 sorteos con semilla fija. En cualquier disposición cuyos pesos sumen cero, pequeños errores independientes \(\phi = 2\pi\sigma/\lambda\) y \(\varepsilon\) por telescopio dejan pasar \((\phi^2+\varepsilon^2)\sum|w_k|^2/(\sum|w_k|)^2\): \(\tfrac12\) del paréntesis para el par, \(\tfrac{5}{16}\) para la línea y \(\tfrac14\) para cada salida de la red en X. Lay (2004) mostró que lo que limita una misión real no es esta fuga media, que se puede calibrar, sino sus fluctuaciones, dominadas por productos de errores de amplitud y de fase.</p>
<h3>Desfases acromáticos</h3>
<p>Una línea de retardo de media longitud de onda de diseño \(\lambda_0\) desplaza la fase en \(\pi\lambda_0/\lambda\), es decir, exactamente π solo a \(\lambda_0\). La fuga \(\sin^2(\tfrac{\pi}{2}(1 - \lambda_0/\lambda))\) es del 15 % a 8 µm para \(\lambda_0\) = 10 µm. Por eso los instrumentos de anulación reales usan desfasadores acromáticos (periscopios que invierten el campo, pasos por un foco o placas dispersivas).</p>
<h3>Por qué el infrarrojo medio</h3>
<p>En emisión térmica, una Tierra a 255 K frente a un Sol a 5772 K tiene el contraste \((R_\oplus/R_\odot)^2 B_\lambda(255\ \text{K})/B_\lambda(5772\ \text{K})\), alrededor de \(10^{-7}\) a 10 µm, en comparación con alrededor de \(10^{-10}\) en luz visible reflejada. La temperatura de equilibrio del planeta es aquí \(T_\star\sqrt{R_\star/2a}\,(1-A)^{1/4}\), con un albedo de Bond \(A = 0{,}3\).</p>
<h3>Aproximaciones</h3>
<p>Haces monomodo monocromáticos, escalares y perfectamente adaptados (sin el campo de visión ni el patrón de difracción de cada telescopio); un disco estelar uniforme; las fugas debidas al tamaño de la estrella, al desfasador y a los errores aleatorios sumadas como términos independientes; espectros de cuerpo negro; sin polvo zodiacal, polvo exozodiacal ni fluctuaciones del número de fotones.</p>
</div></div>` },
];
