// Halation & diffusion filters: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: '98ac67e1',
  de: r`<p>Helle Lichter auf Film tragen oft einen rötlichen Schein. Licht, das der Film nicht absorbiert, dringt in seinen klaren Kunststoffträger ein, wird an dessen Rückseite reflektiert, kommt einen Bruchteil eines Millimeters daneben zurück und belichtet den Film rund um das Licht noch einmal. Das ist der <strong>Lichthof</strong> (englisch „halation“). Die meisten Kinofilme haben eine dunkle Rückschicht, die dieses Licht schluckt; Film, der ohne sie verkauft wird, leuchtet um jede Lampe herum rot.</p>
<p>Ein <strong>Diffusionsfilter</strong> vor dem Objektiv macht etwas anderes: Winzige Teilchen im Glas verteilen ein wenig vom gesamten Licht zu einem weichen, breiten Schleier, der den Kontrast und die hellen Stellen mildert.</p>`,
  fr: r`<p>Sur la pellicule, les lumières vives portent souvent une lueur rougeâtre. La lumière que le film n’absorbe pas passe dans son support en plastique transparent, se réfléchit au dos de celui-ci et revient une fraction de millimètre plus loin, où elle expose de nouveau le film autour de la lumière. C’est le <strong>halo</strong> (« halation » en anglais). La plupart des films de cinéma ont un dos sombre qui absorbe cette lumière ; le film vendu sans ce dos rougeoie autour de chaque lampe.</p>
<p>Un <strong>filtre de diffusion</strong> devant l’objectif fait autre chose : de minuscules particules dans le verre étalent un peu de toute la lumière en un voile doux et large qui adoucit le contraste et les hautes lumières.</p>`,
  es: r`<p>En la película, las luces intensas llevan a menudo un resplandor rojizo. La luz que la película no absorbe pasa a su base de plástico transparente, se refleja en el dorso y vuelve a una fracción de milímetro de distancia, donde expone de nuevo la película alrededor de la luz. Esto es el <strong>halo</strong> («halation» en inglés). La mayoría de las películas de cine tienen un dorso oscuro que absorbe esa luz; la que se vende sin él brilla en rojo alrededor de cada lámpara.</p>
<p>Un <strong>filtro de difusión</strong> delante del objetivo hace algo distinto: unas partículas diminutas en el vidrio reparten un poco de toda la luz en un velo suave y amplio que atenúa el contraste y las altas luces.</p>` },
// try 1
{ of: '3ced6c69',
  de: r`Schalte die <strong>Lichthofschutzschicht</strong> aus und sieh dir im Ausschnitt eine Straßenlaterne genau an: Ein roter Ring erscheint. Warum rot?`,
  fr: r`Désactivez le <strong>dos antihalo</strong> et regardez de près un lampadaire dans le recadrage : un anneau rouge apparaît. Pourquoi rouge ?`,
  es: r`Desactiva la <strong>capa antihalo</strong> y mira de cerca una farola en el recorte: aparece un anillo rojo. ¿Por qué rojo?` },
// try 2
{ of: 'ef0ef160',
  de: r`Mache den <strong>Filmträger</strong> dicker: Wächst oder schrumpft der Ring?`,
  fr: r`Épaississez le <strong>support</strong> du film : l’anneau grandit-il ou rétrécit-il ?`,
  es: r`Haz más gruesa la <strong>base de la película</strong>: ¿el anillo crece o se encoge?` },
// try 3
{ of: '89dfd87c',
  de: r`Vergleiche einen <strong>Diffusionsfilter 1/4</strong> mit dem Lichthof: Was von beiden hellt auch die Schatten auf?`,
  fr: r`Comparez un <strong>filtre de diffusion 1/4</strong> avec le halo : lequel des deux éclaircit aussi les ombres ?`,
  es: r`Compara un <strong>filtro de difusión 1/4</strong> con el halo: ¿cuál de los dos aclara también las sombras?` },
// rule
{ of: 'b4ba3fe7',
  de: r`\[r_c = 2t\tan\theta_c,\qquad \sin\theta_c = \frac1n\]
<p>Licht, das jenseits des Grenzwinkels in den Filmträger gestreut wird, erfährt an dessen Rückseite Totalreflexion und landet mindestens \(2t\tan\theta_c\) entfernt. Bei einem 125 µm dicken Träger mit der Brechzahl 1,65 (\(\theta_c = 37^\circ\)) sind das 0,19 mm: ein Ring, etwa viermal so groß wie die Kornklumpen und 30 Pixel eines 4K-Scans. Bei Licht, das nach dem Lambertschen Gesetz gleichmäßig in alle Richtungen gestreut wird, beträgt der Anteil jenseits des Grenzwinkels \(\cos^2\theta_c = 63\,\%\); man braucht also eine dunkle Rückschicht, eine nur matte genügt nicht.</p>`,
  fr: r`\[r_c = 2t\tan\theta_c,\qquad \sin\theta_c = \frac1n\]
<p>La lumière diffusée dans le support au-delà de l’angle critique est totalement réfléchie au dos et retombe à au moins \(2t\tan\theta_c\) de là. Pour un support de 125 µm et d’indice 1,65 (\(\theta_c = 37^\circ\)), cela fait 0,19 mm : un anneau environ quatre fois plus grand que les amas de grains, et 30 pixels d’un scan 4K. Pour une lumière diffusée également dans toutes les directions (loi de Lambert), la part au-delà de l’angle critique est \(\cos^2\theta_c = 63\,\%\) ; il faut donc un dos sombre, et pas seulement mat.</p>`,
  es: r`\[r_c = 2t\tan\theta_c,\qquad \sin\theta_c = \frac1n\]
<p>La luz dispersada hacia la base de la película más allá del ángulo crítico sufre reflexión total en el dorso y cae al menos a \(2t\tan\theta_c\) de distancia. Para una base de 125 µm con índice 1,65 (\(\theta_c = 37^\circ\)) son 0,19 mm: un anillo unas cuatro veces mayor que los cúmulos de granos, y 30 píxeles de un escaneo 4K. Para la luz dispersada por igual en todas las direcciones (ley de Lambert), la fracción más allá del ángulo crítico es \(\cos^2\theta_c = 63\,\%\), así que hace falta un dorso oscuro, no solo mate.</p>` },
// rule, limits
{ of: '5f7d865b',
  de: 'Die Streuung der Emulsion wird als lambertsch angenommen, der Träger als klar, und es wird nur eine Reflexion berücksichtigt. Echte Filme unterscheiden sich darin, wie viel Licht je Farbe den Träger erreicht, und machen den Ring durch Streuung auf dem Rückweg weicher. Der Schein des Diffusionsfilters ist hier eine einfache Exponentialfunktion, echte Filter haben dagegen einen schärferen Kern und lange Ausläufer.',
  fr: 'La diffusion par l’émulsion est supposée lambertienne, le support transparent, et un seul rebond est compté. Les vrais films diffèrent par la quantité de lumière qui atteint le support pour chaque couleur, et adoucissent l’anneau par diffusion au retour ; le halo du filtre de diffusion est une simple exponentielle, alors que les vrais filtres ont un cœur plus net et une longue traîne.',
  es: 'Se supone que la dispersión en la emulsión es lambertiana, que la base es transparente y que hay un solo rebote. Las películas reales difieren en cuánta luz de cada color llega a la base y suavizan el anillo por dispersión en el camino de vuelta; el halo del filtro de difusión es una exponencial simple, mientras que los filtros reales tienen un núcleo más nítido y una cola larga.' },
// theory, title
{ of: '32953532',
  de: 'Licht im Filmträger',
  fr: 'La lumière dans le support du film',
  es: 'La luz en la base de la película' },
// theory
{ of: '439c4c43',
  de: r`<div class="theory-cols"><div>
<h3>Woher der Lichthof kommt</h3>
<p>Ein Farbfilm hat drei Schichten: oben die blauempfindliche, dann die grüne, dann die rote, die an einen klaren, etwa 0,1–0,2 mm dicken Träger grenzt. Licht, das durch die Emulsion hindurchgeht, ist in ihr gestreut worden und tritt unter allen Winkeln in den Träger ein. An dessen Rückseite (Träger zu Luft) wird es mit dem Fresnel-Reflexionsgrad \(R(\theta)\) reflektiert, und vollständig jenseits von \(\theta_c = \arcsin(1/n)\). Es kehrt bei \(r = 2t\tan\theta\) zur Emulsion zurück. Bei einer Lambertschen Winkelverteilung \(2\sin\theta\cos\theta\,d\theta\) ist das Licht pro Fläche im Radius \(r\)</p>
\[K(r) = \frac{R(\theta)\,2\sin\theta\cos\theta}{2\pi r\,dr/d\theta},\quad \frac{dr}{d\theta} = \frac{2t}{\cos^2\theta},\]
<p>Es springt bei \(r_c\), wo die Totalreflexion einsetzt: Das ist der Ring. Die rote Schicht fängt das meiste davon auf, und das Licht, das den Träger erreicht, ist überwiegend rot, weil Blau und Grün weiter oben absorbiert wurden. Daher der orangerote Schein.</p>
</div><div>
<h3>Lichthofschutzschichten</h3>
<p>Filme für Fotokameras haben eine eingefärbte Schicht, die bei der Verarbeitung ausbleicht; Kinonegativfilm trägt Remjet, eine Rückschicht aus Kohlenstoff, die vor der Entwicklung abgewaschen wird. Filme, die nach dem Entfernen des Remjet für Fotokameras verkauft werden (der bekannteste ist CineStill 800T), behalten den Schein. Hier senkt die Rückschicht die Reflexion an der Rückseite auf 2 %.</p>
<h3>Diffusionsfilter</h3>
<p>Ein Pro-Mist- oder Glimmerglass-Filter enthält kleine Teilchen, die einen Anteil \(s\) des Lichts in Winkel von einigen Grad streuen, während der Rest unverändert hindurchgeht: Auf dem Film wird aus jedem Punkt ein scharfer Punkt mit einem breiten, schwachen Schein. Anders als der Lichthof wirkt er auf alle Farben gleich und auf das gesamte Licht, hellt also auch die Schatten neben hellen Flächen auf. Das Bild ist die Szene, per FFT auf einem Gitter von 512 × 512 mit beiden Effekten gefaltet.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>D’où vient le halo</h3>
<p>Un film couleur a trois couches : celle sensible au bleu en haut, puis au vert, puis au rouge, au contact d’un support transparent d’environ 0,1–0,2 mm d’épaisseur. La lumière qui traverse l’émulsion y a été diffusée et entre dans le support sous tous les angles. Au dos du support (passage du support à l’air), elle est réfléchie avec la réflectance de Fresnel \(R(\theta)\), et totalement au-delà de \(\theta_c = \arcsin(1/n)\). Elle revient à l’émulsion à \(r = 2t\tan\theta\). Avec une distribution angulaire lambertienne \(2\sin\theta\cos\theta\,d\theta\), la lumière par unité de surface au rayon \(r\) est</p>
\[K(r) = \frac{R(\theta)\,2\sin\theta\cos\theta}{2\pi r\,dr/d\theta},\quad \frac{dr}{d\theta} = \frac{2t}{\cos^2\theta},\]
<p>et elle fait un saut à \(r_c\), où commence la réflexion totale : c’est l’anneau. La couche rouge en capte la plus grande part, et la lumière qui atteint le support est surtout rouge, puisque le bleu et le vert ont été absorbés plus haut : d’où la lueur rouge orangé.</p>
</div><div>
<h3>Les couches antihalo</h3>
<p>Les films pour la photographie portent une couche teintée qui se décolore au traitement ; le négatif de cinéma porte le remjet, un dos au carbone retiré par lavage avant le développement. Les films vendus pour les appareils photo une fois le remjet enlevé (le CineStill 800T est le plus connu) gardent la lueur. Ici, le dos réduit la réflexion arrière à 2 %.</p>
<h3>Les filtres de diffusion</h3>
<p>Un filtre Pro-Mist ou Glimmerglass contient de petites particules qui diffusent une fraction \(s\) de la lumière à des angles de quelques degrés, le reste passant sans changement : sur le film, chaque point devient un point net entouré d’un halo large et faible. Contrairement au halo du film, il agit également sur toutes les couleurs et sur toute la lumière ; il éclaircit donc aussi les ombres proches des zones claires. L’image est la scène convoluée avec les deux effets par FFT sur une grille de 512 × 512.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>De dónde viene el halo</h3>
<p>Una película en color tiene tres capas: la sensible al azul arriba, luego la del verde y luego la del rojo, junto a una base transparente de unos 0,1–0,2 mm de grosor. La luz que atraviesa la emulsión se ha dispersado en ella y entra en la base con todos los ángulos. En el dorso de la base (de la base al aire) se refleja con la reflectancia de Fresnel \(R(\theta)\), y por completo más allá de \(\theta_c = \arcsin(1/n)\). Vuelve a la emulsión a \(r = 2t\tan\theta\). Con una distribución angular lambertiana \(2\sin\theta\cos\theta\,d\theta\), la luz por unidad de área en el radio \(r\) es</p>
\[K(r) = \frac{R(\theta)\,2\sin\theta\cos\theta}{2\pi r\,dr/d\theta},\quad \frac{dr}{d\theta} = \frac{2t}{\cos^2\theta},\]
<p>que da un salto en \(r_c\), donde empieza la reflexión total: el anillo. La capa roja capta la mayor parte, y la luz que llega a la base es sobre todo roja, porque el azul y el verde se han absorbido más arriba: de ahí el resplandor rojo anaranjado.</p>
</div><div>
<h3>Capas antihalo</h3>
<p>Las películas para fotografía llevan una capa teñida que se decolora en el procesado; el negativo de cine lleva remjet, un dorso de carbono que se elimina por lavado antes del revelado. Las películas que se venden para cámaras fotográficas tras quitarles el remjet (CineStill 800T es la más conocida) conservan el resplandor. Aquí el dorso reduce la reflexión trasera al 2 %.</p>
<h3>Filtros de difusión</h3>
<p>Un filtro Pro-Mist o Glimmerglass contiene partículas pequeñas que dispersan una fracción \(s\) de la luz en ángulos de unos pocos grados, mientras el resto pasa sin cambios: en la película cada punto se convierte en un punto nítido más un halo amplio y tenue. A diferencia del halo de la película, actúa por igual sobre todos los colores y sobre toda la luz, así que también aclara las sombras próximas a las zonas brillantes. La imagen es la escena convolucionada con ambos efectos por FFT en una rejilla de 512 × 512.</p>
</div></div>` },
];
