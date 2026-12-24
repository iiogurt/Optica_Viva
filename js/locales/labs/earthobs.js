// Earth observation from orbit: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: 'fbddde4b',
  de: r`<p>Ein Erdbeobachtungssatellit ist ein Teleskop, das aus einigen Hundert Kilometern Höhe nach unten blickt und dabei mit 7 km pro Sekunde dahinrast. Jedes Pixel seiner Kamera erfasst ein Stück Boden. Dessen Größe heißt <strong>Bodenauflösung</strong>: 10 m bei einem Kartierungssatelliten, 30 cm bei den schärfsten kommerziellen.</p>
<p>Drei Grenzen kämpfen gegeneinander. Der Spiegel muss so groß sein, dass die Beugung keine Details verwischt, die feiner sind als ein Pixel. Die Pixel müssen am Boden klein genug sein, um sie aufzuzeichnen. Und weil der Boden vorbeirast, sieht jedes Pixel sein Stück nur etwa eine Millisekunde lang oder kürzer. Damit genug Licht zusammenkommt, addiert die Kamera dieselbe Zeile im Vorbeiflug viele Male (Time Delay Integration, kurz TDI).</p>`,
  fr: r`<p>Un satellite d’observation de la Terre est un télescope qui regarde vers le bas, à quelques centaines de kilomètres d’altitude, tout en filant à 7 km par seconde. Chaque pixel de sa caméra couvre un morceau de sol, la <strong>distance d’échantillonnage au sol</strong> : 10 m pour un satellite de cartographie, 30 cm pour les satellites commerciaux les plus précis.</p>
<p>Trois limites s’opposent. Le miroir doit être assez grand pour que la diffraction ne brouille pas les détails plus fins qu’un pixel. Les pixels doivent être assez petits au sol pour les enregistrer. Et comme le sol défile très vite, chaque pixel ne voit son morceau que pendant une milliseconde environ, ou moins ; la caméra additionne donc de nombreuses fois la même ligne à son passage (intégration à décalage temporel, ou TDI) pour recueillir assez de lumière.</p>`,
  es: r`<p>Un satélite de observación de la Tierra es un telescopio que mira hacia abajo desde unos cientos de kilómetros de altura mientras avanza a 7 km por segundo. Cada píxel de su cámara cubre un trozo de suelo, la <strong>distancia de muestreo en el terreno</strong>: 10 m en un satélite cartográfico, 30 cm en los comerciales más nítidos.</p>
<p>Tres límites luchan entre sí. El espejo debe ser lo bastante grande para que la difracción no borre los detalles más finos que un píxel. Los píxeles deben ser lo bastante pequeños sobre el suelo para registrarlos. Y como el suelo pasa a toda velocidad, cada píxel ve su trozo solo durante un milisegundo más o menos, así que la cámara suma muchas veces la misma línea a su paso (integración con retardo temporal, o TDI) para recoger suficiente luz.</p>` },
// try 1
{ of: '2a801b0c',
  de: r`Vergleiche die drei <strong>Satelliten</strong> der Auswahlliste: Mit welchem kannst du die Autos zählen, mit welchem die Fahrbahnmarkierungen sehen?`,
  fr: r`Comparez les trois <strong>satellites</strong> proposés : lequel permet de compter les voitures, lequel de voir les marquages routiers ?`,
  es: r`Compara los tres <strong>satélites</strong> de la lista: ¿con cuál se pueden contar los coches y con cuál se ven las marcas viales?` },
// try 2
{ of: '046428d5',
  de: r`Stelle beim sehr hochauflösenden Satelliten die <strong>TDI-Stufen</strong> auf 1: Das Bild versinkt im Rauschen.`,
  fr: r`Avec le satellite à très haute résolution, réglez les <strong>Étages TDI</strong> sur 1 : l’image se noie dans le bruit.`,
  es: r`Con el satélite de muy alta resolución, pon las <strong>Etapas TDI</strong> en 1: la imagen se ahoga en ruido.` },
// try 3
{ of: '1bc67bfb',
  de: r`Verlängere die <strong>Brennweite</strong>, ohne den Spiegel zu vergrößern: Die Pixel werden am Boden kleiner, aber die Beugungsunschärfe hält das Bild weich.`,
  fr: r`Allongez la <strong>focale</strong> sans agrandir le miroir : les pixels deviennent plus petits au sol, mais le flou de diffraction laisse l’image molle.`,
  es: r`Alarga la <strong>distancia focal</strong> sin agrandar el espejo: los píxeles se hacen más pequeños sobre el suelo, pero el desenfoque por difracción mantiene la imagen blanda.` },
// rule
{ of: '4e662e63',
  de: r`\[\text{GSD} = \frac{H\,p}{f},\qquad D \gtrsim \frac{1{,}22\,\lambda H}{\text{GSD}}\]
<p>Die Bodenauflösung (GSD, <em>ground sample distance</em>) ist die Pixelgröße, multipliziert mit der Höhe und geteilt durch die Brennweite: 8-µm-Pixel hinter einer Brennweite von 13,3 m erfassen aus 617 km Höhe 37 cm. Damit die Beugung Details dieser Größe nicht verwischt, muss der Spiegel mindestens \(1{,}22 \times 0{,}55\,\mu\text{m} \times 617\,\text{km}/0{,}37\,\text{m} \approx 1{,}1\) m breit sein. Wer die GSD aus derselben Umlaufbahn halbieren will, muss Brennweite und Spiegel verdoppeln, und die Masse des Satelliten wächst noch schneller.</p>`,
  fr: r`\[\text{GSD} = \frac{H\,p}{f},\qquad D \gtrsim \frac{1{,}22\,\lambda H}{\text{GSD}}\]
<p>La distance d’échantillonnage au sol (GSD, <em>ground sample distance</em>) est la taille du pixel multipliée par l’altitude et divisée par la focale : des pixels de 8 µm derrière une focale de 13,3 m couvrent 37 cm depuis 617 km. Pour que la diffraction ne brouille pas des détails de cette taille, le miroir doit mesurer au moins \(1{,}22 \times 0{,}55\,\mu\text{m} \times 617\,\text{km}/0{,}37\,\text{m} \approx 1{,}1\) m de large. Diviser la GSD par deux depuis la même orbite double à la fois la focale et le miroir, et la masse du satellite augmente encore plus vite.</p>`,
  es: r`\[\text{GSD} = \frac{H\,p}{f},\qquad D \gtrsim \frac{1{,}22\,\lambda H}{\text{GSD}}\]
<p>La distancia de muestreo en el terreno (GSD, <em>ground sample distance</em>) es el tamaño del píxel multiplicado por la altura y dividido por la distancia focal: píxeles de 8 µm tras una distancia focal de 13,3 m cubren 37 cm desde 617 km. Para que la difracción no borre detalles de ese tamaño, el espejo debe medir al menos \(1{,}22 \times 0{,}55\,\mu\text{m} \times 617\,\text{km}/0{,}37\,\text{m} \approx 1{,}1\) m de ancho. Reducir la GSD a la mitad desde la misma órbita duplica tanto la distancia focal como el espejo, y la masa del satélite crece todavía más deprisa.</p>` },
// rule, limits
{ of: '5ac8d800',
  de: 'Das sind Werte für den Blick senkrecht nach unten (Nadir); beim Blick zur Seite vergrößern die Schrägentfernung und die Neigung des Bodens die GSD. Die Atmosphäre fügt Dunst hinzu, der den Kontrast senkt, das Ausrichtungszittern des Satelliten zusätzliche Unschärfe. Die Zeit pro Zeile ist durch die Geschwindigkeit über Grund vorgegeben, sodass lichtschwache Szenen TDI oder eine langsamere Abtastung brauchen.',
  fr: 'Ce sont des valeurs au nadir (visée verticale) ; en visée latérale, la distance oblique et l’inclinaison du sol agrandissent la GSD. L’atmosphère ajoute un voile qui réduit le contraste, la gigue de pointage du satellite ajoute du flou, et le temps par ligne est fixé par la vitesse au sol : les scènes peu lumineuses exigent donc la TDI ou un balayage plus lent.',
  es: 'Son valores en el nadir (mirando en vertical); al mirar hacia un lado, la distancia oblicua y la inclinación del suelo agrandan la GSD. La atmósfera añade una bruma que reduce el contraste, la vibración de apuntado del satélite añade desenfoque, y el tiempo por línea lo fija la velocidad sobre el suelo, de modo que las escenas con poca luz necesitan TDI o un barrido más lento.' },
// theory, title
{ of: '3c61f107',
  de: 'Von der Umlaufbahn zum Pixel',
  fr: 'De l’orbite aux pixels',
  es: 'De la órbita a los píxeles' },
// theory
{ of: '1e550639',
  de: r`<div class="theory-cols"><div>
<h3>Umlaufbahn und Abtastung</h3>
<p>Auf einer Kreisbahn in der Höhe \(H\) ist die Geschwindigkeit \(v = \sqrt{GM/(R_\oplus + H)}\), und der Punkt unter dem Satelliten bewegt sich mit \(v_g = v R_\oplus/(R_\oplus + H)\), in niedriger Umlaufbahn etwa 7 km/s (die Erdrotation, bis zu 0,46 km/s, wird vernachlässigt). Eine Push-Broom-Kamera bildet eine einzige Zeile quer zur Flugrichtung ab und lässt sie von der Bewegung weitertragen: Die Zeilenrate ist \(v_g/\text{GSD}\), und jede Zeile integriert über \(t = \text{GSD}/v_g\). Die 3-D-Ansicht zeigt das maßstäblich: Der Aufnahmestreifen ist die auf den Boden projizierte Pixelzeile mit der Breite \(N_\text{pix}\,\text{GSD}\) (4,5 km beim sehr hochauflösenden Satelliten, 118 km beim Kartierungssatelliten), und die Fläche dahinter wächst jede Sekunde um \(v_g\), rund 400 km pro Minute. Aus 600–800 km Höhe gesehen spannt der Streifen nur 0,4° bis 9° auf. Deshalb sieht ein sehr scharfer Satellit einen bestimmten Ort selten, wenn er sich nicht zur Seite ausrichten kann.</p>
<h3>Time Delay Integration</h3>
<p>Ein TDI-Sensor verschiebt seine Ladung im Takt der Bildbewegung von Reihe zu Reihe. So belichten \(N\) Reihen nacheinander dieselbe Bodenzeile, und das Signal wächst auf das \(N\)-Fache. Das Schrotrauschen wächst wie \(\sqrt N\), und das Ausleserauschen kommt hier einmal pro Stufe hinzu (2 e⁻); das SNR verbessert sich also wie \(\sqrt N\).</p>
<h3>Signal</h3>
<p>Sonnenlicht in einem 100 nm breiten Band um 550 nm (1,86 W m⁻² nm⁻¹ am oberen Rand der Atmosphäre) fällt bei der Sonnenhöhe \(e\) auf einen lambertschen Boden mit dem Reflexionsgrad \(\rho\). Die Strahldichte am Satelliten ist \(\rho E\sin e\,T/\pi\), mit einer Transmission der Atmosphäre für Hin- und Rückweg von \(T = 0{,}75\). Das Pixel sammelt sie über die Aperturfläche \(\pi D^2/4\) und seinen Raumwinkel \((\text{GSD}/H)^2\), mit Durchsatz × Quanteneffizienz = 0,4.</p>
</div><div>
<h3>Bildqualität</h3>
<p>Die Optik ist eine beugungsbegrenzte kreisförmige Apertur mit der Grenzfrequenz \(\nu_c = D/(\lambda f)\) auf dem Detektor und der MTF \(\tfrac{2}{\pi}[\arccos s - s\sqrt{1-s^2}]\), \(s = \nu/\nu_c\). Die Pixelfläche und die Bewegung während einer Zeile wirken jeweils wie ein Rechteck von einem Pixel Breite, mit der MTF \(|\mathrm{sinc}(\nu p)|\); bei Nyquist beträgt jede 0,64. \(Q = \lambda f/(Dp)\) vergleicht Optik und Pixel: Bei \(Q = 2\) tastet der Detektor die Optik vollständig ab, während echte Systeme \(Q \approx 1\) wählen, um bei Nyquist mehr Signal und Kontrast zu erhalten.</p>
<h3>Der gerenderte Häuserblock</h3>
<p>Ein Häuserblock von 80 × 56 m in 10 cm Auflösung (Fahrbahnmarkierungen 15 cm breit, Autos 4,5 × 1,8 m) wird mit einer Gauß-Kurve unscharf gemacht, die an den auf den Boden projizierten Kern des Airy-Musters angepasst ist, über jedes Pixel und ein Pixel Bewegung in Flugrichtung integriert, im Abstand der GSD abgetastet und für das berechnete Signal mit dem Rauschen der Photonen und dem Ausleserauschen versehen.</p>
<div class="callout">Nicht modelliert: atmosphärischer Dunst und Umgebungseffekte, die den Kontrast weiter senken, das Ausrichtungszittern, der Blick abseits des Nadirs und Bildverarbeitung wie Schärfen und Pan-Sharpening, durch die kommerzielle Produkte knackiger aussehen als die rohe MTF.</div>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Orbite et balayage</h3>
<p>Sur une orbite circulaire à l’altitude \(H\), la vitesse est \(v = \sqrt{GM/(R_\oplus + H)}\), et le point situé sous le satellite se déplace à \(v_g = v R_\oplus/(R_\oplus + H)\), environ 7 km/s en orbite basse (la rotation de la Terre, jusqu’à 0,46 km/s, est négligée). Une caméra push-broom image une seule ligne perpendiculaire à la trace et laisse le mouvement la faire avancer : la fréquence de ligne est \(v_g/\text{GSD}\), et chaque ligne intègre pendant \(t = \text{GSD}/v_g\). La vue 3-D le dessine à l’échelle : la fauchée est la ligne de pixels projetée au sol, large de \(N_\text{pix}\,\text{GSD}\) (4,5 km pour le satellite à très haute résolution, 118 km pour celui de cartographie), et la bande qui la suit s’allonge de \(v_g\) chaque seconde, environ 400 km par minute. Vue de 600–800 km, la fauchée ne couvre que 0,4° à 9° ; c’est pourquoi un satellite très précis voit rarement un lieu donné, sauf s’il peut viser de côté.</p>
<h3>Intégration à décalage temporel</h3>
<p>Un capteur TDI décale sa charge de rangée en rangée au rythme du mouvement de l’image : \(N\) rangées exposent ainsi la même ligne de sol l’une après l’autre, et le signal est multiplié par \(N\). Le bruit de photons croît comme \(\sqrt N\) et le bruit de lecture est ajouté ici une fois par étage (2 e⁻) ; le RSB s’améliore donc comme \(\sqrt N\).</p>
<h3>Signal</h3>
<p>La lumière du Soleil, dans une bande de 100 nm autour de 550 nm (1,86 W m⁻² nm⁻¹ au sommet de l’atmosphère), tombe sur un sol lambertien de réflectance \(\rho\) avec une hauteur du Soleil \(e\) ; la luminance énergétique au niveau du satellite est \(\rho E\sin e\,T/\pi\), avec une transmission atmosphérique aller-retour \(T = 0{,}75\). Le pixel la recueille à travers la surface de l’ouverture \(\pi D^2/4\) et son angle solide \((\text{GSD}/H)^2\), avec un produit transmission × efficacité quantique de 0,4.</p>
</div><div>
<h3>Qualité d’image</h3>
<p>L’optique est une ouverture circulaire limitée par la diffraction, de fréquence de coupure \(\nu_c = D/(\lambda f)\) sur le détecteur et de FTM \(\tfrac{2}{\pi}[\arccos s - s\sqrt{1-s^2}]\), \(s = \nu/\nu_c\). La surface du pixel et le mouvement pendant une ligne agissent chacun comme une porte large d’un pixel, de FTM \(|\mathrm{sinc}(\nu p)|\) ; à Nyquist, chacune vaut 0,64. \(Q = \lambda f/(Dp)\) compare l’optique et le pixel : à \(Q = 2\), le détecteur échantillonne complètement l’optique, tandis que les systèmes réels choisissent \(Q \approx 1\) pour avoir plus de signal et de contraste à Nyquist.</p>
<h3>Le pâté de maisons simulé</h3>
<p>Un pâté de maisons de 80 × 56 m, à la résolution de 10 cm (marquages au sol larges de 15 cm, voitures de 4,5 × 1,8 m), est rendu flou par une gaussienne ajustée au cœur de la figure d’Airy projeté au sol, intégré sur chaque pixel et sur un pixel de mouvement le long de la trace, échantillonné au pas de la GSD, puis affecté, pour le signal calculé, des fluctuations du nombre de photons et du bruit de lecture.</p>
<div class="callout">Non modélisés : le voile atmosphérique et les effets d’environnement, qui réduisent encore le contraste, la gigue de pointage, la visée hors nadir, et les traitements d’image comme l’accentuation et le pan-sharpening, qui rendent les produits commerciaux plus nets que la FTM brute.</div>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Órbita y barrido</h3>
<p>Una órbita circular a la altura \(H\) tiene la velocidad \(v = \sqrt{GM/(R_\oplus + H)}\), y el punto situado bajo el satélite se mueve a \(v_g = v R_\oplus/(R_\oplus + H)\), unos 7 km/s en órbita baja (se desprecia la rotación de la Tierra, de hasta 0,46 km/s). Una cámara push-broom toma una sola línea transversal a la traza y deja que el movimiento la haga avanzar: la frecuencia de líneas es \(v_g/\text{GSD}\), y cada línea integra durante \(t = \text{GSD}/v_g\). La vista 3-D lo dibuja a escala: la franja de barrido es la línea de píxeles proyectada sobre el suelo, de anchura \(N_\text{pix}\,\text{GSD}\) (4,5 km para el satélite de muy alta resolución, 118 km para el cartográfico), y la banda que deja detrás crece \(v_g\) cada segundo, unos 400 km por minuto. Vista desde 600–800 km, la franja abarca solo de 0,4° a 9°, y por eso un satélite muy nítido ve rara vez un lugar determinado, a menos que pueda apuntar hacia los lados.</p>
<h3>Integración con retardo temporal</h3>
<p>Un sensor TDI desplaza su carga de fila en fila al ritmo del movimiento de la imagen, de modo que \(N\) filas exponen la misma línea del suelo una tras otra y la señal se multiplica por \(N\). El ruido de disparo crece como \(\sqrt N\) y el ruido de lectura se añade aquí una vez por etapa (2 e⁻), así que la SNR mejora como \(\sqrt N\).</p>
<h3>Señal</h3>
<p>La luz del Sol en una banda de 100 nm alrededor de 550 nm (1,86 W m⁻² nm⁻¹ en lo alto de la atmósfera) cae sobre un suelo lambertiano de reflectancia \(\rho\) con una elevación del Sol \(e\); la radiancia en el satélite es \(\rho E\sin e\,T/\pi\), con una transmisión atmosférica de ida y vuelta \(T = 0{,}75\). El píxel la recoge a través del área de la apertura \(\pi D^2/4\) y de su ángulo sólido \((\text{GSD}/H)^2\), con un producto de rendimiento × eficiencia cuántica de 0,4.</p>
</div><div>
<h3>Calidad de imagen</h3>
<p>La óptica es una apertura circular limitada por difracción, con frecuencia de corte \(\nu_c = D/(\lambda f)\) en el detector y MTF \(\tfrac{2}{\pi}[\arccos s - s\sqrt{1-s^2}]\), \(s = \nu/\nu_c\). La superficie del píxel y el movimiento durante una línea actúan cada uno como un rectángulo de un píxel de ancho, con MTF \(|\mathrm{sinc}(\nu p)|\); en Nyquist cada una vale 0,64. \(Q = \lambda f/(Dp)\) compara la óptica y el píxel: con \(Q = 2\) el detector muestrea la óptica por completo, mientras que los sistemas reales eligen \(Q \approx 1\) para tener más señal y contraste en Nyquist.</p>
<h3>La manzana simulada</h3>
<p>Una manzana de casas de 80 × 56 m con una resolución de 10 cm (marcas viales de 15 cm de ancho, coches de 4,5 × 1,8 m) se desenfoca con una gaussiana ajustada al núcleo del patrón de Airy proyectado sobre el suelo, se integra sobre cada píxel y sobre un píxel de movimiento a lo largo de la traza, se muestrea al paso de la GSD y recibe, para la señal calculada, las fluctuaciones del número de fotones y el ruido de lectura.</p>
<div class="callout">No se modelan: la bruma atmosférica y los efectos de adyacencia, que reducen aún más el contraste, la vibración de apuntado, la visión fuera del nadir ni el procesado de imagen, como el enfoque digital y el pan-sharpening, que hacen que los productos comerciales parezcan más nítidos que la MTF bruta.</div>
</div></div>` },
];
