// Spectroscopy: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: '2f564a84',
  de: r`<p>Schickt man Sonnenlicht durch ein Prisma, so fächert es sich zu einem Regenbogen auf, einem <strong>Spektrum</strong>. Sieht man genau hin, ist dieser Regenbogen von Tausenden dunkler Linien durchzogen. Jede ist der Fingerabdruck eines Elements, das Licht genau seiner eigenen Farbe verschluckt. Aus diesen Linien liest die Astronomie ab, woraus Sterne bestehen, wie heiß sie sind und wie schnell sie sich bewegen.</p>
<p>Ein Spektrograf zerlegt Licht mit einem Prisma oder mit einem Gitter, einer Fläche mit Tausenden feiner Furchen. Wie fein er zwei Farben unterscheiden kann, hängt vor allem davon ab, wie viele Furchen das Licht bedeckt: Mehr Furchen zeigen feinere Einzelheiten.</p>`,
  fr: r`<p>Faites passer la lumière du Soleil dans un prisme : elle s’étale en un arc-en-ciel, un <strong>spectre</strong>. Regardez de près, et cet arc-en-ciel est traversé de milliers de raies sombres, chacune étant l’empreinte d’un élément qui absorbe la lumière à sa couleur bien précise. Dans ces raies, les astronomes lisent de quoi sont faites les étoiles, quelle est leur température et à quelle vitesse elles se déplacent.</p>
<p>Un spectrographe étale la lumière avec un prisme ou avec un réseau, une surface gravée de milliers de traits fins. La finesse avec laquelle il distingue deux couleurs dépend surtout du nombre de traits que couvre la lumière : plus il y a de traits, plus le détail est fin.</p>`,
  es: r`<p>Haz pasar la luz del Sol por un prisma y se abrirá en un arcoíris, un <strong>espectro</strong>. Míralo de cerca y verás que lo cruzan miles de líneas oscuras, cada una la huella de un elemento que absorbe la luz justo en su propio color. En esas líneas los astrónomos leen de qué están hechas las estrellas, a qué temperatura están y a qué velocidad se mueven.</p>
<p>Un espectrógrafo separa la luz con un prisma o con una red, una superficie grabada con miles de surcos finos. Con qué finura puede distinguir dos colores depende sobre todo de cuántos surcos cubre la luz: a más surcos, más detalle.</p>` },
// try 1
{ of: '8f89680b',
  de: 'Stelle die beleuchtete Gitterbreite auf 1 mm und zoome auf 589 nm: Die gelbe Natriumlinie sieht einfach aus. Bei 5 mm teilt sie sich in zwei Linien im Abstand von 0,6 nm.',
  fr: 'Réglez la largeur éclairée du réseau sur 1 mm et zoomez sur 589 nm : la raie jaune du sodium paraît simple. À 5 mm, elle se dédouble en deux raies distantes de 0,6 nm.',
  es: 'Pon el ancho iluminado de la red en 1 mm y haz zoom en 589 nm: la línea amarilla del sodio parece una sola. Con 5 mm se divide en dos líneas separadas 0,6 nm.' },
// try 2
{ of: '9080f63a',
  de: r`Wechsle zur 2. <strong>Beugungsordnung</strong>: Das Auflösungsvermögen verdoppelt sich, aber die Ordnungen beginnen sich zu überlappen. Schalte den Ordnungsfilter ein.`,
  fr: r`Passez au 2e <strong>ordre de diffraction</strong> : le pouvoir de résolution double, mais les ordres commencent à se chevaucher. Activez le filtre de tri des ordres.`,
  es: r`Cambia al 2.º <strong>orden de difracción</strong>: el poder de resolución se duplica, pero los órdenes empiezan a solaparse. Activa el filtro separador de órdenes.` },
// try 3
{ of: 'dbefb3fe',
  de: r`Wechsle zum <strong>Prisma</strong> und vergleiche, wie ungleichmäßig es Blau und Rot auffächert.`,
  fr: r`Passez au <strong>Prisme</strong> et comparez : il étale le bleu et le rouge de façon très inégale.`,
  es: r`Cambia al <strong>Prisma</strong> y compara con qué desigualdad separa el azul y el rojo.` },
// rule
{ of: 'c8380e63',
  de: r`\[R = \frac{\lambda}{\delta\lambda} = mN\]
<p>Ein Gitter trennt zwei Wellenlängen im Abstand \(\delta\lambda\), wenn die Ordnung \(m\) mal die Zahl der beleuchteten Furchen \(N\) größer ist als \(\lambda/\delta\lambda\). Die beiden Natriumlinien bei 589,0 und 589,6 nm brauchen \(R \approx 1000\): 2 mm eines Gitters mit 600 Linien/mm ergeben in erster Ordnung \(R = 1200\), gerade genug. Eine Dopplerverschiebung ändert Wellenlängen um \(v/c\); \(R = 100\,000\) löst also 3 km/s auf, und passt man Tausende von Linien an, so lassen sich Geschwindigkeiten auf wenige Meter pro Sekunde genau bestimmen.</p>`,
  fr: r`\[R = \frac{\lambda}{\delta\lambda} = mN\]
<p>Un réseau sépare deux longueurs d’onde distantes de \(\delta\lambda\) quand l’ordre \(m\) multiplié par le nombre de traits éclairés \(N\) dépasse \(\lambda/\delta\lambda\). Les deux raies du sodium, à 589,0 et 589,6 nm, demandent \(R \approx 1000\) : 2 mm d’un réseau de 600 traits/mm au premier ordre donnent \(R = 1200\), tout juste assez. Un décalage Doppler change les longueurs d’onde de \(v/c\) : \(R = 100\,000\) résout donc 3 km/s, et l’ajustement de milliers de raies fixe les vitesses au mètre par seconde près.</p>`,
  es: r`\[R = \frac{\lambda}{\delta\lambda} = mN\]
<p>Una red separa dos longitudes de onda distantes \(\delta\lambda\) cuando el orden \(m\) multiplicado por el número de surcos iluminados \(N\) supera \(\lambda/\delta\lambda\). Las dos líneas del sodio, a 589,0 y 589,6 nm, necesitan \(R \approx 1000\): 2 mm de una red de 600 líneas/mm en primer orden dan \(R = 1200\), lo justo. Un desplazamiento Doppler cambia las longitudes de onda en \(v/c\), así que \(R = 100\,000\) resuelve 3 km/s, y ajustando miles de líneas las velocidades se determinan con una precisión de metros por segundo.</p>` },
// rule, limits
{ of: 'ea83c882',
  de: r`\(R = mN\) ist die Grenze, die die Beugung einem perfekten Gitter setzt. Einen realen Spektrografen begrenzen meist die Breite seines Spalts, wie sie auf dem Detektor abgebildet wird, und die Pixel. Außerdem überlappen sich höhere Ordnungen, wenn sie nicht ein Filter oder ein Querdispersor trennt.`,
  fr: r`\(R = mN\) est la limite de diffraction d’un réseau parfait. Un spectrographe réel est en général limité par la largeur de sa fente projetée sur le détecteur et par les pixels, et les ordres élevés se chevauchent si un filtre ou un disperseur croisé ne les sépare pas.`,
  es: r`\(R = mN\) es el límite de difracción de una red perfecta. A un espectrógrafo real suelen limitarlo la anchura de su rendija proyectada sobre el detector y los píxeles; además, los órdenes superiores se solapan si no los separa un filtro o un dispersor cruzado.` },
// theory, title
{ of: '0bc8d895',
  de: 'Wie Spektrografen Wellenlängen trennen',
  fr: 'Comment les spectrographes séparent les longueurs d’onde',
  es: 'Cómo separan los espectrógrafos las longitudes de onda' },
// theory
{ of: '2ebe2041',
  de: r`<div class="theory-cols"><div>
<h3>Prismen</h3>
<p>Ein Prisma lenkt Licht um einen Betrag ab, der von seiner Brechzahl abhängt. Weil Glas Dispersion zeigt, trennen sich die Wellenlängen. Das Auflösungsvermögen folgt aus dem Wegunterschied quer über das Bündel. Die beiden Ränder der Wellenfront durchlaufen Glasdicken, die sich um die Basis \(b\) unterscheiden, also gilt</p>
\[R = \frac{\lambda}{\delta\lambda} = b\left|\frac{dn}{d\lambda}\right|.\]
<p>Dichte Flintgläser mit steiler Dispersion übertreffen Krongläser um den Faktor vier, und alle Gläser fächern Blau viel stärker auf als Rot. Ein Prismenspektrum ist deshalb stark nichtlinear, und Glas absorbiert im UV und IR. In der Astronomie haben sich Prismen als Querdispersoren gehalten, als niedrig auflösende „Grisms“ und in Instrumenten, bei denen es auf jedes Photon ankommt.</p>
<h3>Gitter</h3>
<p>Ein Gitter mit dem Furchenabstand \(d\) lenkt Licht in die Richtungen, in denen der Wegunterschied zwischen benachbarten Furchen eine ganze Zahl von Wellenlängen beträgt:</p>
\[m\lambda = d(\sin\alpha + \sin\beta),\qquad \frac{d\beta}{d\lambda} = \frac{m}{d\cos\beta}.\]
<p>Bei \(N\) beleuchteten Furchen verengt die Interferenz jede Ordnung auf die Breite \(\lambda/(mN)\), also</p>
\[R = mN = \frac{W(\sin\alpha+\sin\beta)}{\lambda},\]
<p>Das hängt nur von der beleuchteten Breite \(W\) und den Winkeln ab, nicht für sich genommen von der Furchendichte. Zwei Linien sind gerade noch aufgelöst (Rayleigh), wenn das Maximum der einen auf die erste Nullstelle der anderen fällt. Die Senke zwischen ihnen liegt dann bei \(8/\pi^2 = 81\,\%\). Das Natrium-D-Dublett (0,597 nm) braucht \(R \ge 987\).</p>
</div><div>
<h3>Blaze und überlappende Ordnungen</h3>
<p>Ein Gitter mit flachen Furchen schickt das meiste Licht in die nullte Ordnung, die nicht spektral zerlegt ist. Kippt man jede Furchenfacette um den Blaze-Winkel \(\theta_B\), so fällt die Spiegelreflexion an der Facette bei der Blaze-Wellenlänge mit der Ordnung \(m\) zusammen. Die Beugungseinhüllende der einzelnen Facette</p>
\[\eta_m(\lambda) = \mathrm{sinc}^2\!\left[\frac{\pi d\cos\theta_B}{\lambda}\big(\sin(\alpha-\theta_B)+\sin(\beta-\theta_B)\big)\right]\]
<p>hat dort ihr Maximum. Ein Blaze bei 500 nm in Ordnung 1 wirkt auch für 250 nm in Ordnung 2. Derselbe Austrittswinkel \(\beta\) empfängt \(\lambda\) in Ordnung 1, \(\lambda/2\) in Ordnung 2 und so weiter; die Ordnungen überlappen sich also jenseits des <em>freien Spektralbereichs</em> \(\lambda/m\). Ein Ordnungsfilter oder ein Querdispersor trennt sie. Der Streifen zeigt, was ohne diese Trennung auf den Detektor fällt. Das ist skalare Theorie: Reale Gitter zeigen polarisationsabhängige Wood-Anomalien, besonders bei hoher Furchendichte.</p>
<h3>Die Spektren auf dieser Seite</h3>
<p>Ein <em>Echelle</em> ist ein grobes Gitter (einige zehn Furchen pro mm), das unter einem steilen Blaze-Winkel in sehr hohen Ordnungen (m ≈ 50–150) benutzt wird. Sein Auflösungsvermögen ist riesig, sein freier Spektralbereich λ/m aber nur wenige Nanometer breit. Ein rechtwinklig dazu stehendes Prisma oder Gitter, der <em>Querdispersor</em>, trennt die Ordnungen in senkrechter Richtung, sodass das Spektrum einen quadratischen Detektor als Stapel kurzer Regenbögen füllt: das Echellogramm.</p>
<h3>Der Spalt bestimmt die Auflösung</h3>
<p>An einem Teleskop sieht der Spektrograf keinen Punkt, sondern einen durch das Seeing verwischten Stern. Die Spaltbreite \(\phi\) am Himmel wird auf den Detektor abgebildet, und für ein Echelle in Littrow-Anordnung ergibt das</p>
\[R = \frac{2\tan\theta_B\,D_\text{col}}{\phi\,D_\text{tel}},\]
<p>Das sinkt umgekehrt proportional zum Teleskopdurchmesser. Ein 1″-Spalt an einem 8-m-Teleskop braucht ein 200-mm-Bündel und ein R4-Echelle (tan θ_B = 4), um R ≈ 40 000 zu erreichen; so ist UVES der ESO ausgelegt. Ein schmalerer Spalt erhöht R, verliert aber Licht aus dem Seeing-Scheibchen: Ein Spalt, so breit wie die Halbwertsbreite des Seeings, lässt erf(√ln2) = 76 % durch. Wegen dieses Kompromisses brauchen Riesenteleskope immer größere Spektrografen, und deshalb sind adaptive Optik (kleinere Bilder) und Bildzerleger so wichtig. Eine <em>Integralfeldeinheit</em> zerschneidet die Fokalebene in Streifen und reiht sie entlang eines langen Spalts auf; so entsteht für jedes Bildelement am Himmel ein Spektrum. Das Labor Integralfeld-Spektroskopie (<a href="#/ifu">#/ifu</a>) simuliert eine solche Einheit.</p>
<p>Das Sonnenspektrum ist ein 5778-K-Kontinuum mit gaußförmigen Fraunhofer-Linien bei ihren Standardwellenlängen in Luft: Calcium H und K, die Balmer-Serie des Wasserstoffs, Magnesium b, Natrium D, Eisen und die tellurischen Sauerstoffbanden A und B. Ihre Tiefen und Breiten dienen der Veranschaulichung. Die Linien der Lampen haben die Standardwellenlängen von Hg, Ne, H und Na mit beispielhaften Intensitäten. Das beobachtete Spektrum ist das ursprüngliche, gefaltet mit dem beugungsbegrenzten Instrumentenprofil sinc²(πΔλR/λ). Im Echellogramm wird jede Linie quadratisch auf λ/R verbreitert, wobei ihre Äquivalentbreite erhalten bleibt. Das echte Sonnenspektrum hat Tausende Linien mehr als die 17 hier gezeichneten.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Prismes</h3>
<p>Un prisme dévie la lumière d’une quantité qui dépend de son indice de réfraction : comme le verre présente une dispersion, les longueurs d’onde se séparent. Son pouvoir de résolution découle de la différence de chemin à travers le faisceau. Les deux bords du front d’onde traversent des épaisseurs de verre qui diffèrent de la base \(b\), donc</p>
\[R = \frac{\lambda}{\delta\lambda} = b\left|\frac{dn}{d\lambda}\right|.\]
<p>Les flints denses, à forte dispersion, l’emportent sur les crowns d’un facteur quatre, et tous les verres dispersent bien plus le bleu que le rouge. Un spectre de prisme est donc fortement non linéaire, et le verre absorbe dans l’UV et l’IR. En astronomie, les prismes subsistent comme disperseurs croisés, comme « grismes » à basse résolution et dans les instruments où la transmission est critique.</p>
<h3>Réseaux</h3>
<p>Un réseau dont les traits sont espacés de \(d\) envoie la lumière dans les directions où la différence de chemin entre traits voisins est un nombre entier de longueurs d’onde :</p>
\[m\lambda = d(\sin\alpha + \sin\beta),\qquad \frac{d\beta}{d\lambda} = \frac{m}{d\cos\beta}.\]
<p>Avec \(N\) traits éclairés, la figure d’interférence de chaque ordre s’affine jusqu’à une largeur \(\lambda/(mN)\), donc</p>
\[R = mN = \frac{W(\sin\alpha+\sin\beta)}{\lambda},\]
<p>qui ne dépend que de la largeur éclairée \(W\) et des angles, et non de la densité de traits prise isolément. Deux raies sont tout juste résolues (Rayleigh) quand le maximum de l’une tombe sur le premier zéro de l’autre. Le creux entre elles est alors à \(8/\pi^2 = 81\,\%\). Le doublet D du sodium (0,597 nm) demande \(R \ge 987\).</p>
</div><div>
<h3>Blaze et chevauchement des ordres</h3>
<p>Un réseau à traits plats envoie l’essentiel de la lumière dans l’ordre zéro, qui n’est pas dispersé. Incliner chaque facette de l’angle de blaze \(\theta_B\) fait coïncider la réflexion spéculaire sur la facette avec l’ordre \(m\) à la longueur d’onde de blaze, si bien que l’enveloppe de diffraction d’une facette</p>
\[\eta_m(\lambda) = \mathrm{sinc}^2\!\left[\frac{\pi d\cos\theta_B}{\lambda}\big(\sin(\alpha-\theta_B)+\sin(\beta-\theta_B)\big)\right]\]
<p>y atteint son maximum. Un blaze à 500 nm dans l’ordre 1 vaut aussi pour 250 nm dans l’ordre 2. Le même angle de sortie \(\beta\) reçoit \(\lambda\) dans l’ordre 1, \(\lambda/2\) dans l’ordre 2, et ainsi de suite : les ordres se chevauchent donc au-delà de l’<em>intervalle spectral libre</em> \(\lambda/m\). Un filtre de tri des ordres ou un disperseur croisé les sépare. La bande montre ce qui arrive sur le détecteur sans cette séparation. C’est une théorie scalaire : les réseaux réels présentent des anomalies de Wood dépendant de la polarisation, surtout aux fortes densités de traits.</p>
<h3>Les spectres de cette page</h3>
<p>Un <em>réseau échelle</em> est un réseau grossier (des dizaines de traits par mm) utilisé avec un angle de blaze très incliné dans des ordres très élevés (m ≈ 50–150). Son pouvoir de résolution est énorme, mais son intervalle spectral libre λ/m n’est que de quelques nanomètres. Un prisme ou un réseau placé à angle droit, le <em>disperseur croisé</em>, sépare les ordres verticalement : le spectre remplit alors un détecteur carré sous la forme d’une pile de courts arcs-en-ciel, l’échellogramme.</p>
<h3>La fente fixe la résolution</h3>
<p>Sur un télescope, le spectrographe ne voit pas un point, mais une étoile étalée par le seeing. La largeur de fente \(\phi\) sur le ciel est projetée sur le détecteur, ce qui donne, pour un réseau échelle en montage de Littrow,</p>
\[R = \frac{2\tan\theta_B\,D_\text{col}}{\phi\,D_\text{tel}},\]
<p>qui diminue en raison inverse du diamètre du télescope. Une fente de 1″ sur un télescope de 8 m demande un faisceau de 200 mm et un réseau échelle R4 (tan θ_B = 4) pour atteindre R ≈ 40 000 : c’est la conception d’UVES, à l’ESO. Rétrécir la fente augmente R, mais perd de la lumière de la tache de seeing : une fente aussi large que la largeur à mi-hauteur du seeing laisse passer erf(√ln2) = 76 %. C’est à cause de ce compromis que les télescopes géants demandent des spectrographes toujours plus grands, et que l’optique adaptative (images plus petites) et les découpeurs d’image comptent tant. Une <em>unité intégrale de champ</em> découpe le plan focal en tranches et les aligne le long d’une longue fente, ce qui donne un spectre pour chaque pixel spatial ; le laboratoire Spectroscopie intégrale de champ (<a href="#/ifu">#/ifu</a>) en simule une.</p>
<p>Le spectre solaire est un continuum à 5778 K avec des raies de Fraunhofer gaussiennes à leurs longueurs d’onde standard dans l’air : calcium H et K, série de Balmer de l’hydrogène, magnésium b, sodium D, fer, et les bandes telluriques A et B de l’oxygène. Leurs profondeurs et leurs largeurs sont données à titre d’illustration. Les raies des lampes sont aux longueurs d’onde standard de Hg, Ne, H et Na, avec des intensités indicatives. Le spectre observé est le spectre intrinsèque convolué avec le profil instrumental limité par la diffraction sinc²(πΔλR/λ). Dans l’échellogramme, chaque raie est élargie en quadrature à λ/R, sa largeur équivalente étant conservée. Le vrai spectre solaire compte des milliers de raies de plus que les 17 dessinées ici.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Prismas</h3>
<p>Un prisma desvía la luz en una cantidad que depende de su índice de refracción, así que las longitudes de onda se separan porque el vidrio presenta dispersión. Su poder de resolución se deduce de la diferencia de camino a lo ancho del haz. Los dos bordes del frente de onda atraviesan espesores de vidrio que difieren en la base \(b\), de modo que</p>
\[R = \frac{\lambda}{\delta\lambda} = b\left|\frac{dn}{d\lambda}\right|.\]
<p>Los vidrios flint densos, de dispersión acusada, superan a los crown en un factor cuatro, y todos los vidrios dispersan mucho más el azul que el rojo. Por eso un espectro de prisma es muy poco lineal, y además el vidrio absorbe en el UV y el IR. En astronomía los prismas perviven como dispersores cruzados, como «grismas» de baja resolución y en instrumentos en los que la transmisión es crítica.</p>
<h3>Redes</h3>
<p>Una red con surcos separados una distancia \(d\) envía la luz en las direcciones en que la diferencia de camino entre surcos vecinos es un número entero de longitudes de onda:</p>
\[m\lambda = d(\sin\alpha + \sin\beta),\qquad \frac{d\beta}{d\lambda} = \frac{m}{d\cos\beta}.\]
<p>Con \(N\) surcos iluminados, el patrón de interferencia de cada orden se estrecha hasta una anchura \(\lambda/(mN)\), así que</p>
\[R = mN = \frac{W(\sin\alpha+\sin\beta)}{\lambda},\]
<p>que depende solo del ancho iluminado \(W\) y de los ángulos, no de la densidad de surcos por separado. Dos líneas están justo resueltas (Rayleigh) cuando el máximo de una cae en el primer cero de la otra. El valle entre ambas queda entonces en \(8/\pi^2 = 81\,\%\). El doblete D del sodio (0,597 nm) necesita \(R \ge 987\).</p>
</div><div>
<h3>Blaze y solapamiento de órdenes</h3>
<p>Una red de surcos planos envía la mayor parte de la luz al orden cero, que no está dispersado. Al inclinar cada faceta el ángulo de blaze \(\theta_B\), la reflexión especular en la faceta coincide con el orden \(m\) en la longitud de onda de blaze, de modo que la envolvente de difracción de una sola faceta</p>
\[\eta_m(\lambda) = \mathrm{sinc}^2\!\left[\frac{\pi d\cos\theta_B}{\lambda}\big(\sin(\alpha-\theta_B)+\sin(\beta-\theta_B)\big)\right]\]
<p>tiene ahí su máximo. Un blaze a 500 nm en el orden 1 lo es también a 250 nm en el orden 2. El mismo ángulo de salida \(\beta\) recibe \(\lambda\) en el orden 1, \(\lambda/2\) en el orden 2, etcétera, así que los órdenes se solapan más allá del <em>rango espectral libre</em> \(\lambda/m\). Un filtro separador de órdenes o un dispersor cruzado los separa. La tira muestra lo que llega al detector sin esa separación. Esto es teoría escalar: las redes reales presentan anomalías de Wood que dependen de la polarización, sobre todo con densidades de surcos altas.</p>
<h3>Los espectros de esta página</h3>
<p>Una <em>red échelle</em> es una red gruesa (decenas de surcos por mm) que se usa con un ángulo de blaze muy inclinado en órdenes muy altos (m ≈ 50–150). Su poder de resolución es enorme, pero su rango espectral libre λ/m es de solo unos nanómetros. Un prisma o una red en ángulo recto, el <em>dispersor cruzado</em>, separa los órdenes en vertical, y el espectro llena un detector cuadrado como una pila de arcoíris cortos: el echelograma.</p>
<h3>La rendija fija la resolución</h3>
<p>En un telescopio, el espectrógrafo no ve un punto, sino una estrella emborronada por el seeing. El ancho de la rendija \(\phi\) en el cielo se proyecta sobre el detector, y para una red échelle en montaje Littrow eso da</p>
\[R = \frac{2\tan\theta_B\,D_\text{col}}{\phi\,D_\text{tel}},\]
<p>que disminuye en proporción inversa al diámetro del telescopio. Una rendija de 1″ en un telescopio de 8 m necesita un haz de 200 mm y una red échelle R4 (tan θ_B = 4) para llegar a R ≈ 40 000: es el diseño de UVES, de la ESO. Estrechar la rendija aumenta R, pero pierde luz del disco de seeing: una rendija tan ancha como la anchura a media altura del seeing deja pasar erf(√ln2) = 76 %. Por ese compromiso los telescopios gigantes necesitan espectrógrafos cada vez mayores, y por eso importan la óptica adaptativa (imágenes más pequeñas) y los cortadores de imagen. Una <em>unidad de campo integral</em> corta el plano focal en franjas y las alinea a lo largo de una rendija larga, lo que da un espectro para cada píxel espacial; el laboratorio Espectroscopía de campo integral (<a href="#/ifu">#/ifu</a>) simula una.</p>
<p>El espectro solar es un continuo de 5778 K con líneas de Fraunhofer gaussianas en sus longitudes de onda estándar en el aire: calcio H y K, la serie de Balmer del hidrógeno, magnesio b, sodio D, hierro y las bandas telúricas A y B del oxígeno. Sus profundidades y anchuras son ilustrativas. Las líneas de las lámparas están en las longitudes de onda estándar de Hg, Ne, H y Na, con intensidades ilustrativas. El espectro observado es el intrínseco convolucionado con el perfil instrumental limitado por difracción sinc²(πΔλR/λ). En el echelograma, cada línea se ensancha en cuadratura hasta λ/R y conserva su anchura equivalente. El espectro solar real tiene miles de líneas más que las 17 dibujadas aquí.</p>
</div></div>` },
];
