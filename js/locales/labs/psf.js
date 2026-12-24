// Diffraction & the PSF: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: '6d63bae4',
  de: r`<p>Licht ist eine Welle, und eine Welle lässt sich nicht in einen einzigen Punkt zwängen. Selbst ein perfektes Objektiv macht aus jedem Stern einen kleinen hellen Fleck, umgeben von schwachen Ringen: das <strong>Airy-Muster</strong>. Je weiter die Öffnung, desto kleiner der Fleck. Deshalb sehen große Teleskope feinere Details, und deshalb werden Fotos weicher, wenn man ein Kameraobjektiv weit abblendet.</p>
<p>Auch die Form der Öffnung steckt in dem Muster. Eine gerade Kante wirft Licht zur Seite, im rechten Winkel zu sich selbst. Eine Blende mit sechs Lamellen macht deshalb aus hellen Lichtern sechszackige Sterne, und die Streben, die den kleinen Spiegel eines Teleskops halten, erzeugen die langen Strahlen, die Spikes, in den Bildern von Hubble und Webb.</p>`,
  fr: r`<p>La lumière est une onde, et on ne peut pas serrer une onde en un seul point. Même un objectif parfait fait de chaque étoile une petite tache claire entourée d’anneaux pâles, la <strong>figure d’Airy</strong>. Plus l’ouverture est large, plus la tache est petite. C’est pourquoi les grands télescopes voient des détails plus fins, et pourquoi les photos deviennent plus molles quand on ferme beaucoup un objectif.</p>
<p>La forme de l’ouverture est elle aussi inscrite dans la figure. Un bord droit envoie de la lumière sur les côtés, perpendiculairement à lui-même. Un diaphragme à six lamelles transforme donc les lumières vives en étoiles à six branches, et les bras qui tiennent le petit miroir d’un télescope font les aigrettes des images de Hubble et de Webb.</p>`,
  es: r`<p>La luz es una onda, y una onda no se puede apretar en un solo punto. Incluso un objetivo perfecto convierte cada estrella en una pequeña mancha brillante rodeada de anillos tenues, el <strong>patrón de Airy</strong>. Cuanto más ancha es la abertura, más pequeña es la mancha. Por eso los telescopios grandes ven detalles más finos, y por eso las fotos quedan más blandas al cerrar mucho un objetivo.</p>
<p>La forma de la abertura también queda escrita en el patrón. Un borde recto lanza luz hacia los lados, en ángulo recto consigo mismo. Un diafragma de seis láminas convierte por eso las luces brillantes en estrellas de seis puntas, y los soportes que sujetan el espejo pequeño de un telescopio hacen los picos de las imágenes del Hubble y del Webb.</p>` },
// try 1
{ of: '42cd0dfd',
  de: r`Wähle <strong>Kreisrund (ideales Objektiv)</strong>: ein Fleck und Ringe. Rate nun, was <strong>Quadratische Öffnung</strong> ergibt, und prüfe es dann.`,
  fr: r`Choisissez <strong>Circulaire (objectif idéal)</strong> : une tache et des anneaux. Devinez maintenant ce que donne <strong>Ouverture carrée</strong>, puis vérifiez.`,
  es: r`Elige <strong>Circular (objetivo ideal)</strong>: una mancha y anillos. Adivina ahora qué da <strong>Abertura cuadrada</strong>, y luego compruébalo.` },
// try 2
{ of: '04fe684e',
  de: r`Wähle <strong>Blende mit 5 Lamellen</strong> und zähle die Spikes. Warum 10 und nicht 5? (Jede Kante schickt Licht in beide Richtungen; bei einer geraden Zahl von Lamellen fallen gegenüberliegende Spikes zusammen.)`,
  fr: r`Choisissez <strong>Diaphragme à 5 lamelles</strong> et comptez les aigrettes. Pourquoi 10 et non 5 ? (Chaque bord envoie de la lumière des deux côtés ; avec un nombre pair de lamelles, les aigrettes opposées se superposent.)`,
  es: r`Elige <strong>Diafragma de 5 láminas</strong> y cuenta los picos. ¿Por qué 10 y no 5? (Cada borde envía luz en ambos sentidos; con un número par de láminas, los picos opuestos se superponen.)` },
// try 3
{ of: 'e6e0b185',
  de: r`Vergleiche <strong>Hubble</strong> mit <strong>James Webb</strong>: Webbs sechseckige Spiegelsegmente erzeugen sechs große Spikes, und eine Strebe fügt zwei kleine hinzu.`,
  fr: r`Comparez <strong>Hubble</strong> et <strong>James Webb</strong> : les segments hexagonaux du miroir de Webb donnent six grandes aigrettes, et un bras en ajoute deux petites.`,
  es: r`Compara <strong>Hubble</strong> con <strong>James Webb</strong>: los segmentos hexagonales del espejo del Webb dan seis picos grandes, y un soporte añade dos pequeños.` },
// rule
{ of: 'c7373662',
  de: r`\[\theta \approx 1{,}22\,\frac{\lambda}{D}\qquad\text{auf dem Sensor:}\qquad d_\text{Airy} = 2{,}44\,\lambda N \approx 1{,}3\,N\ \mu\text{m}\]
<p>Der kleinste Winkel, den ein Teleskop mit dem Durchmesser \(D\) auflösen kann, ist etwa die Wellenlänge \(\lambda\) geteilt durch \(D\). Hubble (2,4 m) in grünem Licht: \(1{,}22 \times 0{,}55\,\mu\text{m} / 2{,}4\,\text{m} = 0{,}28\) µrad, also 0,06″. Verdopple den Spiegel, und die Grenze halbiert sich. In einer Kamera ist der Durchmesser des Flecks in Mikrometern bei grünem Licht etwa das 1,3-Fache der Blendenzahl: ungefähr 10 µm bei f/8 und 21 µm bei f/16.</p>
<p>Spikes: Eine Blende mit \(n\) nicht gebogenen Lamellen ergibt \(n\) Spikes, wenn \(n\) eine gerade Zahl ist, und \(2n\) bei einer ungeraden.</p>`,
  fr: r`\[\theta \approx 1{,}22\,\frac{\lambda}{D}\qquad\text{sur le capteur :}\qquad d_\text{Airy} = 2{,}44\,\lambda N \approx 1{,}3\,N\ \mu\text{m}\]
<p>Le plus petit angle qu’un télescope de diamètre \(D\) peut résoudre est à peu près la longueur d’onde \(\lambda\) divisée par \(D\). Hubble (2,4 m) en lumière verte : \(1{,}22 \times 0{,}55\,\mu\text{m} / 2{,}4\,\text{m} = 0{,}28\) µrad, soit 0,06″. Doublez le miroir, et la limite est divisée par deux. Dans un appareil photo, le diamètre de la tache en micromètres vaut environ 1,3 fois le nombre d’ouverture en lumière verte : environ 10 µm à f/8, 21 µm à f/16.</p>
<p>Aigrettes : un diaphragme à \(n\) lamelles droites donne \(n\) aigrettes quand \(n\) est pair et \(2n\) quand il est impair.</p>`,
  es: r`\[\theta \approx 1{,}22\,\frac{\lambda}{D}\qquad\text{en el sensor:}\qquad d_\text{Airy} = 2{,}44\,\lambda N \approx 1{,}3\,N\ \mu\text{m}\]
<p>El ángulo más pequeño que puede resolver un telescopio de diámetro \(D\) es más o menos la longitud de onda \(\lambda\) dividida por \(D\). Hubble (2,4 m) en luz verde: \(1{,}22 \times 0{,}55\,\mu\text{m} / 2{,}4\,\text{m} = 0{,}28\) µrad, es decir, 0,06″. Duplica el espejo y el límite se reduce a la mitad. En una cámara, el diámetro de la mancha en micrómetros es unas 1,3 veces el número f para luz verde: unos 10 µm a f/8 y 21 µm a f/16.</p>
<p>Picos: un diafragma de \(n\) láminas rectas da \(n\) picos cuando \(n\) es par y \(2n\) cuando es impar.</p>` },
// rule, limits
{ of: '917724ff',
  de: r`Sie beschreibt eine runde, perfekt fokussierte Öffnung. Eine zentrale Abschattung verschiebt Licht aus dem Kern in die Ringe, Aberrationen und Defokus breiten es weiter aus, und am Boden verwischt die Atmosphäre das Bild meist weit stärker als die Beugung (siehe <a href="#/seeing">Atmosphärisches Seeing</a>). Das vollständige Modell unten berechnet das Muster für jede Öffnung.`,
  fr: r`Elle décrit une ouverture ronde, parfaitement mise au point. Une obstruction centrale déplace de la lumière du cœur vers les anneaux, les aberrations et la défocalisation l’étalent encore, et au sol l’atmosphère brouille en général bien plus que la diffraction (voir <a href="#/seeing">Turbulence atmosphérique</a>). Le modèle complet ci-dessous calcule la figure pour n’importe quelle ouverture.`,
  es: r`Describe una abertura redonda y perfectamente enfocada. Una obstrucción central lleva luz del núcleo a los anillos, las aberraciones y el desenfoque la dispersan más, y desde el suelo la atmósfera suele emborronar mucho más que la difracción (véase <a href="#/seeing">Turbulencia atmosférica</a>). El modelo completo de más abajo calcula el patrón para cualquier apertura.` },
// theory, title
{ of: 'bf2a116a',
  de: 'Fraunhofer-Beugung an Öffnungen',
  fr: 'Diffraction de Fraunhofer par des ouvertures',
  es: 'Difracción de Fraunhofer por aberturas' },
// theory
{ of: '82f3721b',
  de: r`<div class="theory-cols"><div>
<h3>Die PSF ist das Betragsquadrat der Fourier-Transformierten der Pupille</h3>
<p>Bei einem Objektiv der Brennweite \(f\) ist das Feld in der Brennebene die Fourier-Transformierte der Pupillenfunktion \(P(\mathbf x)\,e^{i2\pi W(\mathbf x)/\lambda}\), ausgewertet bei der Ortsfrequenz \(\mathbf f = \mathbf u/(\lambda f)\) oder, gleichbedeutend, beim Winkel \(\boldsymbol\theta/\lambda\). Für eine freie kreisförmige Pupille vom Durchmesser \(D\) ist die Punktspreizfunktion (PSF) das <strong>Airy-Muster</strong>:</p>
\[I(\theta) = I_0\left[\frac{2J_1(v)}{v}\right]^2,\qquad v = \frac{\pi D\sin\theta}{\lambda}.\]
<p>Der erste dunkle Ring liegt bei \(v = 3{,}8317\), also bei \(\theta = 1{,}22\,\lambda/D\) oder auf dem Sensor bei \(r = 1{,}22\,\lambda N\). Für die eingeschlossene Energie gibt es die geschlossene Form \(\mathrm{EE}(v) = 1 - J_0^2(v) - J_1^2(v)\): 83,8 % liegen innerhalb des ersten dunklen Rings und 91 % innerhalb des zweiten.</p>
<h3>Zentrale Abschattung</h3>
<p>Für einen Kreisring mit dem Abschattungsverhältnis \(\varepsilon\) folgt aus der Linearität der Transformation</p>
\[I(v) = \frac{I_0}{(1-\varepsilon^2)^2}\left[\frac{2J_1(v)}{v} - \varepsilon^2\frac{2J_1(\varepsilon v)}{\varepsilon v}\right]^2.\]
<p>Der Kern wird etwas schmaler, was die Rayleigh-Grenze verbessert, aber Energie wandert in die Ringe: Bei \(\varepsilon = 0{,}5\) liegen etwa 52 % davon außerhalb des Kerns. Darum liefern Spiegelobjektive und Schmidt-Cassegrain-Teleskope kontrastarme Bilder und ein Bokeh in „Donut“-Form.</p>
<h3>Vieleckige Blenden und Spikes</h3>
<p>Die Transformierte einer geraden Kante ist eine Linie senkrecht zu dieser Kante, deren Intensität wie \(u^{-2}\) abfällt. Die Einhüllende der Airy-Ringe fällt dagegen wie \(u^{-3}\); deshalb reichen Spikes weiter als der Lichthof. Eine Blende mit \(n\) Lamellen hat \(n\) Kanten. Ist \(n\) gerade, so sind gegenüberliegende Kanten parallel, und ihre Streifen überlagern sich: Es entstehen \(n\) Spikes. Ist \(n\) ungerade, so zeigt jeder Streifen in beide Richtungen: Es entstehen \(2n\) Spikes. Gebogene Lamellen verwischen jeden Streifen zu einem Fächer, und genau das ist der Zweck „abgerundeter“ Blenden.</p>
</div><div>
<h3>Segmentierte Teleskope: der Gittersatz</h3>
<p>Ein Spiegel aus gleichen Segmenten an den Orten \(\mathbf r_j\) hat die Pupille \(P = p * \sum_j\delta(\mathbf x - \mathbf r_j)\). Nach dem Faltungssatz ist seine PSF das Muster eines einzelnen Segments, multipliziert mit einem <em>Gitterfaktor</em>:</p>
\[\mathrm{PSF}(\mathbf f) = |\tilde p(\mathbf f)|^2\cdot\Big|\sum_j e^{-i2\pi\,\mathbf f\cdot\mathbf r_j}\Big|^2.\]
<p>Die Einhüllende der sechseckigen Segmente erzeugt die sechs hellen Spikes des JWST. Die drei Streben des Sekundärspiegels fügen zwei weitere hinzu; die unteren Streben sind so angeordnet, dass ihre Spikes mit denen der Sechsecke zusammenfallen. Das sechseckige Gitter des Gitterfaktors prägt dem Bild die schwache sechszählige „Schneeflocke“ aus Nebenmaxima auf.</p>
<h3>Das Babinetsche Prinzip</h3>
<p>Ein undurchsichtiges Hindernis und die komplementäre Öffnung erzeugen abseits des geradeaus laufenden Bündels dasselbe Beugungsmuster. Eine 5 cm breite Strebe beugt daher genau wie ein 5 cm breiter Spalt. Fangspiegelstreben erzeugen immer Spikes senkrecht zu sich selbst, und vier Streben im Winkel von 90° ergeben das vertraute „+“.</p>
<h3>Wie das berechnet wird</h3>
<p>Die Pupille wird auf einem 512²-Gitter mit 4×4-facher Überabtastung je Pixel gerastert. Die Kantenglättung ist wichtig: Eine ungefilterte harte Kante hat ein unbegrenztes Spektrum und erzeugt durch Aliasing falsche Spikes. Auffüllen mit Nullen um den Faktor \(Q = 4\) liefert PSF-Stützstellen im Abstand \(\lambda/(4D)\). Für weißes Licht ist die PSF jeder Wellenlänge die um \(\lambda/\lambda_\text{ref}\) vergrößerte Referenz-PSF (exakt für \(W = 0\)). Mit Defokus bekommt jede Wellenlänge ihre eigene FFT, weil sich \(W/\lambda\) ändert. Danach wird jede Wellenlänge mit den Spektralwertfunktionen der CIE 1931 gewichtet, sodass die äußeren Ringe ihre natürliche farbige Verschmierung zeigen. Bänder im nahen Infrarot werden linear auf sichtbare Farbtöne abgebildet, so wie auch JWST-Bilder eingefärbt werden.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>La FEP est le module au carré de la transformée de Fourier de la pupille</h3>
<p>Avec un objectif de focale \(f\), le champ dans le plan focal est la transformée de Fourier de la fonction pupillaire \(P(\mathbf x)\,e^{i2\pi W(\mathbf x)/\lambda}\), évaluée à la fréquence spatiale \(\mathbf f = \mathbf u/(\lambda f)\) ou, de façon équivalente, à l’angle \(\boldsymbol\theta/\lambda\). Pour une pupille circulaire dégagée de diamètre \(D\), la fonction d’étalement du point (FEP) est la <strong>figure d’Airy</strong> :</p>
\[I(\theta) = I_0\left[\frac{2J_1(v)}{v}\right]^2,\qquad v = \frac{\pi D\sin\theta}{\lambda}.\]
<p>Le premier anneau sombre se trouve en \(v = 3{,}8317\), donc en \(\theta = 1{,}22\,\lambda/D\), ou \(r = 1{,}22\,\lambda N\) sur le capteur. L’énergie encerclée a une expression exacte, \(\mathrm{EE}(v) = 1 - J_0^2(v) - J_1^2(v)\) : 83,8 % se trouve à l’intérieur du premier anneau sombre et 91 % à l’intérieur du deuxième.</p>
<h3>Obstruction centrale</h3>
<p>Pour un anneau de rapport d’obstruction \(\varepsilon\), la linéarité de la transformée donne</p>
\[I(v) = \frac{I_0}{(1-\varepsilon^2)^2}\left[\frac{2J_1(v)}{v} - \varepsilon^2\frac{2J_1(\varepsilon v)}{\varepsilon v}\right]^2.\]
<p>Le cœur se resserre légèrement, ce qui améliore la limite de Rayleigh, mais de l’énergie passe dans les anneaux : pour \(\varepsilon = 0{,}5\), environ 52 % se trouve hors du cœur. C’est pourquoi les objectifs à miroirs et les Schmidt-Cassegrain donnent des images peu contrastées et un bokeh « en donut ».</p>
<h3>Diaphragmes polygonaux et aigrettes</h3>
<p>La transformée d’un bord droit est une ligne perpendiculaire à ce bord, dont l’intensité décroît comme \(u^{-2}\). L’enveloppe des anneaux d’Airy décroît, elle, comme \(u^{-3}\) : c’est pourquoi les aigrettes dépassent le halo. Un diaphragme à \(n\) lamelles a \(n\) bords. Quand \(n\) est pair, les bords opposés sont parallèles et leurs traînées se superposent, ce qui donne \(n\) aigrettes. Quand \(n\) est impair, chaque traînée part dans les deux sens, ce qui donne \(2n\) aigrettes. Des lamelles courbes étalent chaque traînée en éventail ; c’est le but des diaphragmes à « ouverture arrondie ».</p>
</div><div>
<h3>Télescopes segmentés : le théorème des réseaux</h3>
<p>Un miroir fait de segments identiques placés en \(\mathbf r_j\) a pour pupille \(P = p * \sum_j\delta(\mathbf x - \mathbf r_j)\). D’après le théorème de convolution, sa FEP est la figure d’un seul segment multipliée par un <em>facteur de réseau</em> :</p>
\[\mathrm{PSF}(\mathbf f) = |\tilde p(\mathbf f)|^2\cdot\Big|\sum_j e^{-i2\pi\,\mathbf f\cdot\mathbf r_j}\Big|^2.\]
<p>L’enveloppe des segments hexagonaux produit les six aigrettes brillantes du JWST. Les trois bras du miroir secondaire en ajoutent deux ; les bras inférieurs ont été placés pour que leurs aigrettes coïncident avec celles des hexagones. Le réseau hexagonal du facteur de réseau imprime le pâle « flocon de neige » de pics secondaires, à symétrie d’ordre six.</p>
<h3>Principe de Babinet</h3>
<p>Un obstacle opaque et l’ouverture complémentaire produisent la même figure de diffraction en dehors du faisceau direct. Un bras de 5 cm diffracte donc exactement comme une fente de 5 cm. Les branches d’une araignée font toujours des aigrettes perpendiculaires à elles-mêmes, et quatre branches à 90° font le « + » bien connu.</p>
<h3>Comment le calcul est fait</h3>
<p>La pupille est échantillonnée sur une grille de 512² avec un suréchantillonnage de 4×4 par pixel. Ce lissage des bords est important : un bord net non filtré a un spectre illimité et produit par repliement de fausses aigrettes. Un remplissage de zéros d’un facteur \(Q = 4\) donne des échantillons de FEP tous les \(\lambda/(4D)\). En lumière blanche, la FEP de chaque longueur d’onde est la FEP de référence agrandie de \(\lambda/\lambda_\text{ref}\) (exact quand \(W = 0\)). En présence de défocalisation, chaque longueur d’onde a sa propre FFT, car \(W/\lambda\) change. Chaque longueur d’onde est ensuite pondérée par les fonctions colorimétriques CIE 1931, si bien que les anneaux extérieurs prennent leur étalement coloré naturel. Les bandes du proche infrarouge sont converties linéairement en teintes visibles, comme on colore les images du JWST.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>La PSF es el módulo al cuadrado de la transformada de Fourier de la pupila</h3>
<p>Con un objetivo de distancia focal \(f\), el campo en el plano focal es la transformada de Fourier de la función de pupila \(P(\mathbf x)\,e^{i2\pi W(\mathbf x)/\lambda}\) evaluada en la frecuencia espacial \(\mathbf f = \mathbf u/(\lambda f)\) o, de forma equivalente, en el ángulo \(\boldsymbol\theta/\lambda\). Para una pupila circular despejada de diámetro \(D\), la función de dispersión de punto (PSF) es el <strong>patrón de Airy</strong>:</p>
\[I(\theta) = I_0\left[\frac{2J_1(v)}{v}\right]^2,\qquad v = \frac{\pi D\sin\theta}{\lambda}.\]
<p>El primer anillo oscuro está en \(v = 3{,}8317\), es decir, en \(\theta = 1{,}22\,\lambda/D\), o en \(r = 1{,}22\,\lambda N\) sobre el sensor. La energía encerrada tiene la forma cerrada \(\mathrm{EE}(v) = 1 - J_0^2(v) - J_1^2(v)\): el 83,8 % cae dentro del primer anillo oscuro y el 91 % dentro del segundo.</p>
<h3>Obstrucción central</h3>
<p>Para una corona circular con relación de obstrucción \(\varepsilon\), la linealidad de la transformada da</p>
\[I(v) = \frac{I_0}{(1-\varepsilon^2)^2}\left[\frac{2J_1(v)}{v} - \varepsilon^2\frac{2J_1(\varepsilon v)}{\varepsilon v}\right]^2.\]
<p>El núcleo se estrecha un poco, lo que mejora el límite de Rayleigh, pero la energía pasa a los anillos: con \(\varepsilon = 0{,}5\), alrededor del 52 % queda fuera del núcleo. Por eso los objetivos catadióptricos y los Schmidt-Cassegrain dan imágenes de bajo contraste y un bokeh «de rosquilla».</p>
<h3>Diafragmas poligonales y picos</h3>
<p>La transformada de un borde recto es una línea perpendicular a ese borde, cuya intensidad cae como \(u^{-2}\). La envolvente de los anillos de Airy cae, en cambio, como \(u^{-3}\), y por eso los picos llegan más lejos que el halo. Un diafragma de \(n\) láminas tiene \(n\) bordes. Cuando \(n\) es par, los bordes opuestos son paralelos y sus trazos se superponen: resultan \(n\) picos. Cuando \(n\) es impar, cada trazo apunta en ambos sentidos: resultan \(2n\) picos. Las láminas curvas extienden cada trazo en abanico, que es lo que buscan los diseños de «apertura redondeada».</p>
</div><div>
<h3>Telescopios segmentados: el teorema de las redes</h3>
<p>Un espejo hecho de segmentos idénticos en las posiciones \(\mathbf r_j\) tiene la pupila \(P = p * \sum_j\delta(\mathbf x - \mathbf r_j)\). Por el teorema de convolución, su PSF es el patrón de un solo segmento multiplicado por un <em>factor de red</em>:</p>
\[\mathrm{PSF}(\mathbf f) = |\tilde p(\mathbf f)|^2\cdot\Big|\sum_j e^{-i2\pi\,\mathbf f\cdot\mathbf r_j}\Big|^2.\]
<p>La envolvente de los segmentos hexagonales produce los seis picos brillantes del JWST. Los tres soportes del espejo secundario añaden dos más; los soportes inferiores se colocaron para que sus picos coincidan con los de los hexágonos. La red hexagonal del factor de red imprime el tenue «copo de nieve» de picos secundarios, con simetría de orden seis.</p>
<h3>Principio de Babinet</h3>
<p>Un obstáculo opaco y la abertura complementaria producen el mismo patrón de difracción fuera del haz directo. Un soporte de 5 cm difracta, por tanto, exactamente como una rendija de 5 cm. Los brazos de una araña siempre hacen picos perpendiculares a sí mismos, y cuatro brazos a 90° hacen el conocido «+».</p>
<h3>Cómo se calcula</h3>
<p>La pupila se rasteriza en una cuadrícula de 512² con un sobremuestreo de 4×4 por píxel. El suavizado de los bordes importa: un borde duro sin filtrar tiene un espectro ilimitado y, por aliasing, crea picos falsos. Rellenar con ceros con un factor \(Q = 4\) da muestras de la PSF cada \(\lambda/(4D)\). En luz blanca, la PSF de cada longitud de onda es la PSF de referencia ampliada por \(\lambda/\lambda_\text{ref}\) (exacto cuando \(W = 0\)). Si hay desenfoque, cada longitud de onda tiene su propia FFT, porque \(W/\lambda\) cambia. Después, cada longitud de onda se pondera con las funciones de igualación de color CIE 1931, de modo que los anillos exteriores muestran su dispersión cromática natural. Las bandas del infrarrojo cercano se convierten linealmente en tonos visibles, igual que se colorean las imágenes del JWST.</p>
</div></div>` },
// check, question
{ of: 'fea2f29f',
  de: 'Ein Stern wird durch ein großes und durch ein kleines Teleskop fotografiert, beide perfekt. In welchem erscheint der Stern als kleinerer Fleck?',
  fr: 'On photographie une étoile avec un grand et avec un petit télescope, tous deux parfaits. Dans lequel l’étoile apparaît-elle comme la plus petite tache ?',
  es: 'Se fotografía una estrella con un telescopio grande y con uno pequeño, ambos perfectos. ¿En cuál se ve la estrella como la mancha más pequeña?' },
// check, option 1
{ of: 'ac040eac',
  de: 'Im kleinen Teleskop: Es vergrößert weniger',
  fr: 'Dans le petit télescope : il grossit moins',
  es: 'En el telescopio pequeño: amplía menos' },
// check, option 2
{ of: 'b2a4bf3f',
  de: 'Im großen Teleskop',
  fr: 'Dans le grand télescope',
  es: 'En el telescopio grande' },
// check, option 3
{ of: 'a63d08f7',
  de: 'In beiden gleich: Ein Stern ist ein Punkt',
  fr: 'Pareil dans les deux : une étoile est un point',
  es: 'Igual en los dos: una estrella es un punto' },
// check, why
{ of: 'a86d4b02',
  de: 'Beugung breitet das Licht eines Punktes zu einem Scheibchen aus, dessen Winkelgröße etwa die Wellenlänge geteilt durch die Öffnung ist. Je weiter die Öffnung, desto kleiner das Scheibchen; deshalb zeigen große Teleskope feinere Details.',
  fr: 'La diffraction étale la lumière d’un point en un disque dont la taille angulaire vaut environ la longueur d’onde divisée par l’ouverture. Plus l’ouverture est large, plus ce disque est petit ; c’est pourquoi les grands télescopes montrent des détails plus fins.',
  es: 'La difracción extiende la luz de un punto en un disco cuyo tamaño angular es más o menos la longitud de onda dividida por la abertura. Cuanto más ancha es la abertura, más pequeño es ese disco; por eso los telescopios grandes muestran detalles más finos.' },
// tour spikes, step 1
{ of: 'bedd4072',
  de: 'Eine perfekt runde Öffnung. Ein Stern wird zu einem hellen Kern mit schwachen Ringen darum, dem Airy-Muster, ganz ohne Spikes.',
  fr: 'Une ouverture parfaitement ronde. Une étoile devient un cœur brillant entouré d’anneaux pâles, la figure d’Airy, sans la moindre aigrette.',
  es: 'Una abertura redonda perfecta. Una estrella se convierte en un núcleo brillante rodeado de anillos tenues, el patrón de Airy, sin ningún pico.' },
// tour spikes, step 2
{ of: '290d7c09',
  de: 'Eine Blende mit sechs Lamellen hat gerade Kanten. Jede gerade Kante breitet Licht im rechten Winkel zu sich aus, und gegenüberliegende Kanten sind parallel; sechs Lamellen ergeben also sechs Spikes.',
  fr: 'Un diaphragme à six lamelles a des bords droits. Chaque bord droit étale la lumière perpendiculairement à lui-même, et les bords opposés sont parallèles : six lamelles donnent donc six aigrettes.',
  es: 'Un diafragma de seis láminas tiene bordes rectos. Cada borde recto extiende la luz en ángulo recto consigo mismo, y los bordes opuestos son paralelos, así que seis láminas dan seis picos.' },
// tour spikes, step 3
{ of: 'c99ba5f6',
  de: 'Bei fünf Lamellen sind keine zwei Kanten parallel, also wirft jede Kante ihr eigenes Paar Spikes: fünf Lamellen, zehn Spikes.',
  fr: 'Avec cinq lamelles, il n’y a pas deux bords parallèles : chaque bord produit donc sa propre paire d’aigrettes. Cinq lamelles, dix aigrettes.',
  es: 'Con cinco láminas no hay dos bordes paralelos, así que cada borde lanza su propio par de picos: cinco láminas, diez picos.' },
// tour spikes, step 4
{ of: 'fb0e4b46',
  de: 'Das James-Webb-Weltraumteleskop: Die Kanten seiner 18 sechseckigen Spiegelsegmente verlaufen in drei Richtungen und erzeugen sechs große Spikes. Die senkrechte Strebe, die den Sekundärspiegel hält, fügt zwei kleinere waagerechte hinzu.',
  fr: 'Le télescope spatial James Webb : les bords de ses 18 segments hexagonaux de miroir suivent trois directions et font six grandes aigrettes. Le bras vertical qui tient le miroir secondaire en ajoute deux plus petites, horizontales.',
  es: 'El telescopio espacial James Webb: los bordes de sus 18 segmentos hexagonales de espejo siguen tres direcciones y forman seis picos grandes. El soporte vertical que sujeta el espejo secundario añade dos horizontales más pequeños.' },
// tour spikes, step 5
{ of: '56dc0a3a',
  de: 'Echtes Sternlicht mischt viele Wellenlängen. Jede Farbe zeichnet das Muster in ihrem eigenen Maßstab; die Ringe verwischen daher, während die Spikes, die von den Kanten kommen, bleiben.',
  fr: 'La vraie lumière d’une étoile mélange de nombreuses longueurs d’onde. Chaque couleur dessine la figure à sa propre échelle : les anneaux s’estompent, tandis que les aigrettes, qui viennent des bords, restent.',
  es: 'La luz real de una estrella mezcla muchas longitudes de onda. Cada color dibuja el patrón a su propia escala, así que los anillos se difuminan, mientras que los picos, que vienen de los bordes, permanecen.' },
// exercise airy, title
{ of: 'd411688f',
  de: 'Größe des Bildes eines Sterns',
  fr: 'Taille de l’image d’une étoile',
  es: 'Tamaño de la imagen de una estrella' },
// exercise airy, hint
{ of: '708e04d8',
  de: 'Der Durchmesser des Airy-Scheibchens ist 2,44 × Wellenlänge × Blendenzahl.',
  fr: 'Le diamètre du disque d’Airy est 2,44 × longueur d’onde × nombre d’ouverture.',
  es: 'El diámetro del disco de Airy es 2,44 × longitud de onda × número f.' },
// exercise rayleigh, title
{ of: '5d8b38bb',
  de: 'Auflösung eines Teleskops',
  fr: 'Résolution d’un télescope',
  es: 'Resolución de un telescopio' },
// exercise rayleigh, hint
{ of: '31c2d04c',
  de: 'θ = 1,22 λ / D im Bogenmaß; ein Radiant sind 206 265 Bogensekunden.',
  fr: 'θ = 1,22 λ / D en radians ; un radian vaut 206 265 secondes d’arc.',
  es: 'θ = 1,22 λ / D en radianes; un radián son 206 265 segundos de arco.' },
// exercise text
{ of: '77f70ad8',
  de: 'Ein perfektes rundes Objektiv bei f/{N} bildet einen Stern in Licht von 550 nm ab. Wie breit ist der helle Kern bis zum ersten dunklen Ring, in Mikrometern?',
  fr: 'Un objectif rond parfait à f/{N} forme l’image d’une étoile dans une lumière de 550 nm. Quelle est la largeur, en micromètres, du cœur brillant jusqu’à son premier anneau sombre ?',
  es: 'Un objetivo redondo perfecto a f/{N} forma la imagen de una estrella en luz de 550 nm. ¿Qué anchura tiene, en micrómetros, el núcleo brillante hasta su primer anillo oscuro?' },
// exercise text
{ of: '538ed9d7',
  de: 'd = 2,44 λ N = 2,44 × 0,55 µm × {N} = {d} µm, das sind {px} Pixel von 4,3 µm.',
  fr: 'd = 2,44 λ N = 2,44 × 0,55 µm × {N} = {d} µm, soit {px} pixels de 4,3 µm.',
  es: 'd = 2,44 λ N = 2,44 × 0,55 µm × {N} = {d} µm, es decir, {px} píxeles de 4,3 µm.' },
// exercise text
{ of: '4750074d',
  de: '{name}: Die Öffnung ist {D} m breit. Wie groß ist die Rayleigh-Auflösung bei 550 nm, in Millibogensekunden?',
  fr: '{name} : l’ouverture mesure {D} m de large. Quelle est la résolution de Rayleigh à 550 nm, en millisecondes d’arc ?',
  es: '{name}: la apertura mide {D} m de ancho. ¿Cuál es la resolución de Rayleigh a 550 nm, en milisegundos de arco?' },
// exercise text
{ of: '6399047d',
  de: 'θ = 1,22 × 0,55 × 10⁻⁶ m / {D} m = {rad} µrad = {mas} mas.',
  fr: 'θ = 1,22 × 0,55 × 10⁻⁶ m / {D} m = {rad} µrad = {mas} mas.',
  es: 'θ = 1,22 × 0,55 × 10⁻⁶ m / {D} m = {rad} µrad = {mas} mas.' },
];
