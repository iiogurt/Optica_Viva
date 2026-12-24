// Polarisation: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: '10f11abd',
  de: r`<p>Licht ist eine Welle, die quer zu ihrer Laufrichtung schwingt. Die Richtung dieser Schwingung heißt <strong>Polarisation</strong>. Unsere Augen können sie nicht sehen, und doch gibt es große Unterschiede: Licht, das von Wasser oder Glas zurückgeworfen wird, und das Licht des blauen Himmels schwingen überwiegend in einer Richtung.</p>
<p>Ein Polfilter wirkt wie ein Zaun mit schmalen Schlitzen: Er lässt nur Licht durch, das entlang der Schlitze schwingt. Richtig gedreht, hält er den größten Teil der Spiegelung auf dem Wasser zurück, sodass du den Grund siehst, und er verdunkelt den Himmel im rechten Winkel zur Sonne. Anders herum gedreht, lässt er beide fast unverändert.</p>`,
  fr: r`<p>La lumière est une onde qui vibre en travers de sa direction de propagation, et la direction de cette vibration est sa <strong>polarisation</strong>. Nos yeux ne la voient pas, et pourtant elle varie beaucoup : la lumière renvoyée par l’eau ou le verre, et celle du ciel bleu, vibrent surtout dans une direction.</p>
<p>Un filtre polarisant agit comme une clôture aux fentes étroites : il ne laisse passer que la lumière qui vibre le long des fentes. Tourné dans le bon sens, il arrête la plus grande partie des reflets sur l’eau, si bien qu’on voit le fond, et il assombrit le ciel à angle droit du Soleil. Tourné dans l’autre sens, il les laisse presque intacts.</p>`,
  es: r`<p>La luz es una onda que vibra de través respecto a su dirección de avance, y la dirección de esa vibración es su <strong>polarización</strong>. Nuestros ojos no pueden verla, pero varía mucho: la luz reflejada por el agua o el vidrio, y la del cielo azul, vibra sobre todo en una dirección.</p>
<p>Un filtro polarizador actúa como una valla con ranuras estrechas: solo deja pasar la luz que vibra a lo largo de las ranuras. Girado en la posición correcta, bloquea la mayor parte de los reflejos del agua, de modo que puedes ver el fondo, y oscurece el cielo en ángulo recto con el Sol. Girado en la otra posición, los deja casi intactos.</p>` },
// try 1
{ of: '60e910d9',
  de: r`Ändere die <strong>Drehung des Filters</strong> von 90° auf 0°: Die Spiegelungen auf dem Wasser kommen zurück.`,
  fr: r`Passez la <strong>Rotation du filtre</strong> de 90° à 0° : les reflets sur l’eau reviennent.`,
  es: r`Lleva el <strong>Giro del filtro</strong> de 90° a 0°: los reflejos del agua vuelven.` },
// try 2
{ of: '4f14bc25',
  de: r`Ändere die <strong>Kameraneigung</strong> und beobachte den Einfallswinkel in der Bildmitte: Nahe 53° verschwindet die Spiegelung fast ganz.`,
  fr: r`Changez l’<strong>Inclinaison de l’appareil</strong> et surveillez l’angle d’incidence au centre de l’image : près de 53°, les reflets disparaissent presque.`,
  es: r`Cambia la <strong>Inclinación de la cámara</strong> y observa el ángulo de incidencia en el centro de la imagen: cerca de 53° los reflejos casi desaparecen.` },
// try 3
{ of: '90583c32',
  de: r`Verschiebe den <strong>Sonnenazimut</strong>: Der Himmel ist dort am dunkelsten, wo er 90° von der Sonne entfernt ist.`,
  fr: r`Déplacez l’<strong>Azimut du Soleil</strong> : le ciel est le plus sombre là où il est à 90° du Soleil.`,
  es: r`Mueve el <strong>Acimut del Sol</strong>: el cielo es más oscuro donde está a 90° del Sol.` },
// rule
{ of: '95735a51',
  de: r`\[\tan\theta_B = n\]
<p>Licht, das unter dem <strong>Brewster-Winkel</strong> \(\theta_B\) reflektiert wird, ist vollständig polarisiert, weil der Anteil, der in der Einfallsebene schwingt, überhaupt nicht reflektiert wird. Für Wasser (\(n = 1{,}33\)) ist \(\theta_B = 53^\circ\), von der Senkrechten aus gemessen: Schau etwa 37° unter den Horizont aufs Wasser, und ein Polfilter entfernt die Spiegelung fast vollständig. Ein Polfilter kostet immer mindestens eine Blendenstufe, denn selbst ein perfekter hält die Hälfte des unpolarisierten Lichts zurück.</p>`,
  fr: r`\[\tan\theta_B = n\]
<p>La lumière réfléchie à l’<strong>angle de Brewster</strong> \(\theta_B\) est entièrement polarisée, car la partie qui vibre dans le plan d’incidence n’est pas réfléchie du tout. Pour l’eau (\(n = 1{,}33\)), \(\theta_B = 53^\circ\) à partir de la verticale : regardez l’eau à environ 37° sous l’horizon, et un polariseur supprime presque entièrement le reflet. Un polariseur coûte toujours au moins un cran, puisque même un polariseur parfait arrête la moitié de la lumière non polarisée.</p>`,
  es: r`\[\tan\theta_B = n\]
<p>La luz reflejada en el <strong>ángulo de Brewster</strong> \(\theta_B\) está completamente polarizada, porque la parte que vibra en el plano de incidencia no se refleja en absoluto. Para el agua (\(n = 1{,}33\)), \(\theta_B = 53^\circ\) desde la vertical: mira el agua unos 37° por debajo del horizonte y un polarizador elimina el reflejo casi por completo. Un polarizador cuesta siempre al menos un paso, ya que incluso uno perfecto bloquea la mitad de la luz no polarizada.</p>` },
// rule, limits
{ of: 'c0b9af55',
  de: 'Sie ist exakt für eine glatte Oberfläche. Kleine Wellen streuen die Einfallswinkel; die Spiegelung wird dann nur schwächer und verschwindet nicht. Metalle reflektieren, ohne stark zu polarisieren. Die Polarisation des Himmels ist 90° von der Sonne entfernt am stärksten, übersteigt wegen Mehrfachstreuung und Dunst aber selten 70–80 %.',
  fr: 'Elle est exacte pour une surface lisse. Les vaguelettes étalent les angles d’incidence : le reflet est alors réduit et non supprimé. Les métaux réfléchissent sans beaucoup polariser. La polarisation du ciel est la plus forte à 90° du Soleil, mais elle dépasse rarement 70–80 %, à cause de la diffusion multiple et de la brume.',
  es: 'Es exacta para una superficie lisa. Las pequeñas ondas del agua reparten los ángulos de incidencia, así que el reflejo se reduce, pero no se elimina, y los metales reflejan sin polarizar mucho. La polarización del cielo es máxima a 90° del Sol, pero rara vez supera el 70–80 %, debido a la dispersión múltiple y a la bruma.' },
// theory, title
{ of: '8260293b',
  de: 'Licht als Vektorwelle',
  fr: 'La nature vectorielle de la lumière',
  es: 'La naturaleza vectorial de la luz' },
// theory
{ of: '1c22025a',
  de: r`<div class="theory-cols"><div>
<h3>Stokes-Vektoren und Müller-Matrizen</h3>
<p>Natürliches Licht ist eine zufällige Überlagerung von Polarisationszuständen. Messbar sind daran vier Intensitäten, der Stokes-Vektor</p>
\[\mathbf S = \begin{pmatrix} I \\ Q \\ U \\ V\end{pmatrix} = \begin{pmatrix} I_{0^\circ}+I_{90^\circ} \\ I_{0^\circ}-I_{90^\circ} \\ I_{45^\circ}-I_{-45^\circ} \\ I_\text{R}-I_\text{L}\end{pmatrix},\qquad P = \frac{\sqrt{Q^2+U^2+V^2}}{I}\le 1 .\]
<p>Jedes lineare optische Element bildet \(\mathbf S\) mit einer 4×4-Müller-Matrix auf \(\mathbf M\mathbf S\) ab. Für einen idealen linearen Polarisator mit der Achse unter dem Winkel \(\theta\) lautet sie</p>
\[\mathbf M_\text{pol}(\theta)=\tfrac12\begin{pmatrix}1&\cos2\theta&\sin2\theta&0\\ \cos2\theta&\cos^22\theta&\cos2\theta\sin2\theta&0\\ \sin2\theta&\cos2\theta\sin2\theta&\sin^22\theta&0\\0&0&0&0\end{pmatrix},\]
<p>und das Gesetz von Malus, \(I = I_0\cos^2(\theta_2-\theta_1)\), folgt aus der Multiplikation zweier solcher Matrizen. Drei Polarisatoren unter 0°, 45° und 90° lassen \(\tfrac12\cdot\tfrac12\cdot\tfrac12 = \tfrac18\) des unpolarisierten Lichts durch, obwohl der erste und der letzte allein nichts durchlassen. Der mittlere lässt nicht einfach Licht durch; er <em>erzeugt</em> einen neuen Zustand, der eine Komponente entlang des Analysators hat. Eine Viertelwellenplatte unter 45° macht aus linear polarisiertem Licht zirkular polarisiertes. Deshalb sind Polfilter für die Fotografie <em>zirkular</em>: ein linearer Polarisator, gefolgt von einer λ/4-Platte. Das Licht, das die Strahlteiler für Phasenerkennung und Belichtungsmessung erreicht, ist dann nicht mehr linear polarisiert.</p>
<p>Wirkliche Filter sind nicht ideal. Diese Seite rechnet mit \(k_1 = 0{,}80\) entlang der Achse und \(k_2 = 0{,}002\) quer dazu; das ergibt den bekannten Filterfaktor von 1,3 EV für unpolarisiertes Licht.</p>
<h3>Fresnel-Reflexion und Brewster-Winkel</h3>
<p>An einer Grenzfläche werden die Feldkomponenten senkrecht (s) und parallel (p) zur Einfallsebene mit verschiedenen Amplituden reflektiert:</p>
\[r_s=\frac{n_1\cos\theta_i-n_2\cos\theta_t}{n_1\cos\theta_i+n_2\cos\theta_t},\qquad r_p=\frac{n_2\cos\theta_i-n_1\cos\theta_t}{n_2\cos\theta_i+n_1\cos\theta_t}.\]
<p>\(r_p\) verschwindet, wenn reflektierter und gebrochener Strahl senkrecht aufeinander stehen, also bei \(\tan\theta_B = n_2/n_1\): 53,1° für Wasser und 56,6° für Kronglas. Dort ist die Reflexion vollständig s-polarisiert (bei einem See waagerecht), und ein senkrecht gestellter Polarisator löscht sie aus. In der Müller-Darstellung, im Bezugssystem (\(\hat s\), \(\hat k\times\hat s\)), gilt</p>
\[\mathbf M_R = \begin{pmatrix}\tfrac{R_s+R_p}{2}&\tfrac{R_s-R_p}{2}&0&0\\ \tfrac{R_s-R_p}{2}&\tfrac{R_s+R_p}{2}&0&0\\0&0&r_sr_p&0\\0&0&0&r_sr_p\end{pmatrix},\]
<p>und die Transmission hat dieselbe Form mit \(T_{s,p} = 1-R_{s,p}\). Das durchgelassene Licht ist daher teilweise p-polarisiert, sodass der Filter, der die Spiegelung entfernt, <em>zugleich mehr von dem Licht aus der Tiefe durchlässt</em>. Darum werden die Kieselsteine sichtbar.</p>
</div><div>
<h3>Der polarisierte blaue Himmel</h3>
<p>Luftmoleküle sind viel kleiner als die Wellenlänge; jedes strahlt daher wie ein Dipol, den das einfallende Feld antreibt. Licht, das um den Winkel \(\gamma\) aus der Sonnenrichtung gestreut wird, hat die Phasenfunktion \(\tfrac34(1+\cos^2\gamma)\) und den Polarisationsgrad</p>
\[P(\gamma) = P_\text{max}\,\frac{\sin^2\gamma}{1+\cos^2\gamma},\]
<p>wobei der E-Vektor senkrecht auf der Ebene steht, die die Sonne und die Blickrichtung enthält. Die Polarisation ist auf dem Großkreis 90° von der Sonne entfernt am stärksten; dort verdunkelt ein Polfilter den Himmel am meisten. Reine Einfachstreuung an Luft (Depolarisationsfaktor 0,028) ergibt \(P_\text{max} = 0{,}95\). Mehrfachstreuung, Aerosole und vom Boden reflektiertes Licht senken den Wert an klaren Tagen auf 0,6–0,8 und erzeugen die neutralen Punkte von Arago, Babinet und Brewster, die dieses Einfachstreumodell nicht zeigt.</p>
<p>Die Himmelsstrahldichte folgt der Einfachstreulösung für eine homogene Schicht der Rayleigh-Dicke (optische Dicke) \(\tau(\lambda)\), vom Boden aus gesehen (Chandrasekhar 1950):</p>
\[L(\mu_v) = \frac{F_0}{4\pi}\tfrac34(1+\cos^2\gamma)\,\frac{\mu_s}{\mu_s-\mu_v}\left(e^{-\tau/\mu_s}-e^{-\tau/\mu_v}\right),\]
\[\tau(\lambda) = 0{,}008569\,\lambda^{-4}\left(1+0{,}0113\lambda^{-2}+0{,}00013\lambda^{-4}\right)\ (\lambda\text{ in µm}),\]
<p>berechnet bei 16 Wellenlängen für eine Sonne mit 5778 K und mit den CIE-Spektralwertfunktionen von 1931 in sRGB umgerechnet. Das ergibt ohne jede Anpassung einen tiefblauen Zenit, einen blassen Horizont und eine gelbe tief stehende Sonne. Ozon und Aerosole sind nicht modelliert.</p>
<h3>Was jedes Pixel berechnet</h3>
<p>Ein Kamerastrahl, der auf das (leicht gewellte) Wasser trifft, wird aufgeteilt. Seine Spiegelrichtung blickt in den Himmel: Der Stokes-Vektor des Himmelslichts wird vom Bezugssystem der Streuebene in das der Einfallsebene gedreht, mit \(\mathbf M_R\) multipliziert und in das Bezugssystem des Filters gedreht. Seine gebrochene Richtung erreicht die Kieselsteine in der Tiefe \(D\). Sonne und Himmel beleuchten sie durch die Oberfläche hindurch, und auf dem Weg nach unten und nach oben wirkt die Absorption reinen Wassers (Pope &amp; Fry 1997), die tiefes Wasser blaugrün färbt. Das Licht von unten tritt durch \(\mathbf M_T\) aus, wobei die Strahldichte durch \(n^2\) geteilt wird. Die Kamera misst die Belichtung ohne Filter und gleicht den Filterfaktor aus; eine Drehung des Filters ändert also nur polarisiertes Licht.</p>
<p>Kleine Wellen neigen die örtliche Flächennormale. Die Brewster-Bedingung gilt deshalb nur im Mittel, und Wellen, die kleiner als ein Pixel sind, werden herausgemittelt. Einfachstreuung, eine Atmosphäre über einer flachen Erde, spiegelnd reflektierendes Wasser und graue Kieselsteine sind die Näherungen dieser Seite.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Vecteurs de Stokes et matrices de Mueller</h3>
<p>La lumière naturelle est une superposition aléatoire d’états de polarisation. Son contenu mesurable tient en quatre intensités, le vecteur de Stokes</p>
\[\mathbf S = \begin{pmatrix} I \\ Q \\ U \\ V\end{pmatrix} = \begin{pmatrix} I_{0^\circ}+I_{90^\circ} \\ I_{0^\circ}-I_{90^\circ} \\ I_{45^\circ}-I_{-45^\circ} \\ I_\text{R}-I_\text{L}\end{pmatrix},\qquad P = \frac{\sqrt{Q^2+U^2+V^2}}{I}\le 1 .\]
<p>Tout élément optique linéaire transforme \(\mathbf S\) en \(\mathbf M\mathbf S\) par une matrice de Mueller 4×4. Celle d’un polariseur linéaire idéal dont l’axe est à \(\theta\) est</p>
\[\mathbf M_\text{pol}(\theta)=\tfrac12\begin{pmatrix}1&\cos2\theta&\sin2\theta&0\\ \cos2\theta&\cos^22\theta&\cos2\theta\sin2\theta&0\\ \sin2\theta&\cos2\theta\sin2\theta&\sin^22\theta&0\\0&0&0&0\end{pmatrix},\]
<p>et la loi de Malus, \(I = I_0\cos^2(\theta_2-\theta_1)\), s’obtient en multipliant deux de ces matrices. Trois polariseurs à 0°, 45° et 90° laissent passer \(\tfrac12\cdot\tfrac12\cdot\tfrac12 = \tfrac18\) de la lumière non polarisée, alors que le premier et le dernier seuls ne laissent rien passer. Celui du milieu ne se contente pas de laisser passer la lumière ; il <em>crée</em> un nouvel état qui possède une composante le long de l’analyseur. Une lame quart d’onde à 45° transforme une polarisation linéaire en polarisation circulaire. C’est pourquoi les polariseurs photographiques sont <em>circulaires</em> : un polariseur linéaire suivi d’une lame λ/4, de sorte que la lumière qui atteint les séparatrices de la détection de phase et de la mesure d’exposition n’est plus polarisée linéairement.</p>
<p>Les vrais filtres ne sont pas idéaux. Cette page prend \(k_1 = 0{,}80\) le long de l’axe et \(k_2 = 0{,}002\) en travers, ce qui donne le facteur de filtre bien connu de 1,3 EV pour la lumière non polarisée.</p>
<h3>Réflexion de Fresnel et angle de Brewster</h3>
<p>À une interface, les composantes du champ perpendiculaire (s) et parallèle (p) au plan d’incidence se réfléchissent avec des amplitudes différentes :</p>
\[r_s=\frac{n_1\cos\theta_i-n_2\cos\theta_t}{n_1\cos\theta_i+n_2\cos\theta_t},\qquad r_p=\frac{n_2\cos\theta_i-n_1\cos\theta_t}{n_2\cos\theta_i+n_1\cos\theta_t}.\]
<p>\(r_p\) s’annule quand les rayons réfléchi et réfracté sont perpendiculaires, à \(\tan\theta_B = n_2/n_1\) : 53,1° pour l’eau et 56,6° pour le verre crown. La réflexion y est entièrement polarisée s (horizontalement pour un lac), et un polariseur vertical l’éteint. Dans le formalisme de Mueller, avec le repère (\(\hat s\), \(\hat k\times\hat s\)),</p>
\[\mathbf M_R = \begin{pmatrix}\tfrac{R_s+R_p}{2}&\tfrac{R_s-R_p}{2}&0&0\\ \tfrac{R_s-R_p}{2}&\tfrac{R_s+R_p}{2}&0&0\\0&0&r_sr_p&0\\0&0&0&r_sr_p\end{pmatrix},\]
<p>et la transmission a la même forme avec \(T_{s,p} = 1-R_{s,p}\). La lumière transmise est donc en partie polarisée p, si bien que le filtre qui supprime les reflets <em>laisse aussi passer davantage de la lumière venue de sous la surface</em>. C’est pourquoi les galets apparaissent.</p>
</div><div>
<h3>La polarisation du ciel bleu</h3>
<p>Les molécules de l’air sont bien plus petites que la longueur d’onde ; chacune rayonne donc comme un dipôle entraîné par le champ incident. La lumière diffusée sous l’angle \(\gamma\) par rapport au Soleil a la fonction de phase \(\tfrac34(1+\cos^2\gamma)\) et le degré de polarisation</p>
\[P(\gamma) = P_\text{max}\,\frac{\sin^2\gamma}{1+\cos^2\gamma},\]
<p>avec le vecteur E perpendiculaire au plan contenant le Soleil et la ligne de visée. La polarisation est maximale sur le grand cercle situé à 90° du Soleil : c’est là qu’un polariseur assombrit le plus le ciel. La diffusion simple pure par l’air (facteur de dépolarisation 0,028) donne \(P_\text{max} = 0{,}95\). La diffusion multiple, les aérosols et la lumière réfléchie par le sol l’abaissent à 0,6–0,8 par temps clair et produisent les points neutres d’Arago, de Babinet et de Brewster, que ce modèle de diffusion simple ne montre pas.</p>
<p>La luminance du ciel suit la solution de diffusion simple pour une couche homogène d’épaisseur optique de Rayleigh \(\tau(\lambda)\), vue du sol (Chandrasekhar 1950) :</p>
\[L(\mu_v) = \frac{F_0}{4\pi}\tfrac34(1+\cos^2\gamma)\,\frac{\mu_s}{\mu_s-\mu_v}\left(e^{-\tau/\mu_s}-e^{-\tau/\mu_v}\right),\]
\[\tau(\lambda) = 0{,}008569\,\lambda^{-4}\left(1+0{,}0113\lambda^{-2}+0{,}00013\lambda^{-4}\right)\ (\lambda\text{ en µm}),\]
<p>évaluée à 16 longueurs d’onde pour un Soleil à 5778 K et convertie en sRGB avec les fonctions colorimétriques CIE 1931. Elle donne, sans aucun ajustement, un zénith bleu profond, un horizon pâle et un Soleil bas jaune. L’ozone et les aérosols ne sont pas modélisés.</p>
<h3>Ce que calcule chaque pixel</h3>
<p>Un rayon de la caméra qui atteint l’eau (ridée) est dédoublé. Sa direction miroir regarde vers le ciel : le vecteur de Stokes de la lumière du ciel est tourné du repère du plan de diffusion vers celui du plan d’incidence, multiplié par \(\mathbf M_R\), puis tourné dans le repère du filtre. Sa direction réfractée atteint les galets à la profondeur \(D\). Ils sont éclairés par le Soleil et le ciel à travers la surface, et l’absorption de l’eau pure (Pope &amp; Fry 1997) agit à la descente et à la remontée, ce qui rend l’eau profonde bleu-vert. La lumière venue du fond sort à travers \(\mathbf M_T\), avec une luminance divisée par \(n^2\). L’appareil mesure l’exposition de la scène sans filtre et compense le facteur de filtre ; tourner le filtre ne change donc que la lumière polarisée.</p>
<p>Les vaguelettes inclinent la normale locale : la condition de Brewster n’est donc remplie qu’en moyenne, et les vagues plus petites qu’un pixel sont moyennées. Diffusion simple, atmosphère au-dessus d’une Terre plate, eau à réflexion spéculaire et galets gris : telles sont les approximations faites ici.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Vectores de Stokes y matrices de Mueller</h3>
<p>La luz natural es una superposición aleatoria de estados de polarización. Su contenido medible son cuatro intensidades, el vector de Stokes</p>
\[\mathbf S = \begin{pmatrix} I \\ Q \\ U \\ V\end{pmatrix} = \begin{pmatrix} I_{0^\circ}+I_{90^\circ} \\ I_{0^\circ}-I_{90^\circ} \\ I_{45^\circ}-I_{-45^\circ} \\ I_\text{R}-I_\text{L}\end{pmatrix},\qquad P = \frac{\sqrt{Q^2+U^2+V^2}}{I}\le 1 .\]
<p>Todo elemento óptico lineal transforma \(\mathbf S\) en \(\mathbf M\mathbf S\) mediante una matriz de Mueller de 4×4. La de un polarizador lineal ideal con el eje a \(\theta\) es</p>
\[\mathbf M_\text{pol}(\theta)=\tfrac12\begin{pmatrix}1&\cos2\theta&\sin2\theta&0\\ \cos2\theta&\cos^22\theta&\cos2\theta\sin2\theta&0\\ \sin2\theta&\cos2\theta\sin2\theta&\sin^22\theta&0\\0&0&0&0\end{pmatrix},\]
<p>y la ley de Malus, \(I = I_0\cos^2(\theta_2-\theta_1)\), se obtiene al multiplicar dos de ellas. Tres polarizadores a 0°, 45° y 90° dejan pasar \(\tfrac12\cdot\tfrac12\cdot\tfrac12 = \tfrac18\) de la luz no polarizada, aunque el primero y el último solos no dejan pasar nada. El del medio no se limita a dejar pasar luz; <em>crea</em> un estado nuevo que tiene una componente a lo largo del analizador. Una lámina de cuarto de onda a 45° convierte la luz lineal en circular. Por eso los polarizadores fotográficos son <em>circulares</em>: un polarizador lineal seguido de una lámina λ/4, de modo que la luz que llega a los divisores de haz de la detección de fase y de la medición de la exposición ya no está polarizada linealmente.</p>
<p>Los filtros reales no son ideales. Esta página usa \(k_1 = 0{,}80\) a lo largo del eje y \(k_2 = 0{,}002\) en dirección transversal, lo que da el conocido factor de filtro de 1,3 EV para la luz no polarizada.</p>
<h3>La reflexión de Fresnel y el ángulo de Brewster</h3>
<p>En una interfaz, las componentes del campo perpendicular (s) y paralela (p) al plano de incidencia se reflejan con amplitudes distintas:</p>
\[r_s=\frac{n_1\cos\theta_i-n_2\cos\theta_t}{n_1\cos\theta_i+n_2\cos\theta_t},\qquad r_p=\frac{n_2\cos\theta_i-n_1\cos\theta_t}{n_2\cos\theta_i+n_1\cos\theta_t}.\]
<p>\(r_p\) se anula cuando los rayos reflejado y refractado son perpendiculares, en \(\tan\theta_B = n_2/n_1\): 53,1° para el agua y 56,6° para el vidrio crown. Ahí la reflexión tiene polarización s pura (horizontal en un lago), y un polarizador vertical la extingue. En forma de Mueller, con el sistema de referencia (\(\hat s\), \(\hat k\times\hat s\)),</p>
\[\mathbf M_R = \begin{pmatrix}\tfrac{R_s+R_p}{2}&\tfrac{R_s-R_p}{2}&0&0\\ \tfrac{R_s-R_p}{2}&\tfrac{R_s+R_p}{2}&0&0\\0&0&r_sr_p&0\\0&0&0&r_sr_p\end{pmatrix},\]
<p>y la transmisión tiene la misma forma con \(T_{s,p} = 1-R_{s,p}\). La luz transmitida tiene, por tanto, polarización p parcial, así que el filtro que elimina los reflejos <em>también deja pasar más luz de debajo de la superficie</em>. Por eso aparecen los guijarros.</p>
</div><div>
<h3>La polarización del cielo azul</h3>
<p>Las moléculas del aire son mucho más pequeñas que la longitud de onda, así que cada una radia como un dipolo impulsado por el campo incidente. La luz dispersada con un ángulo \(\gamma\) respecto al Sol tiene la función de fase \(\tfrac34(1+\cos^2\gamma)\) y el grado de polarización</p>
\[P(\gamma) = P_\text{max}\,\frac{\sin^2\gamma}{1+\cos^2\gamma},\]
<p>con el vector E perpendicular al plano que contiene el Sol y la línea de visión. La polarización es máxima en el círculo máximo situado a 90° del Sol, que es donde un polarizador oscurece más el cielo. La dispersión simple pura por el aire (factor de despolarización 0,028) da \(P_\text{max} = 0{,}95\). La dispersión múltiple, los aerosoles y la luz reflejada por el suelo la bajan a 0,6–0,8 en días despejados y producen los puntos neutros de Arago, Babinet y Brewster, que este modelo de dispersión simple no muestra.</p>
<p>La radiancia del cielo usa la solución de dispersión simple para una capa homogénea de espesor óptico de Rayleigh \(\tau(\lambda)\) vista desde el suelo (Chandrasekhar 1950):</p>
\[L(\mu_v) = \frac{F_0}{4\pi}\tfrac34(1+\cos^2\gamma)\,\frac{\mu_s}{\mu_s-\mu_v}\left(e^{-\tau/\mu_s}-e^{-\tau/\mu_v}\right),\]
\[\tau(\lambda) = 0{,}008569\,\lambda^{-4}\left(1+0{,}0113\lambda^{-2}+0{,}00013\lambda^{-4}\right)\ (\lambda\text{ en µm}),\]
<p>evaluada en 16 longitudes de onda para un Sol de 5778 K y convertida a sRGB con las funciones de igualación de color CIE 1931. Da, sin ningún ajuste, un cenit azul intenso, un horizonte pálido y un Sol bajo amarillo. El ozono y los aerosoles no se modelan.</p>
<h3>Qué calcula cada píxel</h3>
<p>Un rayo de la cámara que llega al agua (ondulada) se divide en dos. Su dirección especular mira al cielo: el vector de Stokes de la luz del cielo se gira del sistema de referencia del plano de dispersión al del plano de incidencia, se multiplica por \(\mathbf M_R\) y se gira al sistema del filtro. Su dirección refractada llega a los guijarros a la profundidad \(D\). El Sol y el cielo los iluminan a través de la superficie, y la absorción del agua pura (Pope &amp; Fry 1997) actúa al bajar y al subir, lo que tiñe de verde azulado el agua profunda. La luz que viene de abajo sale a través de \(\mathbf M_T\), con la radiancia dividida por \(n^2\). La cámara mide la exposición de la escena sin filtro y compensa el factor de filtro, de modo que girar el filtro solo cambia la luz polarizada.</p>
<p>Las ondas del agua inclinan la normal local, así que la condición de Brewster solo se cumple en promedio, y las ondas más pequeñas que un píxel se promedian. Las aproximaciones declaradas son la dispersión simple, una atmósfera sobre una Tierra plana, agua de reflexión especular y guijarros grises.</p>
</div></div>` },
// theory, title
{ of: 'af8dd215',
  de: 'Doppelbrechung: zwei Brechzahlen in einem Material',
  fr: 'Biréfringence : deux indices dans un même matériau',
  es: 'Birrefringencia: dos índices en un mismo material' },
// theory
{ of: 'f8b4a97b',
  de: r`<div class="theory-cols"><div>
<h3>Einachsige Kristalle und Walk-off</h3>
<p>In einem einachsigen Kristall gilt für die ordentliche Welle in jeder Richtung \(n_o\). Die außerordentliche Welle ist in der Ebene polarisiert, die die optische Achse enthält; für sie gilt eine Brechzahl zwischen \(n_o\) und \(n_e\), die von ihrer Richtung abhängt. Ihre Energie (der Poynting-Vektor) läuft nicht parallel zu ihrem Wellenvektor. Liegt die Wellennormale unter dem Winkel \(\theta\) zur optischen Achse, so weicht der Strahl ab um</p>
\[\tan\rho = \frac{(1-n_o^2/n_e^2)\tan\theta}{1+(n_o^2/n_e^2)\tan^2\theta},\qquad \tan\rho_\text{max} = \frac{|n_e^2-n_o^2|}{2n_on_e}\ \text{bei}\ \tan\theta = \frac{n_e}{n_o}.\]
<p>Bei senkrechtem Einfall auf eine Platte der Dicke \(t\) treten die beiden Polarisationen als parallele Strahlen aus, die um \(d = t\tan\rho\) versetzt sind. Quarz liefert 5,9 µm pro mm, Lithiumniobat 39 µm pro mm und Kalkspat 110 µm pro mm. Darum erzeugt Kalkspat so auffällige Doppelbilder, und darum ist ein Tiefpassfilter (OLPF) aus Quarz für Pixel von 4–6 µm etwa einen Millimeter dick.</p>
<h3>Der optische Tiefpassfilter</h3>
<p>Eine Platte teilt jeden Bildpunkt in zwei Kopien im Abstand \(d\). Eine Viertelwellenplatte (oder ein Depolarisator) macht beide Kopien zirkular polarisiert, und eine zweite, um 90° gedrehte Platte teilt jede noch einmal. Die vier gleich hellen Punkte bilden ein Quadrat der Seitenlänge \(d\) mit der Übertragungsfunktion \(|\cos\pi\nu_x d|\,|\cos\pi\nu_y d|\). Mit \(d = p\) fällt die erste Nullstelle genau auf die Nyquist-Frequenz \(1/(2p)\); das unterdrückt das Moiré und das Aliasing der Farben, die das <a href="#/sampling">Labor zur Abtastung</a> zeigt. Der Preis ist ein kleiner Verlust an MTF unterhalb von Nyquist. Deshalb lassen viele moderne Kameras den Filter weg oder heben seine Wirkung mit einer zweiten, umgekehrten Platte auf.</p>
</div><div>
<h3>Spannungsdoppelbrechung und Fotoelastizität</h3>
<p>Ein isotropes Material wird unter mechanischer Spannung doppelbrechend. Der Unterschied der Brechzahlen entlang der Hauptspannungsrichtungen ist proportional zur Differenz der Hauptspannungen (Brewster 1816; Maxwell 1853):</p>
\[n_1-n_2 = C(\sigma_1-\sigma_2),\qquad \Gamma = Ct(\sigma_1-\sigma_2),\qquad N = \frac{\Gamma}{\lambda} = \frac{t(\sigma_1-\sigma_2)}{f_\sigma}.\]
<p>In einem zirkularen Polariskop (Polarisator, λ/4, Probe, λ/4, Analysator) ist die durchgelassene Intensität \(\sin^2(\pi\Gamma/\lambda)\), unabhängig von der Richtung der Spannung. Die Streifen sind daher <em>Isochromaten</em>, Linien mit konstantem \(\sigma_1-\sigma_2\). In weißem Licht hat jede Ordnung ihre eigene, durch Interferenz entstehende Farbe (die Folge von Michel-Lévy), und das Rot erster Ordnung bei Γ ≈ 551 nm ist der empfindlichste Farbton. Ein ebenes Polariskop bringt den Faktor \(\sin^2 2(\varphi-\alpha)\) hinzu und damit dunkle <em>Isoklinen</em> dort, wo eine Hauptspannung parallel zum Polarisator liegt.</p>
<p>Für die Scheibe unter diametraler Druckbelastung gibt es das geschlossene Spannungsfeld von Hertz (1883):</p>
\[\sigma_y = -\frac{2P}{\pi t}\left[\frac{(R-y)^3}{r_1^4}+\frac{(R+y)^3}{r_2^4}-\frac1D\right],\]
<p>mit ähnlichen Ausdrücken für \(\sigma_x\) und \(\tau_{xy}\). In der Mitte ist \(\sigma_1-\sigma_2 = 8P/(\pi Dt)\); so kalibriert man die spannungsoptische Konstante \(f_\sigma\) eines fotoelastischen Materials. Dieselbe Physik setzt auch der Optik Grenzen. Haltekräfte und Restspannungen vom Tempern erzeugen in einer Linse aus N-BK7 (C = 2,77 Br) eine Retardation von einigen Nanometern. Für die Fotografie ist das harmlos, für Polarimeter, Interferometer und die polarisationsempfindlichen Koronografen von Weltraumteleskopen aber wichtig. Glashersteller geben sie in nm/cm an.</p>
<p>Die Seite behandelt die Farbe des Spannungsmusters als dispersionsfrei (dasselbe Γ bei jeder Wellenlänge), setzt einen ebenen Spannungszustand voraus und verwendet eine weiße Quelle mit energiegleichem Spektrum.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Cristaux uniaxes et walk-off</h3>
<p>Dans un cristal uniaxe, l’onde ordinaire voit \(n_o\) dans toutes les directions. L’onde extraordinaire, polarisée dans le plan qui contient l’axe optique, voit un indice compris entre \(n_o\) et \(n_e\), qui dépend de sa direction. Son énergie (le vecteur de Poynting) n’est pas parallèle à son vecteur d’onde. Pour une normale d’onde à \(\theta\) de l’axe optique, le rayon s’écarte de</p>
\[\tan\rho = \frac{(1-n_o^2/n_e^2)\tan\theta}{1+(n_o^2/n_e^2)\tan^2\theta},\qquad \tan\rho_\text{max} = \frac{|n_e^2-n_o^2|}{2n_on_e}\ \text{pour}\ \tan\theta = \frac{n_e}{n_o}.\]
<p>En incidence normale sur une lame d’épaisseur \(t\), les deux polarisations ressortent en faisceaux parallèles décalés de \(d = t\tan\rho\). Le quartz donne 5,9 µm par mm, le niobate de lithium 39 µm par mm et la calcite 110 µm par mm. C’est pourquoi la calcite produit des images doubles spectaculaires, et pourquoi un filtre passe-bas optique (OLPF) en quartz pour des pixels de 4–6 µm a environ un millimètre d’épaisseur.</p>
<h3>Le filtre passe-bas optique</h3>
<p>Une lame dédouble chaque point de l’image en deux copies distantes de \(d\). Une lame quart d’onde (ou un dépolariseur) rend les deux copies circulaires, et une seconde lame, tournée de 90°, dédouble encore chacune d’elles. Les quatre points égaux forment un carré de côté \(d\), dont la fonction de transfert est \(|\cos\pi\nu_x d|\,|\cos\pi\nu_y d|\). Avec \(d = p\), le premier zéro tombe exactement à la fréquence de Nyquist \(1/(2p)\), ce qui supprime le moiré et le repliement de couleur montrés dans le <a href="#/sampling">laboratoire sur l’échantillonnage</a>. Le prix à payer est une petite perte de FTM en dessous de Nyquist ; c’est pourquoi beaucoup d’appareils modernes se passent du filtre ou l’annulent par une seconde lame inversée.</p>
</div><div>
<h3>Biréfringence sous contrainte et photoélasticité</h3>
<p>Un matériau isotrope soumis à une contrainte devient biréfringent. La différence d’indice entre les directions principales de contrainte est proportionnelle à la différence des contraintes (Brewster 1816 ; Maxwell 1853) :</p>
\[n_1-n_2 = C(\sigma_1-\sigma_2),\qquad \Gamma = Ct(\sigma_1-\sigma_2),\qquad N = \frac{\Gamma}{\lambda} = \frac{t(\sigma_1-\sigma_2)}{f_\sigma}.\]
<p>Dans un polariscope circulaire (polariseur, λ/4, échantillon, λ/4, analyseur), l’intensité transmise est \(\sin^2(\pi\Gamma/\lambda)\), indépendante de la direction de la contrainte. Les franges sont donc des <em>isochromatiques</em>, lignes de \(\sigma_1-\sigma_2\) constant. En lumière blanche, chaque ordre a sa couleur d’interférence (la séquence de Michel-Lévy), et le rouge du premier ordre, à Γ ≈ 551 nm, est la teinte la plus sensible. Un polariscope plan ajoute le facteur \(\sin^2 2(\varphi-\alpha)\), donc des <em>isoclines</em> sombres là où une contrainte principale est parallèle au polariseur.</p>
<p>Pour le disque en compression diamétrale, on dispose du champ de contraintes explicite de Hertz (1883) :</p>
\[\sigma_y = -\frac{2P}{\pi t}\left[\frac{(R-y)^3}{r_1^4}+\frac{(R+y)^3}{r_2^4}-\frac1D\right],\]
<p>avec des expressions semblables pour \(\sigma_x\) et \(\tau_{xy}\). Au centre, \(\sigma_1-\sigma_2 = 8P/(\pi Dt)\), ce qui sert à étalonner la constante photoélastique \(f_\sigma\) d’un matériau. La même physique limite l’optique. Les efforts de montage et les contraintes résiduelles du recuit dans une lentille en N-BK7 (C = 2,77 Br) produisent des nanomètres de retard de phase. C’est sans conséquence en photographie, mais cela compte pour les polarimètres, les interféromètres et les coronographes sensibles à la polarisation des télescopes spatiaux. Les verriers le spécifient en nm/cm.</p>
<p>La page traite la couleur de la figure de contraintes comme sans dispersion (le même Γ à toutes les longueurs d’onde), suppose des contraintes planes et utilise une source blanche d’égale énergie.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Cristales uniáxicos y walk-off</h3>
<p>En un cristal uniáxico, la onda ordinaria ve \(n_o\) en todas las direcciones. La onda extraordinaria, polarizada en el plano que contiene el eje óptico, ve un índice entre \(n_o\) y \(n_e\) que depende de su dirección. Su energía (el vector de Poynting) no es paralela a su vector de onda. Para una normal de onda a \(\theta\) del eje óptico, el rayo se desvía</p>
\[\tan\rho = \frac{(1-n_o^2/n_e^2)\tan\theta}{1+(n_o^2/n_e^2)\tan^2\theta},\qquad \tan\rho_\text{max} = \frac{|n_e^2-n_o^2|}{2n_on_e}\ \text{para}\ \tan\theta = \frac{n_e}{n_o}.\]
<p>Con incidencia normal en una lámina de espesor \(t\), las dos polarizaciones salen como haces paralelos desplazados \(d = t\tan\rho\). El cuarzo da 5,9 µm por mm; el niobato de litio, 39 µm por mm, y la calcita, 110 µm por mm. Por eso la calcita produce imágenes dobles espectaculares, y por eso un filtro óptico de paso bajo (OLPF) de cuarzo para píxeles de 4–6 µm tiene alrededor de un milímetro de espesor.</p>
<h3>El filtro óptico de paso bajo</h3>
<p>Una lámina divide cada punto de la imagen en dos copias separadas una distancia \(d\). Una lámina de cuarto de onda (o un despolarizador) hace circulares las dos copias, y una segunda lámina, girada 90°, vuelve a dividir cada una. Los cuatro puntos iguales forman un cuadrado de lado \(d\), cuya función de transferencia es \(|\cos\pi\nu_x d|\,|\cos\pi\nu_y d|\). Con \(d = p\), el primer cero cae exactamente en la frecuencia de Nyquist \(1/(2p)\), lo que suprime el muaré y el aliasing de color que se muestran en el <a href="#/sampling">laboratorio de muestreo</a>. El precio es una pequeña pérdida de MTF por debajo de Nyquist; por eso muchas cámaras modernas prescinden del filtro o lo anulan con una segunda lámina invertida.</p>
</div><div>
<h3>Birrefringencia por tensión y fotoelasticidad</h3>
<p>Un material isótropo sometido a tensión se vuelve birrefringente. La diferencia de índice entre las direcciones principales de tensión es proporcional a la diferencia de tensiones (Brewster 1816; Maxwell 1853):</p>
\[n_1-n_2 = C(\sigma_1-\sigma_2),\qquad \Gamma = Ct(\sigma_1-\sigma_2),\qquad N = \frac{\Gamma}{\lambda} = \frac{t(\sigma_1-\sigma_2)}{f_\sigma}.\]
<p>En un polariscopio circular (polarizador, λ/4, muestra, λ/4, analizador), la intensidad transmitida es \(\sin^2(\pi\Gamma/\lambda)\), independiente de la dirección de la tensión. Las franjas son, por tanto, <em>isocromáticas</em>, líneas de \(\sigma_1-\sigma_2\) constante. En luz blanca, cada orden tiene su color de interferencia (la secuencia de Michel-Lévy), y el rojo de primer orden, en Γ ≈ 551 nm, es el tono más sensible. Un polariscopio plano multiplica por \(\sin^2 2(\varphi-\alpha)\), lo que añade <em>isoclinas</em> oscuras donde una tensión principal es paralela al polarizador.</p>
<p>El disco bajo compresión diametral tiene el campo de tensiones en forma cerrada de Hertz (1883):</p>
\[\sigma_y = -\frac{2P}{\pi t}\left[\frac{(R-y)^3}{r_1^4}+\frac{(R+y)^3}{r_2^4}-\frac1D\right],\]
<p>con expresiones parecidas para \(\sigma_x\) y \(\tau_{xy}\). En el centro, \(\sigma_1-\sigma_2 = 8P/(\pi Dt)\), y así se calibra la constante fotoelástica \(f_\sigma\) de un material. La misma física limita la óptica. Las fuerzas de montaje y las tensiones residuales del recocido en una lente de N-BK7 (C = 2,77 Br) producen nanómetros de retardo. Eso es inofensivo en fotografía, pero importa en los polarímetros, los interferómetros y los coronógrafos sensibles a la polarización de los telescopios espaciales. Los fabricantes de vidrio lo especifican en nm/cm.</p>
<p>La página trata el color del patrón de tensiones como libre de dispersión (el mismo Γ en todas las longitudes de onda), supone tensión plana y usa una fuente blanca de igual energía.</p>
</div></div>` },
// check, question
{ of: '4442bd98',
  de: 'Du drehst einen Polfilter, während du blauen Himmel fotografierst. Wo wird der Himmel am stärksten dunkler?',
  fr: 'Vous tournez un filtre polarisant en photographiant un ciel bleu. Où le ciel s’assombrit-il le plus ?',
  es: 'Giras un filtro polarizador mientras fotografías un cielo azul. ¿Dónde se oscurece más el cielo?' },
// check, option 1
{ of: 'e4f5a458',
  de: 'Überall gleich',
  fr: 'Partout de la même façon',
  es: 'En todas partes por igual' },
// check, option 2
{ of: '625f225f',
  de: 'In einem Band etwa 90° von der Sonne entfernt',
  fr: 'Dans une bande à environ 90° du Soleil',
  es: 'En una banda a unos 90° del Sol' },
// check, option 3
{ of: '23246352',
  de: 'Direkt neben der Sonne',
  fr: 'Juste à côté du Soleil',
  es: 'Justo al lado del Sol' },
// check, why
{ of: '9e5c0825',
  de: 'Sonnenlicht, das an Luftmolekülen gestreut wird, ist im rechten Winkel zum Sonnenlicht am stärksten polarisiert. Dort kann der Filter das meiste davon zurückhalten. Nahe der Sonne oder ihr gegenüber gibt es wenig polarisiertes Licht, das er zurückhalten könnte.',
  fr: 'La lumière du Soleil diffusée par les molécules de l’air est la plus polarisée à angle droit de la lumière solaire. Là, le filtre peut en arrêter la plus grande partie ; près du Soleil ou à l’opposé, il y a peu de lumière polarisée à arrêter.',
  es: 'La luz del Sol dispersada por las moléculas del aire está más polarizada en ángulo recto con la luz solar. Ahí el filtro puede bloquear la mayor parte; cerca del Sol o en el lado opuesto hay poca luz polarizada que bloquear.' },
];
