// Underwater photography: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: '7037fe88',
  de: r`<p>Wasser verschluckt zuerst das rote Licht: Schon in wenigen Metern Tiefe sieht ein roter Fisch braun aus, und alles wird blaugrün. Das Licht verliert zweimal Farbe, einmal auf dem Weg von der Oberfläche nach unten und noch einmal auf dem Weg vom Motiv zur Kamera. Nah heranzugehen ist deshalb genauso wichtig, wie flach zu bleiben. Ein Blitz bringt die Farben zurück, denn sein Licht läuft nur das kurze Stück zum Motiv und wieder zurück.</p>
<p>Auch das Fenster zwischen Kamera und Wasser verändert das Bild. Ein flaches Fenster vergrößert das Bild und verengt den Blick, wie ein Glas Wasser. Eine gewölbte Kuppel, der Dome, behält den weiten Blick, zwingt das Objektiv aber, auf ein scheinbares Bild kurz vor der Kuppel zu fokussieren.</p>`,
  fr: r`<p>L’eau absorbe d’abord la lumière rouge : à quelques mètres de fond, un poisson rouge paraît brun et tout devient bleu-vert. La lumière perd ses couleurs deux fois, d’abord en descendant de la surface, puis en allant du sujet à l’appareil ; s’approcher compte donc autant que rester près de la surface. Un flash rend les couleurs, car sa lumière ne parcourt que la courte distance jusqu’au sujet et retour.</p>
<p>La fenêtre qui sépare l’appareil de l’eau change aussi l’image. Une fenêtre plane grossit et rétrécit la vue, comme un verre d’eau ; un dôme bombé conserve le champ large, mais oblige l’objectif à faire la mise au point sur une image apparente située juste devant le dôme.</p>`,
  es: r`<p>El agua se traga primero la luz roja: a pocos metros de profundidad, un pez rojo parece marrón y todo se vuelve verde azulado. La luz pierde color dos veces, una al bajar desde la superficie y otra al ir del sujeto a la cámara, así que acercarse importa tanto como quedarse a poca profundidad. Un flash devuelve los colores, porque su luz solo recorre la corta distancia de ida y vuelta al sujeto.</p>
<p>La ventana que separa la cámara del agua también cambia la imagen. Una ventana plana amplía y estrecha la vista, como un vaso de agua; un domo curvo conserva la vista amplia, pero obliga al objetivo a enfocar una imagen aparente situada justo delante del domo.</p>` },
// try 1
{ of: 'b440424c',
  de: 'Bring die Farbtafel ohne Blitz von 2 m auf 15 m Tiefe: Erst verblassen die Rottöne, dann die Orangetöne.',
  fr: 'Descendez la charte de couleurs de 2 m à 15 m de profondeur, sans flash : les rouges s’éteignent d’abord, puis les orangés.',
  es: 'Baja la carta de color de 2 m a 15 m de profundidad sin flash: primero se apagan los rojos y luego los naranjas.' },
// try 2
{ of: 'c25ad9ea',
  de: 'Hole das Motiv in 15 m Tiefe von 3 m auf 0,5 m heran: Die Rottöne kehren kaum zurück, denn der größte Teil des Farbverlusts kommt von der Tiefe.',
  fr: 'À 15 m, rapprochez le sujet de 3 m à 0,5 m : les rouges reviennent à peine, car l’essentiel de la perte de couleur vient de la profondeur.',
  es: 'A 15 m, acerca el sujeto de 3 m a 0,5 m: los rojos apenas se recuperan, porque la mayor parte de la pérdida de color se debe a la profundidad.' },
// try 3
{ of: '75dde3e9',
  de: r`Schwenke die <strong>Blitze</strong> nach außen: Das beleuchtete Wasser vor dem Objektiv rückt weg und mit ihm das Streulicht der Schwebeteilchen.`,
  fr: r`Écartez les <strong>flashs</strong> vers l’extérieur : l’eau éclairée devant l’objectif s’éloigne, et avec elle la rétrodiffusion, la lumière renvoyée par les particules.`,
  es: r`Abre los <strong>flashes</strong> hacia fuera: el agua iluminada delante del objetivo se aleja y, con ella, la retrodispersión, la luz que devuelven las partículas.` },
// rule
{ of: '610c22f3',
  de: r`\[T = e^{-a(\lambda)\,(z + r)},\qquad a(650\,\text{nm}) \approx 0{,}35\ \text{m}^{-1}\]
<p>Reines Wasser absorbiert rotes Licht etwa vierzigmal so stark wie blaues. In 10 m Tiefe, plus 1,5 m bis zum Motiv, sind bei 650 nm nur noch \(e^{-0{,}35 \times 11{,}5} \approx 2\) % des Lichts übrig, bei 450 nm dagegen 90 %. Das Licht eines Blitzes in 1,5 m Abstand verliert Rot nur auf 3 m Weg: \(e^{-0{,}35\times3} \approx 35\) % bleiben. Darum sagen Unterwasserfotografen: „Geh nah heran, und dann noch näher.“</p>`,
  fr: r`\[T = e^{-a(\lambda)\,(z + r)},\qquad a(650\,\text{nm}) \approx 0{,}35\ \text{m}^{-1}\]
<p>L’eau pure absorbe la lumière rouge environ quarante fois plus que la bleue. À 10 m de profondeur, plus 1,5 m jusqu’au sujet, il ne reste que \(e^{-0{,}35 \times 11{,}5} \approx 2\) % de la lumière à 650 nm, contre 90 % à 450 nm. Avec un flash à 1,5 m, le rouge ne s’affaiblit que sur 3 m : il en reste \(e^{-0{,}35\times3} \approx 35\) %. C’est pourquoi les photographes sous-marins disent : « approchez-vous, puis approchez-vous encore ».</p>`,
  es: r`\[T = e^{-a(\lambda)\,(z + r)},\qquad a(650\,\text{nm}) \approx 0{,}35\ \text{m}^{-1}\]
<p>El agua pura absorbe la luz roja unas cuarenta veces más que la azul. A 10 m de profundidad, más 1,5 m hasta el sujeto, solo queda \(e^{-0{,}35 \times 11{,}5} \approx 2\) % de la luz a 650 nm, frente al 90 % a 450 nm. La luz de un flash a 1,5 m pierde rojo solo a lo largo de 3 m: queda \(e^{-0{,}35\times3} \approx 35\) %. Por eso los fotógrafos submarinos dicen: «acércate y luego acércate más».</p>` },
// rule, limits
{ of: '5d39fbfe',
  de: 'Die Absorption allein unterschätzt den Verlust: Schwebeteilchen und Plankton streuen das Licht, legen einen blaugrünen Schleier darüber und absorbieren zusätzlich, besonders in Küstengewässern und Seen. Außerdem läuft das Tageslicht auf schrägen Wegen nach unten, sodass die wirksame Tiefe etwas größer ist als die tatsächliche.',
  fr: 'L’absorption seule sous-estime la perte : les particules et le plancton diffusent la lumière, ajoutent un voile bleu-vert et absorbent davantage, surtout dans les eaux côtières et les lacs. De plus, la lumière du jour descend selon des trajets obliques, si bien que la profondeur effective est un peu supérieure à la profondeur réelle.',
  es: 'La absorción por sí sola subestima la pérdida: las partículas y el plancton dispersan la luz, añaden un velo verde azulado y absorben más, sobre todo en aguas costeras y lagos. Además, la luz del día baja por caminos oblicuos, así que la profundidad efectiva es algo mayor que la real.' },
// theory, title
{ of: '19a0431b',
  de: 'Wasser, Ports und Blitze',
  fr: 'Eau, hublots et flashs',
  es: 'Agua, puertos y flashes' },
// theory
{ of: 'd0565010',
  de: r`<div class="theory-cols"><div>
<h3>Absorption</h3>
<p>Die Seite verwendet die Absorptionskoeffizienten reinen Wassers von Pope &amp; Fry (1997), von 0,0045 m⁻¹ bei 420 nm bis 0,6 m⁻¹ bei 700 nm, dazu gelöste organische Stoffe mit \(a_g(\lambda) = a_g(440)\,e^{-0{,}015(\lambda-440)}\) (0,3 m⁻¹ für Küstenwasser, 1,2 m⁻¹ für einen grünen See), die Blau absorbieren und das Wasser grün färben. CIE-Tageslicht D65 durchquert die Tiefe \(z\) und den Abstand \(r\); ein Blitz mit 5500 K durchquert \(2r\). Die Tafel zeigt die CIE-Testfarben (TCS 1–14) und eine Graukarte, umgerechnet in sRGB. Der Weißabgleich macht die Graukarte mit der Bradford-Transformation neutral, wie es der manuelle Weißabgleich einer Kamera tut. Licht, das nicht mehr da ist, kann er aber nicht zurückholen.</p>
</div><div>
<h3>Ports</h3>
<p>Ein Strahl, der hinter einem Flachport in Luft unter dem Winkel \(\theta_a\) verläuft, hat das Wasser unter \(\theta_w = \arcsin(\sin\theta_a/n)\) mit \(n = 1{,}333\) verlassen: Der Bildwinkel wird enger, und das Bild ist in der Mitte etwa um \(n\) vergrößert, am Rand stärker (kissenförmige Verzeichnung). Die Dispersion des Wassers (\(n_F - n_C \approx 0{,}006\)) zieht die Farben am Bildrand auseinander. Ein Dome, dessen Mittelpunkt in der Eintrittspupille liegt, behält den Bildwinkel, wirkt aber als Zerstreuungslinse: Aus \(n/u + 1/v = (1-n)/R\) folgt, dass ein Motiv im Unendlichen ein virtuelles Bild \(R/(n-1) \approx 3R\) vor dem Dome erzeugt, auf das das Objektiv fokussieren muss.</p>
<h3>Rückstreuung</h3>
<p>Beleuchtete Teilchen zwischen Objektiv und Motiv werfen Blitzlicht ins Objektiv zurück. Blitze im seitlichen Abstand \(s\), die mit dem halben Abstrahlwinkel \(\beta\) nach vorn gerichtet sind, beleuchten das Bildfeld mit dem halben Bildwinkel \(\theta\) erst ab \(s/(\tan\beta + \tan\theta)\). Rückt man sie nach außen, wandert das beleuchtete Wasser vom Objektiv weg.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Absorption</h3>
<p>La page utilise les coefficients d’absorption de l’eau pure de Pope &amp; Fry (1997), de 0,0045 m⁻¹ à 420 nm à 0,6 m⁻¹ à 700 nm, plus la matière organique dissoute \(a_g(\lambda) = a_g(440)\,e^{-0{,}015(\lambda-440)}\) (0,3 m⁻¹ pour l’eau côtière, 1,2 m⁻¹ pour un lac vert), qui absorbe le bleu et verdit l’eau. La lumière du jour CIE D65 traverse la profondeur \(z\) et la distance \(r\) ; un flash à 5500 K traverse \(2r\). La charte montre les couleurs test de la CIE (TCS 1–14) et une carte grise, converties en sRGB ; la balance des blancs ramène la carte grise au neutre par la transformation de Bradford, comme la balance des blancs personnalisée d’un appareil, mais elle ne peut pas retrouver une lumière qui n’est plus là.</p>
</div><div>
<h3>Hublots</h3>
<p>Derrière un hublot plan, un rayon qui fait dans l’air l’angle \(\theta_a\) a quitté l’eau sous l’angle \(\theta_w = \arcsin(\sin\theta_a/n)\), avec \(n = 1{,}333\) : le champ se rétrécit et l’image est agrandie d’un facteur \(n\) environ au centre, davantage sur les bords (distorsion en coussinet). La dispersion de l’eau (\(n_F - n_C \approx 0{,}006\)) étale les couleurs au bord de l’image. Un dôme centré sur la pupille d’entrée conserve le champ, mais agit comme une lentille divergente : d’après \(n/u + 1/v = (1-n)/R\), un sujet à l’infini donne une image virtuelle à \(R/(n-1) \approx 3R\) devant le dôme, sur laquelle l’objectif doit faire la mise au point.</p>
<h3>Rétrodiffusion</h3>
<p>Les particules éclairées entre l’objectif et le sujet renvoient la lumière du flash dans l’objectif. Des flashs placés à la distance latérale \(s\), dirigés vers l’avant avec un faisceau de demi-angle \(\beta\), n’éclairent le champ de demi-angle \(\theta\) qu’à partir de \(s/(\tan\beta + \tan\theta)\) ; les écarter repousse l’eau éclairée loin de l’objectif.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Absorción</h3>
<p>La página usa los coeficientes de absorción del agua pura de Pope &amp; Fry (1997), desde 0,0045 m⁻¹ a 420 nm hasta 0,6 m⁻¹ a 700 nm, más la materia orgánica disuelta \(a_g(\lambda) = a_g(440)\,e^{-0{,}015(\lambda-440)}\) (0,3 m⁻¹ para el agua costera, 1,2 m⁻¹ para un lago verde), que absorbe el azul y tiñe el agua de verde. La luz de día CIE D65 atraviesa la profundidad \(z\) y la distancia \(r\); un flash de 5500 K atraviesa \(2r\). La carta muestra los colores de prueba de la CIE (TCS 1–14) y una carta gris, convertidos a sRGB; el balance de blancos lleva la carta gris al neutro con la transformación de Bradford, como el balance de blancos personalizado de una cámara, pero no puede recuperar la luz que ya no está.</p>
</div><div>
<h3>Puertos</h3>
<p>Detrás de un puerto plano, un rayo que forma en el aire el ángulo \(\theta_a\) salió del agua con \(\theta_w = \arcsin(\sin\theta_a/n)\), con \(n = 1{,}333\): el campo se estrecha y la imagen se amplía en un factor cercano a \(n\) en el centro y mayor en los bordes (distorsión de cojín). La dispersión del agua (\(n_F - n_C \approx 0{,}006\)) separa los colores en el borde del encuadre. Un domo centrado en la pupila de entrada conserva el campo, pero actúa como una lente divergente: de \(n/u + 1/v = (1-n)/R\) se sigue que un sujeto en el infinito forma una imagen virtual a \(R/(n-1) \approx 3R\) por delante del domo, que es la que el objetivo debe enfocar.</p>
<h3>Retrodispersión</h3>
<p>Las partículas iluminadas entre el objetivo y el sujeto devuelven luz del flash hacia el objetivo. Unos flashes a una distancia lateral \(s\), dirigidos hacia delante con un haz de semiángulo \(\beta\), empiezan a iluminar el campo de semiángulo \(\theta\) a la distancia \(s/(\tan\beta + \tan\theta)\); separarlos hacia fuera aleja del objetivo el agua iluminada.</p>
</div></div>` },
];
